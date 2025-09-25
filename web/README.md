# Expajo Web App

A luxury travel platform built with Next.js 14, TypeScript, and Tailwind CSS, featuring a comprehensive design system and modern development practices.

## 🚀 Features

- **Modern Stack**: Next.js 14 App Router, TypeScript strict, React 18
- **Design System**: Custom Tailwind theme with Expajo design tokens
- **UI Components**: Comprehensive component library with Storybook
- **Testing**: Vitest, React Testing Library, Playwright E2E
- **State Management**: Redux Toolkit Query for API state
- **Forms**: TanStack Form with Zod validation
- **Date Picker**: Mantine DateRangePicker integration
- **SEO**: Comprehensive metadata, sitemap, robots.txt
- **PWA**: Progressive Web App capabilities
- **Accessibility**: WCAG compliant components

## 🎨 Design System

### Colors
- **Primary**: #4362FF (Blue)
- **Secondary**: #7530FF (Purple) 
- **Accent**: #039855 (Green)
- **Background**: #F7F7FF (Light Blue)

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Lato (sans-serif)
- **Scale**: H1 48px, H6 28px, Body 16px, Caption 14px

### Spacing
- **Base Unit**: 8px
- **Scale**: 4px, 8px, 16px, 24px, 32px, 40px, 48px, etc.

### Components
- **Buttons**: Primary (gradient), Outline, Ghost, Link variants
- **Cards**: Multiple variants with hover effects
- **Badges/Chips**: Selectable, removable, multiple colors
- **Date Picker**: Mantine integration with custom styling
- **Stepper**: Horizontal/vertical with status indicators
- **Carousel**: Auto-play, dots, arrows, responsive
- **Modal**: Accessible dialog with backdrop

## 🛠️ Development

### Prerequisites
- Node.js 18+
- pnpm 8+

### Installation

#### Quick Setup (Windows)
```powershell
# Run the setup script
.\setup.ps1
```

#### Manual Setup
```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Run tests
pnpm test

# Run E2E tests
pnpm test:e2e

# Start Storybook
pnpm storybook

# Build for production
pnpm build
```

#### Troubleshooting
If you encounter the "Cannot read properties of undefined" error:

1. **Clear node_modules and reinstall:**
   ```bash
   rm -rf node_modules pnpm-lock.yaml
   pnpm install
   ```

2. **Verify Tailwind configuration:**
   - Ensure `tailwind.config.js` exists (not `.ts`)
   - Check that `postcss.config.js` is present
   - Verify `globals.css` uses `@tailwind` directives

3. **Test components individually:**
   - Visit `/test` page to verify components render
   - Check browser console for specific errors

### Scripts
- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm test` - Run unit tests
- `pnpm test:ui` - Run tests with UI
- `pnpm test:coverage` - Run tests with coverage
- `pnpm test:e2e` - Run E2E tests
- `pnpm storybook` - Start Storybook
- `pnpm lint` - Run ESLint
- `pnpm format` - Format code with Prettier

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (public)/          # Public routes
│   ├── (secure)/          # Protected routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── sitemap.ts         # Sitemap generation
│   └── robots.ts          # Robots.txt generation
├── components/            # React components
│   ├── design/            # Design system components
│   ├── forms/             # Form components
│   └── ui/                # UI components
├── lib/                   # Utilities and configurations
│   ├── api/               # API layer (RTK Query)
│   └── store.ts           # Redux store
├── mocks/                 # MSW API mocks
├── test/                  # Test utilities
└── types/                 # TypeScript types
```

## 🧪 Testing

### Unit Tests (Vitest + RTL)
```bash
pnpm test
```

### E2E Tests (Playwright)
```bash
pnpm test:e2e
```

### Component Stories (Storybook)
```bash
pnpm storybook
```

## 🎯 API Integration

The app integrates with a NestJS backend API with the following endpoints:

- `GET /api/packages` - List travel packages
- `GET /api/packages/:id` - Get package details
- `GET /api/destinations` - List destinations
- `POST /api/bookings` - Create booking
- `GET /api/reviews` - Get reviews

## 🔧 Configuration

### Environment Variables
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
```

### Tailwind Configuration
The Tailwind config includes:
- Custom color palette
- Typography scale
- 8px spacing system
- Custom animations
- Component variants

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Breakpoints**: xs (475px), sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
- **Typography**: Responsive font sizes with clamp()
- **Components**: Adaptive layouts and interactions

## ♿ Accessibility

- **WCAG 2.1 AA** compliant
- **Keyboard Navigation** support
- **Screen Reader** friendly
- **Focus Management** with visible focus rings
- **Color Contrast** meets accessibility standards
- **Semantic HTML** structure

## 🚀 Performance

- **Next.js 14** with App Router
- **Image Optimization** with next/image
- **Code Splitting** and lazy loading
- **Bundle Analysis** and optimization
- **PWA** capabilities for offline support

## 📦 Deployment

### Vercel (Recommended)
```bash
# Deploy to Vercel
vercel --prod
```

### Docker
```bash
# Build Docker image
docker build -t expajo-web .

# Run container
docker run -p 3000:3000 expajo-web
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Run the test suite
6. Submit a pull request

### Development Guidelines

- Follow TypeScript strict mode
- Use the design system components
- Write tests for new features
- Follow the established file structure
- Use conventional commit messages

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the Storybook documentation
- Review the component tests for usage examples

---

Built with ❤️ by the Expajo Team