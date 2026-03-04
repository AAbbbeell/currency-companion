# 💱 CurrencyX - Real-Time Currency Converter

A modern, fast, and user-friendly currency converter application built with React, TypeScript, and Tailwind CSS. Convert between 150+ currencies with real-time exchange rates updated every 10 minutes.

![CurrencyX Screenshot](public/screenshot.png)

## ✨ Features

- 🔄 **Real-time Exchange Rates** - Rates updated every 10 minutes
- 🌍 **150+ Currencies** - Support for all major world currencies
- 🎨 **Dark/Light Mode** - Beautiful UI with theme switching
- ⚡ **Fast & Responsive** - Built with Vite for optimal performance
- 📱 **Mobile-First Design** - Works seamlessly on all devices
- 🔍 **SEO Optimized** - Comprehensive meta tags and structured data
- ♿ **Accessible** - Built with accessibility in mind
- 🎯 **Popular Rates** - Quick view of frequently used currency pairs
- 🔄 **Quick Swap** - Instantly swap between currencies
- 🎭 **Smooth Animations** - Framer Motion for delightful interactions

## 🚀 Live Demo

Visit the live application: [https://ab-converter.vercel.app/](https://ab-converter.vercel.app/)

## 🛠️ Technologies Used

### Core
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Navigation
- **TanStack Query** - Data fetching and caching

### UI & Styling
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Re-usable component library
- **Radix UI** - Headless UI primitives
- **Framer Motion** - Animation library
- **Lucide Icons** - Beautiful icon set

### State & API
- **React Hooks** - State management
- **Custom Hooks** - Reusable logic (useExchangeRates, useTheme)
- **Exchange Rate API** - Real-time currency data

### Development Tools
- **ESLint** - Code linting
- **Vitest** - Unit testing
- **TypeScript** - Static typing

## 📦 Installation

### Prerequisites
- Node.js 18+ or Bun
- npm, yarn, pnpm, or bun

### Clone the repository
```bash
git clone https://github.com/yourusername/currency-companion.git
cd currency-companion
```

### Install dependencies

Using npm:
```bash
npm install
```

Using bun (faster):
```bash
bun install
```

## 🏃 Running the Application

### Development Mode
```bash
# Using npm
npm run dev

# Using bun
bun run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build
```bash
# Build
npm run build

# Preview production build
npm run preview
```

### Testing
```bash
# Run tests
npm run test

# Run tests in watch mode
npm run test:watch
```

## 📁 Project Structure

```
currency-companion/
├── public/                  # Static assets
│   ├── robots.txt          # SEO - Search engine crawler rules
│   ├── sitemap.xml         # SEO - Site structure
│   └── site.webmanifest    # PWA manifest
├── src/
│   ├── components/         # React components
│   │   ├── ui/            # shadcn/ui components
│   │   ├── AmountInput.tsx
│   │   ├── ConversionResult.tsx
│   │   ├── CurrencyConverter.tsx
│   │   ├── CurrencySelector.tsx
│   │   └── PopularRates.tsx
│   ├── hooks/             # Custom React hooks
│   │   ├── useExchangeRates.ts
│   │   └── useTheme.ts
│   ├── lib/               # Utilities and helpers
│   │   ├── currencies.ts  # Currency data
│   │   ├── exchange-api.ts # API integration
│   │   └── utils.ts       # Utility functions
│   ├── pages/             # Page components
│   │   ├── Index.tsx
│   │   └── NotFound.tsx
│   ├── test/              # Test files
│   ├── App.tsx            # Main app component
│   └── main.tsx           # Entry point
├── index.html             # HTML template (SEO optimized)
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

## 🎯 Key Features Explained

### Real-Time Exchange Rates
The app uses TanStack Query to fetch and cache exchange rates efficiently:
- Automatic refetching every 10 minutes
- Background updates
- Cached data for instant UI
- Error handling and retry logic

### Theme Switching
A custom `useTheme` hook manages dark/light mode:
- Persists preference in localStorage
- Smooth transitions
- Syncs with system preferences

### Currency Selection
Searchable dropdown with:
- Flag emojis for visual identification
- Full currency names and codes
- Keyboard navigation

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
# Optional: If using a custom exchange rate API
VITE_EXCHANGE_API_KEY=your_api_key_here
VITE_EXCHANGE_API_URL=https://api.example.com
```

### Customizing Colors
Edit `tailwind.config.ts` to change the color scheme:

```typescript
theme: {
  extend: {
    colors: {
      primary: {...},
      // Customize your colors
    }
  }
}
```

## 🔍 SEO Optimization

This project includes comprehensive SEO optimizations:

✅ **Meta Tags**
- Optimized title and description
- Open Graph tags for social media
- Twitter Card tags
- Canonical URLs

✅ **Structured Data**
- JSON-LD WebApplication schema
- Rich snippets support

✅ **Technical SEO**
- Sitemap.xml
- Robots.txt
- PWA manifest
- Semantic HTML

✅ **Performance**
- Fast load times with Vite
- Code splitting
- Lazy loading
- Optimized bundle size

### Next Steps for SEO
1. Update `index.html` with your actual domain
2. Create social media images (og-image.png, twitter-image.png)
3. Generate favicons and app icons
4. Submit sitemap to Google Search Console
5. Add Google Analytics or tracking
6. Create blog content for additional pages

## 🚀 Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

### GitHub Pages
```bash
npm run build
# Deploy the 'dist' folder
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Exchange Rate API](https://exchangerate-api.com/) for currency data
- [shadcn/ui](https://ui.shadcn.com/) for beautiful components
- [Lucide Icons](https://lucide.dev/) for icons
- [Tailwind CSS](https://tailwindcss.com/) for styling

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter)

Project Link: [https://github.com/yourusername/currency-companion](https://github.com/yourusername/currency-companion)

## 🗺️ Roadmap

- [ ] Add historical exchange rate charts
- [ ] Currency conversion history
- [ ] Favorite currency pairs
- [ ] Offline support (PWA)
- [ ] Multi-language support
- [ ] Currency alerts and notifications
- [ ] API rate comparison

---

Made with ❤️ using React + TypeScript + Tailwind CSS
