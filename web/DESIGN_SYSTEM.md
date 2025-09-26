# Expajo Design System Documentation

## 🎨 Overview

The Expajo Design System is a comprehensive collection of design tokens, components, and guidelines that ensure consistency and excellence across the luxury travel platform. Built with modern web technologies and accessibility in mind.

## 🌈 Color Palette

### Primary Colors
- **Primary Blue**: `#4362FF` - Main brand color for CTAs and highlights
- **Secondary Purple**: `#7530FF` - Secondary actions and accents
- **Accent Green**: `#039855` - Success states and positive indicators

### Background Colors
- **BG 1**: `#F7F7FF` - Main background (light blue tint)
- **BG 2**: `#FFFFFF` - Card and content backgrounds
- **BG 3**: `#F8FAFC` - Subtle background variations

### Semantic Colors
- **Success**: `#039855` - Confirmations and positive feedback
- **Warning**: `#F59E0B` - Caution and attention states
- **Error**: `#DC2626` - Errors and critical actions
- **Info**: `#3B82F6` - Informational content

### Neutral Scale
- **Gray 50**: `#F9FAFB` - Lightest backgrounds
- **Gray 100**: `#F3F4F6` - Subtle borders
- **Gray 200**: `#E5E7EB` - Light borders
- **Gray 300**: `#D1D5DB` - Medium borders
- **Gray 400**: `#9CA3AF` - Placeholder text
- **Gray 500**: `#6B7280` - Secondary text
- **Gray 600**: `#4B5563` - Body text
- **Gray 700**: `#374151` - Headings
- **Gray 800**: `#1F2937` - Dark text
- **Gray 900**: `#111827` - Primary text

## 📝 Typography

### Font Families
- **Headings**: Playfair Display (serif) - Elegant and sophisticated
- **Body**: Lato (sans-serif) - Clean and readable

### Type Scale
```css
/* Headings */
h1: 48px / 1.1 / 700 (Desktop) | clamp(32px, 5vw, 48px) (Responsive)
h2: 40px / 1.2 / 600 (Desktop) | clamp(28px, 4vw, 40px) (Responsive)
h3: 36px / 1.25 / 600
h4: 32px / 1.3 / 600
h5: 28px / 1.35 / 600
h6: 28px / 1.4 / 600

/* Body Text */
body: 16px / 1.6 / 400 (Desktop) | clamp(12px, 2vw, 16px) (Responsive)
body-sm: 12px / 1.6 / 400
caption: 14px / 1.5 / 400
caption-sm: 10px / 1.5 / 400
```

## 📏 Spacing System

### 8px Base Scale
- **0.5**: 4px
- **1**: 8px
- **1.5**: 12px
- **2**: 16px
- **2.5**: 20px
- **3**: 24px
- **3.5**: 28px
- **4**: 32px
- **5**: 40px
- **6**: 48px
- **8**: 64px
- **10**: 80px
- **12**: 96px
- **16**: 128px
- **20**: 160px
- **24**: 192px
- **32**: 256px

## 🔘 Border Radius

- **none**: 0px
- **sm**: 4px
- **DEFAULT**: 8px
- **md**: 12px
- **lg**: 16px
- **xl**: 20px
- **2xl**: 24px
- **3xl**: 32px
- **pill**: 20px (Button radius)
- **full**: 9999px (Circular elements)

## 🎭 Shadows

### Standard Shadows
- **sm**: `0 1px 2px 0 rgb(0 0 0 / 0.05)`
- **DEFAULT**: `0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)`
- **md**: `0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`
- **lg**: `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`
- **xl**: `0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)`
- **2xl**: `0 25px 50px -12px rgb(0 0 0 / 0.25)`

### Custom Shadows
- **luxury**: `0 10px 30px rgba(0, 0, 0, 0.08)` - Premium card shadows
- **luxury-lg**: `0 20px 40px rgba(0, 0, 0, 0.12)` - Elevated elements
- **glow**: `0 0 20px rgba(67, 98, 255, 0.3)` - Primary glow effect
- **glow-secondary**: `0 0 20px rgba(117, 48, 255, 0.3)` - Secondary glow effect

## 🎨 Gradients

### Brand Gradients
- **gradient-primary**: `linear-gradient(135deg, #4362FF 0%, #7530FF 100%)`
- **gradient-secondary**: `linear-gradient(135deg, #7530FF 0%, #4362FF 100%)`
- **gradient-accent**: `linear-gradient(135deg, #039855 0%, #10B981 100%)`

### Background Gradients
- **gradient-hero**: `linear-gradient(135deg, #F7F7FF 0%, #E0E7FF 100%)`
- **gradient-card**: `linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%)`

## 🧩 Components

### Button Variants

#### Primary Button
```tsx
<Button variant="primary" size="sm">
  Primary Action
</Button>
```
- **Background**: Gradient primary
- **Text**: White
- **Radius**: 40px (pill)
- **Hover**: Scale 105%, glow effect
- **Active**: Scale 95%

#### Outline Button
```tsx
<Button variant="outline" size="sm">
  Secondary Action
</Button>
```
- **Background**: Transparent
- **Border**: 2px primary color
- **Text**: Primary color
- **Hover**: Fill with primary, text white

#### Ghost Button
```tsx
<Button variant="ghost" size="sm">
  Subtle Action
</Button>
```
- **Background**: Transparent
- **Text**: Primary color
- **Hover**: Light primary background

### Card Variants

#### Default Card
```tsx
<Card variant="default">
  <CardContent>Content</CardContent>
</Card>
```
- **Background**: White
- **Border**: Light gray
- **Shadow**: Luxury shadow
- **Hover**: Elevated shadow, slight lift

#### Elevated Card
```tsx
<Card variant="elevated">
  <CardContent>Content</CardContent>
</Card>
```
- **Background**: White
- **Shadow**: 2xl shadow
- **Hover**: Enhanced shadow

#### Glass Card
```tsx
<Card variant="glass">
  <CardContent>Content</CardContent>
</Card>
```
- **Background**: Semi-transparent white
- **Backdrop**: Blur effect
- **Border**: Subtle white border

### Badge Variants

#### Default Badge
```tsx
<Badge variant="default">Default</Badge>
```
- **Background**: Primary color
- **Text**: White
- **Shape**: Pill

#### Accent Badge
```tsx
<Badge variant="accent">Accent</Badge>
```
- **Background**: Accent color
- **Text**: White

#### Outline Badge
```tsx
<Badge variant="outline">Outline</Badge>
```
- **Background**: Transparent
- **Border**: Primary color
- **Text**: Primary color

## 🎯 Layout Principles

### Grid System
- **Container**: Max-width 7xl (1280px)
- **Breakpoints**: xs (475px), sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
- **Gutters**: 16px (mobile), 24px (desktop)

### Spacing Guidelines
- **Section Padding**: py-20 (80px vertical)
- **Component Spacing**: gap-6 (24px) for related elements
- **Content Margins**: mb-6 (24px) between content blocks

## ♿ Accessibility

### Color Contrast
- **AA Compliance**: All text meets WCAG 2.1 AA standards
- **Focus States**: 2px outline with primary color
- **Interactive Elements**: Clear hover and active states

### Keyboard Navigation
- **Tab Order**: Logical flow through interactive elements
- **Focus Indicators**: Visible focus rings on all interactive elements
- **Skip Links**: Available for screen readers

### Screen Reader Support
- **Semantic HTML**: Proper heading hierarchy and landmarks
- **ARIA Labels**: Descriptive labels for interactive elements
- **Alt Text**: Meaningful descriptions for images

## 📱 Responsive Design

### Mobile First Approach
- **Base Styles**: Mobile-optimized
- **Progressive Enhancement**: Desktop features added with media queries
- **Touch Targets**: Minimum 44px for interactive elements

### Breakpoint Strategy
```css
/* Mobile First */
.component { /* Mobile styles */ }

@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
```

## 🎨 Animation Guidelines

### Timing Functions
- **Standard**: `ease-out` for most interactions
- **Bounce**: `ease-in-out` for playful elements
- **Smooth**: `ease` for continuous animations

### Duration Scale
- **Fast**: 150ms (micro-interactions)
- **Standard**: 200ms (hover states)
- **Slow**: 300ms (page transitions)
- **Slower**: 500ms (complex animations)

### Animation Principles
- **Purposeful**: Every animation serves a function
- **Consistent**: Same timing and easing across similar elements
- **Subtle**: Enhance UX without being distracting
- **Respectful**: Honor user's motion preferences

## 🛠️ Implementation

### CSS Custom Properties
```css
:root {
  --color-primary: #4362FF;
  --color-secondary: #7530FF;
  --color-accent: #039855;
  --spacing-1: 8px;
  --radius-pill: 40px;
  --shadow-luxury: 0 10px 30px rgba(0, 0, 0, 0.08);
}
```

### Tailwind Configuration
```js
module.exports = {
  theme: {
    extend: {
      colors: { /* Custom color palette */ },
      fontFamily: { /* Typography scale */ },
      spacing: { /* 8px base scale */ },
      borderRadius: { /* Custom radius values */ },
      boxShadow: { /* Custom shadows */ },
      backgroundImage: { /* Gradients */ }
    }
  }
}
```

## 📚 Usage Guidelines

### Do's
- ✅ Use the established color palette consistently
- ✅ Follow the 8px spacing system
- ✅ Use semantic HTML elements
- ✅ Test with screen readers
- ✅ Ensure adequate color contrast
- ✅ Use appropriate animation timing

### Don'ts
- ❌ Create custom colors outside the palette
- ❌ Use arbitrary spacing values
- ❌ Skip accessibility considerations
- ❌ Overuse animations
- ❌ Ignore responsive design
- ❌ Use low contrast color combinations

## 🔄 Maintenance

### Version Control
- **Design Tokens**: Version controlled in Tailwind config
- **Components**: Documented in Storybook
- **Guidelines**: Updated in this documentation

### Updates
- **Breaking Changes**: Documented in changelog
- **New Components**: Added to Storybook
- **Token Updates**: Reflected across all components

---

*This design system ensures consistency, accessibility, and excellence across the Expajo luxury travel platform.*

