import * as migration_20261216_084613_initial from './20261216_084613_initial';
import * as migration_20261216_102259_m1_search from './20261216_102259_m1_search';
import * as migration_20261216_105214_m2_annuaire_ajouts from './20261216_105214_m2_annuaire_ajouts';
import * as migration_20261216_105239_m2_annuaire_nettoyage from './20261216_105239_m2_annuaire_nettoyage';
import * as migration_20261216_112415_m3_carte from './20261216_112415_m3_carte';
import * as migration_20261216_120607_m4_seo_newsletter from './20261216_120607_m4_seo_newsletter';
import * as migration_20261216_123335_m5_festival from './20261216_123335_m5_festival';
import * as migration_20261216_125552_festival_video from './20261216_125552_festival_video';
import * as migration_20261216_132026_m6_storage from './20261216_132026_m6_storage';
import * as migration_20261217_122809_welcome_collage from './20261217_122809_welcome_collage';
import * as migration_20261218_064127_header_dropdowns from './20261218_064127_header_dropdowns';
import * as migration_20261218_071435_home_scenic_sections from './20261218_071435_home_scenic_sections';
import * as migration_20261218_075508_duo_block from './20261218_075508_duo_block';
import * as migration_20261218_091323_festival_countdown from './20261218_091323_festival_countdown';
import * as migration_20261218_093343_news_newsletter from './20261218_093343_news_newsletter';
import * as migration_20261218_104737_footer_tropical from './20261218_104737_footer_tropical';
import * as migration_20261218_113913_back_to_top from './20261218_113913_back_to_top';

export const migrations = [
  {
    up: migration_20261216_084613_initial.up,
    down: migration_20261216_084613_initial.down,
    name: '20261216_084613_initial',
  },
  {
    up: migration_20261216_102259_m1_search.up,
    down: migration_20261216_102259_m1_search.down,
    name: '20261216_102259_m1_search',
  },
  {
    up: migration_20261216_105214_m2_annuaire_ajouts.up,
    down: migration_20261216_105214_m2_annuaire_ajouts.down,
    name: '20261216_105214_m2_annuaire_ajouts',
  },
  {
    up: migration_20261216_105239_m2_annuaire_nettoyage.up,
    down: migration_20261216_105239_m2_annuaire_nettoyage.down,
    name: '20261216_105239_m2_annuaire_nettoyage',
  },
  {
    up: migration_20261216_112415_m3_carte.up,
    down: migration_20261216_112415_m3_carte.down,
    name: '20261216_112415_m3_carte',
  },
  {
    up: migration_20261216_120607_m4_seo_newsletter.up,
    down: migration_20261216_120607_m4_seo_newsletter.down,
    name: '20261216_120607_m4_seo_newsletter',
  },
  {
    up: migration_20261216_123335_m5_festival.up,
    down: migration_20261216_123335_m5_festival.down,
    name: '20261216_123335_m5_festival',
  },
  {
    up: migration_20261216_125552_festival_video.up,
    down: migration_20261216_125552_festival_video.down,
    name: '20261216_125552_festival_video',
  },
  {
    up: migration_20261216_132026_m6_storage.up,
    down: migration_20261216_132026_m6_storage.down,
    name: '20261216_132026_m6_storage',
  },
  {
    up: migration_20261217_122809_welcome_collage.up,
    down: migration_20261217_122809_welcome_collage.down,
    name: '20261217_122809_welcome_collage',
  },
  {
    up: migration_20261218_064127_header_dropdowns.up,
    down: migration_20261218_064127_header_dropdowns.down,
    name: '20261218_064127_header_dropdowns',
  },
  {
    up: migration_20261218_071435_home_scenic_sections.up,
    down: migration_20261218_071435_home_scenic_sections.down,
    name: '20261218_071435_home_scenic_sections',
  },
  {
    up: migration_20261218_075508_duo_block.up,
    down: migration_20261218_075508_duo_block.down,
    name: '20261218_075508_duo_block',
  },
  {
    up: migration_20261218_091323_festival_countdown.up,
    down: migration_20261218_091323_festival_countdown.down,
    name: '20261218_091323_festival_countdown',
  },
  {
    up: migration_20261218_093343_news_newsletter.up,
    down: migration_20261218_093343_news_newsletter.down,
    name: '20261218_093343_news_newsletter',
  },
  {
    up: migration_20261218_104737_footer_tropical.up,
    down: migration_20261218_104737_footer_tropical.down,
    name: '20261218_104737_footer_tropical',
  },
  {
    up: migration_20261218_113913_back_to_top.up,
    down: migration_20261218_113913_back_to_top.down,
    name: '20261218_113913_back_to_top'
  },
];
