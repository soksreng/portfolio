import type { ProjectItem } from "../types/portfolio";

export const projects: ProjectItem[] = [
  {
    slug: "quickpay",
    name: "QuickPay Mobile App",
    tagline:
      "Cross-platform fintech app with Plaid, QR payments, and visual budgeting",
    description:
      "A cross-platform mobile banking application built with React Native and Expo that allows users to securely link bank accounts, view real-time balances and transactions, manage favorites, generate QR payment requests, and track spending through an interactive visual budget system. Designed with a non-custodial architecture using Plaid, Clerk authentication, and Supabase backend.",
    timeline: "2025",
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
      "Cross-platform support for iOS and Android using Expo",
      "Secure authentication with Clerk (email/password + Google OAuth)",
      "Plaid integration for bank account linking, balances, and transactions",
      "Non-custodial design: payments execute directly from linked bank accounts",
      "QR code generation for payment requests and scanning",
      "Interactive visual budgeting interface with real-time calculations",
      "Session-based user sync between Clerk and Supabase",
      "Extensive unit and integration testing (14 tests total)",
    ],
    repoUrl: "https://github.com/yourusername/QuickPay-MobileApp",
    liveUrl: "#",
    media: [
      {
        src: "/images/quickpay2.jpg",
        alt: "Home Page",
      },
      {
        src: "/images/quickpay1.jpg",
        alt: "Signup and Sign in pages with Clerk authentication",
      },
      {
        src: "/images/quickpay11.jpg",
        alt: "Bank account linking with Plaid",
      },
      {
        src: "/images/quickpay3.jpg",
        alt: "Request Payment ",
      },
      {
        src: "/images/quickpay4.jpg",
        alt: "Request Payment - QR Code generated",
      },
      {
        src: "/images/quickpay5.jpg",
        alt: "Visual Budgeting Interface",
      },
      {
        src: "/images/quickpay6.jpg",
        alt: "Add Budget Category",
      },
      {
        src: "/images/quickpay7.jpg",
        alt: "Budget Category Details",
      },
      {
        src: "/images/quickpay8.jpg",
        alt: "Add Favorite Contact",
      },
      {
        src: "/images/quickpay9.jpg",
        alt: "Send Payment to Favorite",
      },
      {
        src: "/images/quickpay10.jpg",
        alt: "Payment Confirmation",
      },
      {
        src: "/images/quickpay12.jpg",
        alt: "Split Payment Interface",
      },
      {
        src: "/images/quickpay13.jpg",
        alt: "Spit Status",
      },
      {
        src: "/images/quickpay14.jpg",
        alt: "Profile Page",
      },
      {
        src: "/images/quickpay15.jpg",
        alt: "My Profile Page",
      },
    ],
    sections: [
      {
        title: "Core features",
        body: [
          "Secure user authentication using Clerk with multi-step signup flow.",
          "Bank account linking through Plaid with real-time balance and transaction syncing.",
          "Transaction management with filtering, categorization, and pending/completed states.",
          "Favorites system for quick transfers to frequently used contacts.",
          "QR code generation for payment requests and scanning.",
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
      {
        title: "Future improvements",
        body: [
          "Money transfer execution and split payments (UI partially implemented).",
          "Spending analytics and visual insights.",
          "Real-time notifications for transactions.",
          "Receipt scanning with OCR support.",
          "Multi-currency and international support.",
        ],
      },
    ],
  },

  {
    slug: "event-ticketing-api",
    name: "Event Ticketing REST API",
    tagline: "JWT auth, roles, bookings, QR validation, email confirmations",
    description:
      "A RESTful Node.js + Express API for managing events and ticket bookings. Includes JWT authentication, role-based access control (user/admin), seat availability checks, QR code generation/validation, and booking confirmation emails using Nodemailer. Tested with Postman and Thunder Client.",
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
      "Postman",
      "Thunder Client",
    ],
    highlights: [
      "JWT login + role-based access control (user/admin)",
      "Admin CRUD for events + dashboard of bookings",
      "Seat availability validation during booking",
      "QR code ticket generation + public validation endpoint",
      "Email confirmations via Nodemailer (Gmail App Password)",
      "Smart 404 responses (HTML vs JSON)",
    ],
    repoUrl: "https://github.com/soksreng/event-ticketing-api",
    liveUrl: "#",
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
    slug: "blog-application",
    name: "Blog Application",
    tagline: "PHP blog with authentication, categories, and admin CRUD",
    description:
      "A full-stack PHP blog application that allows users to browse posts, search content, filter by category, and authenticate through a session-based login system. Built to practice backend fundamentals such as routing, CRUD operations, and database integration using PHP and MySQL.",
    timeline: "2024",
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Apache (XAMPP)"],
    highlights: [
      "Session-based authentication (sign up, sign in, logout)",
      "Search and category-based post filtering",
      "Admin dashboard with full CRUD for posts, users, and categories",
      "Reusable layout components using PHP includes",
    ],
    repoUrl: "https://github.com/soksreng/Blog-application",
    liveUrl: "#",
    media: [
      { src: "/images/blog.png", alt: "Home Page" },
      { src: "/images/blog_signup.png", alt: "Sign Up & Sign I" },
      { src: "/images/blog_1.png", alt: "Manage Categories " },
      { src: "/images/blog_user.png", alt: "Manage User" },
      { src: "/images/blog_user1.png", alt: "Add user" },
      { src: "/images/blog_post.png", alt: "Add post" },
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
      {
        title: "What I learned",
        body: [
          "How to structure a PHP project with reusable components.",
          "Working with MySQL for relational data (users, posts, categories).",
          "Handling authentication and access control using PHP sessions.",
          "Implementing CRUD features without relying on frameworks.",
        ],
      },
      {
        title: "Future improvements",
        body: [
          "Add password hashing and stronger input validation.",
          "Support image uploads for blog posts.",
          "Implement pagination for large post lists.",
          "Refactor the project into an MVC-style architecture.",
        ],
      },
    ],
  },

  {
    slug: "weather-forecast-app",
    name: "Weather Forecast App",
    tagline: "Location-based weather + city search with React Query caching",
    description:
      "A modern, responsive weather app built with React and Tailwind that shows current conditions and a 5-timepoint forecast using the OpenWeatherMap API. Users can auto-detect their location (with permission) or search any city worldwide, with accurate local time conversion and cached results for faster performance.",
    timeline: "2025",
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "OpenWeatherMap API",
      "TanStack React Query",
      "React Icons",
    ],
    highlights: [
      "Auto-detect user location using the browser Geolocation API (with permission)",
      "Search weather by city name with friendly “city not found” handling",
      "Displays detailed current weather: temperature, humidity, pressure, etc.",
      "5-timepoint forecast with accurate local time conversion",
      "React Query caching for performance and smoother UX",
      "Fully responsive UI built with Tailwind",
    ],
    repoUrl: "https://github.com/soksreng/weather-forecast-react",
    liveUrl: "#",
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
          "Converts forecast timestamps into the city’s local time for accuracy.",
          "Uses React Query caching to reduce repeated API calls and improve speed.",
        ],
      },
      {
        title: "Frontend & UX",
        body: [
          "Responsive layout that works well on mobile and desktop.",
          "Clean Tailwind UI with reusable components (WeatherCard, Forecast).",
          "Simple hooks-based structure for geolocation and API fetching.",
        ],
      },
      {
        title: "Setup notes",
        body: [
          "Uses a Vite environment variable: VITE_API_KEY for the OpenWeatherMap API key.",
          "Local dev runs with npm run dev on http://localhost:5173.",
        ],
      },
    ],
  },

  {
    slug: "zippy-used-autos",
    name: "Zippy Used Autos",
    tagline: "PHP MVC used-car inventory app with filters + full admin CRUD",
    description:
      "A full-featured PHP MVC application for managing a used car inventory. Includes a public-facing vehicle listing with filtering and sorting, plus an admin backend for CRUD operations on vehicles and related data (makes, types, classes). Styled with Tailwind CSS and built to practice clean MVC structure and database-driven workflows.",
    timeline: "2025",
    stack: ["PHP", "MySQL", "MVC Pattern", "Tailwind CSS", "XAMPP/Apache"],
    highlights: [
      "Public vehicle listing with filter by Make/Type/Class",
      "Sorting by price or year (default sorted by price)",
      "Admin backend for CRUD: vehicles, makes, types, classes",
      "MVC structure with separate controllers, models, and views",
      "Success banners + user-friendly feedback after actions",
      "Tailwind-based responsive UI",
    ],
    repoUrl: "https://github.com/soksreng/zippy-used-autos.git",
    liveUrl: "#",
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
          "Green success banners after add/delete actions to improve UX.",
        ],
      },
      {
        title: "Architecture & structure",
        body: [
          "Organized using MVC: controllers handle logic, models handle DB queries, views handle UI.",
          "Centralized database connection in model/database.php.",
          "Modular code structure to keep features separated and maintainable.",
        ],
      },
      {
        title: "Setup notes",
        body: [
          "Runs locally on Apache (XAMPP/MAMP/Laragon).",
          "Uses a MySQL database named zippyusedautos with vehicles, makes, types, and classes tables.",
          "Tailwind can be built via CLI to generate css/tailwind.css (optional).",
        ],
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
