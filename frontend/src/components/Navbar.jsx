import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, User, LayoutDashboard, Sparkles, Package } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const location = useLocation();
  
  const navLinks = [
    { name: "Dashboard", path: "/guest", icon: LayoutDashboard },
    { name: "AI Prediction", path: "/prediction", icon: Sparkles },
    { name: "My Bookings", path: "/orders", icon: Package },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-xl border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-black tracking-tighter text-white hover:text-pink-400 transition-colors">
          GATHER<span className="text-pink-400">LYTICS</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`flex items-center gap-2 text-sm font-bold transition-all hover:text-pink-300 ${
                  isActive ? "text-pink-400" : "text-white/70"
                }`}
              >
                <Icon size={18} />
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative p-2.5 bg-white/10 rounded-full hover:bg-white/20 transition-all flex items-center justify-center border border-white/10">
            <ShoppingCart size={20} />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-indigo-900 animate-pulse">
                {cart.length}
              </span>
            )}
          </Link>
          
          <Link to="/profile" className="p-2.5 bg-white/10 rounded-full hover:bg-white/20 transition-all flex items-center justify-center border border-white/10">
            <User size={20} />
          </Link>
        </div>
      </div>
    </nav>
  );
}
