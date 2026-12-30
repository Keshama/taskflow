import { DataSourceOptions } from 'typeorm';
import { Task } from '../tasks/task.entity';
import { User } from '../users/user.entity';

export function databaseOptions(env: NodeJS.ProcessEnv): DataSourceOptions {
  return {
    type: 'postgres',
    host: env.DATABASE_HOST,
    port: Number(env.DATABASE_PORT),
    username: env.DATABASE_USERNAME,
    password: env.DATABASE_PASSWORD,
    database: env.DATABASE_NAME,
    ssl: env.DATABASE_SSL === 'true',
    entities: [User, Task],
    synchronize: false,
    extra: { max: 3 },
  };
}