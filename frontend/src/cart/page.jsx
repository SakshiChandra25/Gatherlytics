import { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, ShoppingCart, ArrowRight, Info, Users, Wallet } from "lucide-react";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";
import { BACKEND_URL, formatImageUrl } from "../utils/api";

export default function CartPage() {
  const { cart, removeFromCart, eventDetails, setEventDetails, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    if (cart.length === 0) return;
    setLoading(true);
    
    // Get logged in user email
    const savedUser = localStorage.getItem("gatherlytics_user");
    const userEmail = savedUser ? JSON.parse(savedUser).email : "guest@example.com";

    try {
      const res = await fetch(`${BACKEND_URL}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cart, eventDetails, userEmail }),
      });
      const data = await res.json();
      if (res.ok) {
        clearCart();
        navigate(`/order-tracking/${data.id}`);
      } else {
        alert(data.error || "Failed to place order");
      }
    } catch (err) {
      console.error("Order error:", err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-600 via-purple-700 to-indigo-900 text-white pb-20">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 pt-24 pb-4">
        <BackButton />
      </div>

      {/* Header */}
      <div className="pb-8 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold flex items-center justify-center gap-4">
          <ShoppingCart size={40} className="text-pink-300" />
          Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-amber-200">Event Cart</span>
        </h1>
        <p className="mt-4 text-white/70 max-w-xl mx-auto">
          Review your selected vendors and finalize your event requirements before placing the booking request.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between border-b border-white/20 pb-4">
            <h2 className="text-2xl font-bold">Selected Vendors</h2>
            <span className="bg-white/20 px-4 py-1 rounded-full text-sm">{cart.length} Vendors</span>
          </div>

          {cart.length === 0 ? (
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-12 text-center border border-white/20">
              <ShoppingCart size={64} className="mx-auto text-white/30 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Your cart is empty</h3>
              <p className="text-white/60 mb-8">Start exploring vendors to add them to your event.</p>
              <Link to="/guest" className="px-8 py-3 rounded-full bg-pink-500 hover:bg-pink-600 font-bold transition-all">
                Browse Vendors
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-4 flex items-center gap-4 hover:bg-white/15 transition-all">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                    <img 
                      src={item.photo_url?.startsWith('http') ? item.photo_url : `${BACKEND_URL}${item.photo_url}`} 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-pink-200">{item.name}</h3>
                    <p className="text-sm text-white/70 line-clamp-1">{item.description}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <span className="text-xs bg-white/20 px-2 py-1 rounded-md">{item.event_type}</span>
                      <span className="text-sm font-semibold text-amber-300">{item.price_range}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-3 text-white/40 hover:text-red-400 hover:bg-red-400/10 rounded-full transition-all"
                  >
                    <Trash2 size={24} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Event Details & Summary */}
        <div className="space-y-6">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 sticky top-24 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Info size={24} className="text-amber-300" />
              Event Details
            </h2>

            <div className="space-y-4">
              <div>
                <label className="text-xs uppercase tracking-wider text-white/50 font-bold ml-1 mb-2 block">
                  Event Name
                </label>
                <div className="relative">
                  <input 
                    type="text"
                    placeholder="e.g. Rahul's Wedding"
                    className="w-full bg-white/5 border border-white/20 rounded-2xl px-5 py-3 outline-none focus:border-pink-500 transition-all"
                    value={eventDetails.eventName}
                    onChange={(e) => setEventDetails({...eventDetails, eventName: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-wider text-white/50 font-bold ml-1 mb-2 block">
                    Guests
                  </label>
                  <div className="relative flex items-center">
                    <Users size={18} className="absolute left-4 text-white/40" />
                    <input 
                      type="number"
                      placeholder="100"
                      className="w-full bg-white/5 border border-white/20 rounded-2xl pl-11 pr-5 py-3 outline-none focus:border-pink-500 transition-all"
                      value={eventDetails.guests}
                      onChange={(e) => setEventDetails({...eventDetails, guests: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-white/50 font-bold ml-1 mb-2 block">
                    Budget (₹)
                  </label>
                  <div className="relative flex items-center">
                    <Wallet size={18} className="absolute left-4 text-white/40" />
                    <input 
                      type="number"
                      placeholder="50000"
                      className="w-full bg-white/5 border border-white/20 rounded-2xl pl-11 pr-5 py-3 outline-none focus:border-pink-500 transition-all"
                      value={eventDetails.budget}
                      onChange={(e) => setEventDetails({...eventDetails, budget: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
              <div className="flex justify-between items-center text-white/60">
                <span>Subtotal (Estimated)</span>
                <span className="font-mono">
                  ₹{cart.length * 1500}+ {/* Simple estimation for demo */}
                </span>
              </div>
              <div className="flex justify-between items-center text-xl font-bold">
                <span>Total Budget</span>
                <span className="text-pink-300">₹{eventDetails.budget || "0"}</span>
              </div>
            </div>

            <button 
              disabled={cart.length === 0 || !eventDetails.eventName || loading}
              onClick={handlePlaceOrder}
              className={`w-full mt-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
                cart.length === 0 || !eventDetails.eventName || loading
                ? "bg-white/10 text-white/30 cursor-not-allowed"
                : "bg-gradient-to-r from-pink-500 to-amber-500 hover:shadow-[0_0_30px_rgba(236,72,153,0.5)] transform hover:scale-[1.02] active:scale-95"
              }`}
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  Place Booking Request
                  <ArrowRight size={20} />
                </>
              )}
            </button>
            
            {cart.length > 0 && !eventDetails.eventName && (
              <p className="mt-3 text-xs text-center text-amber-200/70 font-medium">
                Please enter event name to proceed
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
