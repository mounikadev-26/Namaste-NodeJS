const express = require("express");

const app = express();

app.use("/products/featured", (req, res) => {
  res.send("Featured products");
});

app.use("/products", (req, res) => {
  res.send("All products");
});

app.get("/users", (req, res) => {
  res.send("List of all users");
});

app.post("/users", (req, res) => {
  res.send("User created successfully");
});

app.put("/users", (req, res) => {
  res.send("User updated successfully");
});

app.patch("/users", (req, res) => {
  res.send("User details partially updated");
});

app.delete("/users", (req, res) => {
  res.send("User deleted successfully");
});

// Query parameters
app.get("/search", (req, res) => {
  console.log(req.query);

  res.send("Search completed successfully");
});

//  Dynamic route parameters
app.get("/users/:userId", (req, res) => {
  console.log(req.params);

  res.send("User details retrieved successfully");
});

// Multiple route parameters
app.get("/users/:userId/orders/:orderId", (req, res) => {
  console.log(req.params);
  res.send("Order details retrieved successfully");
});

// Optional character route
app.get("/ab?c", (req, res) => {
  res.send("Optional character route matched");
});

// Repeating group route
app.get("/a(bc)+d", (req, res) => {
  res.send("Repeating group route matched");
});

app.listen(3000, () => {
  console.log("Server is successfully listening on port 3000");
});
