import type { ProjectItem } from "../types/portfolio";

export const projects: ProjectItem[] = [
  {
    slug: "quickpay",
    name: "QuickPay",
    tagline: "Cross-platform mobile financial app (iOS & Android)",
    description:
      "A cross-platform mobile financial app featuring multi-account payment routing, QR-based peer payments, group expense tracking, and an interactive visual budgeting system. Integrates Plaid for secure bank linking, Stripe for payments, Clerk for authentication, and Supabase for real-time backend services — built on a non-custodial architecture where transactions execute directly from users' linked bank accounts.",
    timeline: "2025",
    featured: true,
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Clerk",
      "Plaid",
      "Stripe",
      "NativeWind",
      "Jest",
    ],
    highlights: [
      "Multi-account payment routing with QR-based peer payments",
      "Non-custodial architecture: payments execute directly from linked bank accounts, improving security, privacy, and regulatory compliance",
      "Plaid integration for bank linking, balances, and transactions",
      "Group expense tracking and split payments",
      "Interactive visual budgeting system with real-time calculations",
      "Secure authentication with Clerk (email/password + Google OAuth)",
      "Session-based user sync between Clerk and Supabase",
      "Unit and integration test coverage across auth and data flows",
    ],
    repoUrl: "https://github.com/soksreng/QuickPay-MobileApp",
    media: [
      { src: "/images/quickpay2.jpg", alt: "Home Page" },
      {
        src: "/images/quickpay1.jpg",
        alt: "Signup and Sign in pages with Clerk authentication",
      },
      { src: "/images/quickpay11.jpg", alt: "Bank account linking with Plaid" },
      { src: "/images/quickpay3.jpg", alt: "Request Payment" },
      { src: "/images/quickpay4.jpg", alt: "Request Payment - QR Code generated" },
      { src: "/images/quickpay5.jpg", alt: "Visual Budgeting Interface" },
      { src: "/images/quickpay6.jpg", alt: "Add Budget Category" },
      { src: "/images/quickpay7.jpg", alt: "Budget Category Details" },
      { src: "/images/quickpay8.jpg", alt: "Add Favorite Contact" },
      { src: "/images/quickpay9.jpg", alt: "Send Payment to Favorite" },
      { src: "/images/quickpay10.jpg", alt: "Payment Confirmation" },
      { src: "/images/quickpay12.jpg", alt: "Split Payment Interface" },
      { src: "/images/quickpay13.jpg", alt: "Split Status" },
      { src: "/images/quickpay14.jpg", alt: "Profile Page" },
      { src: "/images/quickpay15.jpg", alt: "My Profile Page" },
    ],
    sections: [
      {
        title: "Core features",
        body: [
          "Secure user authentication using Clerk with multi-step signup flow.",
          "Bank account linking through Plaid with real-time balance and transaction syncing.",
          "Multi-account payment routing and QR-based peer payments.",
          "Group expense tracking with split payments between contacts.",
          "Favorites system for quick transfers to frequently used contacts.",
        ],
      },
      {
        title: "Visual budgeting system",
        body: [
          "Interactive drag-and-drop budget interface.",
          "Hierarchical structure: bank → budget → categories.",
          "Real-time calculations for spending and remaining budget.",
          "Dynamic visual connections between budget nodes.",
        ],
      },
      {
        title: "Architecture & backend",
        body: [
          "Non-custodial payment architecture — transactions execute directly from users' linked bank accounts.",
          "Supabase PostgreSQL database with Row Level Security policies.",
          "Edge Functions (Deno) for Plaid token exchange, transaction fetching, and transfers.",
          "Clerk webhook integration for syncing authenticated users to Supabase.",
          "Service-layer architecture separating UI, business logic, and data access.",
        ],
      },
      {
        title: "Testing & reliability",
        body: [
          "Unit tests for PlaidService and UserSyncService covering edge cases and data transformation.",
          "Integration tests for complete authentication flows (signup, login, recovery).",
          "Race-condition handling to prevent duplicate user records.",
          "Manual and automated testing to ensure financial data accuracy.",
        ],
      },
    ],
  },

  {
    slug: "ai-content-pipeline",
    name: "AI Content Pipeline",
    tagline: "Legal news → multilingual avatar videos, fully automated",
    description:
      "An automated content pipeline built at Brooks Law in Python that scrapes legal news, generates multilingual scripts via the Gemini and Claude APIs, routes drafts to Slack for human approval, then produces finished avatar videos through HeyGen and ElevenLabs — turning a multi-hour manual workflow into a scheduled, hands-off system.",
    timeline: "2026",
    featured: true,
    note: "Built at Brooks Law — internal tool, code is private.",
    stack: [
      "Python",
      "FastAPI",
      "APScheduler",
      "SQLite",
      "Gemini API",
      "Claude API",
      "Slack API",
      "HeyGen",
      "ElevenLabs",
    ],
    highlights: [
      "Scheduled scraping of legal news sources with APScheduler",
      "Multilingual script generation via Gemini and Claude APIs",
      "Human-in-the-loop approval flow routed through Slack",
      "Automated avatar video production with HeyGen + ElevenLabs voiceovers",
      "FastAPI service layer with SQLite persistence for pipeline state",
    ],
    sections: [
      {
        title: "How it works",
        body: [
          "A scheduler scrapes configured legal news sources on a recurring cadence.",
          "New articles are summarized and rewritten into video scripts in multiple languages using LLM APIs.",
          "Draft scripts are posted to a Slack channel where staff approve, edit, or reject them.",
          "Approved scripts are sent to HeyGen for avatar video generation with ElevenLabs voiceovers.",
          "Pipeline state (articles, scripts, approvals, renders) is tracked in SQLite behind a FastAPI service.",
        ],
      },
      {
        title: "Why it matters",
        body: [
          "Replaced a manual research-write-record workflow with an automated pipeline.",
          "Human approval stays in the loop, so quality control is kept without the busywork.",
          "Multilingual output lets the firm reach clients in their own language at no extra effort.",
        ],
      },
    ],
  },

  {
    slug: "event-ticketing-api",
    name: "Event Ticketing REST API",
    tagline: "JWT auth, roles, bookings, QR validation, email confirmations",
    description:
      "A RESTful Node.js + Express API for managing events and ticket bookings. Includes JWT authentication, role-based access control (user/admin), seat availability checks, QR code generation and validation, and booking confirmation emails via Nodemailer. Deployed on Render with Postman-tested endpoints.",
    timeline: "2025",
    stack: [
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "Mongoose",
      "JWT",
      "bcryptjs",
      "Nodemailer",
      "qrcode",
      "Render",
      "Postman",
    ],
    highlights: [
      "JWT login + role-based access control (user/admin)",
      "Admin CRUD for events + dashboard of bookings",
      "Seat availability validation during booking",
      "QR code ticket generation + public validation endpoint",
      "Email confirmations via Nodemailer",
      "Deployed on Render with Postman-tested endpoints",
    ],
    repoUrl: "https://github.com/soksreng/event-ticketing-api",
    media: [
      {
        src: "/images/event-ticketing.png",
        alt: "API routes overview (auth, events, bookings)",
      },
      {
        src: "/images/event-ticketing1.png",
        alt: "Postman test for booking an event",
      },
    ],
    sections: [
      {
        title: "Key features",
        body: [
          "User registration/login with JWT tokens and password hashing.",
          "Role-based access control: admin-only event creation, updates, and deletion.",
          "Ticket booking with seat capacity checks to prevent overbooking.",
          "Email confirmation sent after successful booking using Nodemailer.",
          "QR code generated from booking data + validation endpoint for ticket scanning.",
        ],
      },
      {
        title: "API endpoints (high level)",
        body: [
          "Auth: /api/auth/register, /api/auth/login",
          "Events: GET /api/events, GET /api/events/:id, POST/PUT/DELETE (admin only)",
          "Bookings: POST /api/bookings, GET /api/bookings (user bookings), validate via QR route",
          "Admin: /api/admin/dashboard (events + who booked each)",
        ],
      },
      {
        title: "Testing & tooling",
        body: [
          "Tested endpoints using Postman and Thunder Client with Bearer token headers.",
          "Used middleware for auth, role checks, request logging, and error handling.",
          "Designed smart 404 responses depending on request type (HTML vs JSON).",
        ],
      },
    ],
  },

  {
    slug: "weather-forecast-app",
    name: "Weather Forecast App",
    tagline: "Location-based weather + city search with React Query caching",
    description:
      "A modern, responsive weather app built with React and Tailwind that shows current conditions and a 5-timepoint forecast using the OpenWeatherMap API. Users can auto-detect their location or search any city worldwide, with accurate local time conversion and cached results for faster performance.",
    timeline: "2025",
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "OpenWeatherMap API",
      "TanStack React Query",
    ],
    highlights: [
      "Auto-detect user location using the browser Geolocation API",
      "Search weather by city name with friendly error handling",
      "5-timepoint forecast with accurate local time conversion",
      "React Query caching for performance and smoother UX",
      "Fully responsive Tailwind UI",
    ],
    repoUrl: "https://github.com/soksreng/weather-forecast-react",
    media: [
      {
        src: "/images/weather.png",
        alt: "Detailed current weather view with location detection",
      },
      {
        src: "/images/weather1.png",
        alt: "Forecast view with 5 upcoming timepoints",
      },
    ],
    sections: [
      {
        title: "Core features",
        body: [
          "Detects current location automatically (when permission is granted).",
          "Supports global city search with clear error states when a city is not found.",
          "Shows current weather details including temperature, humidity, and pressure.",
          "Displays weather icons and readable condition descriptions from the API.",
        ],
      },
      {
        title: "Forecast & data handling",
        body: [
          "Fetches forecast data from OpenWeatherMap and displays 5 upcoming timepoints.",
          "Converts forecast timestamps into the city's local time for accuracy.",
          "Uses React Query caching to reduce repeated API calls and improve speed.",
        ],
      },
    ],
  },

  {
    slug: "zippy-used-autos",
    name: "Zippy Used Autos",
    tagline: "PHP MVC used-car inventory app with filters + full admin CRUD",
    description:
      "A full-featured PHP MVC application for managing a used car inventory. Includes a public-facing vehicle listing with filtering and sorting, plus an admin backend for CRUD operations on vehicles and related data. Built to practice clean MVC structure and database-driven workflows.",
    timeline: "2025",
    stack: ["PHP", "MySQL", "MVC Pattern", "Tailwind CSS", "Apache"],
    highlights: [
      "Public vehicle listing with filter by Make/Type/Class",
      "Sorting by price or year",
      "Admin backend for CRUD: vehicles, makes, types, classes",
      "MVC structure with separate controllers, models, and views",
    ],
    repoUrl: "https://github.com/soksreng/zippy-used-autos",
    media: [
      {
        src: "/images/car.png",
        alt: "Public homepage vehicle list with filters and sorting",
      },
      { src: "/images/car1.png", alt: "Vehicle Inventory" },
      { src: "/images/car2.png", alt: "Add a New Vehicle" },
      { src: "/images/car3.png", alt: "Manage Makes" },
      { src: "/images/car4.png", alt: "Manage Types" },
      { src: "/images/car5.png", alt: "Manage Classes" },
    ],
    sections: [
      {
        title: "Public features",
        body: [
          "Displays all vehicles on the homepage with a clean default sort (price).",
          "Filter vehicles by Make, Type, or Class.",
          "Sort results by Price or Year for easier comparisons.",
          "Responsive Tailwind layout for mobile and desktop.",
        ],
      },
      {
        title: "Admin backend",
        body: [
          "Admin panel under /admin for managing inventory.",
          "Add and delete vehicles with confirmation feedback.",
          "Manage reference tables: Makes, Types, and Classes.",
        ],
      },
    ],
  },

  {
    slug: "blog-application",
    name: "Blog Application",
    tagline: "PHP blog with authentication, categories, and admin CRUD",
    description:
      "A full-stack PHP blog application where users browse posts, search content, filter by category, and authenticate through a session-based login system. Built to practice backend fundamentals: routing, CRUD operations, and MySQL integration without a framework.",
    timeline: "2024",
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    highlights: [
      "Session-based authentication (sign up, sign in, logout)",
      "Search and category-based post filtering",
      "Admin dashboard with full CRUD for posts, users, and categories",
      "Reusable layout components using PHP includes",
    ],
    repoUrl: "https://github.com/soksreng/Blog-application",
    media: [
      { src: "/images/blog.png", alt: "Home Page" },
      { src: "/images/blog_signup.png", alt: "Sign Up & Sign In" },
      { src: "/images/blog_1.png", alt: "Manage Categories" },
      { src: "/images/blog_user.png", alt: "Manage Users" },
      { src: "/images/blog_user1.png", alt: "Add User" },
      { src: "/images/blog_post.png", alt: "Add Post" },
    ],
    sections: [
      {
        title: "User features",
        body: [
          "View all blog posts on the homepage.",
          "Search posts by keyword and filter by category.",
          "Read full blog posts with detailed content pages.",
          "Sign up and sign in using session-based authentication.",
        ],
      },
      {
        title: "Admin functionality",
        body: [
          "Create, edit, and delete blog posts.",
          "Manage users and blog categories.",
          "Simple admin dashboard for content management.",
        ],
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
