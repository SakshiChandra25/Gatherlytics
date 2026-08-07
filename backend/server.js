import dotenv from "dotenv";
import express from "express";
import { spawn } from "child_process";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import mysql from "mysql2/promise";

dotenv.config();

// Fix __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const db = await mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT) || 3306,

  ssl: {
    minVersion: "TLSv1.2",
    rejectUnauthorized: true
  },

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
// ✅ CORS: allow your frontend origin from env var
const corsOptions = {
  origin: process.env.CORS_ORIGIN || "http://localhost:3000",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));

app.use(express.json());

// ✅ Serve images from public/images folder
app.use("/images", express.static(path.join(__dirname, "public/images")));

app.get("/", (req, res) => res.send("Backend is running with MySQL! 🚀"));

/**
 * Fetch all vendors
 */
app.get("/api/vendors", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM vendors");
    res.json({ vendors: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

/**
 * Fetch vendors by type excluding current one
 */
app.get("/api/vendorsByType/:type/:excludeId", async (req, res) => {
  const { type, excludeId } = req.params;
  try {
    const [rows] = await db.query(
      "SELECT * FROM vendors WHERE event_type = ? AND id != ? LIMIT 6",
      [type, excludeId]
    );
    res.json({ vendors: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

/**
 * Get vendor details + reviews
 */
app.get("/api/vendor/:id", async (req, res) => {
  const vendorId = Number(req.params.id);
  try {
    const [vendorRows] = await db.query("SELECT * FROM vendors WHERE id = ?", [vendorId]);
    if (vendorRows.length === 0) return res.status(404).json({ error: "Vendor not found" });

    const [reviewRows] = await db.query(
      "SELECT reviewer_name as reviewer, comment, rating, created_at FROM vendor_reviews WHERE vendor_id = ?",
      [vendorId]
    );

    res.json({ vendor: { ...vendorRows[0], reviews: reviewRows } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

/**
 * Get vendors by event name
 */
app.get("/api/vendorsByEvent/:eventName", async (req, res) => {
  const { eventName } = req.params;
  try {
    const [rows] = await db.query("SELECT * FROM vendors WHERE event_name = ?", [eventName]);
    res.json({ vendors: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

/**
 * Submit review
 */
app.post("/api/vendor/:id/review", async (req, res) => {
  const vendorId = Number(req.params.id);
  const { reviewer, comment, rating = 5 } = req.body;

  if (!reviewer || !comment) {
    return res.status(400).json({ error: "Reviewer and comment required" });
  }

  try {
    await db.query(
      "INSERT INTO vendor_reviews (vendor_id, reviewer_name, rating, comment, created_at) VALUES (?, ?, ?, ?, ?)",
      [vendorId, reviewer, rating, comment, new Date().toISOString()]
    );

    const [reviewRows] = await db.query(
      "SELECT reviewer_name as reviewer, comment, rating, created_at FROM vendor_reviews WHERE vendor_id = ?",
      [vendorId]
    );

    res.json({ reviews: reviewRows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// ✅ Order management (In-memory for simulation)
let orders = [];

/**
 * Place a new order
 */
app.post("/api/orders", (req, res) => {
  const { cart, eventDetails, userEmail } = req.body;

  if (!cart || cart.length === 0) {
    return res.status(400).json({ error: "Cart is empty" });
  }

  const newOrder = {
    id: `ORD-${Date.now()}`,
    cart,
    eventDetails,
    userEmail: userEmail || "guest@example.com",
    status: "Placed",
    placedAt: new Date().toISOString(),
    estimatedTime: "Calculating...",
    updates: [
      { status: "Placed", time: new Date().toISOString(), message: "Order request sent to vendors." }
    ]
  };

  orders.push(newOrder);

  // Simulation: Update status over time
  setTimeout(() => {
    const order = orders.find(o => o.id === newOrder.id);
    if (order) {
      order.status = "Accepted";
      order.estimatedTime = "45-60 mins";
      order.updates.push({ 
        status: "Accepted", 
        time: new Date().toISOString(), 
        message: "Vendor has accepted the booking! Preparation starts soon." 
      });
    }
  }, 5000);

  setTimeout(() => {
    const order = orders.find(o => o.id === newOrder.id);
    if (order) {
      order.status = "In Progress";
      order.updates.push({ 
        status: "In Progress", 
        time: new Date().toISOString(), 
        message: "Vendor is preparing the setup/food." 
      });
    }
  }, 15000);

  setTimeout(() => {
    const order = orders.find(o => o.id === newOrder.id);
    if (order) {
      order.status = "Ready";
      order.updates.push({ 
        status: "Ready", 
        time: new Date().toISOString(), 
        message: "Vendor is ready for the event!" 
      });
    }
  }, 30000);

  res.status(201).json(newOrder);
});

/**
 * Get all orders
 */
app.get("/api/orders", (req, res) => {
  const { userEmail } = req.query;
  if (userEmail) {
    const filtered = orders.filter(o => o.userEmail === userEmail);
    return res.json({ orders: filtered });
  }
  res.json({ orders });
});

/**
 * Get specific order status
 */
app.get("/api/order/:id", (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json(order);
});

/**
 * Predict event type + fetch vendors
 */
app.post("/api/predictEvent", (req, res) => {
  const eventData = req.body;

  const py = spawn("python", ["models/predict_event.py", JSON.stringify(eventData)]);
  let pyOutput = "";

  py.stdout.on("data", data => (pyOutput += data.toString()));
  py.stderr.on("data", data => console.error(`Python error: ${data}`));

  py.on("close", async () => {
    const eventType = pyOutput.trim();
    try {
      const [rows] = await db.query("SELECT * FROM vendors WHERE event_type = ?", [eventType]);
      res.json({ eventType, vendors: rows });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Database error during prediction fetch" });
    }
  });
});

// ✅ Dynamic port for deployment
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT} 🚀`));
