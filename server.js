import express from "express";
import mongoose from "mongoose";
import path from "path";
import bodyParser from "body-parser";

const app = express();
const PORT = 3000;

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/archcommerce", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

// Product Schema
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  image: String
});
const Product = mongoose.model("Product", productSchema);

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

// Routes
app.get("/", async (req, res) => {
  const products = await Product.find();
  res.render("index", { products });
});

app.get("/cart", (req, res) => res.render("cart"));
app.get("/admin", async (req, res) => {
  const products = await Product.find();
  res.render("admin", { products });
});

app.post("/add-product", async (req, res) => {
  const { name, price, description, image } = req.body;
  const newProduct = new Product({ name, price, description, image });
  await newProduct.save();
  res.redirect("/admin");
});

app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));