# Bếp Cuốn Đà Nẵng - Official Website

> MICHELIN Selected Vietnamese Restaurant in Da Nang

A production-ready, high-performance Next.js 14 website featuring online ordering, table reservations, and optimized SEO for local search visibility.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel (optimized for Edge/CDN)
- **Font**: Be Vietnam Pro

## ✨ Features

### Performance Architecture

- ✅ **SSG** for homepage (instant load from CDN)
- ✅ **ISR** for menu page (6-hour revalidation)
- ✅ **SSR/CSR** for checkout/cart (session handling)
- ✅ Core Web Vitals optimized (LCP < 2.5s)
- ✅ Automatic WebP/AVIF image conversion
- ✅ Mobile-first responsive design

### SEO & Structured Data

- ✅ JSON-LD Restaurant schema
- ✅ XSS-protected schema injection
- ✅ Semantic HTML with microdata
- ✅ Optimized for Da Nang local search

### Business Integration

- ✅ Sapo POS integration for orders
- ✅ Secure API middleware
- ✅ Environment variable protection
- ✅ Reservation management system

### Design System

- ✅ Luxurious Vietnamese aesthetic
- ✅ Custom color palette (charcoal, saffron-gold, accent-red)
- ✅ Sticky CTAs for mobile conversion
- ✅ Accessible navigation with focus states

## 📁 Project Structure

```
bep-cuon-danang/
├── app/
│   ├── api/
│   │   ├── order/
│   │   │   └── route.ts          # Order processing API
│   │   └── reservation/
│   │       └── route.ts          # Reservation API
│   ├── components/
│   │   ├── Navbar.tsx            # Navigation component
│   │   ├── Footer.tsx            # Footer component
│   │   └── CtaButton.tsx         # CTA button component
│   ├── menu/
│   │   └── page.tsx              # Menu page (ISR)
│   ├── reserve/
│   │   └── page.tsx              # Reservation page
│   ├── layout.tsx                # Root layout + JSON-LD
│   ├── page.tsx                  # Homepage (SSG)
│   └── globals.css               # Global styles
├── public/
│   └── images/                   # Optimized images
├── tailwind.config.ts            # Tailwind configuration
├── package.json                  # Dependencies
├── .env.example                  # Environment variables template
└── README.md                     # This file
```

## 🛠️ Installation

### Prerequisites

- Node.js >= 18.17.0
- npm >= 9.0.0

### Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-org/bep-cuon-danang.git
   cd bep-cuon-danang
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` and add your API keys:

   - `SAPO_API_SECRET_TOKEN` - Your Sapo POS API token
   - `RESERVATION_API_KEY` - Your reservation system API key

4. **Add restaurant images**

   Place your images in the `public/images/` directory:

   ```
   public/images/
   ├── hero-banh-cuon.jpg
   ├── restaurant-interior.jpg
   ├── restaurant-ambiance.jpg
   ├── location-map.jpg
   ├── signature-banh-cuon.jpg
   ├── signature-nem-lui.jpg
   ├── signature-ga-nuong.jpg
   └── menu/
       ├── banh-cuon-special.jpg
       ├── nem-lui.jpg
       ├── goi-cuon.jpg
       ├── ga-nuong-sa.jpg
       ├── banh-dua.jpg
       └── ca-phe.jpg
   ```

5. **Run development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000)

6. **Build for production**
   ```bash
   npm run build
   npm start
   ```

## 🎨 Color Palette

| Name          | Hex Code  | Usage                           |
| ------------- | --------- | ------------------------------- |
| Charcoal Base | `#36454F` | Primary text, image backgrounds |
| Saffron Gold  | `#EBC634` | Premium highlights, navigation  |
| Accent Red    | `#B22222` | High-impact CTAs                |
| Light Neutral | `#f5ecc8` | Warm background tone            |

## 🔐 Security

- ✅ API keys protected via environment variables
- ✅ Server-side only access to secrets
- ✅ XSS protection for JSON-LD schema
- ✅ Request validation and sanitization
- ✅ Rate limiting considerations

## 📊 Performance Optimization

### Image Optimization

- Uses `next/image` for automatic optimization
- WebP/AVIF conversion
- Responsive sizing with proper `sizes` attribute
- Lazy loading for below-the-fold images

### Caching Strategy

- Static pages cached on CDN (SSG)
- Menu data revalidated every 6 hours (ISR)
- API routes use server-side processing

### Code Splitting

- Automatic code splitting by route
- Dynamic imports for client components
- Optimized bundle sizes

## 🚀 Deployment (Vercel)

1. **Connect repository to Vercel**

   ```bash
   vercel
   ```

2. **Add environment variables** in Vercel dashboard:

   - `SAPO_API_SECRET_TOKEN`
   - `RESERVATION_API_KEY`
   - `EMAIL_API_KEY` (optional)
   - `TWILIO_AUTH_TOKEN` (optional)

3. **Deploy**
   ```bash
   vercel --prod
   ```

### Vercel Configuration

The site is optimized for Vercel's Edge Network:

- Static assets served from CDN
- API routes run on serverless functions
- Automatic HTTPS and custom domains

## 📈 SEO Checklist

- [x] JSON-LD Restaurant schema
- [x] Semantic HTML structure
- [x] Meta tags and Open Graph
- [x] Sitemap.xml (add via `app/sitemap.ts`)
- [x] Robots.txt (add via `app/robots.ts`)
- [x] Mobile-friendly responsive design
- [x] Fast loading times (Core Web Vitals)
- [x] Crawlable menu content

## 🔧 Customization

### Update Restaurant Data

Edit `app/layout.tsx` to update the JSON-LD schema with your restaurant information.

### Modify Menu Items

Edit `app/menu/page.tsx` and update the `getMenuData()` function or connect to your CMS/database.

### Change Color Scheme

Edit `tailwind.config.ts` to modify the color palette.

### Add New Pages

Create new pages in the `app/` directory following Next.js 14 App Router conventions.

## 📱 Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

This is a private repository for Bếp Cuốn Đà Nẵng. For issues or feature requests, contact the development team.

## 📄 License

Proprietary - © 2024 Bếp Cuốn Đà Nẵng. All rights reserved.

## 📞 Support

For technical support:

- Email: dev@bepcuondanang.com
- Phone: +84 702 689 989

---

**Built with ❤️ for Bếp Cuốn Đà Nẵng**
