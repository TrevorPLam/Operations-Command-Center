import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from './src/schema';

const { Client } = pg;

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

async function verifySchema() {
  await client.connect();
  const db = drizzle(client);

  console.log('Verifying schema...\n');

  // Check if tables exist
  const tables = [
    'capabilities',
    'cases',
    'learning_logs',
    'projects',
    'playbooks',
    'templates',
    'skills',
  ];

  for (const tableName of tables) {
    const result = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_name = '${tableName}'
      );
    `);
    
    const exists = result.rows[0].exists;
    console.log(`${tableName}: ${exists ? '✓ Created' : '✗ Missing'}`);
  }

  console.log('\nVerifying columns and constraints...\n');

  // Check capabilities table structure
  const capsResult = await client.query(`
    SELECT column_name, data_type, is_nullable, column_default
    FROM information_schema.columns
    WHERE table_name = 'capabilities'
    ORDER BY ordinal_position;
  `);
  
  console.log('Capabilities columns:');
  capsResult.rows.forEach(row => {
    console.log(`  - ${row.column_name}: ${row.data_type} (nullable: ${row.is_nullable})`);
  });

  // Check unique constraints
  const constraintsResult = await client.query(`
    SELECT constraint_name, constraint_type
    FROM information_schema.table_constraints
    WHERE table_name = 'capabilities';
  `);
  
  console.log('\nCapabilities constraints:');
  constraintsResult.rows.forEach(row => {
    console.log(`  - ${row.constraint_name}: ${row.constraint_type}`);
  });

  await client.end();
}

verifySchema().catch(console.error);
