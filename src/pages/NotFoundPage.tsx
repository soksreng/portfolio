import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-base text-slate-300">
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-24 text-center">
        <p className="font-mono text-sm text-accent">// error</p>
        <h1 className="mt-3 font-display text-7xl font-bold text-white">
          4<span className="text-gradient">0</span>4
        </h1>
        <p className="mt-4 text-slate-400">
          That page doesn't exist — maybe it got refactored away.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 font-medium text-[#04211c] hover:brightness-110 transition active:scale-[0.98]"
        >
          cd ~/home
        </Link>
      </div>
    </div>
  );
}
