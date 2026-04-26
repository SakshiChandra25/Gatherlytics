import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarHeart,
  Music,
  Users,
  Sparkles,
  Gem,
  Heart,
} from "lucide-react";

const events = [
  { icon: Music, 
    name: "Concert", 
    desc: "Organize live music shows & gigs." 
  },
  {
    icon: Users,
    name: "Corporate",
    desc: "Smart planning for conferences & meetings.",
  },
  {
    icon: CalendarHeart,
    name: "Anniversary",
    desc: "Celebrate milestones with elegance.",
  },
  {
    icon: Sparkles,
    name: "Festival",
    desc: "Organize vibrant cultural festivals.",
  },
  { icon: Gem, name: "Engagement", desc: "Begin your forever with style." },
  { icon: Sparkles, name: "Birthday", desc: "Celebrate another year in style." },
];

import { BACKEND_URL, formatImageUrl } from "../utils/api";

export default function Events() {
  const [vendors, setVendors] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState("");

  const handleClick = async (eventName) => {
    setSelectedEvent(eventName);
    try {
      const res = await fetch(`${BACKEND_URL}/api/vendorsByEvent/${eventName}`);
      const data = await res.json();
      setVendors(data.vendors || []);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-700 via-pink-600 to-red-500 text-white p-10">
      <h1 className="text-4xl font-bold mb-10 text-center">
        Events We Organize 🎊
      </h1>

      {/* Event Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-10">
        {events.map((event, idx) => (
          <button
            key={idx}
            onClick={() => handleClick(event.name)}
            className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg flex items-start gap-4 hover:bg-white/20 transition"
          >
            <event.icon size={32} className="text-pink-400" />
            <div>
              <h2 className="text-xl font-semibold">{event.name}</h2>
              <p className="text-white/70">{event.desc}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Vendor Results */}
      {selectedEvent && (
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 text-center">
            Vendors for {selectedEvent}
          </h2>

          {vendors.length === 0 ? (
            <p className="text-center text-white/70">
              No vendors available for this event.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {vendors.map((v) => (
                <Link key={v.id} to={`/vendor/${v.id}`}>
                  <div className="bg-white/10 backdrop-blur-lg p-4 rounded-xl shadow hover:scale-105 transition cursor-pointer">
                    <img
                      src={formatImageUrl(v.photo_url)}
                      alt={v.name}
                      className="w-full h-40 object-cover rounded-md mb-2"
                    />

                    <h3 className="text-lg font-semibold">{v.name}</h3>
                    <p className="text-sm text-white/70">{v.description}</p>
                    <p className="mt-2 font-bold">{v.price_range}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </main>
  );
}
