# Episode 05 – Express.js Routing, Middleware & Error Handling

## Overview

This episode explores how Express.js processes incoming HTTP requests using route handlers and middleware.

The main focus is understanding request flow, handling multiple callbacks, passing control using `next()`, applying authentication middleware, and managing errors in an Express application.

## 1. Route Handling in Express

A route defines how an Express application responds to a particular HTTP method and URL.

Express allows multiple callback functions to be registered for a single route. These callbacks can divide request processing into smaller tasks.

### Multiple Route Handlers

- Multiple handlers can be attached to a single route.
- Handlers execute in their registered order.
- Each handler can access the request and response objects.
- Control can be passed to the next handler using `next()`.
- A handler can terminate the request by sending a response.

**Important:** Express does not automatically execute the next handler after the current handler finishes. The handler must explicitly pass control forward or complete the response.

### Combining Handlers with Arrays

Express also supports arrays of callback functions.

Individual handlers and arrays can be combined in the same route definition. Express processes them in sequence, following the same middleware execution rules.

This provides a convenient way to group related handlers and organize route logic.

---

## 2. Understanding `next()`

`next()` is a callback function provided by Express to control the execution flow between middleware functions and route handlers.

When called without arguments, it passes control to the next matching handler.

### How It Controls Request Flow

1. Express executes the current middleware.
2. The middleware performs its operation.
3. Calling `next()` passes control forward.
4. Express executes the next matching middleware or route handler.

If `next()` is not called and no response is sent, the request remains pending.

### Different Forms of `next()`

| Method           | Behaviour                                                                                    |
| ---------------- | -------------------------------------------------------------------------------------------- |
| `next()`         | Continues to the next matching handler.                                                      |
| `next(err)`      | Passes an error to error-handling middleware.                                                |
| `next('route')`  | Skips the remaining callbacks of the current route and continues to the next matching route. |
| `next('router')` | Exits the current router and passes control back to the parent application.                  |

### `next()` vs `res.send()`

These methods serve different purposes.

| `next()`                           | `res.send()`                    |
| ---------------------------------- | ------------------------------- |
| Continues middleware execution.    | Sends a response to the client. |
| Passes control to another handler. | Completes the HTTP response.    |
| Does not send response data.       | Sends the response body.        |

**Important behaviour:** Calling `res.send()` does not stop JavaScript execution. Statements after it can still run.

However, calling `next()` after sending a response can cause another handler to attempt to send a second response, resulting in `ERR_HTTP_HEADERS_SENT`.

Once a handler has completed the response, it should not continue normal request processing.

---

## 3. Middleware in Express

Middleware functions execute during the request-response cycle. They have access to the request object (`req`), response object (`res`), and the `next()` function.

Middleware acts as an intermediate processing layer before a request reaches its final route handler.

### Responsibilities of Middleware

- Execute application-specific logic.
- Read or modify request and response objects.
- Perform authentication and authorization checks.
- Validate incoming request data.
- Log incoming requests.
- Pass control to subsequent middleware.
- Send a response when processing is complete.

### Why Middleware Is Important

Consider an application with several protected routes. Writing authentication logic separately inside every route creates duplication and makes maintenance difficult.

Middleware allows common functionality to be implemented once and reused across multiple routes.

This helps maintain separation of concerns and keeps route handlers focused on their actual responsibilities.

---

## 4. Express Request-Response Flow

Express processes incoming requests through its registered middleware and routing layers.

Matching middleware and route handlers are executed according to their registration order.

### Simplified Request Lifecycle

<escape>Client Request → Express Middleware → Route Matching → Route Handler → HTTP Response</escape>

During this process:

- Express receives the incoming request.
- Registered middleware is checked in order.
- Matching middleware executes.
- `next()` transfers control to the next matching handler.
- A route handler processes the request.
- A response is sent to the client, or an error is passed to error-handling middleware.

### Middleware Execution Rules

- Middleware registration order matters.
- A middleware can process a request, pass control, or send a response.
- Middleware mounted on a specific path runs for matching paths.
- If a handler neither responds nor passes control, the request remains pending.

Understanding this execution flow is important when debugging requests that do not reach their expected route handlers.

---

## 5. `app.use()` vs `app.all()`

Both methods register callback functions, but they are designed for different purposes.

| Feature       | `app.use()`                                 | `app.all()`                                             |
| ------------- | ------------------------------------------- | ------------------------------------------------------- |
| Purpose       | Registers middleware.                       | Registers a route handler for all HTTP methods.         |
| HTTP methods  | Middleware is not restricted to one method. | Matches all HTTP methods.                               |
| Path matching | Uses middleware path-prefix matching.       | Uses route path matching.                               |
| Path argument | Optional.                                   | Required.                                               |
| Common usage  | Authentication, logging, shared middleware. | Handling different HTTP methods for a particular route. |

### When to Use Them

**`app.use()`**

Use it when common middleware needs to run across the application or for requests matching a particular path prefix.

**`app.all()`**

Use it when the same route needs to handle multiple HTTP methods.

**Key distinction:** `app.use('/user', middleware)` can match requests under the `/user` path prefix, whereas `app.all('/user', handler)` matches the defined route for all HTTP methods.

---

## 6. Authentication Middleware

Authentication middleware is used to check whether an incoming request satisfies the application's authentication requirements.

Instead of repeating authentication checks inside individual route handlers, we can implement reusable middleware.

### Admin Authentication

Admin authentication middleware protects routes intended for administrative operations.

For example, operations such as managing or deleting users should not be accessible to every user.

### User Authentication

User authentication middleware protects routes that require an authenticated user.

### Authentication vs Authorization

| Authentication                   | Authorization                                  |
| -------------------------------- | ---------------------------------------------- |
| Verifies the identity of a user. | Determines what the user is allowed to access. |
| Answers: Who are you?            | Answers: What can you access?                  |

Separating these responsibilities helps implement access control more clearly.

**Practice note:** The authentication middleware in this episode uses dummy logic to understand how protected routes work. Production applications require secure credential verification and appropriate authentication mechanisms.

---

## 7. Excluding Public Routes from Authentication

Not every endpoint should require authentication.

A login endpoint, for example, must be accessible before a user has authenticated.

When authentication middleware is applied to a group of user routes, public endpoints such as `/user/login` need to be excluded.

This can be achieved by checking the request path inside the middleware.

- If the request matches the login endpoint, allow it to continue without authentication.
- For other user routes, execute the authentication check.
- If authentication succeeds, pass control to the next handler.
- If authentication fails, return an appropriate response.

This approach allows protected and public endpoints to coexist within the same route group.

---

## 8. Error Handling in Express

Error handling is an important part of backend development. It allows an application to handle unexpected situations and return appropriate responses instead of leaving requests unresolved.

This episode covers local error handling and centralized error-handling middleware.

### Try-Catch

JavaScript's `try-catch` statement can handle errors within a specific block of code.

- The `try` block contains code that may throw an error.
- If an error occurs, execution moves to the `catch` block.
- The `catch` block handles the error and can send an appropriate response.

This is useful when an error needs to be handled locally inside a route handler.

### Error-Handling Middleware

Express identifies error-handling middleware by its four parameters:

`(err, req, res, next)`

| Parameter | Description                                              |
| --------- | -------------------------------------------------------- |
| `err`     | The error passed to the handler.                         |
| `req`     | The incoming request.                                    |
| `res`     | The response object.                                     |
| `next`    | Passes the error to another error handler when required. |

### Error-Handling Flow

1. An error occurs during request processing.
2. The error is passed to Express's error-handling flow.
3. Express invokes the matching error-handling middleware.
4. The middleware processes the error and sends an appropriate response.

### Important Points

- `next(err)` forwards an error to error-handling middleware.
- Synchronous errors thrown inside Express route handlers are automatically forwarded to error handling.
- Express 5 automatically forwards rejected promises from route handlers and middleware.
- In Express 4, asynchronous errors generally need to be passed to `next(err)` explicitly.
- Error-handling middleware should be registered after the routes and middleware it handles.
- A response should not be sent more than once for the same request.

Centralized error handling keeps error-response logic separate from normal route processing.

---

## 9. HTTP Status Codes

HTTP status codes indicate the result of an HTTP request.

They help clients understand whether a request was successful, needs further action, or failed.

### Status Code Categories

| Range | Category      | Purpose                                    |
| ----- | ------------- | ------------------------------------------ |
| 1xx   | Informational | Request processing information.            |
| 2xx   | Success       | Request was successfully processed.        |
| 3xx   | Redirection   | Further action or redirection is required. |
| 4xx   | Client Error  | Problem with the client request.           |
| 5xx   | Server Error  | Server failed to process a valid request.  |

### Common Status Codes

| Status                      | Meaning                                            |
| --------------------------- | -------------------------------------------------- |
| `200 OK`                    | Request completed successfully.                    |
| `201 Created`               | Resource created successfully.                     |
| `204 No Content`            | Request succeeded without a response body.         |
| `400 Bad Request`           | Invalid or malformed request.                      |
| `401 Unauthorized`          | Authentication is required or invalid.             |
| `403 Forbidden`             | Access to the requested resource is not permitted. |
| `404 Not Found`             | Requested resource does not exist.                 |
| `500 Internal Server Error` | Unexpected server-side error.                      |

In Express, `res.status()` is used to set the HTTP status code before sending the response.

Choosing appropriate status codes makes APIs easier for clients to understand and consume.

---

## 10. Key Takeaways

| Concept           | What to Remember                                      |
| ----------------- | ----------------------------------------------------- |
| Route Handlers    | Multiple callbacks can handle a single route.         |
| `next()`          | Controls the flow between handlers.                   |
| `res.send()`      | Sends the response to the client.                     |
| Handler Arrays    | Allow multiple handlers to be grouped together.       |
| Middleware        | Processes requests during the request-response cycle. |
| Middleware Order  | Determines the order of request processing.           |
| `app.use()`       | Registers application or path-specific middleware.    |
| `app.all()`       | Matches all HTTP methods for a route.                 |
| Authentication    | Verifies the identity of a user.                      |
| Authorization     | Controls access to protected resources.               |
| Error Middleware  | Handles errors centrally.                             |
| Try-Catch         | Handles errors within a specific block.               |
| HTTP Status Codes | Communicate the outcome of a request.                 |

## Conclusion

This episode helped me understand how Express.js manages incoming requests through route handlers and middleware.

The main concepts covered were multiple route handlers, middleware execution, `next()`, authentication, and error handling.

Understanding these concepts provides a foundation for building organized Express applications, where request processing, authentication, and error handling are handled separately rather than being mixed into every route.

## Practice Implementation

The practical implementations and experiments covered in this episode are maintained separately in the DevTinder backend practice folder.

**Practice File:** [`ep-05.js`](../DevTinder/backend/practice/ep-05.js)

**Location:** `Season-02/DevTinder/backend/practice/ep-05.js`

**Authentication Middleware:** `Season-02/DevTinder/backend/practice/middlewares/auth.js`

The practice file covers multiple route handlers, middleware execution using `next()`, handler arrays, authentication middleware, and error handling.

Refer to the file for the complete code examples and practical experiments.
