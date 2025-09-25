# Caldera Repository Audit & Gap Analysis

## Executive Summary

The existing Caldera repository contains a **partial Next.js 15 web application** with a NestJS backend API. The web app uses Tailwind CSS v4 with custom luxury branding (emerald/gold theme) but lacks the required Expajo design system tokens and component architecture specified in the requirements.

## Current State Analysis

### ✅ What Exists
- **Framework**: Next.js 15 (App Router) with TypeScript strict
- **Styling**: Tailwind CSS v4 with custom luxury theme
- **UI Components**: Basic Radix UI components with custom styling
- **Forms**: TanStack Form + Zod integration
- **Icons**: Lucide React
- **State Management**: SWR for data fetching
- **Backend**: NestJS API with comprehensive DTOs
- **Database**: Supabase integration
- **PWA**: Next-PWA configuration
- **Fonts**: Playfair Display + Inter (close to required Lato)

### ❌ Critical Gaps

| Area | Current | Required | Gap |
|------|---------|----------|-----|
| **Design Tokens** | Emerald/Gold luxury theme | Primary #4362FF, Secondary #7530FF, Accent #039855, BG1 #F7F7FF | Complete mismatch |
| **Typography** | Playfair + Inter | Playfair + Lato | Font family mismatch |
| **Spacing Scale** | Custom values | 8px base scale | Not implemented |
| **Button Radius** | 2xl (1.25rem) | 40px pill radius | Incorrect radius |
| **Button Gradients** | Solid colors | Linear gradient primary→secondary | Missing gradients |
| **UI Library** | Radix UI + custom | NextUI/HeroUI + custom | Wrong base library |
| **Date Picker** | Not implemented | Mantine DateRangePicker | Missing entirely |
| **Testing** | None | Vitest + RTL + Playwright | No testing setup |
| **Storybook** | None | Required for components | Missing entirely |
| **SEO** | Basic metadata | Comprehensive OG/Twitter meta | Incomplete |
| **State Management** | SWR | Redux Toolkit Query | Wrong state solution |
| **Component Architecture** | Basic components | Design system with variants | Needs restructuring |

### 🔍 Detailed Component Inventory

**Existing Components:**
- `Button` - Custom with CVA, wrong styling
- `Badge` - Basic implementation
- `Card` - Basic card component
- `Dialog` - Radix UI wrapper
- `Input` - Basic input
- `Select` - Radix UI wrapper
- `Textarea` - Basic textarea
- `Toast` - Radix UI wrapper
- `Tooltip` - Radix UI wrapper
- `Navbar` - Custom navigation
- `Footer` - Basic footer
- `Skeleton` - Loading skeleton

**Missing Required Components:**
- DateRangePicker (Mantine wrapper)
- Stepper
- Carousel
- Slider
- Accordion
- Chips/Pills (selectable/multi)
- Action Button with Icon
- Typography system (Heading, Text variants)

## Action Plan

### Phase 1: Foundation Reset (High Priority)
1. **Replace Design System**
   - Update Tailwind config with Expajo tokens
   - Replace color scheme (emerald/gold → primary/secondary/accent)
   - Implement 8px spacing scale
   - Add gradient utilities
   - Update button radius to 40px

2. **Typography Overhaul**
   - Replace Inter with Lato
   - Implement typography scale (H1 48px, H6 28px, etc.)
   - Create Heading and Text component variants

3. **Component Library Migration**
   - Replace Radix UI with NextUI/HeroUI
   - Implement CVA-based component variants
   - Add missing components (DateRange, Stepper, etc.)

### Phase 2: Architecture Enhancement (Medium Priority)
4. **State Management**
   - Replace SWR with Redux Toolkit Query
   - Implement typed API layer

5. **Testing Infrastructure**
   - Add Vitest + React Testing Library
   - Add Playwright for E2E
   - Add Storybook for component development

6. **SEO & Performance**
   - Implement comprehensive metadata
   - Add sitemap generation
   - Optimize images and performance

### Phase 3: Feature Implementation (Medium Priority)
7. **Route Structure**
   - Align with Figma IA
   - Implement proper layouts
   - Add missing pages

8. **Data Contracts**
   - Align frontend types with backend DTOs
   - Implement proper validation

## PR Checklist

### 🔧 Infrastructure PRs
- [ ] `feat(design): migrate to Expajo design tokens`
- [ ] `feat(ui): replace Radix with NextUI/HeroUI`
- [ ] `feat(typography): implement Lato + typography scale`
- [ ] `feat(components): add missing UI components`
- [ ] `feat(forms): implement Mantine DateRangePicker`
- [ ] `feat(state): migrate from SWR to Redux Toolkit Query`

### 🧪 Quality & Testing PRs
- [ ] `chore(testing): add Vitest + RTL + Playwright`
- [ ] `chore(storybook): add component stories and a11y`
- [ ] `feat(seo): comprehensive metadata and sitemap`
- [ ] `ci: add typecheck, lint, unit, e2e pipelines`

### 🚀 Feature PRs
- [ ] `feat(routes): implement Figma-aligned IA`
- [ ] `feat(pages): home, search, packages, checkout`
- [ ] `feat(api): typed client with Zod validation`
- [ ] `feat(analytics): event instrumentation`

## Migration Strategy

### Option A: Incremental Migration (Recommended)
- Keep existing structure, gradually replace components
- Maintain backward compatibility during transition
- Lower risk, longer timeline

### Option B: Complete Rewrite
- Create new `apps/expajo-web` directory
- Implement from scratch with correct architecture
- Higher risk, faster delivery

## Recommendation

**Proceed with Option A (Incremental Migration)** because:
1. Existing codebase has solid foundation
2. Backend API is well-structured
3. Can maintain functionality during migration
4. Lower risk of breaking existing features

## Next Steps

1. Start with design token migration
2. Update typography system
3. Replace core UI components
4. Add missing components
5. Implement testing infrastructure
6. Add comprehensive SEO

---

*Generated on: $(date)*
*Repository: https://github.com/calderalux/caldera.git*
*Target: Expajo Web App UI Implementation*

