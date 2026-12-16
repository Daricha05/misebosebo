import * as migration_20261216_084613_initial from './20261216_084613_initial';

export const migrations = [
  {
    up: migration_20261216_084613_initial.up,
    down: migration_20261216_084613_initial.down,
    name: '20261216_084613_initial'
  },
];
