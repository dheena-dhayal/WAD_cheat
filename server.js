
const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(express.json());
app.use(express.static("public"));

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/crudDB") // according to the qn crudDB change this only
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Test route
app.get("/test", (req, res) => {
    res.send("CRUD Application is working!");
});
// First Collection
const itemSchema = new mongoose.Schema({
    name: String,
    description: String,
    price: Number
});

const Item = mongoose.model("Item", itemSchema);
// Second Collection
const categorySchema = new mongoose.Schema({
    categoryName: String,
    details: String
});

const Category = mongoose.model("Category", categorySchema);


// CREATE ITEM
app.post("/items", async (req, res) => {
    const item = await Item.create(req.body);
    res.json(item);
});
// READ ITEMS
app.get("/items", async (req, res) => {
    const items = await Item.find();
    res.json(items);
});
// UPDATE ITEM
app.put("/items/:id", async (req, res) => {
    const item = await Item.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(item);
});
// DELETE ITEM
app.delete("/items/:id", async (req, res) => {
    const item = await Item.findByIdAndDelete(req.params.id);
    res.json({ message: "Item deleted successfully" });
});

// CREATE CATEGORY
app.post("/categories", async (req, res) => {
    const category = await Category.create(req.body);
    res.json(category);
});

// READ CATEGORIES
app.get("/categories", async (req, res) => {
    const categories = await Category.find();
    res.json(categories);
});

// UPDATE CATEGORY
app.put("/categories/:id", async (req, res) => {
    const category = await Category.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(category);
});

// DELETE CATEGORY
app.delete("/categories/:id", async (req, res) => {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Category deleted successfully" });
});

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
    console.log("Open: http://localhost:5000");
});