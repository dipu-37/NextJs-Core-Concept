This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.



# 🚀 My Next.js App

A modern, scalable, and cleanly structured Next.js application using App Router, featuring distinct layouts, dynamic routing, and comprehensive organization.

## 📁 Project Structure

```
my-next-app/
├── public/                                # Static files, images, favicon, logos
│
├── src/
│   ├── app/                               # App Router Root Folder
│   │   ├── layout.js                      # Root Layout, applies globally (e.g., Navbar/Footer)
│   │   ├── page.js                        # Home page: URL "/"
│   │   │
│   │   ├── about/
│   │   │   └── page.js                    # About page: URL "/about"
│   │   │
│   │   ├── products/
│   │   │   ├── page.js                    # Products list page: URL "/products"
│   │   │   └── [id]/
│   │   │       └── page.js                # Single product page: URL "/products/:id"
│   │   │
│   │   ├── blog/
│   │   │   ├── page.js                    # Blog home/list page: URL "/blog"
│   │   │   └── [...slug]/
│   │   │       └── page.js                # Blog detail page (catch-all): "/blog/...slug"
│   │   │
│   │   ├── api/
│   │   │   └── hello/
│   │   │       └── route.js               # API route: URL "/api/hello"
│   │   │
│   │   └── (withLayout)/                  # Router group: Shared Dashboard Layout
│   │       ├── layout.js                  # Dashboard shared layout (Navbar, Sidebar, etc.)
│   │       └── dashboard/
│   │           ├── admin/
│   │           │   ├── page.js            # Admin Dashboard Home: URL "/dashboard/admin"
│   │           │   ├── users/
│   │           │   │   ├── page.js        # Admin Users list: URL "/dashboard/admin/users"
│   │           │   │   └── [id]/
│   │           │   │       └── page.js    # Admin single user details: "/dashboard/admin/users/:id"
│   │           │   └── settings/
│   │           │       └── page.js        # Admin settings: URL "/dashboard/admin/settings"
│   │           │
│   │           └── user/
│   │               ├── page.js            # User Dashboard Home: URL "/dashboard/user"
│   │               ├── profile/
│   │               │   └── page.js        # User profile: URL "/dashboard/user/profile"
│   │               └── settings/
│   │                   └── page.js        # User settings: URL "/dashboard/user/settings"
│   │
│   ├── components/                        # Reusable React components
│   │   ├── Navbar.jsx                     # Main website navbar
│   │   ├── Footer.jsx                     # Main website footer
│   │   ├── DashboardNavbar.jsx            # Navbar specific for dashboard pages
│   │   ├── AdminSidebar.jsx               # Sidebar specific for admin dashboard
│   │   ├── ProductCard.jsx                # Product display component
│   │   └── Button.jsx                     # General reusable button component
│   │
│   ├── lib/
│   │   └── utils.js                       # Utility/helper functions
│   │
│   ├── hooks/
│   │   └── useFetch.js                    # Custom React hooks (e.g., data fetching)
│   │
│   ├── styles/
│   │   ├── globals.css                    # Global CSS (applied everywhere)
│   │   ├── dashboard.module.css           # Dashboard-specific CSS modules
│   │   └── admin.module.css               # Admin dashboard-specific CSS modules
│   │
│   └── config/
│       └── siteConfig.js                  # Site-wide configurations/constants
│
├── .env.local                             # Local environment variables (API keys, secrets)
├── .gitignore                             # Git-ignore file
├── next.config.js                         # Next.js configuration file
├── jsconfig.json (or tsconfig.json)       # JS/TS configuration file
├── package.json                           # Project metadata and dependencies
└── README.md                              # Documentation about the project

```



## 🛠️ Installation
```
npx create-next-app@latest
Eslint- yes
src/directory - yes
app route - yes
next dev - no
import alias - no 

npm run dev - development mode
npm run start - production mode
```
