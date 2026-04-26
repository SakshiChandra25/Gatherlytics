import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";
import { User, Mail, Phone, Calendar, Heart, ArrowRight, LogOut, Package } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BACKEND_URL } from "../utils/api";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [ordersCount, setOrdersCount] = useState(0);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Get user from localStorage
    const savedUser = localStorage.getItem("gatherlytics_user");
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);

      // Get orders count only for this user
      const fetchOrders = async () => {
        try {
          const res = await fetch(`${BACKEND_URL}/api/orders?userEmail=${userData.email}`);
          const data = await res.json();
          if (res.ok) {
            setOrdersCount(data.orders?.length || 0);
          }
        } catch (err) {
          console.error(err);
        }
      };
      fetchOrders();
    } else {
      setUser(null);
      setOrdersCount(0);
      setLoading(false);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("gatherlytics_user");
    setUser(null);
    setOrdersCount(0);
    alert("Logged out successfully");
    // navigate("/login"); // Optional: Keep on page to show logged out state
  };

  if (loading) return null;

  if (!user) {
    return (
      <main className="min-h-screen bg-[#0f0c29] bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white">
        <Navbar />
        <div className="max-w-4xl mx-auto pt-40 px-6 text-center">
          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2.5rem] p-16 shadow-2xl">
            <User size={80} className="mx-auto text-white/20 mb-6" />
            <h1 className="text-3xl font-extrabold mb-4">No user signed in yet</h1>
            <p className="text-white/50 mb-10 max-w-md mx-auto">
              Please sign in to view your profile, booking history, and personalized preferences.
            </p>
            <button 
              onClick={() => navigate("/login")}
              className="px-10 py-4 bg-pink-500 hover:bg-pink-600 text-white rounded-full font-black text-lg transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-pink-500/30"
            >
              Sign In to Your Account
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0f0c29] bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white pb-20">
      <Navbar />
      
      <div className="max-w-4xl mx-auto pt-32 px-6">
        <div className="flex justify-between items-center mb-10">
          <BackButton />
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-400 hover:text-red-300 font-bold transition-colors"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>

        {/* Profile Header */}
        <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2.5rem] p-8 md:p-12 mb-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 blur-[100px] -mr-32 -mt-32 rounded-full"></div>
          
          <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
            <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center border-4 border-white/20 shadow-xl">
              <User size={64} className="text-white" />
            </div>
            
            <div className="text-center md:text-left flex-grow">
              <h1 className="text-4xl font-extrabold mb-2">{user.name}</h1>
              <p className="text-pink-300 font-medium flex items-center justify-center md:justify-start gap-2">
                <Calendar size={16} />
                Joined {new Date(user.joinedAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 px-8 py-4 rounded-3xl text-center">
              <p className="text-3xl font-black text-pink-400">{ordersCount}</p>
              <p className="text-xs uppercase tracking-widest text-white/40 font-bold">Total Bookings</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Mail size={20} className="text-amber-400" />
              Contact Information
            </h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/60">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-white/40 font-bold uppercase tracking-wider">Email Address</p>
                  <p className="font-medium">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/60">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-white/40 font-bold uppercase tracking-wider">Phone Number</p>
                  <p className="font-medium">{user.phone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Preferences */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Heart size={20} className="text-pink-400" />
              Event Preferences
            </h3>
            <div className="flex flex-wrap gap-3">
              {user.preferences.map((pref, idx) => (
                <span key={idx} className="px-4 py-2 bg-pink-500/10 border border-pink-500/20 rounded-xl text-sm font-bold text-pink-200">
                  {pref}
                </span>
              ))}
            </div>
            <button className="mt-8 text-sm font-bold text-white/60 hover:text-white transition-colors flex items-center gap-2">
              Edit Preferences <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-8 bg-gradient-to-r from-pink-500/20 to-purple-600/20 border border-white/10 rounded-[2rem] p-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h3 className="text-xl font-bold mb-1">Recent Activity</h3>
            <p className="text-white/50 text-sm">Track your latest bookings and vendor responses.</p>
          </div>
          <button 
            onClick={() => navigate("/orders")}
            className="px-8 py-3 bg-white text-indigo-900 rounded-full font-black flex items-center gap-2 hover:bg-pink-100 transition-all transform hover:scale-105 active:scale-95"
          >
            <Package size={20} />
            View Bookings
          </button>
        </div>
      </div>
    </main>
  );
}
