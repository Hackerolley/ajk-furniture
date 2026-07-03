import { createApp } from './app.js';
import { connectDatabase, isDbEnabled } from './config/database.js';
import { env } from './config/env.js';
import { seedDatabase } from './services/seedDatabase.js';

async function startServer() {
  await connectDatabase();
  if (isDbEnabled()) await seedDatabase();

  const app = createApp();
  app.listen(env.port, () => {
    console.log(`AJK FURNITURE API running on http://localhost:${env.port}`);
    console.log(`Database: ${isDbEnabled() ? 'MongoDB' : 'seeded memory store'}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server', error);
  process.exit(1);
});
