# Caldera Web → Expajo CORE UI Stack Migration Report

## Executive Summary

This report documents the migration of the Caldera web codebase to Expajo's CORE UI stack, identifying non-compliant libraries, components requiring replacement, and migration complexity assessment.

## Current State Analysis

### ✅ Compliant Dependencies
- **Next.js**: `15.5.0` (App Router compatible)
- **TypeScript**: `^5` (strict mode enabled)
- **Tailwind CSS**: `^3.4.0` with design tokens already configured
- **Lucide React**: `^0.541.0` (icons)
- **TanStack Form**: `^1.19.2` + Zod adapter
- **Mantine Dates**: `^7.4.0` (date picker)
- **Framer Motion**: `^11.0.8` (animations)
- **SWR**: `^2.3.6` (data fetching)

### ❌ Non-Compliant Dependencies (Require Removal/Replacement)

#### 1. Radix UI Primitives (HIGH PRIORITY)
- `@radix-ui/react-accordion`: `^1.2.1`
- `@radix-ui/react-dialog`: `^1.1.15`
- `@radix-ui/react-dropdown-menu`: `^2.1.2`
- `@radix-ui/react-select`: `^2.2.6`
- `@radix-ui/react-slider`: `^1.2.1`
- `@radix-ui/react-tabs`: `^1.1.13`
- `@radix-ui/react-toast`: `^1.2.15`
- `@radix-ui/react-tooltip`: `^1.2.8`

**Impact**: Currently unused in components but installed. Safe to remove.

#### 2. Alternative UI Libraries (MEDIUM PRIORITY)
- `@nextui-org/react`: `^2.4.9` → Replace with HeroUI
- `@heroicons/react`: `^2.1.1` → Replace with Lucide React

#### 3. React Version (HIGH PRIORITY)
- `react`: `19.1.0` → Downgrade to `^18.x` for App Router compatibility
- `react-dom`: `19.1.0` → Downgrade to `^18.x`

#### 4. State Management (LOW PRIORITY)
- `@reduxjs/toolkit`: `^2.2.1` → Evaluate removal (minimal usage)
- `react-redux`: `^9.1.0` → Evaluate removal

#### 5. Carousel Library (MEDIUM PRIORITY)
- `embla-carousel-react`: `^8.3.0` → Replace with Framer Motion carousel

#### 6. Utility Libraries (LOW PRIORITY)
- `react-qrcode-logo`: `^4.0.0` → Keep (specialized functionality)

## Component Migration Analysis

### Current Component State
✅ **Already Compliant**:
- `Button.tsx` - Uses design tokens, proper styling
- `Accordion.tsx` - Custom implementation, no Radix dependency
- `DateRangePicker.tsx` - Uses Mantine (compliant)

❌ **Requires Migration**:
- No components currently use Radix UI primitives
- All components use Lucide React icons (compliant)
- Tailwind tokens are properly implemented

### Design Token Compliance
✅ **Already Implemented**:
- Colors: Primary `#4362FF`, Secondary `#7530FF`, Accent `#039855`, Background `#F7F7FF`
- Typography: Playfair (headings), Lato (body) with proper font sizes
- Spacing: 8px scale implemented
- Border radius: `pill: 40px` for buttons
- Gradients: Primary gradient implemented

## Migration Complexity Assessment

### Low Risk (Immediate)
1. **Remove Radix UI packages** - No components currently use them
2. **Downgrade React to 18.x** - Straightforward version change
3. **Remove @heroicons/react** - Replace with Lucide (already used)

### Medium Risk (Requires Testing)
1. **Replace @nextui-org with HeroUI** - Need to verify component compatibility
2. **Replace embla-carousel with Framer Motion** - Custom carousel implementation needed

### Low Risk (Optional)
1. **Remove Redux Toolkit** - Minimal usage, can be replaced with SWR/local state

## Migration Plan

### Phase 1: Package Cleanup (Low Risk)
- Remove all Radix UI packages
- Downgrade React to 18.x
- Remove @heroicons/react
- Remove unused carousel library

### Phase 2: UI Library Migration (Medium Risk)
- Replace @nextui-org with HeroUI
- Update component imports
- Test visual parity

### Phase 3: State Management Cleanup (Low Risk)
- Evaluate Redux usage
- Migrate to SWR/local state where appropriate

### Phase 4: Testing & Validation
- Add Storybook stories for all components
- Add unit tests with Vitest
- Add Playwright e2e tests
- Visual regression testing

## Risk Mitigation

1. **Backup current state** before migration
2. **Incremental migration** with atomic PRs
3. **Visual regression testing** at each step
4. **Component-by-component** replacement to isolate issues

## Estimated Timeline

- **Phase 1**: 1-2 hours (package cleanup)
- **Phase 2**: 4-6 hours (UI library migration)
- **Phase 3**: 2-3 hours (state management)
- **Phase 4**: 6-8 hours (testing & validation)

**Total**: 13-19 hours

## Success Criteria

- [ ] No Radix UI imports remain
- [ ] React 18.x compatibility
- [ ] HeroUI components replace NextUI
- [ ] All design tokens properly implemented
- [ ] Visual parity maintained
- [ ] All tests passing
- [ ] Storybook stories complete
- [ ] Performance budgets met
- [ ] Accessibility compliance (WCAG 2.1 AA)

## Next Steps

1. Generate package.json migration diff
2. Create codemods for automated replacements
3. Execute migration in phases
4. Validate each phase before proceeding
5. Document any deviations or issues
