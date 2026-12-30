import 'dotenv/config';
import { join } from 'path';
import { DataSource } from 'typeorm';
import { databaseOptions } from './database.options';

export default new DataSource({
  ...databaseOptions(process.env),
  migrations: [join(__dirname, 'migrations/*{.ts,.js}')],
});