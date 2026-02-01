// generate.js
import { promises as fs } from 'fs';
import path from 'path';

async function createFolder(folderPath) {
  try {
    await fs.mkdir(folderPath, { recursive: true });
  } catch (error) {
    console.error(`Error creating folder: ${error.message}`);
  }
}

// Example usage:
const directoryPath = path.join('users');
createFolder(directoryPath);
