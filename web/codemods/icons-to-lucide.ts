#!/usr/bin/env ts-node

/**
 * Codemod to replace @heroicons/react with lucide-react
 * Run with: npx ts-node codemods/icons-to-lucide.ts
 */

import * as fs from 'fs';
import * as glob from 'glob';

// Icon name mappings from Heroicons to Lucide
const ICON_MAP = {
  'HomeIcon': 'Home',
  'UserIcon': 'User',
  'SearchIcon': 'Search',
  'MenuIcon': 'Menu',
  'XMarkIcon': 'X',
  'ChevronDownIcon': 'ChevronDown',
  'ChevronUpIcon': 'ChevronUp',
  'ChevronLeftIcon': 'ChevronLeft',
  'ChevronRightIcon': 'ChevronRight',
  'StarIcon': 'Star',
  'HeartIcon': 'Heart',
  'ShareIcon': 'Share2',
  'ClockIcon': 'Clock',
  'UsersIcon': 'Users',
  'ShieldIcon': 'Shield',
  'MapPinIcon': 'MapPin',
  'CalendarIcon': 'Calendar',
  'MailIcon': 'Mail',
  'PhoneIcon': 'Phone',
  'GlobeIcon': 'Globe',
  'FacebookIcon': 'Facebook',
  'TwitterIcon': 'Twitter',
  'InstagramIcon': 'Instagram',
  'LinkedinIcon': 'Linkedin',
  'MessageCircleIcon': 'MessageCircle',
  'CheckCircleIcon': 'CheckCircle',
  'ExclamationTriangleIcon': 'AlertTriangle',
  'InformationCircleIcon': 'Info',
  'CheckIcon': 'Check',
  'PlusIcon': 'Plus',
  'MinusIcon': 'Minus',
  'ArrowRightIcon': 'ArrowRight',
  'ArrowLeftIcon': 'ArrowLeft',
  'ArrowUpIcon': 'ArrowUp',
  'ArrowDownIcon': 'ArrowDown',
};

function transformFile(filePath: string): void {
  const content = fs.readFileSync(filePath, 'utf8');
  let transformed = content;

  // Replace import statement
  if (content.includes('@heroicons/react')) {
    transformed = transformed.replace(
      /import\s*{([^}]+)}\s*from\s*['"]@heroicons\/react['"]/g,
      (match, imports) => {
        const iconNames = imports.split(',').map((name: string) => name.trim());
        const mappedIcons = iconNames.map((name: string) => {
          const mapped = ICON_MAP[name] || name.replace('Icon', '');
          return mapped;
        });
        return `import { ${mappedIcons.join(', ')} } from 'lucide-react'`;
      }
    );
  }

  // Replace icon usage
  Object.entries(ICON_MAP).forEach(([heroIcon, lucideIcon]) => {
    const iconRegex = new RegExp(`<${heroIcon}([^>]*)>`, 'g');
    transformed = transformed.replace(iconRegex, `<${lucideIcon}$1>`);
    
    const closingRegex = new RegExp(`</${heroIcon}>`, 'g');
    transformed = transformed.replace(closingRegex, `</${lucideIcon}>`);
  });

  if (transformed !== content) {
    fs.writeFileSync(filePath, transformed);
    console.log(`✅ Transformed: ${filePath}`);
  }
}

function main(): void {
  const srcFiles = glob.sync('src/**/*.{ts,tsx}', { cwd: process.cwd() });
  
  console.log('🔄 Starting Heroicons → Lucide migration...');
  console.log(`📁 Found ${srcFiles.length} files to process`);
  
  srcFiles.forEach(transformFile);
  
  console.log('✅ Migration complete!');
}

if (require.main === module) {
  main();
}
