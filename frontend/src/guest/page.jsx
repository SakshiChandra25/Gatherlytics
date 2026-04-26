import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Sparkles, Star, MapPin } from "lucide-react";
import Navbar from "../components/Navbar";

import { BACKEND_URL, formatImageUrl } from "../utils/api";

export default function GuestPage() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/api/vendors`);
        const data = await res.json();
        setVendors(data.vendors || []);
      } catch (err) {
        console.error("Failed to fetch vendors:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchVendors();
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-600 via-purple-700 to-indigo-900 text-white pb-16">
      <Navbar />

      {/* Hero Section */}
      <div className="pt-32 pb-12 px-6 text-center max-w-5xl mx-auto space-y-6">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
          Find the Perfect <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-amber-200">Vendors</span>
        </h1>
        <p className="text-xl text-white/80 max-w-2xl mx-auto">
          Explore our curated selection of top-tier vendors for your next unforgettable event.
        </p>
        
        {/* Prediction Button */}
        <div className="pt-6 pb-8">
          <Link
            to="/prediction"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-purple-900 hover:bg-pink-100 font-bold text-lg shadow-[0_0_40px_rgba(255,192,203,0.4)] transition-all transform hover:scale-105"
          >
            <Sparkles className="text-pink-500" size={24} />
            Predict with Gatherlytics
          </Link>
          <p className="mt-4 text-sm text-white/60">Not sure what you need? Let our AI recommend the best vendors for you.</p>
        </div>
      </div>

      {/* Vendors Grid */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8 border-b border-white/20 pb-4">
          <h2 className="text-3xl font-bold">All Vendors</h2>
          <span className="bg-white/20 px-4 py-1 rounded-full text-sm font-medium">{vendors.length} Available</span>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {vendors.map((vendor) => (
              <Link to={`/vendor/${vendor.id}`} key={vendor.id} className="group">
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden hover:bg-white/20 transition-all duration-300 shadow-2xl group-hover:shadow-pink-500/30 group-hover:-translate-y-2 h-full flex flex-col">
                  {/* Image Section */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={formatImageUrl(vendor.photo_url) || "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80"}
                      alt={vendor.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80"></div>
                    
                    {/* Price Badge */}
                    <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md border border-white/20 text-white font-bold px-3 py-1 rounded-full text-sm">
                      {vendor.price_range}
                    </div>

                    {/* Rating Badge */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-pink-600 font-bold px-3 py-1 rounded-full text-sm flex items-center gap-1">
                      <Star size={14} fill="currentColor" /> {vendor.rating || "4.8"}
                    </div>

                    {/* Vendor Name overlaid on image bottom */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h3 className="text-2xl font-bold text-white group-hover:text-pink-300 transition-colors drop-shadow-md">
                        {vendor.name}
                      </h3>
                      <div className="flex items-center gap-1 text-white/80 text-sm mt-1">
                        <MapPin size={14} />
                        <span>{vendor.location || "Multiple Locations"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <p className="text-white/80 line-clamp-3 text-sm leading-relaxed">
                      {vendor.description}
                    </p>
                    
                    {/* Tags */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-pink-500/20 text-pink-200 border border-pink-500/30 rounded-full text-xs font-medium">
                        {vendor.event_type || vendor.event_name || "Any Event"}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
