# Episode 07 – Diving Into the APIs

## 1. Express JSON Middleware

### Why do we need it?

When a client sends JSON data in an API request, Express needs to parse that data before we can access it through `req.body`.

Without JSON middleware, `req.body` may be undefined.

### Syntax

```js
app.use(express.json());
```

**How it works:**

- `express.json()` is built-in Express middleware.
- It parses incoming JSON request bodies.
- Converts JSON data into a JavaScript object.
- Makes the parsed data accessible through `req.body`.
- `app.use()` registers middleware globally for subsequent routes.

### Example

```js
const user = req.body;
```

---

## 2. Middleware

Middleware functions execute during the request-response cycle.

They have access to three important parameters:

- `req` – Contains incoming request information.
- `res` – Used to send a response to the client.
- `next` – Passes control to the next middleware or route handler.

### Syntax

```js
app.use((req, res, next) => {
  console.log("Middleware executed");
  next();
});
```

**Important points:**

- Middleware executes before the route handler when registered before the route.
- Multiple middleware functions can be used in an Express application.
- `next()` passes control to the next middleware.
- Middleware can be used for authentication, validation, logging and error handling.

---

## 3. JavaScript Object vs JSON

### A. What is a JavaScript Object?

A JavaScript object is a data structure used to store information in the form of key-value pairs.

It allows us to group related data and access or modify that data using properties and methods.

**Example:**

```js
const user = {
  firstName: "Mounika",
  lastName: "V",
  age: 25,
  isDeveloper: true,

  getFullName: function () {
    return this.firstName + " " + this.lastName;
  },
};
```

**Important points:**

- JavaScript objects are native data structures.
- They store data in key-value pairs.
- Keys can be written without quotes when they are valid identifiers.
- Values can be strings, numbers, booleans, arrays, objects, functions, etc.
- We can access properties using dot notation or bracket notation.
- We can modify, add or delete properties.
- Objects can contain methods (functions).

**Accessing properties:**

```js
user.firstName;

user["age"];
```

**Modifying properties:**

```js
user.age = 28;
```

### B. What is JSON?

JSON stands for JavaScript Object Notation.

It is a lightweight, text-based data interchange format used to exchange data between different applications.

For example, when a frontend sends user information to a Node.js backend through an API, JSON is commonly used to transfer that information.

**Example:**

```json
{
  "firstName": "Mounika",
  "lastName": "V",
  "age": 25,
  "isDeveloper": true
}
```

**Important points:**

- JSON is a text-based data format, not a JavaScript object.
- It is commonly used for communication between frontend and backend.
- All JSON object keys must be enclosed in double quotes.
- String values must use double quotes.
- JSON supports strings, numbers, booleans, null, arrays and objects.
- JSON does not support functions, undefined, comments or trailing commas.
- JSON data must follow strict syntax rules.

### C. Differences Between JavaScript Object and JSON

| JavaScript Object                                 | JSON                                                                        |
| ------------------------------------------------- | --------------------------------------------------------------------------- |
| Native JavaScript data structure.                 | Text-based data interchange format.                                         |
| Used to store and manipulate data in JavaScript.  | Used to exchange data between applications.                                 |
| Keys can be unquoted if valid identifiers.        | Object keys must use double quotes.                                         |
| Strings can use single or double quotes.          | Strings must use double quotes.                                             |
| Supports functions as values.                     | Does not support functions.                                                 |
| Supports `undefined` values.                      | Does not support `undefined`.                                               |
| Supports comments in surrounding JavaScript code. | Does not support comments.                                                  |
| Can contain methods.                              | Cannot contain methods.                                                     |
| Access properties using dot or bracket notation.  | Must first be parsed into a JavaScript value before normal property access. |

### D. Converting JavaScript Objects into JSON and Vice Versa

JavaScript provides two important methods through the built-in `JSON` object.

**1. JSON.stringify()**

Converts a JavaScript value into a JSON string.

Syntax:

```js
JSON.stringify(value);
```

Example:

```js
const user = {
  firstName: "Mounika",
  age: 25,
};

const jsonData = JSON.stringify(user);

console.log(jsonData);
```

Output:

```json
{ "firstName": "Mounika", "age": 25 }
```

Notice that `jsonData` is a string, not a JavaScript object.

**2. JSON.parse()**

Converts a valid JSON string into a JavaScript value.

Syntax:

```js
JSON.parse(jsonString);
```

Example:

```js
const jsonData = '{"firstName":"Mounika","age":25}';

const user = JSON.parse(jsonData);

console.log(user.firstName);
```

Output:

```text
Mounika
```

Now `user` is a JavaScript object.

### E. Why Do We Use JSON in APIs?

Consider a jewellery application.

A customer submits a signup form containing their name, email and password.

The frontend sends the information to the backend in JSON format.

Example request body:

```json
{
  "firstName": "Mounika",
  "email": "mounika@example.com",
  "password": "example123"
}
```

The backend receives the JSON request body.

Express JSON middleware parses it, making the data accessible through `req.body`.

```js
app.use(express.json());

app.post("/signup", async (req, res) => {
  const userData = req.body;

  console.log(userData);
});
```

The backend can now use this JavaScript object to validate the data and create a user document in MongoDB using Mongoose.

**Remember this flow:**

Frontend JavaScript Object → JSON serialization → HTTP Request → Express JSON Middleware → JavaScript Object (`req.body`) → Backend Processing.

---

## 4. Understanding the Mongoose Module

### What is Mongoose?

Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js.

It provides a structured way to interact with MongoDB using schemas and models.

### Importing Mongoose

```js
const mongoose = require("mongoose");
```

### Commonly Used Mongoose Concepts

**1. mongoose.connect()**

Establishes a connection between the Node.js application and MongoDB.

```js
mongoose.connect(MONGO_URI);
```

**2. mongoose.Schema()**

Defines the structure of documents in a MongoDB collection.

```js
const userSchema = new mongoose.Schema({
  firstName: String,
  emailId: String,
  age: Number,
});
```

**3. mongoose.model()**

Creates a model using a schema.

The model provides methods to interact with the corresponding MongoDB collection.

```js
const User = mongoose.model("User", userSchema);
```

**4. Model methods**

We use the model to perform database operations.

Examples:

```js
User.find();
User.findOne();
User.findById();
User.create();
User.findByIdAndDelete();
User.findByIdAndUpdate();
```

**Remember:**

- Schema defines the document structure.
- Model provides an interface to interact with the collection.
- Mongoose methods help perform database operations.

---

## 5. Mongoose Query Methods

### A. User.find()

**Purpose:** Retrieves all documents matching the given condition.

Syntax:

```js
User.find({});
```

Example:

```js
const users = await User.find({});
```

**Important points:**

- `{}` means no filtering conditions.
- Returns an array of matching documents.
- Returns an empty array if no documents match.

### B. User.findOne()

**Purpose:** Retrieves a single document matching the given condition.

Syntax:

```js
User.findOne({ emailId: email });
```

Example:

```js
const user = await User.findOne({ emailId: email });
```

**Important points:**

- Returns one matching document.
- Returns `null` if no document matches.
- If duplicate email IDs exist, it returns one matching document.
- Without sorting, don't rely on which duplicate is returned.

### C. User.findById()

**Purpose:** Retrieves a document using its MongoDB `_id`.

Syntax:

```js
User.findById(userId);
```

Equivalent query:

```js
User.findOne({ _id: userId });
```

**Important points:**

- Returns the matching document.
- Returns `null` if the document doesn't exist.

### D. User.findByIdAndDelete()

**Purpose:** Finds a document using its ID and deletes it.

Syntax:

```js
User.findByIdAndDelete(userId);
```

Example:

```js
const deletedUser = await User.findByIdAndDelete(userId);
```

**Important points:**

- Finds the document using its ID.
- Deletes the matching document.
- Returns the deleted document.
- Returns `null` if the document doesn't exist.

### E. User.findByIdAndUpdate()

**Purpose:** Finds a document using its ID and updates the specified fields.

Syntax:

```js
User.findByIdAndUpdate(userId, data, { returnDocument: "after" });
```

**Parameters:**

1. `userId` – ID of the document to update.
2. `data` – Fields and values to update.
3. `options` – Controls the update behaviour.

**Understanding returnDocument:**

Before updating:

```js
{
  returnDocument: "before";
}
```

Returns the document before the update.

After updating:

```js
{
  returnDocument: "after";
}
```

Returns the document after the update.

**Important points:**

- By default, Mongoose returns the document before the update.
- Only the specified fields are updated.
- Returns `null` if no matching document exists.
- Use `runValidators: true` when you want schema validators to run during the update.

---

## 6. Important Technical Learnings

- Understanding the Express request object (`req`).
- Understanding why `req.body` can be undefined.
- Using Express JSON middleware to parse incoming request data.
- Understanding middleware execution.
- Understanding the difference between JavaScript objects and JSON.
- Converting JavaScript objects into JSON using `JSON.stringify()`.
- Converting JSON strings into JavaScript values using `JSON.parse()`.
- Understanding Mongoose schemas and models.
- Receiving dynamic user information from clients.
- Performing database operations using Mongoose query methods.
- Understanding how to retrieve, delete and update MongoDB documents.

---

## 7. Key Takeaways

- Middleware processes requests before they reach route handlers.
- `express.json()` makes incoming JSON data accessible through `req.body`.
- JavaScript objects are used to store and manipulate data within JavaScript.
- JSON is used to exchange data between applications.
- `JSON.stringify()` converts JavaScript values into JSON strings.
- `JSON.parse()` converts JSON strings into JavaScript values.
- Mongoose provides a structured way to interact with MongoDB.
- Schema defines document structure, while Model provides database operations.
- `find()` retrieves multiple documents.
- `findOne()` retrieves one matching document.
- `findById()` retrieves a document using its ID.
- `findByIdAndDelete()` deletes a document.
- `findByIdAndUpdate()` updates an existing document.
- `returnDocument` controls which version of the document is returned.
