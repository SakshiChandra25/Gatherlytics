import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";

import { BACKEND_URL, formatImageUrl } from "../utils/api";

export default function PredictionPage() {
  // ... rest of state stays same ...
  const [eventDetails, setEventDetails] = useState({
    EventType: "Wedding",
    Guests: 50,
    Budget: 100000,
    EventDuration: 4,
    LocationType: "Indoor",
    Season: "Summer",
    TimeOfDay: "Evening",
    FoodType: "Veg",
    CuisinePreference: "Indian",
    AgeGroupOfGuests: "Adults",
    ServiceStyle: "Buffet",
    SpecialRequests: "",
  });

  const [vendors, setVendors] = useState([]);
  const [eventType, setEventType] = useState("");

  const [openDropdowns, setOpenDropdowns] = useState({
    EventType: false,
    LocationType: false,
    Season: false,
    TimeOfDay: false,
    FoodType: false,
    CuisinePreference: false,
    AgeGroupOfGuests: false,
    ServiceStyle: false,
  });

  const toggleDropdown = (name) => {
    setOpenDropdowns({ ...openDropdowns, [name]: !openDropdowns[name] });
  };

  const handleSelect = (name, value) => {
    setEventDetails({ ...eventDetails, [name]: value });
    setOpenDropdowns({ ...openDropdowns, [name]: false });
  };

  const handleChange = (e) => {
    setEventDetails({ ...eventDetails, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("Frontend payload before sending:", eventDetails);
      const payload = {
        ...eventDetails,
        Guests: Number(eventDetails.Guests) || 0,
        Budget: Number(eventDetails.Budget) || 0,
        EventDuration: Number(eventDetails.EventDuration) || 0,
      };

      const res = await fetch(`${BACKEND_URL}/api/predictEvent`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      setEventType(data.eventType);
      setVendors(data.vendors || []);
    } catch (err) {
      console.error(err);
    }
  };

  const inputStyle = "p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/70 outline-none w-full focus:bg-white/20 transition backdrop-blur-md";

  const createDropdown = (name, options) => (
    <div className="relative w-full">
      <button
        type="button"
        className={`w-full ${inputStyle} text-left flex justify-between items-center`}
        onClick={() => toggleDropdown(name)}
      >
        {eventDetails[name]}
        <span className="ml-2">&#9662;</span>
      </button>
      {openDropdowns[name] && (
        <ul className="absolute z-10 w-full bg-indigo-900/90 backdrop-blur-xl border border-white/20 rounded-xl mt-2 overflow-hidden shadow-2xl max-h-60 overflow-y-auto">
          {options.map((opt) => (
            <li
              key={opt}
              className="px-4 py-3 cursor-pointer hover:bg-pink-500/50 transition-colors"
              onClick={() => handleSelect(name, opt)}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-600 via-purple-700 to-indigo-900 text-white py-12 px-6">
      <Navbar />

      <div className="max-w-7xl mx-auto pt-24">
        <div className="mb-8">
          <BackButton />
        </div>

        <div className="text-center mb-10 space-y-4">
          <h1 className="text-5xl font-extrabold tracking-tight">AI Event Prediction</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Tell us about your upcoming event, and our AI will predict the best event type and recommend top vendors for you.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/10 backdrop-blur-2xl border border-white/20 p-8 rounded-3xl max-w-4xl mx-auto shadow-2xl mb-12 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="space-y-1">
            <label className="text-sm text-white/70 ml-1">Event Type</label>
            {createDropdown("EventType", ["Wedding", "Birthday", "Corporate", "Engagement", "Festival", "Anniversary"])}
          </div>
          <div className="space-y-1">
            <label className="text-sm text-white/70 ml-1">Number of Guests</label>
            <input type="number" name="Guests" placeholder="Guests" value={eventDetails.Guests} onChange={handleChange} className={inputStyle} />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-white/70 ml-1">Budget (₹)</label>
            <input type="number" name="Budget" placeholder="Budget" value={eventDetails.Budget} onChange={handleChange} className={inputStyle} />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-white/70 ml-1">Duration (Hours)</label>
            <input type="number" name="EventDuration" placeholder="Duration" value={eventDetails.EventDuration} onChange={handleChange} className={inputStyle} />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-white/70 ml-1">Location Type</label>
            {createDropdown("LocationType", ["Indoor", "Outdoor", "Home"])}
          </div>
          <div className="space-y-1">
            <label className="text-sm text-white/70 ml-1">Season</label>
            {createDropdown("Season", ["Summer", "Winter", "Spring", "Monsoon", "Autumn"])}
          </div>
          <div className="space-y-1">
            <label className="text-sm text-white/70 ml-1">Time of Day</label>
            {createDropdown("TimeOfDay", ["Morning", "Afternoon", "Evening", "Night"])}
          </div>
          <div className="space-y-1">
            <label className="text-sm text-white/70 ml-1">Food Type</label>
            {createDropdown("FoodType", ["Veg", "Non-Veg", "Mixed"])}
          </div>
          <div className="space-y-1">
            <label className="text-sm text-white/70 ml-1">Cuisine</label>
            {createDropdown("CuisinePreference", ["Indian", "North Indian", "South Indian", "Continental", "Asian", "Mixed"])}
          </div>
          <div className="space-y-1">
            <label className="text-sm text-white/70 ml-1">Age Group</label>
            {createDropdown("AgeGroupOfGuests", ["Children", "Adults", "Seniors", "Mixed"])}
          </div>
          <div className="space-y-1">
            <label className="text-sm text-white/70 ml-1">Service Style</label>
            {createDropdown("ServiceStyle", ["Buffet", "Served", "Plated", "Live"])}
          </div>
          <div className="space-y-1">
            <label className="text-sm text-white/70 ml-1">Special Requests</label>
            <input type="text" name="SpecialRequests" placeholder="Special Requests" value={eventDetails.SpecialRequests} onChange={handleChange} className={inputStyle} />
          </div>

          <button
            type="submit"
            className="col-span-full py-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-400 hover:to-purple-400 font-bold text-lg shadow-lg shadow-pink-500/30 transition-all transform hover:-translate-y-1 mt-4"
          >
            Predict Event Type & Find Vendors
          </button>
        </form>

        {eventType && (
          <div className="max-w-6xl mx-auto animate-fade-in">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold inline-block px-6 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
                Predicted Event: <span className="text-pink-300">{eventType.toUpperCase()}</span>
              </h2>
            </div>
            
            {vendors.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {vendors.map((vendor) => (
                  <Link to={`/vendor/${vendor.id}`} key={vendor.id} className="group">
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-5 rounded-3xl shadow-xl hover:bg-white/10 transition-all duration-300 transform group-hover:-translate-y-2 group-hover:shadow-pink-500/20">
                      {vendor.photo_url && (
                        <div className="overflow-hidden rounded-2xl mb-4 relative aspect-[4/3]">
                          <img
                            src={formatImageUrl(vendor.photo_url)}
                            alt={vendor.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                          <div className="absolute bottom-3 left-3 text-white font-bold px-3 py-1 rounded-full bg-pink-500/80 backdrop-blur-sm text-sm">
                            {vendor.price_range}
                          </div>
                        </div>
                      )}
                      <h3 className="text-2xl font-bold mb-2 group-hover:text-pink-300 transition-colors">{vendor.name}</h3>
                      <p className="text-white/70 line-clamp-2 text-sm">{vendor.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center text-white/70 bg-white/5 backdrop-blur-md py-12 rounded-3xl border border-white/10">
                <p className="text-xl">No vendors found for this event type.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
