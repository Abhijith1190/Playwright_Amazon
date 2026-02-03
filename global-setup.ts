import { FullConfig } from '@playwright/test';
import fs from 'fs';

async function globalSetup(config: FullConfig) {
  // Create a blank storage state file (no login)
  fs.writeFileSync('storageState.json', JSON.stringify({ cookies: [], origins: [] }));
}

export default globalSetup;
