import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('fr', 'en', 'mg');
  CREATE TYPE "public"."enum_pages_blocks_hero_ctas_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum_pages_blocks_hero_ctas_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum_pages_blocks_hero_ctas_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum_pages_blocks_hero_quick_links_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  CREATE TYPE "public"."enum_pages_blocks_hero_quick_links_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum_pages_blocks_hero_quick_links_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum_pages_blocks_hero_quick_links_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum_pages_blocks_hero_size" AS ENUM('full', 'page');
  CREATE TYPE "public"."enum_pages_blocks_text_image_links_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum_pages_blocks_text_image_links_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum_pages_blocks_text_image_links_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum_pages_blocks_text_image_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_text_image_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_pages_blocks_category_grid_items_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum_pages_blocks_category_grid_items_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum_pages_blocks_category_grid_items_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum_pages_blocks_category_grid_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_listings_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_listings_listing_type" AS ENUM('place', 'restaurant', 'stay', 'activity', 'artisan');
  CREATE TYPE "public"."enum_pages_blocks_listings_source" AS ENUM('featured', 'latest', 'manual');
  CREATE TYPE "public"."enum_pages_blocks_listings_display" AS ENUM('grid', 'rail', 'mosaic');
  CREATE TYPE "public"."enum_pages_blocks_listings_cta_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum_pages_blocks_listings_cta_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum_pages_blocks_listings_cta_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum_pages_blocks_icon_cards_items_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  CREATE TYPE "public"."enum_pages_blocks_icon_cards_items_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum_pages_blocks_icon_cards_items_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum_pages_blocks_icon_cards_items_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum_pages_blocks_icon_cards_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_featured_event_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_featured_event_cta_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum_pages_blocks_featured_event_cta_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum_pages_blocks_featured_event_cta_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum_pages_blocks_program_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_news_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_news_cta_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum_pages_blocks_news_cta_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum_pages_blocks_news_cta_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum_pages_blocks_gallery_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_editorial_rows_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_guide_sections_items_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  CREATE TYPE "public"."enum_pages_blocks_guide_sections_links_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum_pages_blocks_guide_sections_links_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum_pages_blocks_guide_sections_links_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum_pages_blocks_guide_sections_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  CREATE TYPE "public"."enum_pages_blocks_guide_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_partners_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_map_types" AS ENUM('place', 'restaurant', 'stay', 'activity', 'artisan');
  CREATE TYPE "public"."enum_pages_blocks_map_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_cta_links_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum_pages_blocks_cta_links_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum_pages_blocks_cta_links_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum_pages_blocks_contact_form_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_contact_form_kind" AS ENUM('contact', 'partner');
  CREATE TYPE "public"."enum_pages_blocks_rich_content_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_ctas_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_ctas_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_ctas_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_quick_links_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_quick_links_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_quick_links_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_quick_links_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_size" AS ENUM('full', 'page');
  CREATE TYPE "public"."enum__pages_v_blocks_text_image_links_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_text_image_links_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum__pages_v_blocks_text_image_links_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum__pages_v_blocks_text_image_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_text_image_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_category_grid_items_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_category_grid_items_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum__pages_v_blocks_category_grid_items_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum__pages_v_blocks_category_grid_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_listings_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_listings_listing_type" AS ENUM('place', 'restaurant', 'stay', 'activity', 'artisan');
  CREATE TYPE "public"."enum__pages_v_blocks_listings_source" AS ENUM('featured', 'latest', 'manual');
  CREATE TYPE "public"."enum__pages_v_blocks_listings_display" AS ENUM('grid', 'rail', 'mosaic');
  CREATE TYPE "public"."enum__pages_v_blocks_listings_cta_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_listings_cta_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum__pages_v_blocks_listings_cta_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum__pages_v_blocks_icon_cards_items_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  CREATE TYPE "public"."enum__pages_v_blocks_icon_cards_items_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_icon_cards_items_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum__pages_v_blocks_icon_cards_items_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum__pages_v_blocks_icon_cards_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_featured_event_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_featured_event_cta_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_featured_event_cta_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum__pages_v_blocks_featured_event_cta_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum__pages_v_blocks_program_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_news_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_news_cta_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_news_cta_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum__pages_v_blocks_news_cta_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_editorial_rows_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_guide_sections_items_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  CREATE TYPE "public"."enum__pages_v_blocks_guide_sections_links_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_guide_sections_links_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum__pages_v_blocks_guide_sections_links_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum__pages_v_blocks_guide_sections_icon" AS ENUM('menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar');
  CREATE TYPE "public"."enum__pages_v_blocks_guide_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_partners_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_map_types" AS ENUM('place', 'restaurant', 'stay', 'activity', 'artisan');
  CREATE TYPE "public"."enum__pages_v_blocks_map_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_links_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_links_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_links_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum__pages_v_blocks_contact_form_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_contact_form_kind" AS ENUM('contact', 'partner');
  CREATE TYPE "public"."enum__pages_v_blocks_rich_content_theme" AS ENUM('light', 'sand', 'terracotta', 'green', 'dark');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM('fr', 'en', 'mg');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_published_locale" AS ENUM('fr', 'en', 'mg');
  CREATE TYPE "public"."enum_listings_stay_amenities" AS ENUM('wifi', 'resto', 'parking', 'garden', 'beach', 'shuttle', 'guide', 'view', 'fan', 'ac');
  CREATE TYPE "public"."enum_listings_type" AS ENUM('place', 'restaurant', 'stay', 'activity', 'artisan');
  CREATE TYPE "public"."enum_listings_place_sub" AS ENUM('beach', 'water', 'village', 'nature', 'heritage', 'view');
  CREATE TYPE "public"."enum_listings_restaurant_sub" AS ENUM('seafood', 'malagasy', 'street', 'cafe');
  CREATE TYPE "public"."enum_listings_stay_sub" AS ENUM('hotel', 'lodge', 'guest', 'home', 'unusual');
  CREATE TYPE "public"."enum_listings_activity_sub" AS ENUM('excursion', 'hike', 'nature', 'water', 'culture', 'guided', 'craft');
  CREATE TYPE "public"."enum_listings_artisan_sub" AS ENUM('weaving', 'paper', 'basket', 'wood');
  CREATE TYPE "public"."enum_listings_restaurant_price_range" AS ENUM('1', '2', '3');
  CREATE TYPE "public"."enum_listings_stay_currency" AS ENUM('MGA', 'EUR', 'USD');
  CREATE TYPE "public"."enum_listings_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__listings_v_version_stay_amenities" AS ENUM('wifi', 'resto', 'parking', 'garden', 'beach', 'shuttle', 'guide', 'view', 'fan', 'ac');
  CREATE TYPE "public"."enum__listings_v_version_type" AS ENUM('place', 'restaurant', 'stay', 'activity', 'artisan');
  CREATE TYPE "public"."enum__listings_v_version_place_sub" AS ENUM('beach', 'water', 'village', 'nature', 'heritage', 'view');
  CREATE TYPE "public"."enum__listings_v_version_restaurant_sub" AS ENUM('seafood', 'malagasy', 'street', 'cafe');
  CREATE TYPE "public"."enum__listings_v_version_stay_sub" AS ENUM('hotel', 'lodge', 'guest', 'home', 'unusual');
  CREATE TYPE "public"."enum__listings_v_version_activity_sub" AS ENUM('excursion', 'hike', 'nature', 'water', 'culture', 'guided', 'craft');
  CREATE TYPE "public"."enum__listings_v_version_artisan_sub" AS ENUM('weaving', 'paper', 'basket', 'wood');
  CREATE TYPE "public"."enum__listings_v_version_restaurant_price_range" AS ENUM('1', '2', '3');
  CREATE TYPE "public"."enum__listings_v_version_stay_currency" AS ENUM('MGA', 'EUR', 'USD');
  CREATE TYPE "public"."enum__listings_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__listings_v_published_locale" AS ENUM('fr', 'en', 'mg');
  CREATE TYPE "public"."enum_events_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_v_published_locale" AS ENUM('fr', 'en', 'mg');
  CREATE TYPE "public"."enum_partners_category" AS ENUM('institutional', 'sponsor', 'media', 'tourism');
  CREATE TYPE "public"."enum_requests_kind" AS ENUM('contact', 'booking', 'partner');
  CREATE TYPE "public"."enum_requests_status" AS ENUM('new', 'progress', 'done');
  CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor', 'contributor');
  CREATE TYPE "public"."enum_settings_social_network" AS ENUM('facebook', 'instagram', 'tiktok', 'youtube', 'linkedin');
  CREATE TYPE "public"."enum_header_nav_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum_header_nav_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum_header_nav_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum_header_mobile_nav_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum_header_mobile_nav_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum_header_mobile_nav_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TYPE "public"."enum_footer_columns_links_link_type" AS ENUM('page', 'route', 'url');
  CREATE TYPE "public"."enum_footer_columns_links_link_route" AS ENUM('home', 'news', 'map', 'explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans');
  CREATE TYPE "public"."enum_footer_columns_links_link_style" AS ENUM('primary', 'sun', 'ghost', 'soft');
  CREATE TABLE "pages_blocks_hero_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_hero_ctas_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum_pages_blocks_hero_ctas_link_route",
  	"link_url" varchar,
  	"link_style" "enum_pages_blocks_hero_ctas_link_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_hero_ctas_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_hero_quick_links_icon" DEFAULT 'arrow',
  	"link_type" "enum_pages_blocks_hero_quick_links_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum_pages_blocks_hero_quick_links_link_route",
  	"link_url" varchar,
  	"link_style" "enum_pages_blocks_hero_quick_links_link_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_hero_quick_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"size" "enum_pages_blocks_hero_size" DEFAULT 'full',
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_hero_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"subtitle" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_text_image_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_text_image_facts_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_text_image_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_text_image_links_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum_pages_blocks_text_image_links_link_route",
  	"link_url" varchar,
  	"link_style" "enum_pages_blocks_text_image_links_link_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_text_image_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_text_image_theme" DEFAULT 'light',
  	"image_id" integer,
  	"image_position" "enum_pages_blocks_text_image_image_position" DEFAULT 'left',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_text_image_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"lead" varchar,
  	"body" jsonb,
  	"highlight_word" varchar,
  	"highlight_label" varchar,
  	"highlight_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_category_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum_pages_blocks_category_grid_items_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum_pages_blocks_category_grid_items_link_route",
  	"link_url" varchar,
  	"link_style" "enum_pages_blocks_category_grid_items_link_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_category_grid_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_category_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_category_grid_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_category_grid_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_listings_aside" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_listings_aside_locales" (
  	"name" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_listings" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_listings_theme" DEFAULT 'light',
  	"listing_type" "enum_pages_blocks_listings_listing_type" DEFAULT 'place',
  	"source" "enum_pages_blocks_listings_source" DEFAULT 'featured',
  	"limit" numeric DEFAULT 6,
  	"display" "enum_pages_blocks_listings_display" DEFAULT 'grid',
  	"cta_type" "enum_pages_blocks_listings_cta_type" DEFAULT 'page',
  	"cta_page_id" integer,
  	"cta_route" "enum_pages_blocks_listings_cta_route",
  	"cta_url" varchar,
  	"cta_style" "enum_pages_blocks_listings_cta_style" DEFAULT 'primary',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_listings_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"cta_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_icon_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_icon_cards_items_icon" DEFAULT 'arrow',
  	"link_type" "enum_pages_blocks_icon_cards_items_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum_pages_blocks_icon_cards_items_link_route",
  	"link_url" varchar,
  	"link_style" "enum_pages_blocks_icon_cards_items_link_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_icon_cards_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_icon_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_icon_cards_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_icon_cards_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_featured_event_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_featured_event_rows_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_featured_event" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_featured_event_theme" DEFAULT 'light',
  	"event_id" integer,
  	"cta_type" "enum_pages_blocks_featured_event_cta_type" DEFAULT 'page',
  	"cta_page_id" integer,
  	"cta_route" "enum_pages_blocks_featured_event_cta_route",
  	"cta_url" varchar,
  	"cta_style" "enum_pages_blocks_featured_event_cta_style" DEFAULT 'primary',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_featured_event_locales" (
  	"kicker" varchar,
  	"cta_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_program" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_program_theme" DEFAULT 'light',
  	"event_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_program_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_news" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_news_theme" DEFAULT 'light',
  	"category_id" integer,
  	"limit" numeric DEFAULT 3,
  	"cta_type" "enum_pages_blocks_news_cta_type" DEFAULT 'page',
  	"cta_page_id" integer,
  	"cta_route" "enum_pages_blocks_news_cta_route",
  	"cta_url" varchar,
  	"cta_style" "enum_pages_blocks_news_cta_style" DEFAULT 'primary',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_news_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"cta_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_gallery_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_gallery_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_editorial_rows_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_editorial_rows_rows_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_editorial_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_editorial_rows_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_editorial_rows_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_guide_sections_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_guide_sections_items_icon" DEFAULT 'arrow'
  );
  
  CREATE TABLE "pages_blocks_guide_sections_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_guide_sections_checklist" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_guide_sections_checklist_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_guide_sections_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_guide_sections_links_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum_pages_blocks_guide_sections_links_link_route",
  	"link_url" varchar,
  	"link_style" "enum_pages_blocks_guide_sections_links_link_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_guide_sections_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_guide_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"icon" "enum_pages_blocks_guide_sections_icon" DEFAULT 'arrow'
  );
  
  CREATE TABLE "pages_blocks_guide_sections_locales" (
  	"title" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_guide" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_guide_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_guide_locales" (
  	"notice" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_partners_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_partners_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"empty_slot_label" varchar,
  	"cta_text" varchar,
  	"cta_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_map_types" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_pages_blocks_map_types",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_map_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_map_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_cta_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_cta_links_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum_pages_blocks_cta_links_link_route",
  	"link_url" varchar,
  	"link_style" "enum_pages_blocks_cta_links_link_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_cta_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_contact_form_theme" DEFAULT 'light',
  	"kind" "enum_pages_blocks_contact_form_kind" DEFAULT 'contact',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_form_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"success_message" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_rich_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_rich_content_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_rich_content_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_locales" (
  	"title" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"listings_id" integer,
  	"media_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_hero_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_hero_ctas_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum__pages_v_blocks_hero_ctas_link_route",
  	"link_url" varchar,
  	"link_style" "enum__pages_v_blocks_hero_ctas_link_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero_ctas_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_hero_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_hero_quick_links_icon" DEFAULT 'arrow',
  	"link_type" "enum__pages_v_blocks_hero_quick_links_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum__pages_v_blocks_hero_quick_links_link_route",
  	"link_url" varchar,
  	"link_style" "enum__pages_v_blocks_hero_quick_links_link_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero_quick_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"size" "enum__pages_v_blocks_hero_size" DEFAULT 'full',
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"subtitle" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_text_image_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text_image_facts_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_text_image_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_text_image_links_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum__pages_v_blocks_text_image_links_link_route",
  	"link_url" varchar,
  	"link_style" "enum__pages_v_blocks_text_image_links_link_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text_image_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_text_image_theme" DEFAULT 'light',
  	"image_id" integer,
  	"image_position" "enum__pages_v_blocks_text_image_image_position" DEFAULT 'left',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text_image_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"lead" varchar,
  	"body" jsonb,
  	"highlight_word" varchar,
  	"highlight_label" varchar,
  	"highlight_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_category_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum__pages_v_blocks_category_grid_items_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum__pages_v_blocks_category_grid_items_link_route",
  	"link_url" varchar,
  	"link_style" "enum__pages_v_blocks_category_grid_items_link_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_category_grid_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_category_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_category_grid_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_category_grid_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_listings_aside" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_listings_aside_locales" (
  	"name" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_listings" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_listings_theme" DEFAULT 'light',
  	"listing_type" "enum__pages_v_blocks_listings_listing_type" DEFAULT 'place',
  	"source" "enum__pages_v_blocks_listings_source" DEFAULT 'featured',
  	"limit" numeric DEFAULT 6,
  	"display" "enum__pages_v_blocks_listings_display" DEFAULT 'grid',
  	"cta_type" "enum__pages_v_blocks_listings_cta_type" DEFAULT 'page',
  	"cta_page_id" integer,
  	"cta_route" "enum__pages_v_blocks_listings_cta_route",
  	"cta_url" varchar,
  	"cta_style" "enum__pages_v_blocks_listings_cta_style" DEFAULT 'primary',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_listings_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"cta_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_icon_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_icon_cards_items_icon" DEFAULT 'arrow',
  	"link_type" "enum__pages_v_blocks_icon_cards_items_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum__pages_v_blocks_icon_cards_items_link_route",
  	"link_url" varchar,
  	"link_style" "enum__pages_v_blocks_icon_cards_items_link_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_icon_cards_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_icon_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_icon_cards_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_icon_cards_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_featured_event_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_featured_event_rows_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_featured_event" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_featured_event_theme" DEFAULT 'light',
  	"event_id" integer,
  	"cta_type" "enum__pages_v_blocks_featured_event_cta_type" DEFAULT 'page',
  	"cta_page_id" integer,
  	"cta_route" "enum__pages_v_blocks_featured_event_cta_route",
  	"cta_url" varchar,
  	"cta_style" "enum__pages_v_blocks_featured_event_cta_style" DEFAULT 'primary',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_featured_event_locales" (
  	"kicker" varchar,
  	"cta_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_program" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_program_theme" DEFAULT 'light',
  	"event_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_program_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_news" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_news_theme" DEFAULT 'light',
  	"category_id" integer,
  	"limit" numeric DEFAULT 3,
  	"cta_type" "enum__pages_v_blocks_news_cta_type" DEFAULT 'page',
  	"cta_page_id" integer,
  	"cta_route" "enum__pages_v_blocks_news_cta_route",
  	"cta_url" varchar,
  	"cta_style" "enum__pages_v_blocks_news_cta_style" DEFAULT 'primary',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_news_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"cta_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_gallery_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_editorial_rows_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_editorial_rows_rows_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_editorial_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_editorial_rows_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_editorial_rows_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_guide_sections_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_guide_sections_items_icon" DEFAULT 'arrow',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_guide_sections_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_guide_sections_checklist" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_guide_sections_checklist_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_guide_sections_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_guide_sections_links_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum__pages_v_blocks_guide_sections_links_link_route",
  	"link_url" varchar,
  	"link_style" "enum__pages_v_blocks_guide_sections_links_link_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_guide_sections_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_guide_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"icon" "enum__pages_v_blocks_guide_sections_icon" DEFAULT 'arrow',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_guide_sections_locales" (
  	"title" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_guide" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_guide_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_guide_locales" (
  	"notice" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_partners_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partners_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"empty_slot_label" varchar,
  	"cta_text" varchar,
  	"cta_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_map_types" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__pages_v_blocks_map_types",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_map_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_map_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_cta_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_cta_links_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum__pages_v_blocks_cta_links_link_route",
  	"link_url" varchar,
  	"link_style" "enum__pages_v_blocks_cta_links_link_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_contact_form_theme" DEFAULT 'light',
  	"kind" "enum__pages_v_blocks_contact_form_kind" DEFAULT 'contact',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_form_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"success_message" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_rich_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_rich_content_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_rich_content_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_meta_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pages_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_pages_v_locales" (
  	"version_title" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"listings_id" integer,
  	"media_id" integer
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"cover_id" integer,
  	"category_id" integer,
  	"published_at" timestamp(3) with time zone,
  	"author_id" integer,
  	"is_demo" boolean DEFAULT false,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "posts_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"content" jsonb,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_cover_id" integer,
  	"version_category_id" integer,
  	"version_published_at" timestamp(3) with time zone,
  	"version_author_id" integer,
  	"version_is_demo" boolean DEFAULT false,
  	"version_meta_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__posts_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_posts_v_locales" (
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_content" jsonb,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "categories_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "listings_stay_amenities" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_listings_stay_amenities",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "listings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"type" "enum_listings_type",
  	"place_sub" "enum_listings_place_sub",
  	"restaurant_sub" "enum_listings_restaurant_sub",
  	"stay_sub" "enum_listings_stay_sub",
  	"activity_sub" "enum_listings_activity_sub",
  	"artisan_sub" "enum_listings_artisan_sub",
  	"cover_id" integer,
  	"town" varchar,
  	"geo_lat" numeric,
  	"geo_lng" numeric,
  	"phone" varchar,
  	"whatsapp" varchar,
  	"email" varchar,
  	"website" varchar,
  	"facebook" varchar,
  	"restaurant_price_range" "enum_listings_restaurant_price_range",
  	"stay_rate_from" numeric,
  	"stay_currency" "enum_listings_stay_currency" DEFAULT 'MGA',
  	"stay_booking_url" varchar,
  	"activity_provider" varchar,
  	"artisan_visits" boolean,
  	"meta_image_id" integer,
  	"featured" boolean,
  	"is_demo" boolean DEFAULT false,
  	"author_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_listings_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "listings_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"description" jsonb,
  	"address" varchar,
  	"restaurant_hours" varchar,
  	"restaurant_specialties" varchar,
  	"activity_duration" varchar,
  	"activity_meeting_point" varchar,
  	"artisan_craft" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "listings_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "_listings_v_version_stay_amenities" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__listings_v_version_stay_amenities",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_listings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_type" "enum__listings_v_version_type",
  	"version_place_sub" "enum__listings_v_version_place_sub",
  	"version_restaurant_sub" "enum__listings_v_version_restaurant_sub",
  	"version_stay_sub" "enum__listings_v_version_stay_sub",
  	"version_activity_sub" "enum__listings_v_version_activity_sub",
  	"version_artisan_sub" "enum__listings_v_version_artisan_sub",
  	"version_cover_id" integer,
  	"version_town" varchar,
  	"version_geo_lat" numeric,
  	"version_geo_lng" numeric,
  	"version_phone" varchar,
  	"version_whatsapp" varchar,
  	"version_email" varchar,
  	"version_website" varchar,
  	"version_facebook" varchar,
  	"version_restaurant_price_range" "enum__listings_v_version_restaurant_price_range",
  	"version_stay_rate_from" numeric,
  	"version_stay_currency" "enum__listings_v_version_stay_currency" DEFAULT 'MGA',
  	"version_stay_booking_url" varchar,
  	"version_activity_provider" varchar,
  	"version_artisan_visits" boolean,
  	"version_meta_image_id" integer,
  	"version_featured" boolean,
  	"version_is_demo" boolean DEFAULT false,
  	"version_author_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__listings_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__listings_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_listings_v_locales" (
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_description" jsonb,
  	"version_address" varchar,
  	"version_restaurant_hours" varchar,
  	"version_restaurant_specialties" varchar,
  	"version_activity_duration" varchar,
  	"version_activity_meeting_point" varchar,
  	"version_artisan_craft" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_listings_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "events_program_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"time" varchar
  );
  
  CREATE TABLE "events_program_sessions_locales" (
  	"period" varchar,
  	"title" varchar,
  	"venue" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "events_program" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone
  );
  
  CREATE TABLE "events_program_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"start_date" timestamp(3) with time zone,
  	"end_date" timestamp(3) with time zone,
  	"is_festival" boolean,
  	"cover_id" integer,
  	"is_demo" boolean DEFAULT false,
  	"author_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_events_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "events_locales" (
  	"title" varchar,
  	"date_label" varchar,
  	"venue" varchar,
  	"excerpt" varchar,
  	"description" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "events_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"artists_id" integer
  );
  
  CREATE TABLE "_events_v_version_program_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"time" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_events_v_version_program_sessions_locales" (
  	"period" varchar,
  	"title" varchar,
  	"venue" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_events_v_version_program" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_events_v_version_program_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_events_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_start_date" timestamp(3) with time zone,
  	"version_end_date" timestamp(3) with time zone,
  	"version_is_festival" boolean,
  	"version_cover_id" integer,
  	"version_is_demo" boolean DEFAULT false,
  	"version_author_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__events_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__events_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_events_v_locales" (
  	"version_title" varchar,
  	"version_date_label" varchar,
  	"version_venue" varchar,
  	"version_excerpt" varchar,
  	"version_description" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_events_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"artists_id" integer
  );
  
  CREATE TABLE "artists" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"photo_id" integer,
  	"link" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "artists_locales" (
  	"origin" varchar,
  	"bio" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "partners" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"logo_id" integer,
  	"category" "enum_partners_category" NOT NULL,
  	"url" varchar,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"credit" varchar,
  	"consent" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumb_url" varchar,
  	"sizes_thumb_width" numeric,
  	"sizes_thumb_height" numeric,
  	"sizes_thumb_mime_type" varchar,
  	"sizes_thumb_filesize" numeric,
  	"sizes_thumb_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_hero_url" varchar,
  	"sizes_hero_width" numeric,
  	"sizes_hero_height" numeric,
  	"sizes_hero_mime_type" varchar,
  	"sizes_hero_filesize" numeric,
  	"sizes_hero_filename" varchar
  );
  
  CREATE TABLE "media_locales" (
  	"alt" varchar NOT NULL,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "requests" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum_requests_kind" NOT NULL,
  	"status" "enum_requests_status" DEFAULT 'new',
  	"listing_id" integer,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar,
  	"dates" varchar,
  	"guests" numeric,
  	"locale" varchar,
  	"message" varchar NOT NULL,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" "enum_users_role" DEFAULT 'contributor' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"categories_id" integer,
  	"listings_id" integer,
  	"events_id" integer,
  	"artists_id" integer,
  	"partners_id" integer,
  	"media_id" integer,
  	"requests_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "settings_social" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"network" "enum_settings_social_network" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_name" varchar DEFAULT 'MISEBOSEBO',
  	"french_signature" varchar DEFAULT 'Découvrez une terre de culture, de nature et de rencontres.',
  	"logo_id" integer,
  	"email" varchar,
  	"phone" varchar,
  	"whatsapp" varchar,
  	"banner_enabled" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "settings_locales" (
  	"tagline" varchar DEFAULT 'Discover Fitovinagny',
  	"secondary_tagline" varchar DEFAULT 'The Soul of Southeast Madagascar',
  	"address" varchar,
  	"banner_text" varchar DEFAULT 'Plateforme en construction — certaines fiches sont des exemples fictifs.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "header_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_header_nav_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum_header_nav_link_route",
  	"link_url" varchar,
  	"link_style" "enum_header_nav_link_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "header_nav_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "header_mobile_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"link_type" "enum_header_mobile_nav_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum_header_mobile_nav_link_route",
  	"link_url" varchar,
  	"link_style" "enum_header_mobile_nav_link_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "header_mobile_nav_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_footer_columns_links_link_type" DEFAULT 'page',
  	"link_page_id" integer,
  	"link_route" "enum_footer_columns_links_link_route",
  	"link_url" varchar,
  	"link_style" "enum_footer_columns_links_link_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "footer_columns_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "footer_columns_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_locales" (
  	"about" varchar,
  	"copyright" varchar DEFAULT '© 2026 Misebosebo. Tous droits réservés.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "ui_labels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "ui_labels_locales" (
  	"search" varchar DEFAULT 'Rechercher un lieu, un restaurant, une activité…',
  	"view_details" varchar DEFAULT 'Voir la fiche',
  	"see_all" varchar DEFAULT 'Tout voir',
  	"all" varchar DEFAULT 'Tout',
  	"results" varchar DEFAULT '{n} résultats',
  	"demo_badge" varchar DEFAULT 'Démo',
  	"directions" varchar DEFAULT 'Itinéraire',
  	"call" varchar DEFAULT 'Appeler',
  	"whatsapp" varchar DEFAULT 'WhatsApp',
  	"contact" varchar DEFAULT 'Contacter',
  	"book" varchar DEFAULT 'Demande de réservation',
  	"address" varchar DEFAULT 'Adresse',
  	"hours" varchar DEFAULT 'Horaires',
  	"price" varchar DEFAULT 'Fourchette de prix',
  	"amenities" varchar DEFAULT 'Équipements',
  	"rates" varchar DEFAULT 'Tarifs indicatifs',
  	"duration" varchar DEFAULT 'Durée',
  	"provider" varchar DEFAULT 'Prestataire',
  	"on_request" varchar DEFAULT 'Sur demande',
  	"read_more" varchar DEFAULT 'Lire la suite',
  	"news" varchar DEFAULT 'Actualités',
  	"no_results" varchar DEFAULT 'Aucun résultat.',
  	"form_name" varchar DEFAULT 'Nom complet',
  	"form_email" varchar DEFAULT 'E-mail',
  	"form_message" varchar DEFAULT 'Message',
  	"form_dates" varchar DEFAULT 'Dates du séjour',
  	"form_guests" varchar DEFAULT 'Voyageurs',
  	"form_send" varchar DEFAULT 'Envoyer',
  	"form_success" varchar DEFAULT 'Merci, votre message a bien été envoyé.',
  	"form_error" varchar DEFAULT 'Merci de vérifier les champs obligatoires.',
  	"map_link" varchar DEFAULT 'Carte',
  	"contact_title" varchar DEFAULT 'Contacter cet établissement',
  	"map_note" varchar DEFAULT 'Les points sans coordonnées vérifiées ne sont pas affichés.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_hero_ctas" ADD CONSTRAINT "pages_blocks_hero_ctas_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_ctas" ADD CONSTRAINT "pages_blocks_hero_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_ctas_locales" ADD CONSTRAINT "pages_blocks_hero_ctas_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_ctas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_quick_links" ADD CONSTRAINT "pages_blocks_hero_quick_links_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_quick_links" ADD CONSTRAINT "pages_blocks_hero_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_quick_links_locales" ADD CONSTRAINT "pages_blocks_hero_quick_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_locales" ADD CONSTRAINT "pages_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_image_facts" ADD CONSTRAINT "pages_blocks_text_image_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_image_facts_locales" ADD CONSTRAINT "pages_blocks_text_image_facts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_text_image_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_image_links" ADD CONSTRAINT "pages_blocks_text_image_links_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_image_links" ADD CONSTRAINT "pages_blocks_text_image_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_image_links_locales" ADD CONSTRAINT "pages_blocks_text_image_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_text_image_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_image" ADD CONSTRAINT "pages_blocks_text_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_image" ADD CONSTRAINT "pages_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_image_locales" ADD CONSTRAINT "pages_blocks_text_image_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_grid_items" ADD CONSTRAINT "pages_blocks_category_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_grid_items" ADD CONSTRAINT "pages_blocks_category_grid_items_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_grid_items" ADD CONSTRAINT "pages_blocks_category_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_category_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_grid_items_locales" ADD CONSTRAINT "pages_blocks_category_grid_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_category_grid_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_grid" ADD CONSTRAINT "pages_blocks_category_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_grid_locales" ADD CONSTRAINT "pages_blocks_category_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_category_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_listings_aside" ADD CONSTRAINT "pages_blocks_listings_aside_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_listings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_listings_aside_locales" ADD CONSTRAINT "pages_blocks_listings_aside_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_listings_aside"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_listings" ADD CONSTRAINT "pages_blocks_listings_cta_page_id_pages_id_fk" FOREIGN KEY ("cta_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_listings" ADD CONSTRAINT "pages_blocks_listings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_listings_locales" ADD CONSTRAINT "pages_blocks_listings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_listings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_icon_cards_items" ADD CONSTRAINT "pages_blocks_icon_cards_items_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_icon_cards_items" ADD CONSTRAINT "pages_blocks_icon_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_icon_cards_items_locales" ADD CONSTRAINT "pages_blocks_icon_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_icon_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_icon_cards" ADD CONSTRAINT "pages_blocks_icon_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_icon_cards_locales" ADD CONSTRAINT "pages_blocks_icon_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_event_rows" ADD CONSTRAINT "pages_blocks_featured_event_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_featured_event"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_event_rows_locales" ADD CONSTRAINT "pages_blocks_featured_event_rows_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_featured_event_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_event" ADD CONSTRAINT "pages_blocks_featured_event_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_event" ADD CONSTRAINT "pages_blocks_featured_event_cta_page_id_pages_id_fk" FOREIGN KEY ("cta_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_event" ADD CONSTRAINT "pages_blocks_featured_event_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_event_locales" ADD CONSTRAINT "pages_blocks_featured_event_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_featured_event"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_program" ADD CONSTRAINT "pages_blocks_program_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_program" ADD CONSTRAINT "pages_blocks_program_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_program_locales" ADD CONSTRAINT "pages_blocks_program_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_news" ADD CONSTRAINT "pages_blocks_news_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_news" ADD CONSTRAINT "pages_blocks_news_cta_page_id_pages_id_fk" FOREIGN KEY ("cta_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_news" ADD CONSTRAINT "pages_blocks_news_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_news_locales" ADD CONSTRAINT "pages_blocks_news_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery" ADD CONSTRAINT "pages_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_locales" ADD CONSTRAINT "pages_blocks_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_editorial_rows_rows" ADD CONSTRAINT "pages_blocks_editorial_rows_rows_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_editorial_rows_rows" ADD CONSTRAINT "pages_blocks_editorial_rows_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_editorial_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_editorial_rows_rows_locales" ADD CONSTRAINT "pages_blocks_editorial_rows_rows_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_editorial_rows_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_editorial_rows" ADD CONSTRAINT "pages_blocks_editorial_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_editorial_rows_locales" ADD CONSTRAINT "pages_blocks_editorial_rows_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_editorial_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_guide_sections_items" ADD CONSTRAINT "pages_blocks_guide_sections_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_guide_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_guide_sections_items_locales" ADD CONSTRAINT "pages_blocks_guide_sections_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_guide_sections_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_guide_sections_checklist" ADD CONSTRAINT "pages_blocks_guide_sections_checklist_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_guide_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_guide_sections_checklist_locales" ADD CONSTRAINT "pages_blocks_guide_sections_checklist_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_guide_sections_checklist"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_guide_sections_links" ADD CONSTRAINT "pages_blocks_guide_sections_links_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_guide_sections_links" ADD CONSTRAINT "pages_blocks_guide_sections_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_guide_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_guide_sections_links_locales" ADD CONSTRAINT "pages_blocks_guide_sections_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_guide_sections_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_guide_sections" ADD CONSTRAINT "pages_blocks_guide_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_guide"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_guide_sections_locales" ADD CONSTRAINT "pages_blocks_guide_sections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_guide_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_guide" ADD CONSTRAINT "pages_blocks_guide_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_guide_locales" ADD CONSTRAINT "pages_blocks_guide_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_guide"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partners" ADD CONSTRAINT "pages_blocks_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partners_locales" ADD CONSTRAINT "pages_blocks_partners_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_map_types" ADD CONSTRAINT "pages_blocks_map_types_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_map"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_map" ADD CONSTRAINT "pages_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_map_locales" ADD CONSTRAINT "pages_blocks_map_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_map"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_links" ADD CONSTRAINT "pages_blocks_cta_links_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_links" ADD CONSTRAINT "pages_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_links_locales" ADD CONSTRAINT "pages_blocks_cta_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_locales" ADD CONSTRAINT "pages_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_form" ADD CONSTRAINT "pages_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_form_locales" ADD CONSTRAINT "pages_blocks_contact_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_content" ADD CONSTRAINT "pages_blocks_rich_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_content_locales" ADD CONSTRAINT "pages_blocks_rich_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_rich_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_listings_fk" FOREIGN KEY ("listings_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_ctas" ADD CONSTRAINT "_pages_v_blocks_hero_ctas_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_ctas" ADD CONSTRAINT "_pages_v_blocks_hero_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_ctas_locales" ADD CONSTRAINT "_pages_v_blocks_hero_ctas_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero_ctas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_quick_links" ADD CONSTRAINT "_pages_v_blocks_hero_quick_links_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_quick_links" ADD CONSTRAINT "_pages_v_blocks_hero_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_quick_links_locales" ADD CONSTRAINT "_pages_v_blocks_hero_quick_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_locales" ADD CONSTRAINT "_pages_v_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_image_facts" ADD CONSTRAINT "_pages_v_blocks_text_image_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_image_facts_locales" ADD CONSTRAINT "_pages_v_blocks_text_image_facts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_text_image_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_image_links" ADD CONSTRAINT "_pages_v_blocks_text_image_links_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_image_links" ADD CONSTRAINT "_pages_v_blocks_text_image_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_image_links_locales" ADD CONSTRAINT "_pages_v_blocks_text_image_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_text_image_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_image" ADD CONSTRAINT "_pages_v_blocks_text_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_image" ADD CONSTRAINT "_pages_v_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_image_locales" ADD CONSTRAINT "_pages_v_blocks_text_image_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_category_grid_items" ADD CONSTRAINT "_pages_v_blocks_category_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_category_grid_items" ADD CONSTRAINT "_pages_v_blocks_category_grid_items_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_category_grid_items" ADD CONSTRAINT "_pages_v_blocks_category_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_category_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_category_grid_items_locales" ADD CONSTRAINT "_pages_v_blocks_category_grid_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_category_grid_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_category_grid" ADD CONSTRAINT "_pages_v_blocks_category_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_category_grid_locales" ADD CONSTRAINT "_pages_v_blocks_category_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_category_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_listings_aside" ADD CONSTRAINT "_pages_v_blocks_listings_aside_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_listings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_listings_aside_locales" ADD CONSTRAINT "_pages_v_blocks_listings_aside_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_listings_aside"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_listings" ADD CONSTRAINT "_pages_v_blocks_listings_cta_page_id_pages_id_fk" FOREIGN KEY ("cta_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_listings" ADD CONSTRAINT "_pages_v_blocks_listings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_listings_locales" ADD CONSTRAINT "_pages_v_blocks_listings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_listings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_icon_cards_items" ADD CONSTRAINT "_pages_v_blocks_icon_cards_items_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_icon_cards_items" ADD CONSTRAINT "_pages_v_blocks_icon_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_icon_cards_items_locales" ADD CONSTRAINT "_pages_v_blocks_icon_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_icon_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_icon_cards" ADD CONSTRAINT "_pages_v_blocks_icon_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_icon_cards_locales" ADD CONSTRAINT "_pages_v_blocks_icon_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_event_rows" ADD CONSTRAINT "_pages_v_blocks_featured_event_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_featured_event"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_event_rows_locales" ADD CONSTRAINT "_pages_v_blocks_featured_event_rows_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_featured_event_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_event" ADD CONSTRAINT "_pages_v_blocks_featured_event_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_event" ADD CONSTRAINT "_pages_v_blocks_featured_event_cta_page_id_pages_id_fk" FOREIGN KEY ("cta_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_event" ADD CONSTRAINT "_pages_v_blocks_featured_event_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_event_locales" ADD CONSTRAINT "_pages_v_blocks_featured_event_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_featured_event"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_program" ADD CONSTRAINT "_pages_v_blocks_program_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_program" ADD CONSTRAINT "_pages_v_blocks_program_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_program_locales" ADD CONSTRAINT "_pages_v_blocks_program_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_news" ADD CONSTRAINT "_pages_v_blocks_news_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_news" ADD CONSTRAINT "_pages_v_blocks_news_cta_page_id_pages_id_fk" FOREIGN KEY ("cta_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_news" ADD CONSTRAINT "_pages_v_blocks_news_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_news_locales" ADD CONSTRAINT "_pages_v_blocks_news_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery" ADD CONSTRAINT "_pages_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_locales" ADD CONSTRAINT "_pages_v_blocks_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_editorial_rows_rows" ADD CONSTRAINT "_pages_v_blocks_editorial_rows_rows_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_editorial_rows_rows" ADD CONSTRAINT "_pages_v_blocks_editorial_rows_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_editorial_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_editorial_rows_rows_locales" ADD CONSTRAINT "_pages_v_blocks_editorial_rows_rows_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_editorial_rows_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_editorial_rows" ADD CONSTRAINT "_pages_v_blocks_editorial_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_editorial_rows_locales" ADD CONSTRAINT "_pages_v_blocks_editorial_rows_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_editorial_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_guide_sections_items" ADD CONSTRAINT "_pages_v_blocks_guide_sections_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_guide_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_guide_sections_items_locales" ADD CONSTRAINT "_pages_v_blocks_guide_sections_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_guide_sections_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_guide_sections_checklist" ADD CONSTRAINT "_pages_v_blocks_guide_sections_checklist_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_guide_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_guide_sections_checklist_locales" ADD CONSTRAINT "_pages_v_blocks_guide_sections_checklist_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_guide_sections_checklist"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_guide_sections_links" ADD CONSTRAINT "_pages_v_blocks_guide_sections_links_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_guide_sections_links" ADD CONSTRAINT "_pages_v_blocks_guide_sections_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_guide_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_guide_sections_links_locales" ADD CONSTRAINT "_pages_v_blocks_guide_sections_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_guide_sections_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_guide_sections" ADD CONSTRAINT "_pages_v_blocks_guide_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_guide"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_guide_sections_locales" ADD CONSTRAINT "_pages_v_blocks_guide_sections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_guide_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_guide" ADD CONSTRAINT "_pages_v_blocks_guide_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_guide_locales" ADD CONSTRAINT "_pages_v_blocks_guide_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_guide"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partners" ADD CONSTRAINT "_pages_v_blocks_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partners_locales" ADD CONSTRAINT "_pages_v_blocks_partners_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_map_types" ADD CONSTRAINT "_pages_v_blocks_map_types_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_map"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_map" ADD CONSTRAINT "_pages_v_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_map_locales" ADD CONSTRAINT "_pages_v_blocks_map_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_map"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_links" ADD CONSTRAINT "_pages_v_blocks_cta_links_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_links" ADD CONSTRAINT "_pages_v_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_links_locales" ADD CONSTRAINT "_pages_v_blocks_cta_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta" ADD CONSTRAINT "_pages_v_blocks_cta_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta" ADD CONSTRAINT "_pages_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_locales" ADD CONSTRAINT "_pages_v_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD CONSTRAINT "_pages_v_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_form_locales" ADD CONSTRAINT "_pages_v_blocks_contact_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_content" ADD CONSTRAINT "_pages_v_blocks_rich_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_content_locales" ADD CONSTRAINT "_pages_v_blocks_rich_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_rich_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_listings_fk" FOREIGN KEY ("listings_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_category_id_categories_id_fk" FOREIGN KEY ("version_category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_author_id_users_id_fk" FOREIGN KEY ("version_author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories_locales" ADD CONSTRAINT "categories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "listings_stay_amenities" ADD CONSTRAINT "listings_stay_amenities_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "listings" ADD CONSTRAINT "listings_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "listings" ADD CONSTRAINT "listings_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "listings" ADD CONSTRAINT "listings_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "listings_locales" ADD CONSTRAINT "listings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "listings_rels" ADD CONSTRAINT "listings_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "listings_rels" ADD CONSTRAINT "listings_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_listings_v_version_stay_amenities" ADD CONSTRAINT "_listings_v_version_stay_amenities_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_listings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_listings_v" ADD CONSTRAINT "_listings_v_parent_id_listings_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."listings"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_listings_v" ADD CONSTRAINT "_listings_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_listings_v" ADD CONSTRAINT "_listings_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_listings_v" ADD CONSTRAINT "_listings_v_version_author_id_users_id_fk" FOREIGN KEY ("version_author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_listings_v_locales" ADD CONSTRAINT "_listings_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_listings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_listings_v_rels" ADD CONSTRAINT "_listings_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_listings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_listings_v_rels" ADD CONSTRAINT "_listings_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_program_sessions" ADD CONSTRAINT "events_program_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_program_sessions_locales" ADD CONSTRAINT "events_program_sessions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events_program_sessions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_program" ADD CONSTRAINT "events_program_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_program_locales" ADD CONSTRAINT "events_program_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events_locales" ADD CONSTRAINT "events_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_rels" ADD CONSTRAINT "events_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_rels" ADD CONSTRAINT "events_rels_artists_fk" FOREIGN KEY ("artists_id") REFERENCES "public"."artists"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_program_sessions" ADD CONSTRAINT "_events_v_version_program_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v_version_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_program_sessions_locales" ADD CONSTRAINT "_events_v_version_program_sessions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v_version_program_sessions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_program" ADD CONSTRAINT "_events_v_version_program_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_program_locales" ADD CONSTRAINT "_events_v_version_program_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v_version_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_parent_id_events_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_author_id_users_id_fk" FOREIGN KEY ("version_author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v_locales" ADD CONSTRAINT "_events_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_rels" ADD CONSTRAINT "_events_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_rels" ADD CONSTRAINT "_events_v_rels_artists_fk" FOREIGN KEY ("artists_id") REFERENCES "public"."artists"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "artists" ADD CONSTRAINT "artists_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "artists_locales" ADD CONSTRAINT "artists_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."artists"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "partners" ADD CONSTRAINT "partners_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "requests" ADD CONSTRAINT "requests_listing_id_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."listings"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_listings_fk" FOREIGN KEY ("listings_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_artists_fk" FOREIGN KEY ("artists_id") REFERENCES "public"."artists"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_requests_fk" FOREIGN KEY ("requests_id") REFERENCES "public"."requests"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_social" ADD CONSTRAINT "settings_social_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings_locales" ADD CONSTRAINT "settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav" ADD CONSTRAINT "header_nav_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_nav" ADD CONSTRAINT "header_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_locales" ADD CONSTRAINT "header_nav_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_mobile_nav" ADD CONSTRAINT "header_mobile_nav_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_mobile_nav" ADD CONSTRAINT "header_mobile_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_mobile_nav_locales" ADD CONSTRAINT "header_mobile_nav_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_mobile_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links" ADD CONSTRAINT "footer_columns_links_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_columns_links" ADD CONSTRAINT "footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links_locales" ADD CONSTRAINT "footer_columns_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns" ADD CONSTRAINT "footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_locales" ADD CONSTRAINT "footer_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_locales" ADD CONSTRAINT "footer_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ui_labels_locales" ADD CONSTRAINT "ui_labels_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ui_labels"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_ctas_order_idx" ON "pages_blocks_hero_ctas" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_ctas_parent_id_idx" ON "pages_blocks_hero_ctas" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_ctas_link_link_page_idx" ON "pages_blocks_hero_ctas" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_ctas_locales_locale_parent_id_unique" ON "pages_blocks_hero_ctas_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_ctas_locales_parent_id_idx" ON "pages_blocks_hero_ctas_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_quick_links_order_idx" ON "pages_blocks_hero_quick_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_quick_links_parent_id_idx" ON "pages_blocks_hero_quick_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_quick_links_link_link_page_idx" ON "pages_blocks_hero_quick_links" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_quick_links_locales_locale_parent_id_uniqu" ON "pages_blocks_hero_quick_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_quick_links_locales_parent_id_idx" ON "pages_blocks_hero_quick_links_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_image_idx" ON "pages_blocks_hero" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_locales_locale_parent_id_unique" ON "pages_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_locales_parent_id_idx" ON "pages_blocks_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_image_facts_order_idx" ON "pages_blocks_text_image_facts" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_image_facts_parent_id_idx" ON "pages_blocks_text_image_facts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_text_image_facts_locales_locale_parent_id_uniqu" ON "pages_blocks_text_image_facts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_text_image_facts_locales_parent_id_idx" ON "pages_blocks_text_image_facts_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_image_links_order_idx" ON "pages_blocks_text_image_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_image_links_parent_id_idx" ON "pages_blocks_text_image_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_image_links_link_link_page_idx" ON "pages_blocks_text_image_links" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "pages_blocks_text_image_links_locales_locale_parent_id_uniqu" ON "pages_blocks_text_image_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_text_image_links_locales_parent_id_idx" ON "pages_blocks_text_image_links_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_image_order_idx" ON "pages_blocks_text_image" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_image_parent_id_idx" ON "pages_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_image_path_idx" ON "pages_blocks_text_image" USING btree ("_path");
  CREATE INDEX "pages_blocks_text_image_image_idx" ON "pages_blocks_text_image" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_text_image_locales_locale_parent_id_unique" ON "pages_blocks_text_image_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_text_image_locales_parent_id_idx" ON "pages_blocks_text_image_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_category_grid_items_order_idx" ON "pages_blocks_category_grid_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_category_grid_items_parent_id_idx" ON "pages_blocks_category_grid_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_category_grid_items_image_idx" ON "pages_blocks_category_grid_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_category_grid_items_link_link_page_idx" ON "pages_blocks_category_grid_items" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "pages_blocks_category_grid_items_locales_locale_parent_id_un" ON "pages_blocks_category_grid_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_category_grid_items_locales_parent_id_idx" ON "pages_blocks_category_grid_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_category_grid_order_idx" ON "pages_blocks_category_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_category_grid_parent_id_idx" ON "pages_blocks_category_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_category_grid_path_idx" ON "pages_blocks_category_grid" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_category_grid_locales_locale_parent_id_unique" ON "pages_blocks_category_grid_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_category_grid_locales_parent_id_idx" ON "pages_blocks_category_grid_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_listings_aside_order_idx" ON "pages_blocks_listings_aside" USING btree ("_order");
  CREATE INDEX "pages_blocks_listings_aside_parent_id_idx" ON "pages_blocks_listings_aside" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_listings_aside_locales_locale_parent_id_unique" ON "pages_blocks_listings_aside_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_listings_aside_locales_parent_id_idx" ON "pages_blocks_listings_aside_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_listings_order_idx" ON "pages_blocks_listings" USING btree ("_order");
  CREATE INDEX "pages_blocks_listings_parent_id_idx" ON "pages_blocks_listings" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_listings_path_idx" ON "pages_blocks_listings" USING btree ("_path");
  CREATE INDEX "pages_blocks_listings_cta_cta_page_idx" ON "pages_blocks_listings" USING btree ("cta_page_id");
  CREATE UNIQUE INDEX "pages_blocks_listings_locales_locale_parent_id_unique" ON "pages_blocks_listings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_listings_locales_parent_id_idx" ON "pages_blocks_listings_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_icon_cards_items_order_idx" ON "pages_blocks_icon_cards_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_icon_cards_items_parent_id_idx" ON "pages_blocks_icon_cards_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_icon_cards_items_link_link_page_idx" ON "pages_blocks_icon_cards_items" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "pages_blocks_icon_cards_items_locales_locale_parent_id_uniqu" ON "pages_blocks_icon_cards_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_icon_cards_items_locales_parent_id_idx" ON "pages_blocks_icon_cards_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_icon_cards_order_idx" ON "pages_blocks_icon_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_icon_cards_parent_id_idx" ON "pages_blocks_icon_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_icon_cards_path_idx" ON "pages_blocks_icon_cards" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_icon_cards_locales_locale_parent_id_unique" ON "pages_blocks_icon_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_icon_cards_locales_parent_id_idx" ON "pages_blocks_icon_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_featured_event_rows_order_idx" ON "pages_blocks_featured_event_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_featured_event_rows_parent_id_idx" ON "pages_blocks_featured_event_rows" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_featured_event_rows_locales_locale_parent_id_un" ON "pages_blocks_featured_event_rows_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_featured_event_rows_locales_parent_id_idx" ON "pages_blocks_featured_event_rows_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_featured_event_order_idx" ON "pages_blocks_featured_event" USING btree ("_order");
  CREATE INDEX "pages_blocks_featured_event_parent_id_idx" ON "pages_blocks_featured_event" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_featured_event_path_idx" ON "pages_blocks_featured_event" USING btree ("_path");
  CREATE INDEX "pages_blocks_featured_event_event_idx" ON "pages_blocks_featured_event" USING btree ("event_id");
  CREATE INDEX "pages_blocks_featured_event_cta_cta_page_idx" ON "pages_blocks_featured_event" USING btree ("cta_page_id");
  CREATE UNIQUE INDEX "pages_blocks_featured_event_locales_locale_parent_id_unique" ON "pages_blocks_featured_event_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_featured_event_locales_parent_id_idx" ON "pages_blocks_featured_event_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_program_order_idx" ON "pages_blocks_program" USING btree ("_order");
  CREATE INDEX "pages_blocks_program_parent_id_idx" ON "pages_blocks_program" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_program_path_idx" ON "pages_blocks_program" USING btree ("_path");
  CREATE INDEX "pages_blocks_program_event_idx" ON "pages_blocks_program" USING btree ("event_id");
  CREATE UNIQUE INDEX "pages_blocks_program_locales_locale_parent_id_unique" ON "pages_blocks_program_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_program_locales_parent_id_idx" ON "pages_blocks_program_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_news_order_idx" ON "pages_blocks_news" USING btree ("_order");
  CREATE INDEX "pages_blocks_news_parent_id_idx" ON "pages_blocks_news" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_news_path_idx" ON "pages_blocks_news" USING btree ("_path");
  CREATE INDEX "pages_blocks_news_category_idx" ON "pages_blocks_news" USING btree ("category_id");
  CREATE INDEX "pages_blocks_news_cta_cta_page_idx" ON "pages_blocks_news" USING btree ("cta_page_id");
  CREATE UNIQUE INDEX "pages_blocks_news_locales_locale_parent_id_unique" ON "pages_blocks_news_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_news_locales_parent_id_idx" ON "pages_blocks_news_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_order_idx" ON "pages_blocks_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_parent_id_idx" ON "pages_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_path_idx" ON "pages_blocks_gallery" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_gallery_locales_locale_parent_id_unique" ON "pages_blocks_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_gallery_locales_parent_id_idx" ON "pages_blocks_gallery_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_editorial_rows_rows_order_idx" ON "pages_blocks_editorial_rows_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_editorial_rows_rows_parent_id_idx" ON "pages_blocks_editorial_rows_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_editorial_rows_rows_image_idx" ON "pages_blocks_editorial_rows_rows" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_editorial_rows_rows_locales_locale_parent_id_un" ON "pages_blocks_editorial_rows_rows_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_editorial_rows_rows_locales_parent_id_idx" ON "pages_blocks_editorial_rows_rows_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_editorial_rows_order_idx" ON "pages_blocks_editorial_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_editorial_rows_parent_id_idx" ON "pages_blocks_editorial_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_editorial_rows_path_idx" ON "pages_blocks_editorial_rows" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_editorial_rows_locales_locale_parent_id_unique" ON "pages_blocks_editorial_rows_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_editorial_rows_locales_parent_id_idx" ON "pages_blocks_editorial_rows_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_guide_sections_items_order_idx" ON "pages_blocks_guide_sections_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_guide_sections_items_parent_id_idx" ON "pages_blocks_guide_sections_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_guide_sections_items_locales_locale_parent_id_u" ON "pages_blocks_guide_sections_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_guide_sections_items_locales_parent_id_idx" ON "pages_blocks_guide_sections_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_guide_sections_checklist_order_idx" ON "pages_blocks_guide_sections_checklist" USING btree ("_order");
  CREATE INDEX "pages_blocks_guide_sections_checklist_parent_id_idx" ON "pages_blocks_guide_sections_checklist" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_guide_sections_checklist_locales_locale_parent_" ON "pages_blocks_guide_sections_checklist_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_guide_sections_checklist_locales_parent_id_idx" ON "pages_blocks_guide_sections_checklist_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_guide_sections_links_order_idx" ON "pages_blocks_guide_sections_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_guide_sections_links_parent_id_idx" ON "pages_blocks_guide_sections_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_guide_sections_links_link_link_page_idx" ON "pages_blocks_guide_sections_links" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "pages_blocks_guide_sections_links_locales_locale_parent_id_u" ON "pages_blocks_guide_sections_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_guide_sections_links_locales_parent_id_idx" ON "pages_blocks_guide_sections_links_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_guide_sections_order_idx" ON "pages_blocks_guide_sections" USING btree ("_order");
  CREATE INDEX "pages_blocks_guide_sections_parent_id_idx" ON "pages_blocks_guide_sections" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_guide_sections_locales_locale_parent_id_unique" ON "pages_blocks_guide_sections_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_guide_sections_locales_parent_id_idx" ON "pages_blocks_guide_sections_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_guide_order_idx" ON "pages_blocks_guide" USING btree ("_order");
  CREATE INDEX "pages_blocks_guide_parent_id_idx" ON "pages_blocks_guide" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_guide_path_idx" ON "pages_blocks_guide" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_guide_locales_locale_parent_id_unique" ON "pages_blocks_guide_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_guide_locales_parent_id_idx" ON "pages_blocks_guide_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partners_order_idx" ON "pages_blocks_partners" USING btree ("_order");
  CREATE INDEX "pages_blocks_partners_parent_id_idx" ON "pages_blocks_partners" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partners_path_idx" ON "pages_blocks_partners" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_partners_locales_locale_parent_id_unique" ON "pages_blocks_partners_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_partners_locales_parent_id_idx" ON "pages_blocks_partners_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_map_types_order_idx" ON "pages_blocks_map_types" USING btree ("order");
  CREATE INDEX "pages_blocks_map_types_parent_idx" ON "pages_blocks_map_types" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_map_order_idx" ON "pages_blocks_map" USING btree ("_order");
  CREATE INDEX "pages_blocks_map_parent_id_idx" ON "pages_blocks_map" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_map_path_idx" ON "pages_blocks_map" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_map_locales_locale_parent_id_unique" ON "pages_blocks_map_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_map_locales_parent_id_idx" ON "pages_blocks_map_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_links_order_idx" ON "pages_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_links_parent_id_idx" ON "pages_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_links_link_link_page_idx" ON "pages_blocks_cta_links" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "pages_blocks_cta_links_locales_locale_parent_id_unique" ON "pages_blocks_cta_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_cta_links_locales_parent_id_idx" ON "pages_blocks_cta_links_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_order_idx" ON "pages_blocks_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_parent_id_idx" ON "pages_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_path_idx" ON "pages_blocks_cta" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_image_idx" ON "pages_blocks_cta" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_cta_locales_locale_parent_id_unique" ON "pages_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_cta_locales_parent_id_idx" ON "pages_blocks_cta_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_form_order_idx" ON "pages_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_form_parent_id_idx" ON "pages_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_form_path_idx" ON "pages_blocks_contact_form" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_contact_form_locales_locale_parent_id_unique" ON "pages_blocks_contact_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_contact_form_locales_parent_id_idx" ON "pages_blocks_contact_form_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_content_order_idx" ON "pages_blocks_rich_content" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_content_parent_id_idx" ON "pages_blocks_rich_content" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_content_path_idx" ON "pages_blocks_rich_content" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_rich_content_locales_locale_parent_id_unique" ON "pages_blocks_rich_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_rich_content_locales_parent_id_idx" ON "pages_blocks_rich_content_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages" USING btree ("meta_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "pages_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_listings_id_idx" ON "pages_rels" USING btree ("listings_id");
  CREATE INDEX "pages_rels_media_id_idx" ON "pages_rels" USING btree ("media_id");
  CREATE INDEX "_pages_v_blocks_hero_ctas_order_idx" ON "_pages_v_blocks_hero_ctas" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_ctas_parent_id_idx" ON "_pages_v_blocks_hero_ctas" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_ctas_link_link_page_idx" ON "_pages_v_blocks_hero_ctas" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_ctas_locales_locale_parent_id_unique" ON "_pages_v_blocks_hero_ctas_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_ctas_locales_parent_id_idx" ON "_pages_v_blocks_hero_ctas_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_quick_links_order_idx" ON "_pages_v_blocks_hero_quick_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_quick_links_parent_id_idx" ON "_pages_v_blocks_hero_quick_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_quick_links_link_link_page_idx" ON "_pages_v_blocks_hero_quick_links" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_quick_links_locales_locale_parent_id_un" ON "_pages_v_blocks_hero_quick_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_quick_links_locales_parent_id_idx" ON "_pages_v_blocks_hero_quick_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_image_idx" ON "_pages_v_blocks_hero" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_locales_locale_parent_id_unique" ON "_pages_v_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_locales_parent_id_idx" ON "_pages_v_blocks_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_facts_order_idx" ON "_pages_v_blocks_text_image_facts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_image_facts_parent_id_idx" ON "_pages_v_blocks_text_image_facts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_text_image_facts_locales_locale_parent_id_un" ON "_pages_v_blocks_text_image_facts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_facts_locales_parent_id_idx" ON "_pages_v_blocks_text_image_facts_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_links_order_idx" ON "_pages_v_blocks_text_image_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_image_links_parent_id_idx" ON "_pages_v_blocks_text_image_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_links_link_link_page_idx" ON "_pages_v_blocks_text_image_links" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_text_image_links_locales_locale_parent_id_un" ON "_pages_v_blocks_text_image_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_links_locales_parent_id_idx" ON "_pages_v_blocks_text_image_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_order_idx" ON "_pages_v_blocks_text_image" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_image_parent_id_idx" ON "_pages_v_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_path_idx" ON "_pages_v_blocks_text_image" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_text_image_image_idx" ON "_pages_v_blocks_text_image" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_text_image_locales_locale_parent_id_unique" ON "_pages_v_blocks_text_image_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_locales_parent_id_idx" ON "_pages_v_blocks_text_image_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_category_grid_items_order_idx" ON "_pages_v_blocks_category_grid_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_category_grid_items_parent_id_idx" ON "_pages_v_blocks_category_grid_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_category_grid_items_image_idx" ON "_pages_v_blocks_category_grid_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_category_grid_items_link_link_page_idx" ON "_pages_v_blocks_category_grid_items" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_category_grid_items_locales_locale_parent_id" ON "_pages_v_blocks_category_grid_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_category_grid_items_locales_parent_id_idx" ON "_pages_v_blocks_category_grid_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_category_grid_order_idx" ON "_pages_v_blocks_category_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_category_grid_parent_id_idx" ON "_pages_v_blocks_category_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_category_grid_path_idx" ON "_pages_v_blocks_category_grid" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_category_grid_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_category_grid_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_category_grid_locales_parent_id_idx" ON "_pages_v_blocks_category_grid_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_listings_aside_order_idx" ON "_pages_v_blocks_listings_aside" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_listings_aside_parent_id_idx" ON "_pages_v_blocks_listings_aside" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_listings_aside_locales_locale_parent_id_uniq" ON "_pages_v_blocks_listings_aside_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_listings_aside_locales_parent_id_idx" ON "_pages_v_blocks_listings_aside_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_listings_order_idx" ON "_pages_v_blocks_listings" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_listings_parent_id_idx" ON "_pages_v_blocks_listings" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_listings_path_idx" ON "_pages_v_blocks_listings" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_listings_cta_cta_page_idx" ON "_pages_v_blocks_listings" USING btree ("cta_page_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_listings_locales_locale_parent_id_unique" ON "_pages_v_blocks_listings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_listings_locales_parent_id_idx" ON "_pages_v_blocks_listings_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_cards_items_order_idx" ON "_pages_v_blocks_icon_cards_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_icon_cards_items_parent_id_idx" ON "_pages_v_blocks_icon_cards_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_cards_items_link_link_page_idx" ON "_pages_v_blocks_icon_cards_items" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_icon_cards_items_locales_locale_parent_id_un" ON "_pages_v_blocks_icon_cards_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_cards_items_locales_parent_id_idx" ON "_pages_v_blocks_icon_cards_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_cards_order_idx" ON "_pages_v_blocks_icon_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_icon_cards_parent_id_idx" ON "_pages_v_blocks_icon_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_cards_path_idx" ON "_pages_v_blocks_icon_cards" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_icon_cards_locales_locale_parent_id_unique" ON "_pages_v_blocks_icon_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_cards_locales_parent_id_idx" ON "_pages_v_blocks_icon_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_event_rows_order_idx" ON "_pages_v_blocks_featured_event_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_featured_event_rows_parent_id_idx" ON "_pages_v_blocks_featured_event_rows" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_featured_event_rows_locales_locale_parent_id" ON "_pages_v_blocks_featured_event_rows_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_event_rows_locales_parent_id_idx" ON "_pages_v_blocks_featured_event_rows_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_event_order_idx" ON "_pages_v_blocks_featured_event" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_featured_event_parent_id_idx" ON "_pages_v_blocks_featured_event" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_event_path_idx" ON "_pages_v_blocks_featured_event" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_featured_event_event_idx" ON "_pages_v_blocks_featured_event" USING btree ("event_id");
  CREATE INDEX "_pages_v_blocks_featured_event_cta_cta_page_idx" ON "_pages_v_blocks_featured_event" USING btree ("cta_page_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_featured_event_locales_locale_parent_id_uniq" ON "_pages_v_blocks_featured_event_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_event_locales_parent_id_idx" ON "_pages_v_blocks_featured_event_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_program_order_idx" ON "_pages_v_blocks_program" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_program_parent_id_idx" ON "_pages_v_blocks_program" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_program_path_idx" ON "_pages_v_blocks_program" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_program_event_idx" ON "_pages_v_blocks_program" USING btree ("event_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_program_locales_locale_parent_id_unique" ON "_pages_v_blocks_program_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_program_locales_parent_id_idx" ON "_pages_v_blocks_program_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_news_order_idx" ON "_pages_v_blocks_news" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_news_parent_id_idx" ON "_pages_v_blocks_news" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_news_path_idx" ON "_pages_v_blocks_news" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_news_category_idx" ON "_pages_v_blocks_news" USING btree ("category_id");
  CREATE INDEX "_pages_v_blocks_news_cta_cta_page_idx" ON "_pages_v_blocks_news" USING btree ("cta_page_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_news_locales_locale_parent_id_unique" ON "_pages_v_blocks_news_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_news_locales_parent_id_idx" ON "_pages_v_blocks_news_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_order_idx" ON "_pages_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_parent_id_idx" ON "_pages_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_path_idx" ON "_pages_v_blocks_gallery" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_gallery_locales_locale_parent_id_unique" ON "_pages_v_blocks_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_locales_parent_id_idx" ON "_pages_v_blocks_gallery_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_editorial_rows_rows_order_idx" ON "_pages_v_blocks_editorial_rows_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_editorial_rows_rows_parent_id_idx" ON "_pages_v_blocks_editorial_rows_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_editorial_rows_rows_image_idx" ON "_pages_v_blocks_editorial_rows_rows" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_editorial_rows_rows_locales_locale_parent_id" ON "_pages_v_blocks_editorial_rows_rows_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_editorial_rows_rows_locales_parent_id_idx" ON "_pages_v_blocks_editorial_rows_rows_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_editorial_rows_order_idx" ON "_pages_v_blocks_editorial_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_editorial_rows_parent_id_idx" ON "_pages_v_blocks_editorial_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_editorial_rows_path_idx" ON "_pages_v_blocks_editorial_rows" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_editorial_rows_locales_locale_parent_id_uniq" ON "_pages_v_blocks_editorial_rows_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_editorial_rows_locales_parent_id_idx" ON "_pages_v_blocks_editorial_rows_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_guide_sections_items_order_idx" ON "_pages_v_blocks_guide_sections_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_guide_sections_items_parent_id_idx" ON "_pages_v_blocks_guide_sections_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_guide_sections_items_locales_locale_parent_i" ON "_pages_v_blocks_guide_sections_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_guide_sections_items_locales_parent_id_idx" ON "_pages_v_blocks_guide_sections_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_guide_sections_checklist_order_idx" ON "_pages_v_blocks_guide_sections_checklist" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_guide_sections_checklist_parent_id_idx" ON "_pages_v_blocks_guide_sections_checklist" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_guide_sections_checklist_locales_locale_pare" ON "_pages_v_blocks_guide_sections_checklist_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_guide_sections_checklist_locales_parent__idx" ON "_pages_v_blocks_guide_sections_checklist_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_guide_sections_links_order_idx" ON "_pages_v_blocks_guide_sections_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_guide_sections_links_parent_id_idx" ON "_pages_v_blocks_guide_sections_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_guide_sections_links_link_link_page_idx" ON "_pages_v_blocks_guide_sections_links" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_guide_sections_links_locales_locale_parent_i" ON "_pages_v_blocks_guide_sections_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_guide_sections_links_locales_parent_id_idx" ON "_pages_v_blocks_guide_sections_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_guide_sections_order_idx" ON "_pages_v_blocks_guide_sections" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_guide_sections_parent_id_idx" ON "_pages_v_blocks_guide_sections" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_guide_sections_locales_locale_parent_id_uniq" ON "_pages_v_blocks_guide_sections_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_guide_sections_locales_parent_id_idx" ON "_pages_v_blocks_guide_sections_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_guide_order_idx" ON "_pages_v_blocks_guide" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_guide_parent_id_idx" ON "_pages_v_blocks_guide" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_guide_path_idx" ON "_pages_v_blocks_guide" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_guide_locales_locale_parent_id_unique" ON "_pages_v_blocks_guide_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_guide_locales_parent_id_idx" ON "_pages_v_blocks_guide_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partners_order_idx" ON "_pages_v_blocks_partners" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partners_parent_id_idx" ON "_pages_v_blocks_partners" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partners_path_idx" ON "_pages_v_blocks_partners" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_partners_locales_locale_parent_id_unique" ON "_pages_v_blocks_partners_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_partners_locales_parent_id_idx" ON "_pages_v_blocks_partners_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_map_types_order_idx" ON "_pages_v_blocks_map_types" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_map_types_parent_idx" ON "_pages_v_blocks_map_types" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_map_order_idx" ON "_pages_v_blocks_map" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_map_parent_id_idx" ON "_pages_v_blocks_map" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_map_path_idx" ON "_pages_v_blocks_map" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_map_locales_locale_parent_id_unique" ON "_pages_v_blocks_map_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_map_locales_parent_id_idx" ON "_pages_v_blocks_map_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_links_order_idx" ON "_pages_v_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_links_parent_id_idx" ON "_pages_v_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_links_link_link_page_idx" ON "_pages_v_blocks_cta_links" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_cta_links_locales_locale_parent_id_unique" ON "_pages_v_blocks_cta_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_links_locales_parent_id_idx" ON "_pages_v_blocks_cta_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_order_idx" ON "_pages_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_parent_id_idx" ON "_pages_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_path_idx" ON "_pages_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cta_image_idx" ON "_pages_v_blocks_cta" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_cta_locales_locale_parent_id_unique" ON "_pages_v_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_locales_parent_id_idx" ON "_pages_v_blocks_cta_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_form_order_idx" ON "_pages_v_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_form_parent_id_idx" ON "_pages_v_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_form_path_idx" ON "_pages_v_blocks_contact_form" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_contact_form_locales_locale_parent_id_unique" ON "_pages_v_blocks_contact_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_form_locales_parent_id_idx" ON "_pages_v_blocks_contact_form_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_content_order_idx" ON "_pages_v_blocks_rich_content" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rich_content_parent_id_idx" ON "_pages_v_blocks_rich_content" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_content_path_idx" ON "_pages_v_blocks_rich_content" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_rich_content_locales_locale_parent_id_unique" ON "_pages_v_blocks_rich_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_content_locales_parent_id_idx" ON "_pages_v_blocks_rich_content_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_snapshot_idx" ON "_pages_v" USING btree ("snapshot");
  CREATE INDEX "_pages_v_published_locale_idx" ON "_pages_v" USING btree ("published_locale");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_id_unique" ON "_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_locales_parent_id_idx" ON "_pages_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_listings_id_idx" ON "_pages_v_rels" USING btree ("listings_id");
  CREATE INDEX "_pages_v_rels_media_id_idx" ON "_pages_v_rels" USING btree ("media_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_cover_idx" ON "posts" USING btree ("cover_id");
  CREATE INDEX "posts_category_idx" ON "posts" USING btree ("category_id");
  CREATE INDEX "posts_author_idx" ON "posts" USING btree ("author_id");
  CREATE INDEX "posts_meta_meta_image_idx" ON "posts" USING btree ("meta_image_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE UNIQUE INDEX "posts_locales_locale_parent_id_unique" ON "posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_locales_parent_id_idx" ON "posts_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_cover_idx" ON "_posts_v" USING btree ("version_cover_id");
  CREATE INDEX "_posts_v_version_version_category_idx" ON "_posts_v" USING btree ("version_category_id");
  CREATE INDEX "_posts_v_version_version_author_idx" ON "_posts_v" USING btree ("version_author_id");
  CREATE INDEX "_posts_v_version_meta_version_meta_image_idx" ON "_posts_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_snapshot_idx" ON "_posts_v" USING btree ("snapshot");
  CREATE INDEX "_posts_v_published_locale_idx" ON "_posts_v" USING btree ("published_locale");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_autosave_idx" ON "_posts_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_posts_v_locales_locale_parent_id_unique" ON "_posts_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_locales_parent_id_idx" ON "_posts_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE UNIQUE INDEX "categories_locales_locale_parent_id_unique" ON "categories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "categories_locales_parent_id_idx" ON "categories_locales" USING btree ("_parent_id");
  CREATE INDEX "listings_stay_amenities_order_idx" ON "listings_stay_amenities" USING btree ("order");
  CREATE INDEX "listings_stay_amenities_parent_idx" ON "listings_stay_amenities" USING btree ("parent_id");
  CREATE UNIQUE INDEX "listings_slug_idx" ON "listings" USING btree ("slug");
  CREATE INDEX "listings_cover_idx" ON "listings" USING btree ("cover_id");
  CREATE INDEX "listings_meta_meta_image_idx" ON "listings" USING btree ("meta_image_id");
  CREATE INDEX "listings_author_idx" ON "listings" USING btree ("author_id");
  CREATE INDEX "listings_updated_at_idx" ON "listings" USING btree ("updated_at");
  CREATE INDEX "listings_created_at_idx" ON "listings" USING btree ("created_at");
  CREATE INDEX "listings__status_idx" ON "listings" USING btree ("_status");
  CREATE UNIQUE INDEX "listings_locales_locale_parent_id_unique" ON "listings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "listings_locales_parent_id_idx" ON "listings_locales" USING btree ("_parent_id");
  CREATE INDEX "listings_rels_order_idx" ON "listings_rels" USING btree ("order");
  CREATE INDEX "listings_rels_parent_idx" ON "listings_rels" USING btree ("parent_id");
  CREATE INDEX "listings_rels_path_idx" ON "listings_rels" USING btree ("path");
  CREATE INDEX "listings_rels_media_id_idx" ON "listings_rels" USING btree ("media_id");
  CREATE INDEX "_listings_v_version_stay_amenities_order_idx" ON "_listings_v_version_stay_amenities" USING btree ("order");
  CREATE INDEX "_listings_v_version_stay_amenities_parent_idx" ON "_listings_v_version_stay_amenities" USING btree ("parent_id");
  CREATE INDEX "_listings_v_parent_idx" ON "_listings_v" USING btree ("parent_id");
  CREATE INDEX "_listings_v_version_version_slug_idx" ON "_listings_v" USING btree ("version_slug");
  CREATE INDEX "_listings_v_version_version_cover_idx" ON "_listings_v" USING btree ("version_cover_id");
  CREATE INDEX "_listings_v_version_meta_version_meta_image_idx" ON "_listings_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_listings_v_version_version_author_idx" ON "_listings_v" USING btree ("version_author_id");
  CREATE INDEX "_listings_v_version_version_updated_at_idx" ON "_listings_v" USING btree ("version_updated_at");
  CREATE INDEX "_listings_v_version_version_created_at_idx" ON "_listings_v" USING btree ("version_created_at");
  CREATE INDEX "_listings_v_version_version__status_idx" ON "_listings_v" USING btree ("version__status");
  CREATE INDEX "_listings_v_created_at_idx" ON "_listings_v" USING btree ("created_at");
  CREATE INDEX "_listings_v_updated_at_idx" ON "_listings_v" USING btree ("updated_at");
  CREATE INDEX "_listings_v_snapshot_idx" ON "_listings_v" USING btree ("snapshot");
  CREATE INDEX "_listings_v_published_locale_idx" ON "_listings_v" USING btree ("published_locale");
  CREATE INDEX "_listings_v_latest_idx" ON "_listings_v" USING btree ("latest");
  CREATE INDEX "_listings_v_autosave_idx" ON "_listings_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_listings_v_locales_locale_parent_id_unique" ON "_listings_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_listings_v_locales_parent_id_idx" ON "_listings_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_listings_v_rels_order_idx" ON "_listings_v_rels" USING btree ("order");
  CREATE INDEX "_listings_v_rels_parent_idx" ON "_listings_v_rels" USING btree ("parent_id");
  CREATE INDEX "_listings_v_rels_path_idx" ON "_listings_v_rels" USING btree ("path");
  CREATE INDEX "_listings_v_rels_media_id_idx" ON "_listings_v_rels" USING btree ("media_id");
  CREATE INDEX "events_program_sessions_order_idx" ON "events_program_sessions" USING btree ("_order");
  CREATE INDEX "events_program_sessions_parent_id_idx" ON "events_program_sessions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "events_program_sessions_locales_locale_parent_id_unique" ON "events_program_sessions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "events_program_sessions_locales_parent_id_idx" ON "events_program_sessions_locales" USING btree ("_parent_id");
  CREATE INDEX "events_program_order_idx" ON "events_program" USING btree ("_order");
  CREATE INDEX "events_program_parent_id_idx" ON "events_program" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "events_program_locales_locale_parent_id_unique" ON "events_program_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "events_program_locales_parent_id_idx" ON "events_program_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "events_slug_idx" ON "events" USING btree ("slug");
  CREATE INDEX "events_cover_idx" ON "events" USING btree ("cover_id");
  CREATE INDEX "events_author_idx" ON "events" USING btree ("author_id");
  CREATE INDEX "events_updated_at_idx" ON "events" USING btree ("updated_at");
  CREATE INDEX "events_created_at_idx" ON "events" USING btree ("created_at");
  CREATE INDEX "events__status_idx" ON "events" USING btree ("_status");
  CREATE UNIQUE INDEX "events_locales_locale_parent_id_unique" ON "events_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "events_locales_parent_id_idx" ON "events_locales" USING btree ("_parent_id");
  CREATE INDEX "events_rels_order_idx" ON "events_rels" USING btree ("order");
  CREATE INDEX "events_rels_parent_idx" ON "events_rels" USING btree ("parent_id");
  CREATE INDEX "events_rels_path_idx" ON "events_rels" USING btree ("path");
  CREATE INDEX "events_rels_artists_id_idx" ON "events_rels" USING btree ("artists_id");
  CREATE INDEX "_events_v_version_program_sessions_order_idx" ON "_events_v_version_program_sessions" USING btree ("_order");
  CREATE INDEX "_events_v_version_program_sessions_parent_id_idx" ON "_events_v_version_program_sessions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_events_v_version_program_sessions_locales_locale_parent_id_" ON "_events_v_version_program_sessions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_events_v_version_program_sessions_locales_parent_id_idx" ON "_events_v_version_program_sessions_locales" USING btree ("_parent_id");
  CREATE INDEX "_events_v_version_program_order_idx" ON "_events_v_version_program" USING btree ("_order");
  CREATE INDEX "_events_v_version_program_parent_id_idx" ON "_events_v_version_program" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_events_v_version_program_locales_locale_parent_id_unique" ON "_events_v_version_program_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_events_v_version_program_locales_parent_id_idx" ON "_events_v_version_program_locales" USING btree ("_parent_id");
  CREATE INDEX "_events_v_parent_idx" ON "_events_v" USING btree ("parent_id");
  CREATE INDEX "_events_v_version_version_slug_idx" ON "_events_v" USING btree ("version_slug");
  CREATE INDEX "_events_v_version_version_cover_idx" ON "_events_v" USING btree ("version_cover_id");
  CREATE INDEX "_events_v_version_version_author_idx" ON "_events_v" USING btree ("version_author_id");
  CREATE INDEX "_events_v_version_version_updated_at_idx" ON "_events_v" USING btree ("version_updated_at");
  CREATE INDEX "_events_v_version_version_created_at_idx" ON "_events_v" USING btree ("version_created_at");
  CREATE INDEX "_events_v_version_version__status_idx" ON "_events_v" USING btree ("version__status");
  CREATE INDEX "_events_v_created_at_idx" ON "_events_v" USING btree ("created_at");
  CREATE INDEX "_events_v_updated_at_idx" ON "_events_v" USING btree ("updated_at");
  CREATE INDEX "_events_v_snapshot_idx" ON "_events_v" USING btree ("snapshot");
  CREATE INDEX "_events_v_published_locale_idx" ON "_events_v" USING btree ("published_locale");
  CREATE INDEX "_events_v_latest_idx" ON "_events_v" USING btree ("latest");
  CREATE INDEX "_events_v_autosave_idx" ON "_events_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_events_v_locales_locale_parent_id_unique" ON "_events_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_events_v_locales_parent_id_idx" ON "_events_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_events_v_rels_order_idx" ON "_events_v_rels" USING btree ("order");
  CREATE INDEX "_events_v_rels_parent_idx" ON "_events_v_rels" USING btree ("parent_id");
  CREATE INDEX "_events_v_rels_path_idx" ON "_events_v_rels" USING btree ("path");
  CREATE INDEX "_events_v_rels_artists_id_idx" ON "_events_v_rels" USING btree ("artists_id");
  CREATE INDEX "artists_photo_idx" ON "artists" USING btree ("photo_id");
  CREATE INDEX "artists_updated_at_idx" ON "artists" USING btree ("updated_at");
  CREATE INDEX "artists_created_at_idx" ON "artists" USING btree ("created_at");
  CREATE UNIQUE INDEX "artists_locales_locale_parent_id_unique" ON "artists_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "artists_locales_parent_id_idx" ON "artists_locales" USING btree ("_parent_id");
  CREATE INDEX "partners_logo_idx" ON "partners" USING btree ("logo_id");
  CREATE INDEX "partners_updated_at_idx" ON "partners" USING btree ("updated_at");
  CREATE INDEX "partners_created_at_idx" ON "partners" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumb_sizes_thumb_filename_idx" ON "media" USING btree ("sizes_thumb_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_hero_sizes_hero_filename_idx" ON "media" USING btree ("sizes_hero_filename");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_locales_parent_id_idx" ON "media_locales" USING btree ("_parent_id");
  CREATE INDEX "requests_listing_idx" ON "requests" USING btree ("listing_id");
  CREATE INDEX "requests_updated_at_idx" ON "requests" USING btree ("updated_at");
  CREATE INDEX "requests_created_at_idx" ON "requests" USING btree ("created_at");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_listings_id_idx" ON "payload_locked_documents_rels" USING btree ("listings_id");
  CREATE INDEX "payload_locked_documents_rels_events_id_idx" ON "payload_locked_documents_rels" USING btree ("events_id");
  CREATE INDEX "payload_locked_documents_rels_artists_id_idx" ON "payload_locked_documents_rels" USING btree ("artists_id");
  CREATE INDEX "payload_locked_documents_rels_partners_id_idx" ON "payload_locked_documents_rels" USING btree ("partners_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_requests_id_idx" ON "payload_locked_documents_rels" USING btree ("requests_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "settings_social_order_idx" ON "settings_social" USING btree ("_order");
  CREATE INDEX "settings_social_parent_id_idx" ON "settings_social" USING btree ("_parent_id");
  CREATE INDEX "settings_logo_idx" ON "settings" USING btree ("logo_id");
  CREATE UNIQUE INDEX "settings_locales_locale_parent_id_unique" ON "settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "settings_locales_parent_id_idx" ON "settings_locales" USING btree ("_parent_id");
  CREATE INDEX "header_nav_order_idx" ON "header_nav" USING btree ("_order");
  CREATE INDEX "header_nav_parent_id_idx" ON "header_nav" USING btree ("_parent_id");
  CREATE INDEX "header_nav_link_link_page_idx" ON "header_nav" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "header_nav_locales_locale_parent_id_unique" ON "header_nav_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "header_nav_locales_parent_id_idx" ON "header_nav_locales" USING btree ("_parent_id");
  CREATE INDEX "header_mobile_nav_order_idx" ON "header_mobile_nav" USING btree ("_order");
  CREATE INDEX "header_mobile_nav_parent_id_idx" ON "header_mobile_nav" USING btree ("_parent_id");
  CREATE INDEX "header_mobile_nav_link_link_page_idx" ON "header_mobile_nav" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "header_mobile_nav_locales_locale_parent_id_unique" ON "header_mobile_nav_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "header_mobile_nav_locales_parent_id_idx" ON "header_mobile_nav_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_links_order_idx" ON "footer_columns_links" USING btree ("_order");
  CREATE INDEX "footer_columns_links_parent_id_idx" ON "footer_columns_links" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_links_link_link_page_idx" ON "footer_columns_links" USING btree ("link_page_id");
  CREATE UNIQUE INDEX "footer_columns_links_locales_locale_parent_id_unique" ON "footer_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_columns_links_locales_parent_id_idx" ON "footer_columns_links_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_order_idx" ON "footer_columns" USING btree ("_order");
  CREATE INDEX "footer_columns_parent_id_idx" ON "footer_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_columns_locales_locale_parent_id_unique" ON "footer_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_columns_locales_parent_id_idx" ON "footer_columns_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_locales_locale_parent_id_unique" ON "footer_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_locales_parent_id_idx" ON "footer_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "ui_labels_locales_locale_parent_id_unique" ON "ui_labels_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "ui_labels_locales_parent_id_idx" ON "ui_labels_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_hero_ctas" CASCADE;
  DROP TABLE "pages_blocks_hero_ctas_locales" CASCADE;
  DROP TABLE "pages_blocks_hero_quick_links" CASCADE;
  DROP TABLE "pages_blocks_hero_quick_links_locales" CASCADE;
  DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_text_image_facts" CASCADE;
  DROP TABLE "pages_blocks_text_image_facts_locales" CASCADE;
  DROP TABLE "pages_blocks_text_image_links" CASCADE;
  DROP TABLE "pages_blocks_text_image_links_locales" CASCADE;
  DROP TABLE "pages_blocks_text_image" CASCADE;
  DROP TABLE "pages_blocks_text_image_locales" CASCADE;
  DROP TABLE "pages_blocks_category_grid_items" CASCADE;
  DROP TABLE "pages_blocks_category_grid_items_locales" CASCADE;
  DROP TABLE "pages_blocks_category_grid" CASCADE;
  DROP TABLE "pages_blocks_category_grid_locales" CASCADE;
  DROP TABLE "pages_blocks_listings_aside" CASCADE;
  DROP TABLE "pages_blocks_listings_aside_locales" CASCADE;
  DROP TABLE "pages_blocks_listings" CASCADE;
  DROP TABLE "pages_blocks_listings_locales" CASCADE;
  DROP TABLE "pages_blocks_icon_cards_items" CASCADE;
  DROP TABLE "pages_blocks_icon_cards_items_locales" CASCADE;
  DROP TABLE "pages_blocks_icon_cards" CASCADE;
  DROP TABLE "pages_blocks_icon_cards_locales" CASCADE;
  DROP TABLE "pages_blocks_featured_event_rows" CASCADE;
  DROP TABLE "pages_blocks_featured_event_rows_locales" CASCADE;
  DROP TABLE "pages_blocks_featured_event" CASCADE;
  DROP TABLE "pages_blocks_featured_event_locales" CASCADE;
  DROP TABLE "pages_blocks_program" CASCADE;
  DROP TABLE "pages_blocks_program_locales" CASCADE;
  DROP TABLE "pages_blocks_news" CASCADE;
  DROP TABLE "pages_blocks_news_locales" CASCADE;
  DROP TABLE "pages_blocks_gallery" CASCADE;
  DROP TABLE "pages_blocks_gallery_locales" CASCADE;
  DROP TABLE "pages_blocks_editorial_rows_rows" CASCADE;
  DROP TABLE "pages_blocks_editorial_rows_rows_locales" CASCADE;
  DROP TABLE "pages_blocks_editorial_rows" CASCADE;
  DROP TABLE "pages_blocks_editorial_rows_locales" CASCADE;
  DROP TABLE "pages_blocks_guide_sections_items" CASCADE;
  DROP TABLE "pages_blocks_guide_sections_items_locales" CASCADE;
  DROP TABLE "pages_blocks_guide_sections_checklist" CASCADE;
  DROP TABLE "pages_blocks_guide_sections_checklist_locales" CASCADE;
  DROP TABLE "pages_blocks_guide_sections_links" CASCADE;
  DROP TABLE "pages_blocks_guide_sections_links_locales" CASCADE;
  DROP TABLE "pages_blocks_guide_sections" CASCADE;
  DROP TABLE "pages_blocks_guide_sections_locales" CASCADE;
  DROP TABLE "pages_blocks_guide" CASCADE;
  DROP TABLE "pages_blocks_guide_locales" CASCADE;
  DROP TABLE "pages_blocks_partners" CASCADE;
  DROP TABLE "pages_blocks_partners_locales" CASCADE;
  DROP TABLE "pages_blocks_map_types" CASCADE;
  DROP TABLE "pages_blocks_map" CASCADE;
  DROP TABLE "pages_blocks_map_locales" CASCADE;
  DROP TABLE "pages_blocks_cta_links" CASCADE;
  DROP TABLE "pages_blocks_cta_links_locales" CASCADE;
  DROP TABLE "pages_blocks_cta" CASCADE;
  DROP TABLE "pages_blocks_cta_locales" CASCADE;
  DROP TABLE "pages_blocks_contact_form" CASCADE;
  DROP TABLE "pages_blocks_contact_form_locales" CASCADE;
  DROP TABLE "pages_blocks_rich_content" CASCADE;
  DROP TABLE "pages_blocks_rich_content_locales" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_locales" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_ctas" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_ctas_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_quick_links" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_quick_links_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_text_image_facts" CASCADE;
  DROP TABLE "_pages_v_blocks_text_image_facts_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_text_image_links" CASCADE;
  DROP TABLE "_pages_v_blocks_text_image_links_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_text_image" CASCADE;
  DROP TABLE "_pages_v_blocks_text_image_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_category_grid_items" CASCADE;
  DROP TABLE "_pages_v_blocks_category_grid_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_category_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_category_grid_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_listings_aside" CASCADE;
  DROP TABLE "_pages_v_blocks_listings_aside_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_listings" CASCADE;
  DROP TABLE "_pages_v_blocks_listings_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_icon_cards_items" CASCADE;
  DROP TABLE "_pages_v_blocks_icon_cards_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_icon_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_icon_cards_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_featured_event_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_featured_event_rows_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_featured_event" CASCADE;
  DROP TABLE "_pages_v_blocks_featured_event_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_program" CASCADE;
  DROP TABLE "_pages_v_blocks_program_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_news" CASCADE;
  DROP TABLE "_pages_v_blocks_news_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_editorial_rows_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_editorial_rows_rows_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_editorial_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_editorial_rows_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_guide_sections_items" CASCADE;
  DROP TABLE "_pages_v_blocks_guide_sections_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_guide_sections_checklist" CASCADE;
  DROP TABLE "_pages_v_blocks_guide_sections_checklist_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_guide_sections_links" CASCADE;
  DROP TABLE "_pages_v_blocks_guide_sections_links_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_guide_sections" CASCADE;
  DROP TABLE "_pages_v_blocks_guide_sections_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_guide" CASCADE;
  DROP TABLE "_pages_v_blocks_guide_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partners" CASCADE;
  DROP TABLE "_pages_v_blocks_partners_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_map_types" CASCADE;
  DROP TABLE "_pages_v_blocks_map" CASCADE;
  DROP TABLE "_pages_v_blocks_map_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_links" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_links_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_cta" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_form" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_form_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_content" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_content_locales" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_locales" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_locales" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_locales" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "categories_locales" CASCADE;
  DROP TABLE "listings_stay_amenities" CASCADE;
  DROP TABLE "listings" CASCADE;
  DROP TABLE "listings_locales" CASCADE;
  DROP TABLE "listings_rels" CASCADE;
  DROP TABLE "_listings_v_version_stay_amenities" CASCADE;
  DROP TABLE "_listings_v" CASCADE;
  DROP TABLE "_listings_v_locales" CASCADE;
  DROP TABLE "_listings_v_rels" CASCADE;
  DROP TABLE "events_program_sessions" CASCADE;
  DROP TABLE "events_program_sessions_locales" CASCADE;
  DROP TABLE "events_program" CASCADE;
  DROP TABLE "events_program_locales" CASCADE;
  DROP TABLE "events" CASCADE;
  DROP TABLE "events_locales" CASCADE;
  DROP TABLE "events_rels" CASCADE;
  DROP TABLE "_events_v_version_program_sessions" CASCADE;
  DROP TABLE "_events_v_version_program_sessions_locales" CASCADE;
  DROP TABLE "_events_v_version_program" CASCADE;
  DROP TABLE "_events_v_version_program_locales" CASCADE;
  DROP TABLE "_events_v" CASCADE;
  DROP TABLE "_events_v_locales" CASCADE;
  DROP TABLE "_events_v_rels" CASCADE;
  DROP TABLE "artists" CASCADE;
  DROP TABLE "artists_locales" CASCADE;
  DROP TABLE "partners" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "requests" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "settings_social" CASCADE;
  DROP TABLE "settings" CASCADE;
  DROP TABLE "settings_locales" CASCADE;
  DROP TABLE "header_nav" CASCADE;
  DROP TABLE "header_nav_locales" CASCADE;
  DROP TABLE "header_mobile_nav" CASCADE;
  DROP TABLE "header_mobile_nav_locales" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "footer_columns_links" CASCADE;
  DROP TABLE "footer_columns_links_locales" CASCADE;
  DROP TABLE "footer_columns" CASCADE;
  DROP TABLE "footer_columns_locales" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_locales" CASCADE;
  DROP TABLE "ui_labels" CASCADE;
  DROP TABLE "ui_labels_locales" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_pages_blocks_hero_ctas_link_type";
  DROP TYPE "public"."enum_pages_blocks_hero_ctas_link_route";
  DROP TYPE "public"."enum_pages_blocks_hero_ctas_link_style";
  DROP TYPE "public"."enum_pages_blocks_hero_quick_links_icon";
  DROP TYPE "public"."enum_pages_blocks_hero_quick_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_hero_quick_links_link_route";
  DROP TYPE "public"."enum_pages_blocks_hero_quick_links_link_style";
  DROP TYPE "public"."enum_pages_blocks_hero_size";
  DROP TYPE "public"."enum_pages_blocks_text_image_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_text_image_links_link_route";
  DROP TYPE "public"."enum_pages_blocks_text_image_links_link_style";
  DROP TYPE "public"."enum_pages_blocks_text_image_theme";
  DROP TYPE "public"."enum_pages_blocks_text_image_image_position";
  DROP TYPE "public"."enum_pages_blocks_category_grid_items_link_type";
  DROP TYPE "public"."enum_pages_blocks_category_grid_items_link_route";
  DROP TYPE "public"."enum_pages_blocks_category_grid_items_link_style";
  DROP TYPE "public"."enum_pages_blocks_category_grid_theme";
  DROP TYPE "public"."enum_pages_blocks_listings_theme";
  DROP TYPE "public"."enum_pages_blocks_listings_listing_type";
  DROP TYPE "public"."enum_pages_blocks_listings_source";
  DROP TYPE "public"."enum_pages_blocks_listings_display";
  DROP TYPE "public"."enum_pages_blocks_listings_cta_type";
  DROP TYPE "public"."enum_pages_blocks_listings_cta_route";
  DROP TYPE "public"."enum_pages_blocks_listings_cta_style";
  DROP TYPE "public"."enum_pages_blocks_icon_cards_items_icon";
  DROP TYPE "public"."enum_pages_blocks_icon_cards_items_link_type";
  DROP TYPE "public"."enum_pages_blocks_icon_cards_items_link_route";
  DROP TYPE "public"."enum_pages_blocks_icon_cards_items_link_style";
  DROP TYPE "public"."enum_pages_blocks_icon_cards_theme";
  DROP TYPE "public"."enum_pages_blocks_featured_event_theme";
  DROP TYPE "public"."enum_pages_blocks_featured_event_cta_type";
  DROP TYPE "public"."enum_pages_blocks_featured_event_cta_route";
  DROP TYPE "public"."enum_pages_blocks_featured_event_cta_style";
  DROP TYPE "public"."enum_pages_blocks_program_theme";
  DROP TYPE "public"."enum_pages_blocks_news_theme";
  DROP TYPE "public"."enum_pages_blocks_news_cta_type";
  DROP TYPE "public"."enum_pages_blocks_news_cta_route";
  DROP TYPE "public"."enum_pages_blocks_news_cta_style";
  DROP TYPE "public"."enum_pages_blocks_gallery_theme";
  DROP TYPE "public"."enum_pages_blocks_editorial_rows_theme";
  DROP TYPE "public"."enum_pages_blocks_guide_sections_items_icon";
  DROP TYPE "public"."enum_pages_blocks_guide_sections_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_guide_sections_links_link_route";
  DROP TYPE "public"."enum_pages_blocks_guide_sections_links_link_style";
  DROP TYPE "public"."enum_pages_blocks_guide_sections_icon";
  DROP TYPE "public"."enum_pages_blocks_guide_theme";
  DROP TYPE "public"."enum_pages_blocks_partners_theme";
  DROP TYPE "public"."enum_pages_blocks_map_types";
  DROP TYPE "public"."enum_pages_blocks_map_theme";
  DROP TYPE "public"."enum_pages_blocks_cta_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_cta_links_link_route";
  DROP TYPE "public"."enum_pages_blocks_cta_links_link_style";
  DROP TYPE "public"."enum_pages_blocks_contact_form_theme";
  DROP TYPE "public"."enum_pages_blocks_contact_form_kind";
  DROP TYPE "public"."enum_pages_blocks_rich_content_theme";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_hero_ctas_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_ctas_link_route";
  DROP TYPE "public"."enum__pages_v_blocks_hero_ctas_link_style";
  DROP TYPE "public"."enum__pages_v_blocks_hero_quick_links_icon";
  DROP TYPE "public"."enum__pages_v_blocks_hero_quick_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_quick_links_link_route";
  DROP TYPE "public"."enum__pages_v_blocks_hero_quick_links_link_style";
  DROP TYPE "public"."enum__pages_v_blocks_hero_size";
  DROP TYPE "public"."enum__pages_v_blocks_text_image_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_text_image_links_link_route";
  DROP TYPE "public"."enum__pages_v_blocks_text_image_links_link_style";
  DROP TYPE "public"."enum__pages_v_blocks_text_image_theme";
  DROP TYPE "public"."enum__pages_v_blocks_text_image_image_position";
  DROP TYPE "public"."enum__pages_v_blocks_category_grid_items_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_category_grid_items_link_route";
  DROP TYPE "public"."enum__pages_v_blocks_category_grid_items_link_style";
  DROP TYPE "public"."enum__pages_v_blocks_category_grid_theme";
  DROP TYPE "public"."enum__pages_v_blocks_listings_theme";
  DROP TYPE "public"."enum__pages_v_blocks_listings_listing_type";
  DROP TYPE "public"."enum__pages_v_blocks_listings_source";
  DROP TYPE "public"."enum__pages_v_blocks_listings_display";
  DROP TYPE "public"."enum__pages_v_blocks_listings_cta_type";
  DROP TYPE "public"."enum__pages_v_blocks_listings_cta_route";
  DROP TYPE "public"."enum__pages_v_blocks_listings_cta_style";
  DROP TYPE "public"."enum__pages_v_blocks_icon_cards_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_icon_cards_items_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_icon_cards_items_link_route";
  DROP TYPE "public"."enum__pages_v_blocks_icon_cards_items_link_style";
  DROP TYPE "public"."enum__pages_v_blocks_icon_cards_theme";
  DROP TYPE "public"."enum__pages_v_blocks_featured_event_theme";
  DROP TYPE "public"."enum__pages_v_blocks_featured_event_cta_type";
  DROP TYPE "public"."enum__pages_v_blocks_featured_event_cta_route";
  DROP TYPE "public"."enum__pages_v_blocks_featured_event_cta_style";
  DROP TYPE "public"."enum__pages_v_blocks_program_theme";
  DROP TYPE "public"."enum__pages_v_blocks_news_theme";
  DROP TYPE "public"."enum__pages_v_blocks_news_cta_type";
  DROP TYPE "public"."enum__pages_v_blocks_news_cta_route";
  DROP TYPE "public"."enum__pages_v_blocks_news_cta_style";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_theme";
  DROP TYPE "public"."enum__pages_v_blocks_editorial_rows_theme";
  DROP TYPE "public"."enum__pages_v_blocks_guide_sections_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_guide_sections_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_guide_sections_links_link_route";
  DROP TYPE "public"."enum__pages_v_blocks_guide_sections_links_link_style";
  DROP TYPE "public"."enum__pages_v_blocks_guide_sections_icon";
  DROP TYPE "public"."enum__pages_v_blocks_guide_theme";
  DROP TYPE "public"."enum__pages_v_blocks_partners_theme";
  DROP TYPE "public"."enum__pages_v_blocks_map_types";
  DROP TYPE "public"."enum__pages_v_blocks_map_theme";
  DROP TYPE "public"."enum__pages_v_blocks_cta_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_cta_links_link_route";
  DROP TYPE "public"."enum__pages_v_blocks_cta_links_link_style";
  DROP TYPE "public"."enum__pages_v_blocks_contact_form_theme";
  DROP TYPE "public"."enum__pages_v_blocks_contact_form_kind";
  DROP TYPE "public"."enum__pages_v_blocks_rich_content_theme";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum__pages_v_published_locale";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum__posts_v_published_locale";
  DROP TYPE "public"."enum_listings_stay_amenities";
  DROP TYPE "public"."enum_listings_type";
  DROP TYPE "public"."enum_listings_place_sub";
  DROP TYPE "public"."enum_listings_restaurant_sub";
  DROP TYPE "public"."enum_listings_stay_sub";
  DROP TYPE "public"."enum_listings_activity_sub";
  DROP TYPE "public"."enum_listings_artisan_sub";
  DROP TYPE "public"."enum_listings_restaurant_price_range";
  DROP TYPE "public"."enum_listings_stay_currency";
  DROP TYPE "public"."enum_listings_status";
  DROP TYPE "public"."enum__listings_v_version_stay_amenities";
  DROP TYPE "public"."enum__listings_v_version_type";
  DROP TYPE "public"."enum__listings_v_version_place_sub";
  DROP TYPE "public"."enum__listings_v_version_restaurant_sub";
  DROP TYPE "public"."enum__listings_v_version_stay_sub";
  DROP TYPE "public"."enum__listings_v_version_activity_sub";
  DROP TYPE "public"."enum__listings_v_version_artisan_sub";
  DROP TYPE "public"."enum__listings_v_version_restaurant_price_range";
  DROP TYPE "public"."enum__listings_v_version_stay_currency";
  DROP TYPE "public"."enum__listings_v_version_status";
  DROP TYPE "public"."enum__listings_v_published_locale";
  DROP TYPE "public"."enum_events_status";
  DROP TYPE "public"."enum__events_v_version_status";
  DROP TYPE "public"."enum__events_v_published_locale";
  DROP TYPE "public"."enum_partners_category";
  DROP TYPE "public"."enum_requests_kind";
  DROP TYPE "public"."enum_requests_status";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_settings_social_network";
  DROP TYPE "public"."enum_header_nav_link_type";
  DROP TYPE "public"."enum_header_nav_link_route";
  DROP TYPE "public"."enum_header_nav_link_style";
  DROP TYPE "public"."enum_header_mobile_nav_link_type";
  DROP TYPE "public"."enum_header_mobile_nav_link_route";
  DROP TYPE "public"."enum_header_mobile_nav_link_style";
  DROP TYPE "public"."enum_footer_columns_links_link_type";
  DROP TYPE "public"."enum_footer_columns_links_link_route";
  DROP TYPE "public"."enum_footer_columns_links_link_style";`)
}
