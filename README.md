# Product Listing Interface

A modern, responsive product listing interface built with **Next.js 15**, **React**, **TypeScript**, and **Tailwind CSS**. Features a beautiful grid layout, individual product pages, and real product images.

![Product Listing Interface](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- 🏠 **Homepage** - Beautiful landing page with hero section
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 🛍️ **Product Grid** - Clean, organized product listing
- 🔍 **Product Details** - Individual product pages with detailed information
- 🎨 **Modern UI** - Professional design with smooth animations
- 🖼️ **Real Images** - High-quality product photography
- 💰 **Pricing** - Regular and sale pricing with badges
- 🏷️ **Categories** - Organized product categories
- ⚡ **Fast Performance** - Optimized with Next.js App Router

## 🚀 Quick Start

### Prerequisites

Make sure you have the following installed:
- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager

### Installation



1. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

2. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

3. **Open your browser**
   
   Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

\`\`\`
product-listing-interface/
├── app/                          # Next.js App Router
│   ├── products/                 # Products pages
│   │   ├── page.tsx             # Main products listing (/products)
│   │   └── [id]/page.tsx        # Individual product pages (/products/1)
│   ├── layout.tsx               # Root layout with navigation
│   ├── page.tsx                 # Homepage (/)
│   ├── not-found.tsx           # 404 error page
│   └── globals.css             # Global styles
├── components/                   # Reusable React components
│   ├── ProductCard.tsx          # Individual product card
│   ├── ProductGrid.tsx          # Grid layout for products
│   ├── Navigation.tsx           # Site navigation
│   └── ui/                      # shadcn/ui components
├── lib/                         # Utilities and data
│   ├── data.ts                  # Product dummy data
│   ├── types.ts                 # TypeScript interfaces
│   └── utils.ts                 # Utility functions
├── public/                      # Static assets
│   └── images/                  # Product images
├── README.md                    # This file
├── package.json                 # Dependencies and scripts
├── tailwind.config.ts          # Tailwind CSS configuration
└── tsconfig.json               # TypeScript configuration
\`\`\`

## 🛍️ Available Pages

| Route | Description |
|-------|-------------|
| \`/\` | Homepage with hero section and stats |
| \`/products\` | Main product listing page |
| \`/products/[id]\` | Individual product detail pages |

## 🎨 Key Components

### ProductCard
Displays individual product information including:
- Product image with hover effects
- Product name and category
- Price (with sale indicators)
- "View Details" button

### ProductGrid
Responsive grid layout that adapts to different screen sizes:
- **Desktop (XL):** 4 columns
- **Desktop (LG):** 3 columns
- **Tablet (SM):** 2 columns
- **Mobile:** 1 column (stacked)

### Navigation
Clean navigation bar with:
- Brand logo and name
- Navigation links
- Responsive design

## 📊 Sample Products

The application includes 8 sample products across different categories:
- **Electronics:** Headphones, Bluetooth Speaker, Wireless Charger
- **Wearables:** Smart Fitness Watch
- **Furniture:** Ergonomic Office Chair
- **Photography:** Professional Camera Lens
- **Home & Office:** Minimalist Desk Lamp
- **Kitchen:** Premium Coffee Maker

## 🛠️ Built With

- **[Next.js 15](https://nextjs.org/)** - React framework with App Router
- **[React 18](https://reactjs.org/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[shadcn/ui](https://ui.shadcn.com/)** - UI component library
- **[Lucide React](https://lucide.dev/)** - Beautiful icons

## 📱 Responsive Design

The interface is fully responsive and optimized for:
- **Desktop** (1200px+): Full grid layout with hover effects
- **Tablet** (768px - 1199px): Adapted grid with touch-friendly interactions
- **Mobile** (< 768px): Stacked layout for easy scrolling

## 🎯 Assignment Requirements Met

✅ **Page Route:** \`/products\` route created  
✅ **Product Grid:** Responsive grid layout implemented  
✅ **Product Cards:** Include name, price, image, and "View Details" button  
✅ **Local Data:** JavaScript array with dummy product data  
✅ **Tailwind Styling:** Professional, responsive design  
✅ **Responsive Layout:** Grid on desktop/tablet, stacked on mobile  

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Deploy with one click!

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## 🔧 Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm start\` - Start production server
- \`npm run lint\` - Run ESLint

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

**Made with ❤️ using Next.js and Tailwind CSS**
