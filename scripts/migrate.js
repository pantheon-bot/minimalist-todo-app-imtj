#!/usr/bin/env node

/**
 * Migration script for TiDB Cloud Serverless
 * Reads SQL files from migrations/ directory and executes them
 */

/* eslint-disable @typescript-eslint/no-require-imports */
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function runMigrations() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    console.error('ERROR: DATABASE_URL environment variable is not set');
    console.error('Please set DATABASE_URL in your .env.local file');
    process.exit(1);
  }

  let connection;

  try {
    // Create connection to TiDB
    connection = await mysql.createConnection({
      uri: databaseUrl,
      ssl: {
        minVersion: 'TLSv1.2',
      }
    });

    console.log('✓ Connected to TiDB Cloud');

    // Get all migration files
    const migrationsDir = path.join(__dirname, '../migrations');
    const files = fs.readdirSync(migrationsDir)
      .filter(f => f.endsWith('.sql'))
      .sort();

    if (files.length === 0) {
      console.log('No migration files found');
      return;
    }

    console.log(`\nFound ${files.length} migration file(s):\n`);

    // Execute each migration
    for (const file of files) {
      const filePath = path.join(migrationsDir, file);
      const sql = fs.readFileSync(filePath, 'utf8');

      console.log(`Running: ${file}`);

      try {
        await connection.query(sql);
        console.log(`✓ ${file} completed\n`);
      } catch (error) {
        console.error(`✗ ${file} failed:`);
        console.error(error.message);
        throw error;
      }
    }

    console.log('✓ All migrations completed successfully');

  } catch (error) {
    console.error('\n✗ Migration failed:');
    console.error(error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

runMigrations();
