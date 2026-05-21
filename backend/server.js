const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const User = require("./models/User");
const Product = require("./models/Product");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const seedData = async () => {
  try {
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      await Product.create([
        {
          name: "Smartphone Pro Max",
          price: 49999,
          description: "High-performance smartphone with stunning display and fast charging.",
          category: "Electronics",
          imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
          stock: 30,
        },
        {
          name: "Trendy Sneakers",
          price: 2999,
          description: "Comfortable streetwear sneakers with premium cushioning.",
          category: "Fashion",
          imageUrl: "https://images.unsplash.com/photo-1528701800489-20b0e3f1f5e6?auto=format&fit=crop&w=800&q=80",
          stock: 50,
        },
        {
          name: "Wireless Headphones",
          price: 7999,
          description: "Noise-cancelling headphones with immersive sound quality.",
          category: "Electronics",
          imageUrl: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&w=800&q=80",
          stock: 40,
        },
        {
          name: "Urban Backpack",
          price: 1999,
          description: "Durable backpack with laptop compartment and modern design.",
          category: "Lifestyle",
          imageUrl: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80",
          stock: 20,
        },
      ]);
      console.log("Sample products seeded.");
    }

    const userCount = await User.countDocuments();
    if (userCount === 0) {
      const adminPassword = await bcrypt.hash("Admin@123", 10);
      await User.create({
        name: "Admin User",
        email: "admin@ecom.com",
        password: adminPassword,
        role: "admin",
      });
      console.log("Admin account seeded: admin@ecom.com / Admin@123");
    }
  } catch (err) {
    console.error("Seed error:", err.message);
  }
};

connectDB().then(seedData).catch((err) => console.error(err));

app.get("/", (req, res) => res.send("Ecommerce API Running"));

app.use("/api/auth", require("./routes/auth"));
app.use("/api/products", require("./routes/product"));
app.use("/api/orders", require("./routes/order"));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ msg: "Server error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on", PORT));