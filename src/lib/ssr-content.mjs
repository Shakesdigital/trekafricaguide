// src/lib/ssr-content.mjs — Runtime content fetching for SSR.
// Fetches from Supabase at request time with short TTL caching.

import { createPublicClient } from './supabase.mjs';
import { readBuildEnv } from './env.mjs';
import { buildSiteModel } from './site-model.mjs';
import { visibleAt } from './content-repository.mjs';

// In-memory cache with TTL
const CACHE_TTL_MS = 60_000; // 1 minute
let cachedModel = null;
let cachedAt = 0;

/**
 * Check if cache is still valid.
 * @returns {boolean}
 */
function isCacheValid() {
  return cachedModel !== null && (Date.now() - cachedAt) < CACHE_TTL_MS;
}

/**
 * Fetch and build the site model at runtime.
 * Uses Supabase public client with short TTL caching.
 * @param {Date} [now=new Date()]
 * @returns {Promise<SiteModel>}
 */
export async function getRuntimeSiteModel(now = new Date()) {
  // Return cached model if valid
  if (isCacheValid()) {
    return cachedModel;
  }

  const env = readBuildEnv();
  const client = createPublicClient(env);
  
  // Load all tables from Supabase
  const TABLE_NAMES = [
    'regions',
    'countries',
    'districts',
    'attractions',
    'activities',
    'travel_articles',
    'accommodations',
    'restaurants',
    'tour_operators',
    'booking_offers',
    'site_settings',
    'page_sections',
    'media_assets',
  ];
  const OPTIONAL_NEW_TABLES = new Set(['activities', 'travel_articles']);

  const tables = {};

  for (const table of TABLE_NAMES) {
    const { data, error } = await client.from(table).select('*');

    if (error) {
      if (OPTIONAL_NEW_TABLES.has(table) && ['PGRST205', '42P01'].includes(error.code)) {
        tables[table] = [];
        continue;
      }
      throw new Error(`Failed to load ${table}: ${error.message}`);
    }

    if (!data) {
      throw new Error(`Failed to load ${table}: no data returned`);
    }

    tables[table] = data;
  }

  // Apply editorial overrides (from JSON files - these are git-managed)
  // We need to load these at runtime too
  const { readFile } = await import('node:fs/promises');
  const { resolve } = await import('node:path');
  
  const EDITORIAL_OVERRIDE_PATH = resolve(process.cwd(), 'content/editorial-overrides.json');
  const LOCAL_DESTINATIONS_PATH = resolve(process.cwd(), 'content/local-destinations.json');

  const overrides = JSON.parse(await readFile(EDITORIAL_OVERRIDE_PATH, 'utf8'));
  mergeEditorialOverrides(tables, overrides);

  const destinations = JSON.parse(await readFile(LOCAL_DESTINATIONS_PATH, 'utf8'));
  if (!Array.isArray(destinations)) throw new Error('expected an array');
  tables.local_destinations = destinations;

  // Apply publication filtering
  tables.local_destinations = tables.local_destinations.filter((r) => visibleAt(r, now));
  tables.regions = tables.regions.filter((r) => visibleAt(r, now));
  tables.countries = tables.countries.filter((r) => visibleAt(r, now));
  tables.attractions = tables.attractions.filter((r) => visibleAt(r, now));
  tables.activities = tables.activities.filter((r) => visibleAt(r, now));
  tables.travel_articles = tables.travel_articles.filter((r) => visibleAt(r, now));
  tables.accommodations = tables.accommodations.filter((r) => visibleAt(r, now));
  tables.restaurants = tables.restaurants.filter((r) => visibleAt(r, now));
  tables.districts = tables.districts.filter((r) => visibleAt(r, now));
  tables.page_sections = tables.page_sections.filter((r) => visibleAt(r, now));
  tables.media_assets = tables.media_assets.filter((r) => visibleAt(r, now));
  tables.booking_offers = (tables.booking_offers || []).filter((o) => o && o.active === true);
  tables.site_settings = (tables.site_settings || []).filter((s) => s && s.is_public === true);

  // Build the site model
  const model = buildSiteModel(tables, now);
  
  // Cache the model
  cachedModel = model;
  cachedAt = Date.now();
  
  return model;
}

/**
 * Merge editorial overrides into tables (copied from content-repository.mjs for runtime use).
 * @param {Object} tables
 * @param {Object} overrides
 */
function mergeEditorialOverrides(tables, overrides) {
  if (!overrides || typeof overrides !== 'object' || Array.isArray(overrides)) {
    throw new Error('Editorial overrides must be a JSON object keyed by supported table');
  }
  const EDITORIAL_FIELDS = {
    countries: new Set(['id', 'region_id', 'slug', 'name', 'hero_title', 'hero_text', 'overview', 'access_summary', 'best_time', 'planning_tips', 'hero_image_url', 'hero_image_alt', 'gallery', 'sort_order', 'status', 'published_at', 'featured']),
    attractions: new Set(['id', 'region_id', 'country_id', 'slug', 'name', 'location_name', 'hero_image_url', 'hero_image_alt', 'gallery', 'listing_summary', 'detail_intro', 'full_description', 'getting_there', 'best_time', 'practical_info', 'highlights', 'rating', 'review_count', 'price_label', 'booking_url', 'featured', 'sort_order', 'status', 'published_at']),
    accommodations: new Set(['id', 'region_id', 'country_id', 'attraction_id', 'slug', 'name', 'property_type', 'location_name', 'hero_image_url', 'hero_image_alt', 'gallery', 'listing_summary', 'detail_intro', 'practical_info', 'amenities', 'rating', 'review_count', 'price_label', 'booking_url', 'featured', 'sort_order', 'status', 'published_at']),
    activities: new Set(['id', 'attraction_id', 'slug', 'name', 'location_name', 'listing_summary', 'detail_intro', 'full_description', 'highlights', 'best_time', 'practical_info', 'hero_image_url', 'hero_image_alt', 'gallery', 'booking_url', 'source_url', 'featured', 'sort_order', 'status', 'published_at', 'meta_title', 'meta_description', 'meta_image_url']),
    travel_articles: new Set(['id', 'slug', 'title', 'category', 'region', 'country', 'excerpt', 'body', 'read_time', 'hero_image_url', 'hero_image_alt', 'video_url', 'source_url', 'featured', 'sort_order', 'status', 'published_at', 'meta_title', 'meta_description', 'meta_image_url']),
  };
  for (const fields of Object.values(EDITORIAL_FIELDS)) {
    for (const field of ['research_sources', 'last_researched', 'traveler_feedback', 'nearby_stay_options', 'source_url']) fields.add(field);
  }

  for (const table of Object.keys(overrides)) {
    if (!Object.hasOwn(EDITORIAL_FIELDS, table)) {
      throw new Error(`Editorial overrides cannot modify "${table}"`);
    }
    const entries = overrides[table];
    if (!Array.isArray(entries)) throw new Error(`Editorial overrides for ${table} must be an array`);
    const rows = [...(tables[table] || [])];
    const seenSlugs = new Set();
    for (const entry of entries) {
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
        throw new Error(`Editorial override in ${table} must be an object`);
      }
      for (const key of Object.keys(entry)) {
        if (!EDITORIAL_FIELDS[table].has(key)) throw new Error(`Unsupported ${table} field: ${key}`);
      }
      if (typeof entry.slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.slug)) {
        throw new Error(`Editorial override in ${table} needs a lowercase route slug`);
      }
      if (seenSlugs.has(entry.slug)) throw new Error(`Duplicate editorial slug in ${table}: ${entry.slug}`);
      seenSlugs.add(entry.slug);

      const byId = entry.id == null ? -1 : rows.findIndex((row) => row.id != null && String(row.id) === String(entry.id));
      const bySlug = rows.findIndex((row) => row.slug === entry.slug);
      if (byId >= 0 && bySlug >= 0 && byId !== bySlug) {
        throw new Error(`Editorial override in ${table} matches different rows by id and slug`);
      }
      const index = byId >= 0 ? byId : bySlug;
      const merged = index >= 0
        ? { ...rows[index], ...entry, id: rows[index].id }
        : { ...entry, id: entry.id ?? `repo:${table}:${entry.slug}` };

      if (merged.status !== 'draft') {
        const REQUIRED_NEW_FIELDS = {
          countries: ['region_id', 'name', 'hero_title', 'hero_text', 'overview'],
          attractions: ['region_id', 'country_id', 'name', 'listing_summary', 'detail_intro'],
          accommodations: ['region_id', 'country_id', 'name', 'listing_summary', 'detail_intro'],
          activities: ['attraction_id', 'name', 'listing_summary'],
          travel_articles: ['title', 'excerpt', 'body'],
        };
        for (const field of REQUIRED_NEW_FIELDS[table]) {
          if (merged[field] == null || merged[field] === '') {
            throw new Error(`Editorial record ${table}/${entry.slug} needs ${field}`);
          }
        }
      }
      if (index >= 0) rows[index] = merged;
      else rows.push(merged);
    }
    tables[table] = rows;
  }
}

/**
 * Invalidate the cache (call after content updates).
 */
export function invalidateContentCache() {
  cachedModel = null;
  cachedAt = 0;
}

/**
 * Get a single record by type and slug at runtime.
 * @param {'attractions'|'activities'|'accommodations'|'travel_articles'|'countries'|'local_destinations'} type
 * @param {string} slug
 * @param {Date} [now=new Date()]
 * @returns {Promise<Object|null>}
 */
export async function getRecordBySlug(type, slug, now = new Date()) {
  const model = await getRuntimeSiteModel(now);
  const map = {
    attractions: model.attractionsBySlug,
    activities: model.activitiesBySlug,
    accommodations: model.accommodationsBySlug,
    travel_articles: new Map(model.travelArticles.map((a) => [a.slug, a])),
    countries: model.countriesBySlug,
    local_destinations: new Map(model.localDestinations.map((a) => [a.slug, a])),
  };
  return map[type]?.get(slug) ?? null;
}