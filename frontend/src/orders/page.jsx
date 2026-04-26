import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { CheckCircle2, Clock, Package, MapPin, ChevronRight, ArrowLeft, Loader2, Sparkles } from "lucide-react";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";
import { BACKEND_URL, formatImageUrl } from "../utils/api";

export default function OrderTrackingPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/api/order/${id}`);
        const data = await res.json();
        if (res.ok) {
          setOrder(data);
        }
      } catch (err) {
        console.error("Fetch order error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
    // Poll for updates every 3 seconds for simulation
    const interval = setInterval(fetchOrder, 3000);
    return () => clearInterval(interval);
  }, [id, BACKEND_URL]);

  if (loading) {
    return (
      <div className="min-h-screen bg-indigo-950 flex flex-col items-center justify-center text-white">
        <Loader2 className="animate-spin text-pink-500 mb-4" size={48} />
        <p className="text-xl font-medium">Fetching order status...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-indigo-950 flex flex-col items-center justify-center text-white p-6 text-center">
        <h1 className="text-3xl font-bold mb-4">Order Not Found</h1>
        <p className="text-white/60 mb-8">We couldn't find the order you're looking for.</p>
        <Link to="/guest" className="px-8 py-3 bg-pink-500 rounded-full font-bold">Return to Dashboard</Link>
      </div>
    );
  }

  const steps = [
    { label: "Placed", icon: Package, description: "Your request has been sent to vendors." },
    { label: "Accepted", icon: CheckCircle2, description: "Vendors have accepted and are reviewing details." },
    { label: "In Progress", icon: Clock, description: "Final preparations and setup are underway." },
    { label: "Ready", icon: Sparkles, description: "Everything is set for your event!" },
  ];

  const currentStepIndex = steps.findIndex(s => s.label === order.status);

  return (
    <main className="min-h-screen bg-[#0f0c29] bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white pb-20 px-6">
      <Navbar />

      <div className="max-w-4xl mx-auto pt-24">
        <div className="mb-8">
          <BackButton />
        </div>

        {/* Order Card */}
        <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2.5rem] overflow-hidden shadow-2xl mb-8">
          <div className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-pink-400 font-bold">Booking Tracking</span>
                <h1 className="text-3xl md:text-4xl font-extrabold mt-1">Order #{order.id.slice(-6)}</h1>
              </div>
              <div className="bg-pink-500/20 border border-pink-500/30 px-6 py-2 rounded-2xl">
                <p className="text-sm text-pink-200 font-medium">Estimated Setup Time</p>
                <p className="text-xl font-bold text-white">{order.estimatedTime || "Calculating..."}</p>
              </div>
            </div>

            {/* Progress Stepper */}
            <div className="relative mb-16">
              <div className="absolute top-6 left-0 w-full h-1 bg-white/10 hidden md:block"></div>
              <div 
                className="absolute top-6 left-0 h-1 bg-gradient-to-r from-pink-500 to-amber-400 transition-all duration-1000 hidden md:block"
                style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
              ></div>

              <div className="flex flex-col md:flex-row justify-between relative gap-8 md:gap-0">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = index <= currentStepIndex;
                  const isCurrent = index === currentStepIndex;

                  return (
                    <div key={step.label} className="flex md:flex-col items-center md:items-center gap-4 md:gap-4 flex-1">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center z-10 transition-all duration-500 ${
                        isActive 
                        ? "bg-gradient-to-r from-pink-500 to-amber-500 shadow-[0_0_20px_rgba(236,72,153,0.5)] scale-110" 
                        : "bg-white/10 border border-white/10 text-white/30"
                      }`}>
                        <Icon size={24} className={isActive ? "text-white" : ""} />
                      </div>
                      <div className="text-left md:text-center">
                        <h3 className={`font-bold transition-colors ${isActive ? "text-white" : "text-white/30"}`}>{step.label}</h3>
                        <p className="text-xs text-white/50 max-w-[150px] hidden md:block">{step.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Status Feed */}
            <div className="bg-black/20 rounded-3xl p-6 border border-white/10">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Clock size={20} className="text-amber-400" />
                Live Updates
              </h3>
              <div className="space-y-6">
                {[...order.updates].reverse().map((update, idx) => (
                  <div key={idx} className="flex gap-4 items-start group">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-pink-500 ring-4 ring-pink-500/20 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm font-bold text-white/90">{update.message}</p>
                      <p className="text-xs text-white/40 mt-1">{new Date(update.time).toLocaleTimeString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8">
            <h3 className="text-xl font-bold mb-6">Event Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-white/60">Event Name</span>
                <span className="font-bold">{order.eventDetails.eventName}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-white/60">Expected Guests</span>
                <span className="font-bold">{order.eventDetails.guests} Guests</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-white/60">Budget Set</span>
                <span className="font-bold text-pink-300">₹{order.eventDetails.budget}</span>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8">
            <h3 className="text-xl font-bold mb-6">Vendors Booked</h3>
            <div className="space-y-4">
              {order.cart.map((v, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-white/10">
                    <img 
                      src={v.photo_url?.startsWith('http') ? v.photo_url : `${BACKEND_URL}${v.photo_url}`} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div>
                    <p className="font-bold text-sm">{v.name}</p>
                    <p className="text-xs text-white/50">{v.event_type}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
