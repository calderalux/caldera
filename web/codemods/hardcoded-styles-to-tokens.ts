#!/usr/bin/env ts-node

/**
 * Codemod to replace hardcoded styles with design tokens
 * Run with: npx ts-node codemods/hardcoded-styles-to-tokens.ts
 */

import * as fs from 'fs';
import * as glob from 'glob';

// Color mappings
const COLOR_MAP = {
  '#4362FF': 'primary',
  '#7530FF': 'secondary', 
  '#039855': 'accent',
  '#F7F7FF': 'bg-1',
  '#FFFFFF': 'bg-2',
  '#F8FAFC': 'bg-3',
  '#111827': 'text-primary',
  '#6B7280': 'text-secondary',
  '#9CA3AF': 'text-tertiary',
  '#FFFFFF': 'text-inverse',
};

// Font family mappings
const FONT_MAP = {
  "'Playfair Display'": 'font-heading',
  'Playfair Display': 'font-heading',
  "'Lato'": 'font-body',
  'Lato': 'font-body',
};

function transformFile(filePath: string): void {
  const content = fs.readFileSync(filePath, 'utf8');
  let transformed = content;

  // Replace hardcoded colors in className
  Object.entries(COLOR_MAP).forEach(([hex, token]) => {
    const colorRegex = new RegExp(`(?:bg-|text-|border-)?${hex.replace('#', '')}`, 'g');
    transformed = transformed.replace(colorRegex, token);
  });

  // Replace hardcoded colors in style props
  Object.entries(COLOR_MAP).forEach(([hex, token]) => {
    const styleRegex = new RegExp(`(backgroundColor|color|borderColor):\\s*['"]${hex}['"]`, 'g');
    transformed = transformed.replace(styleRegex, `$1: 'var(--color-${token})'`);
  });

  // Replace font families
  Object.entries(FONT_MAP).forEach(([font, token]) => {
    const fontRegex = new RegExp(`fontFamily:\\s*['"]${font.replace(/'/g, "\\'")}['"]`, 'g');
    transformed = transformed.replace(fontRegex, `fontFamily: 'var(--font-${token})'`);
  });

  if (transformed !== content) {
    fs.writeFileSync(filePath, transformed);
    console.log(`✅ Transformed: ${filePath}`);
  }
}

function main(): void {
  const srcFiles = glob.sync('src/**/*.{ts,tsx,css}', { cwd: process.cwd() });
  
  console.log('🔄 Starting hardcoded styles → tokens migration...');
  console.log(`📁 Found ${srcFiles.length} files to process`);
  
  srcFiles.forEach(transformFile);
  
  console.log('✅ Migration complete!');
}

if (require.main === module) {
  main();
}
