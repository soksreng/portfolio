import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#0b0f17] text-white">
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-semibold">404</h1>
        <p className="mt-2 text-white/70">That page doesn’t exist.</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-white text-[#0b0f17] px-4 py-2.5 font-medium hover:opacity-90 transition"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
