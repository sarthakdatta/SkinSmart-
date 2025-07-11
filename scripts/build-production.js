#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting production build for SkinSmart...\n');

// Check if we're in the right directory
if (!fs.existsSync('app.json')) {
  console.error('❌ Error: app.json not found. Please run this script from the project root.');
  process.exit(1);
}

// Check if .env file exists
if (!fs.existsSync('.env')) {
  console.warn('⚠️  Warning: .env file not found. Make sure your API keys are configured.');
}

// Update version and build number
const appJsonPath = path.join(__dirname, '..', 'app.json');
const appJson = JSON.parse(fs.readFileSync(appJsonPath, 'utf8'));

console.log('📱 Current app configuration:');
console.log(`   Version: ${appJson.expo.version}`);
console.log(`   Build Number: ${appJson.expo.ios.buildNumber}`);
console.log(`   Bundle ID: ${appJson.expo.ios.bundleIdentifier}\n`);

// Check required files
const requiredFiles = [
  'assets/images/logo.png',
  'PRIVACY_POLICY.md',
  'TERMS_OF_SERVICE.md'
];

console.log('🔍 Checking required files...');
let missingFiles = [];

requiredFiles.forEach(file => {
  if (!fs.existsSync(file)) {
    missingFiles.push(file);
    console.log(`   ❌ Missing: ${file}`);
  } else {
    console.log(`   ✅ Found: ${file}`);
  }
});

if (missingFiles.length > 0) {
  console.error('\n❌ Missing required files. Please create them before building.');
  process.exit(1);
}

console.log('\n✅ All required files found!\n');

// Build commands
const commands = [
  {
    name: 'Clean install dependencies',
    command: 'npm ci --production=false'
  },
  {
    name: 'Run linting',
    command: 'npm run lint'
  },
  {
    name: 'Build for iOS',
    command: 'npx expo run:ios --configuration Release'
  }
];

// Execute commands
for (const cmd of commands) {
  try {
    console.log(`🔄 ${cmd.name}...`);
    execSync(cmd.command, { stdio: 'inherit' });
    console.log(`✅ ${cmd.name} completed successfully!\n`);
  } catch (error) {
    console.error(`❌ ${cmd.name} failed:`, error.message);
    process.exit(1);
  }
}

console.log('🎉 Production build completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Test the app thoroughly on a physical device');
console.log('2. Create App Store screenshots');
console.log('3. Upload build to App Store Connect');
console.log('4. Submit for App Store review');
console.log('\n📚 Resources:');
console.log('- App Store Metadata: APP_STORE_METADATA.md');
console.log('- Privacy Policy: PRIVACY_POLICY.md');
console.log('- Terms of Service: TERMS_OF_SERVICE.md'); 