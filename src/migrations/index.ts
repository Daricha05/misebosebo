import * as migration_20261216_084613_initial from './20261216_084613_initial';
import * as migration_20261216_102259_m1_search from './20261216_102259_m1_search';

export const migrations = [
  {
    up: migration_20261216_084613_initial.up,
    down: migration_20261216_084613_initial.down,
    name: '20261216_084613_initial',
  },
  {
    up: migration_20261216_102259_m1_search.up,
    down: migration_20261216_102259_m1_search.down,
    name: '20261216_102259_m1_search'
  },
];
