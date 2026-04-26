import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { ShoppingBag, Check } from "lucide-react";
import Navbar from "../../components/Navbar";
import BackButton from "../../components/BackButton";
import { BACKEND_URL, formatImageUrl } from "../../utils/api";

export default function VendorPage() {
  const { addToCart, cart } = useCart();
  const params = useParams();
  const vendorId = params?.id;
  const [vendor, setVendor] = useState(null);
  const [otherVendors, setOtherVendors] = useState([]);
  const [newReview, setNewReview] = useState({ reviewer: "", comment: "" });
  const [submitted, setSubmitted] = useState(false);

  const isInCart = cart.some(item => item.id === Number(vendorId));

  useEffect(() => {
    if (!vendorId) return;

    fetch(`${BACKEND_URL}/api/vendor/${vendorId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Vendor not found");
        return res.json();
      })
      .then((data) => {
        setVendor(data.vendor);

        fetch(
          `${BACKEND_URL}/api/vendorsByType/${data.vendor.event_type}/${vendorId}`,
        )
          .then((res) => res.json())
          .then((data) => setOtherVendors(data.vendors));
      })
      .catch((err) => console.error(err));
  }, [vendorId, BACKEND_URL]);

  if (vendor === null)
    return <p className="text-center mt-10">Loading vendor...</p>;
  if (!vendor) return <p className="text-center mt-10">Vendor not found</p>;

  const handleReviewSubmit = () => {
    if (!newReview.reviewer || !newReview.comment) return;

    fetch(`${BACKEND_URL}/api/vendor/${vendor.id}/review`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newReview),
    })
      .then((res) => res.json())
      .then((data) => {
        setVendor({ ...vendor, reviews: data.reviews });
        setNewReview({ reviewer: "", comment: "" });
        setSubmitted(true);
      });
  };
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-600 via-purple-700 to-indigo-900 text-white p-8 transition-all duration-700 ease-in-out">
      <Navbar />

      {/* Top Navigation Bar */}
      <div className="max-w-4xl mx-auto flex justify-between items-center mb-8 pt-20">
        <BackButton />
      </div>

      {/* Main Vendor */}
      <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-lg p-6 rounded-3xl mb-10 transform transition-transform duration-700 border border-white/20 shadow-2xl">
        <div className="relative group overflow-hidden rounded-2xl mb-6">
          <img
            src={formatImageUrl(vendor.photo_url)}
            alt={vendor.name}
            className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-4 left-6">
            <h1 className="text-4xl font-bold text-white drop-shadow-lg">{vendor.name}</h1>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          <p className="text-lg text-white/80 leading-relaxed">{vendor.description}</p>
          <div className="flex items-center justify-between bg-white/5 p-4 rounded-2xl">
            <span className="text-white/60 font-medium">Estimated Pricing</span>
            <span className="text-2xl font-bold text-pink-300">{vendor.price_range}</span>
          </div>
        </div>

        {isInCart ? (
          <Link 
            to="/cart"
            className="mb-8 w-full py-4 bg-white text-indigo-900 hover:bg-pink-100 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-xl shadow-pink-500/20"
          >
            <Check size={24} className="text-green-600" />
            In Your Cart - View Now
          </Link>
        ) : (
          <button 
            onClick={() => addToCart(vendor)}
            className="mb-8 w-full py-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-xl shadow-pink-500/40"
          >
            <ShoppingBag size={24} />
            Add to Event Cart
          </button>
        )}

        <h2 className="text-2xl font-semibold mb-2">Reviews</h2>
        {vendor.reviews && vendor.reviews.length > 0 ? (
          <ul>
            {vendor.reviews.map((r, idx) => (
              <li key={idx} className="mb-2 border-b border-white/20 pb-2">
                <p className="font-semibold">{r.reviewer}</p>
                <p>{r.comment}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mb-4">Be the first one to review!</p>
        )}

        {/* Add review */}
        <div className="mt-4">
          <input
            type="text"
            placeholder="Your Name"
            value={newReview.reviewer}
            onChange={(e) =>
              setNewReview({ ...newReview, reviewer: e.target.value })
            }
            className="w-full mb-2 p-3 rounded-md text-black"
          />

          <textarea
            placeholder="Your Review"
            value={newReview.comment}
            onChange={(e) =>
              setNewReview({ ...newReview, comment: e.target.value })
            }
            className="w-full mb-2 p-3 rounded-md text-black"
          />

          <button
            onClick={handleReviewSubmit}
            className="py-2 px-4 bg-purple-600 hover:bg-purple-700 rounded-md font-semibold transition"
          >
            Submit Review
          </button>
          {submitted && (
            <p className="mt-2 text-green-400">Review submitted!</p>
          )}
        </div>
      </div>

      {/* Other Vendors */}
      <h2 className="text-2xl font-semibold mb-4 text-center">
        Other Vendors You Might Like
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {otherVendors.map((v) => (
          <Link
            key={v.id}
            to={`/vendor/${v.id}`}
            className="bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-md cursor-pointer hover:scale-105 transition-transform block"
          >
            <img
              src={formatImageUrl(v.photo_url)}
              alt={v.name}
              className="rounded-md mb-2 w-full h-40 object-cover"
            />

            <h3 className="text-xl font-bold">{v.name}</h3>
            <p className="text-white/70">{v.description}</p>
            <p className="mt-2 font-semibold">{v.price_range}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
