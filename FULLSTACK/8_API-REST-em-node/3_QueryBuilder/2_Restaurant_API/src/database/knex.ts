// Sets up a connection to a database using the knex library, with the configuration specified in the knexfile.

import { knex as knexConfig } from 'knex';
import config from '../../knexfile';


export const knex = knexConfig(config)
