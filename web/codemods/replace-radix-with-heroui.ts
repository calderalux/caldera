#!/usr/bin/env ts-node

/**
 * Codemod to replace Radix UI imports with HeroUI equivalents
 * Run with: npx ts-node codemods/replace-radix-with-heroui.ts
 */

import * as fs from 'fs';
import * as path from 'path';
import * as glob from 'glob';

// Mapping of Radix UI components to HeroUI equivalents
const RADIX_TO_HEROUI_MAP = {
  '@radix-ui/react-accordion': '@heroui-org/react',
  '@radix-ui/react-dialog': '@heroui-org/react',
  '@radix-ui/react-dropdown-menu': '@heroui-org/react',
  '@radix-ui/react-select': '@heroui-org/react',
  '@radix-ui/react-slider': '@heroui-org/react',
  '@radix-ui/react-tabs': '@heroui-org/react',
  '@radix-ui/react-toast': '@heroui-org/react',
  '@radix-ui/react-tooltip': '@heroui-org/react',
};

// Component name mappings
const COMPONENT_MAP = {
  'Accordion': 'Accordion',
  'AccordionItem': 'AccordionItem',
  'AccordionTrigger': 'AccordionTrigger',
  'AccordionContent': 'AccordionContent',
  'Dialog': 'Modal',
  'DialogTrigger': 'ModalTrigger',
  'DialogContent': 'ModalContent',
  'DialogHeader': 'ModalHeader',
  'DialogTitle': 'ModalTitle',
  'DialogDescription': 'ModalBody',
  'DialogFooter': 'ModalFooter',
  'DropdownMenu': 'Dropdown',
  'DropdownMenuTrigger': 'DropdownTrigger',
  'DropdownMenuContent': 'DropdownMenu',
  'DropdownMenuItem': 'DropdownItem',
  'Select': 'Select',
  'SelectTrigger': 'SelectTrigger',
  'SelectContent': 'SelectContent',
  'SelectItem': 'SelectItem',
  'Slider': 'Slider',
  'SliderTrack': 'SliderTrack',
  'SliderRange': 'SliderRange',
  'SliderThumb': 'SliderThumb',
  'Tabs': 'Tabs',
  'TabsList': 'TabsList',
  'TabsTrigger': 'TabsTrigger',
  'TabsContent': 'TabsContent',
  'Toast': 'Toast',
  'ToastProvider': 'ToastProvider',
  'ToastViewport': 'ToastViewport',
  'ToastTitle': 'ToastTitle',
  'ToastDescription': 'ToastDescription',
  'ToastAction': 'ToastAction',
  'ToastClose': 'ToastClose',
  'Tooltip': 'Tooltip',
  'TooltipTrigger': 'TooltipTrigger',
  'TooltipContent': 'TooltipContent',
};

function transformFile(filePath: string): void {
  const content = fs.readFileSync(filePath, 'utf8');
  let transformed = content;

  // Replace imports
  Object.entries(RADIX_TO_HEROUI_MAP).forEach(([radixImport, herouiImport]) => {
    const importRegex = new RegExp(`import\\s*{([^}]+)}\\s*from\\s*['"]${radixImport.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"]`, 'g');
    
    transformed = transformed.replace(importRegex, (match, imports) => {
      const componentNames = imports.split(',').map((name: string) => name.trim());
      const mappedComponents = componentNames.map((name: string) => {
        const mapped = COMPONENT_MAP[name] || name;
        return mapped;
      });
      
      return `import { ${mappedComponents.join(', ')} } from '${herouiImport}'`;
    });
  });

  // Replace component usage
  Object.entries(COMPONENT_MAP).forEach(([radixComponent, herouiComponent]) => {
    if (radixComponent !== herouiComponent) {
      const componentRegex = new RegExp(`<${radixComponent}([^>]*)>`, 'g');
      transformed = transformed.replace(componentRegex, `<${herouiComponent}$1>`);
      
      const closingRegex = new RegExp(`</${radixComponent}>`, 'g');
      transformed = transformed.replace(closingRegex, `</${herouiComponent}>`);
    }
  });

  if (transformed !== content) {
    fs.writeFileSync(filePath, transformed);
    console.log(`✅ Transformed: ${filePath}`);
  }
}

function main(): void {
  const srcFiles = glob.sync('src/**/*.{ts,tsx}', { cwd: process.cwd() });
  
  console.log('🔄 Starting Radix UI → HeroUI migration...');
  console.log(`📁 Found ${srcFiles.length} files to process`);
  
  srcFiles.forEach(transformFile);
  
  console.log('✅ Migration complete!');
  console.log('\n📋 Next steps:');
  console.log('1. Run: npm install');
  console.log('2. Check for any remaining Radix UI imports');
  console.log('3. Test components for visual parity');
  console.log('4. Update Storybook stories if needed');
}

if (require.main === module) {
  main();
}
