# Episode 04 – Routing and Request Handlers

## 1. Understanding Routes in Express

A route defines how an application responds to a particular URL path.

```js
app.get("/users", (req, res) => {
  res.send("List of all users");
});

app.get("/products", (req, res) => {
  res.send("List of all products");
});
```

**Expected responses:**

| URL         | Response             |
| ----------- | -------------------- |
| `/users`    | List of all users    |
| `/products` | List of all products |

### Root Route (`/`)

```js
app.use("/", (req, res) => {
  res.send("Welcome to DevTinder API");
});
```

The `/` path matches all incoming paths because it is a prefix match. If this handler sends a response, subsequent handlers won't get a chance to respond.

## 2. Order of Routes Matters

Express processes middleware and route handlers in the order they are registered.

Consider:

```js
app.use("/products", (req, res) => {
  res.send("All products");
});

app.use("/products/featured", (req, res) => {
  res.send("Featured products");
});
```

When a client requests:

```text
GET /products/featured
```

Response:

```text
All products
```

**Why?**

`app.use("/products", ...)` matches the beginning of `/products/featured`. It sends a response before Express reaches the second handler.

### Correct order

```js
app.use("/products/featured", (req, res) => {
  res.send("Featured products");
});

app.use("/products", (req, res) => {
  res.send("All products");
});
```

Now:

- `/products/featured` → Featured products
- `/products` → All products

**Remember:** Place more specific paths before general paths when their matching behavior overlaps.

## 3. HTTP Methods

HTTP methods (HTTP verbs) define the type of operation a client wants to perform on a resource.

| Method | Purpose                        |
| ------ | ------------------------------ |
| GET    | Retrieve data                  |
| POST   | Send data to create a resource |
| PUT    | Replace an existing resource   |
| PATCH  | Partially update a resource    |
| DELETE | Delete a resource              |

When we enter a URL in a browser, it sends a GET request by default.

## 4. Testing APIs Using Postman

Postman is a tool used to send HTTP requests and test APIs.

Steps:

1. Open Postman.
2. Create a workspace.
3. Create a new HTTP Request.
4. Select the HTTP method (GET, POST, PUT, DELETE, etc.).
5. Enter the API URL.
6. Click Send.
7. Observe the response.

Example:

```text
http://localhost:3000/users
```

Select GET and click Send.

Expected response:

```text
List of all users
```

We can use Postman to test different HTTP methods on the same URL.

## 5. Difference Between app.use() and app.get()

### app.use()

- Registers middleware for a specified path.
- Can match requests across different HTTP methods.
- Matches the specified path prefix.

### app.get()

- Registers a route handler for GET requests.
- Handles requests matching the specified route.

Example:

```js
// Handles GET requests to /users
app.get("/users", (req, res) => {
  res.send("User list");
});

// Handles requests of different HTTP methods
// whose paths begin with /products
app.use("/products", (req, res) => {
  res.send("Product request received");
});
```

**Expected behavior:**

| Request          | Response                 |
| ---------------- | ------------------------ |
| GET `/users`     | User list                |
| POST `/users`    | No matching handler      |
| GET `/products`  | Product request received |
| POST `/products` | Product request received |

## 6. Handling Different HTTP Methods

We can define different handlers for the same URL using different HTTP methods.

Example:

```js
// GET - Retrieve users
app.get("/users", (req, res) => {
  res.send("Users retrieved successfully");
});

// POST - Create a user
app.post("/users", (req, res) => {
  res.send("User created successfully");
});

// PUT - Replace user details
app.put("/users", (req, res) => {
  res.send("User updated successfully");
});

// PATCH - Partially update user details
app.patch("/users", (req, res) => {
  res.send("User details partially updated");
});

// DELETE - Delete a user
app.delete("/users", (req, res) => {
  res.send("User deleted successfully");
});
```

All these handlers use the same URL (`/users`), but the HTTP method determines which handler is executed.

## 7. Route Order with app.use() and app.get()

Consider:

```js
app.use("/users", (req, res) => {
  res.send("User request received");
});

app.get("/users", (req, res) => {
  res.send("List of users");
});
```

When a GET request reaches `/users`, the first handler sends the response.

The `app.get()` handler won't get a chance to execute.

### Correct order

```js
app.get("/users", (req, res) => {
  res.send("List of users");
});

// Generic handler at the end
app.use("/users", (req, res) => {
  res.send("User request received");
});
```

**Important:** Express executes handlers in their registered order. A handler that sends a response and doesn't pass control further prevents subsequent handlers from executing for that request.

## 8. Advanced Routing

Express 4 supports special characters in route paths.

### Optional Character (?)

The `?` makes the preceding character optional.

Example:

```js
app.get("/ab?c", (req, res) => {
  res.send("Optional character route matched");
});
```

Both URLs match:

```text
/abc
/ac
```

### Repeating Characters (+)

The `+` allows the preceding character or group to repeat one or more times.

Example:

```js
app.get("/a(bc)+d", (req, res) => {
  res.send("Repeating group route matched");
});
```

Matching URLs include:

```text
/abcd
/abcbcd
/abcbcbcd
```

These examples use Express 4 route-pattern syntax.

## 9. Query Parameters

Query parameters are values passed through a URL after the `?` symbol.

They are commonly used for filtering, searching and sorting data.

Example URL:

```text
http://localhost:7777/users?city=Hyderabad&role=developer
```

To access query parameters, use `req.query`.

```js
app.get("/users", (req, res) => {
  console.log(req.query);

  res.send("Users filtered successfully");
});
```

**Terminal output:**

```js
{
  city: 'Hyderabad',
  role: 'developer'
}
```

Here:

- `city` is a query parameter.
- `role` is another query parameter.

Both values can be accessed using `req.query`.

## 10. Dynamic Routes (Route Parameters)

Dynamic routes allow us to handle URLs containing changing values.

Instead of creating a separate route for every user ID, we can use a route parameter.

Example URL:

```text
http://localhost:7777/users/101
```

Use `req.params` to access the dynamic value.

```js
app.get("/users/:userId", (req, res) => {
  console.log(req.params);

  res.send("User details retrieved successfully");
});
```

**Terminal output:**

```js
{
  userId: "101";
}
```

Here, `:userId` is a dynamic route parameter. When the client requests `/users/101`, Express assigns `101` to `req.params.userId`.

### Multiple Route Parameters

We can also define multiple dynamic parameters in a single route.

```js
app.get("/users/:userId/orders/:orderId", (req, res) => {
  console.log(req.params);

  res.send("Order details retrieved successfully");
});
```

Example URL:

```text
http://localhost:7777/users/101/orders/5001
```

**Terminal output:**

```js
{
  userId: '101',
  orderId: '5001'
}
```

## 11. Difference Between req.query and req.params

| req.query                 | req.params                      |
| ------------------------- | ------------------------------- |
| Accesses query parameters | Accesses route parameters       |
| Values come after `?`     | Values are part of the URL path |
| `/users?city=Hyderabad`   | `/users/101`                    |
| `req.query`               | `req.params`                    |

## Quick Revision

- Routes define how the server responds to URL paths.
- Express processes handlers in the order they are registered.
- `app.use()` registers middleware and matches path prefixes.
- `app.get()` handles GET requests.
- HTTP methods define the type of operation.
- Postman is used to test APIs.
- `?` represents an optional character in Express 4 route patterns.
- `+` allows a character or group to repeat.
- `req.query` accesses query parameters.
- `req.params` accesses dynamic route parameters.
