const express = require("express");
const { adminAuth, userAuth } = require("./middlewares/auth");

const app = express();

// ==================================================
//  1. MULTIPLE ROUTE HANDLERS
// ==================================================

app.use(
  "/users",
  (req, res) => {
    res.send("Handling route from user");
    console.log("Response!");
  },
  (req, res) => {
    res.send("Handling route from user 1");
    console.log("Response 1 !");
  },
);

// BROWSER RESPONSE:
// Handling route from user

// TERMINAL OUTPUT:
// Server is successfully listening on port 3000
// Response!

// REASON:
// When we visit /user, Express executes the first matching route handler.
// res.send() sends the response to the browser, and console.log() prints a message in the terminal.
// Since we didn't call next(), Express doesn't pass control to the second handler. That's why the second res.send() is never executed.

// ==================================================
// 2. MULTIPLE ROUTE HANDLERS USING next()
// ==================================================
app.use(
  "/products",
  (req, res, next) => {
    res.send("Get all products from gold collection");
    console.log("Product 1");
    next();
  },
  (req, res) => {
    res.send("Get all products from silver collection");
    console.log("Product 2");
  },
);

// CASE 1: FIRST res.send() IS COMMENTED

// BROWSER RESPONSE:
// Get all products from silver collection

// TERMINAL OUTPUT:
// Server is successfully listening on port 3000
// Product 1
// Product 2

// REASON:
// The first handler executes and prints Product 1.
// Since the first res.send() is commented,
// no response is sent from the first handler.
// next() passes control to the second handler.
// The second handler sends the response to the browser
// and prints Product 2 in the terminal.

// CASE 2: FIRST res.send() IS UNCOMMENTED

// BROWSER RESPONSE:
// Get all products from gold collection

// TERMINAL OUTPUT:
// Server is successfully listening on port 3000
// Product 1

// REASON:
// The first handler sends the response to the browser.
// However, next() is still called after res.send().
// This means Express is asked to continue to the second
// handler even though the response is already completed.
//
// The second handler then tries to send another response.
// This can result in ERR_HTTP_HEADERS_SENT because
// headers have already been sent to the client.
//
// So, we should not call next() after res.send()
// when we have finished handling the request.

// ==================================================
// 3. MULTIPLE ROUTE HANDLERS USING AN ARRAY
// ==================================================

app.use(
  "/product",
  (req, res, next) => {
    console.log("Product 0");
    next();
  },

  [
    (req, res, next) => {
      console.log("Product 1");
      next();
    },

    (req, res, next) => {
      console.log("Product 2");
      next();
    },

    (req, res) => {
      res.send("Get all products from the collection");
      console.log("Product 3");
    },
  ],
  (req, res, next) => {
    console.log("Product 4");
    next();
  },
);

// BROWSER RESPONSE:
// Get all products from the collection

// TERMINAL OUTPUT:
// Server is successfully listening on port 3000
// Product 0
// Product 1
// Product 2
// Product 3

// ==================================================
// 4. Handle auth middleware
// ==================================================

app.use("/admin", adminAuth);

app.use("/user", userAuth);

app.get("/user/login", (req, res) => {
  res.send("Login Succussful");
});

app.get("/user/deleteUser", (req, res) => {
  res.send("Deleted a user");
});
app.get("/admin/deleteUser", (req, res) => {
  res.send("Deleted a user");
});

// ==================================================
// 5. Error Handlers
// ==================================================

app.get("/getAllProducts", (req, res) => {
  try {
    throw new Error("82c5");
    res.send("Products data");
  } catch (err) {
    res.status(500).send("Error");
  }
});

app.get("/getUserData", (req, res) => {
  throw new Error("82c5");
  res.send("user data sent");
});

app.use("/", (err, req, res, next) => {
  if (err) {
    res.status(500).send("something went wrong");
  }
});

app.listen(3000, () => {
  console.log("Server is successfully listening on port 3000");
});
