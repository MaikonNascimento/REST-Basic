import {RestAplication} from './application';
import {ApplicationConfig} from '@loopback/core';

export async function migrate(args: string[]) {
  const existingSchema = args.includes('--rebuild') ? 'drop' : 'alter';
  console.log('Migrating schemas (%s existing schema)', existingSchema);

  const app = new RestAplication();
  await app.boot();
  await app.migrateSchema({existingSchema});
  process.exit(0);
}

migrate(process.argv).catch(err => {
  console.error('Migration failed.', err);
  process.exit(1);
});