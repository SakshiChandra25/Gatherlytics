// app/page.tsx
import { PartyPopper } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-600 via-purple-700 to-indigo-900 text-white">
      <div className="text-center space-y-6 p-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md">
          <PartyPopper size={20} />{" "}
          <span className="text-sm">Welcome to Gatherlystics </span>
        </div>
        <h1 className="text-5xl font-bold tracking-tight">
          Plan, Predict & Party!
        </h1>
        <p className="text-white/70 text-lg max-w-xl mx-auto">
          Gatherlytics helps you organize events, manage guests, and predict
          turnout with smart AI.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            to="/login"
            className="px-6 py-3 rounded-full bg-pink-500 hover:bg-pink-600 transition shadow-lg shadow-pink-500/50"
          >
            Get Started
          </Link>
          <Link
            to="/events"
            className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 transition border border-white/30"
          >
            Explore Events
          </Link>
          <Link
            to="/guest"
            className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 transition border border-white/30"
          >
            View as Guest
          </Link>
        </div>
      </div>
    </main>
  );
}
