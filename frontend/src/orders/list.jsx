import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Package, ChevronRight, Clock, ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";
import { BACKEND_URL, formatImageUrl } from "../utils/api";

export default function OrdersListPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      const savedUser = localStorage.getItem("gatherlytics_user");
      if (!savedUser) {
        setOrders([]);
        setLoading(false);
        return;
      }
      const userEmail = JSON.parse(savedUser).email;

      try {
        const res = await fetch(`${BACKEND_URL}/api/orders?userEmail=${userEmail}`);
        const data = await res.json();
        if (res.ok) {
          setOrders(data.orders || []);
        }
      } catch (err) {
        console.error("Fetch orders error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [BACKEND_URL]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-900 to-purple-900 text-white pb-20 px-6">
      <Navbar />

      <div className="max-w-4xl mx-auto pt-24">
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="mb-4">
              <BackButton />
            </div>
            <h1 className="text-4xl font-extrabold">My Bookings</h1>
          </div>
          <div className="bg-white/10 px-4 py-2 rounded-2xl border border-white/10 text-sm">
            {orders.length} Total Orders
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-pink-500"></div>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white/5 backdrop-blur-md rounded-3xl p-16 text-center border border-white/10">
            <Package size={64} className="mx-auto text-white/20 mb-4" />
            <h2 className="text-2xl font-bold mb-2">No bookings yet</h2>
            <p className="text-white/50 mb-8">Your event booking history will appear here once you place an order.</p>
            <Link to="/guest" className="px-8 py-3 bg-pink-500 rounded-full font-bold">Start Booking</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Link 
                key={order.id} 
                to={`/order-tracking/${order.id}`}
                className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-6 flex items-center justify-between hover:bg-white/15 transition-all group"
              >
                <div className="flex items-center gap-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                    order.status === 'Ready' ? 'bg-green-500/20 text-green-400' : 'bg-pink-500/20 text-pink-400'
                  }`}>
                    <Package size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{order.eventDetails.eventName}</h3>
                    <div className="flex items-center gap-4 mt-1 text-sm text-white/50">
                      <span className="flex items-center gap-1">
                        <Clock size={14} /> {new Date(order.placedAt).toLocaleDateString()}
                      </span>
                      <span>•</span>
                      <span>{order.cart.length} Vendors</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      order.status === 'Ready' ? 'bg-green-500 text-white' : 'bg-amber-500 text-white'
                    }`}>
                      {order.status}
                    </span>
                    <p className="text-xs text-white/40 mt-1">ID: {order.id.slice(-6)}</p>
                  </div>
                  <ChevronRight size={20} className="text-white/20 group-hover:text-white transition-all" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
