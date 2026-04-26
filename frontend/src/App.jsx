import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./page";
import Events from "./events/page";
import Guest from "./guest/page";
import Login from "./login/page";
import Signup from "./signup/page";
import VendorDetails from "./vendor/[id]/page";
import Prediction from "./prediction/page";
import Cart from "./cart/page";
import OrderTracking from "./orders/page";
import OrdersList from "./orders/list";
import Profile from "./profile/page";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/guest" element={<Guest />} />
        <Route path="/prediction" element={<Prediction />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order-tracking/:id" element={<OrderTracking />} />
        <Route path="/orders" element={<OrdersList />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/vendor/:id" element={<VendorDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
