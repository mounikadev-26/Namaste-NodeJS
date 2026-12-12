# Episode 08 | Data Sanitization & Schema Validations

## Overview

This episode focuses on maintaining data integrity and handling user input safely in backend applications.

Explored Mongoose SchemaType options, built-in and custom schema validations, API-level validations, data sanitization, and the `validator` npm library.

Applied these concepts to improve the User schema and validate incoming requests in the DevTinder backend project.

**Key Focus Areas**

- Mongoose SchemaType options and validations
- Built-in and custom schema validations
- Default values and timestamps
- API-level validation
- Data sanitization
- Validator npm library
- Handling untrusted user input

---

## Important Concepts & Theory

### 1. Mongoose SchemaType Options

SchemaType options define the data type, constraints, and validation rules for individual fields in a Mongoose schema.

Commonly used options:

| Option      | Purpose                                        |
| ----------- | ---------------------------------------------- |
| `type`      | Defines the field's data type                  |
| `required`  | Makes a field mandatory                        |
| `unique`    | Creates a unique index                         |
| `lowercase` | Converts strings to lowercase                  |
| `trim`      | Removes leading and trailing whitespace        |
| `min`       | Sets the minimum numeric value                 |
| `max`       | Sets the maximum numeric value                 |
| `minlength` | Sets the minimum string length                 |
| `maxlength` | Sets the maximum string length                 |
| `default`   | Assigns a default value                        |
| `enum`      | Restricts values to a predefined list          |
| `match`     | Validates strings against a regular expression |
| `validate`  | Implements custom validation logic             |

**Important:** `unique: true` is not a normal Mongoose validator. It creates a MongoDB unique index. Duplicate values result in a duplicate-key error (`E11000`).

### 2. Schema-Level Validation

Schema-level validation defines rules directly in the Mongoose schema.

It helps ensure that documents follow the expected structure and data constraints before being saved.

Commonly used schema validations:

| Validation                | Example use case           |
| ------------------------- | -------------------------- |
| `required`                | First name and email       |
| `min` / `max`             | Age and quantity           |
| `minlength` / `maxlength` | Name and description       |
| `enum`                    | Gender and order status    |
| `match`                   | String format restrictions |
| `validate`                | Custom business rules      |
| `unique`                  | Unique email address       |

Example:

```js
age: {
  type: Number,
  min: 18,
  max: 100,
}
```

Custom validation:

```js
gender: {
  type: String,
  validate(value) {
    if (!["male", "female", "others"].includes(value)) {
      throw new Error("Invalid gender");
    }
  },
}
```

**Note:** Mongoose provides built-in validators and supports custom validation functions through the `validate` option.

### 3. Default Values

The `default` option assigns a predefined value when a field is not provided.

It is useful for optional fields that should have an initial value.

Example use cases:

- Default profile photo.
- Empty skills array.
- Default user description.

### 4. Timestamps

Mongoose supports automatic timestamp management through:

```js
{
  timestamps: true;
}
```

It automatically maintains:

- `createdAt` – Document creation time.
- `updatedAt` – Last document modification time.

These fields help track document history.

### 5. API-Level Validation

API-level validation checks incoming request data before performing database operations.

It acts as an additional validation layer between the client and the database.

Common API validation checks:

- Check whether required fields are provided.
- Validate data types.
- Check string length and numeric ranges.
- Validate email and URL formats.
- Restrict updates to permitted fields.
- Reject unexpected fields.
- Validate array structure and size.
- Check whether MongoDB IDs are valid.
- Reject empty request bodies.

### 6. Schema Validation vs API Validation

| Schema-Level Validation                              | API-Level Validation                           |
| ---------------------------------------------------- | ---------------------------------------------- |
| Defined in Mongoose schema                           | Defined in API routes or validation middleware |
| Protects document structure                          | Validates incoming requests                    |
| Runs during supported database validation operations | Runs before database operations                |
| Enforces field-level rules                           | Controls which data clients can submit         |

Both work together to maintain data integrity.

### 7. Data Sanitization

Data sanitization involves normalizing or cleaning incoming data before processing or storing it.

Examples:

- Removing unnecessary whitespace using `trim()`.
- Converting email addresses to lowercase.
- Normalizing string values.
- Rejecting unexpected fields.
- Validating input formats.

**Important principle: Never trust `req.body`.**

All client-provided data must be treated as untrusted input and validated on the server.

Sanitization does not replace validation. Both are necessary.

### 8. Validator npm Library

The `validator` library provides reusable functions for validating strings and user-provided data.

**Installation:**

```bash
npm install validator
```

Import:

```js
const validator = require("validator");
```

Commonly used functions:

| Function                       | Purpose                           |
| ------------------------------ | --------------------------------- |
| `validator.isEmail()`          | Checks email format               |
| `validator.isStrongPassword()` | Checks password strength          |
| `validator.isURL()`            | Checks URL format                 |
| `validator.isLength()`         | Checks string length              |
| `validator.isMobilePhone()`    | Checks phone number format        |
| `validator.isAlphanumeric()`   | Checks alphanumeric strings       |
| `validator.isNumeric()`        | Checks numeric strings            |
| `validator.trim()`             | Removes surrounding whitespace    |
| `validator.escape()`           | Escapes HTML-sensitive characters |

Example:

```js
if (!validator.isEmail(email)) {
  throw new Error("Invalid email");
}
```

**Note:** Validator functions validate or normalize strings; they do not automatically sanitize every type of request data.

---

## Important Technical Learnings

- Explored commonly used Mongoose SchemaType options.
- Implemented required, unique, lowercase, trim, min, max, minlength and maxlength constraints.
- Understood the difference between built-in and custom validators.
- Used default values for optional schema fields.
- Implemented custom gender validation.
- Configured automatic timestamps using `timestamps: true`.
- Understood schema-level validation versus API-level validation.
- Used allowed-field validation to restrict PATCH requests.
- Learned why `runValidators: true` is necessary for Mongoose update operations.
- Explored the `validator` npm library for email, password and URL validation.
- Understood the importance of sanitizing incoming data.
- Learned to handle duplicate-key errors from MongoDB unique indexes.
- Understood why client-side validation alone is insufficient.

---

## Practical Learning Outcomes

Applied the episode concepts to the DevTinder backend project.

### 1. User Schema Improvements

Worked on improving the User schema by adding:

- Required field validation.
- Email uniqueness and lowercase normalization.
- Password length and strength validation.
- Age range validation.
- Custom gender validation.
- Default profile photo and about values.
- Skills array validation.
- Automatic timestamps.

### 2. Signup API – POST /signup

Worked on validating incoming registration data before saving users.

Validation requirements:

- Check mandatory fields.
- Validate email format.
- Validate password strength.
- Reject unexpected fields.
- Normalize user input.
- Handle duplicate email errors.

### 3. Update User API – PATCH /user/:userId

Implemented allowed-field validation to restrict which user properties can be updated.

Additional validation requirements:

- Validate the user ID.
- Reject empty request bodies.
- Allow only permitted fields.
- Validate skills array and its maximum size.
- Run Mongoose update validators.
- Return the updated user document.

### 4. Data Sanitization

Applied input normalization techniques such as trimming whitespace and converting email addresses to lowercase.

Explored the use of the validator library for validating user-provided email, password and photo URL values.

---

## Common Validation Reference

This section is a quick reference for future backend development and project implementation.

### A. Common Schema Validations

```js
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 30,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("Invalid email");
        }
      },
    },

    age: {
      type: Number,
      min: 18,
      max: 100,
    },

    gender: {
      type: String,
      enum: ["male", "female", "others"],
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  {
    timestamps: true,
  },
);
```

### B. Common API Validations

**1. Check required fields**

```js
if (!name || !email || !password) {
  throw new Error("Required fields are missing");
}
```

**2. Validate email**

```js
if (!validator.isEmail(email)) {
  throw new Error("Invalid email");
}
```

**3. Validate password strength**

```js
if (!validator.isStrongPassword(password)) {
  throw new Error("Weak password");
}
```

**4. Restrict allowed update fields**

```js
const ALLOWED_UPDATES = ["age", "about", "skills"];

const isUpdateAllowed = Object.keys(data).every((key) =>
  ALLOWED_UPDATES.includes(key),
);

if (!isUpdateAllowed) {
  throw new Error("Update not allowed");
}
```

**5. Validate array length**

```js
if (!Array.isArray(data.skills) || data.skills.length > 10) {
  throw new Error("Invalid skills");
}
```

**6. Validate MongoDB ObjectId**

```js
if (!mongoose.isValidObjectId(userId)) {
  throw new Error("Invalid user ID");
}
```

**7. Normalize user input**

```js
const sanitizedData = {
  firstName: firstName.trim(),
  emailId: emailId.trim().toLowerCase(),
};
```

**8. Enable update validators**

```js
const user = await User.findByIdAndUpdate(userId, data, {
  returnDocument: "after",
  runValidators: true,
});
```

**9. Handle duplicate-key errors**

```js
if (err.code === 11000) {
  return res.status(409).send("Email already exists");
}
```

**Remember:** These are reusable validation patterns, not a replacement for field-specific validation. Apply only the rules appropriate to each API and schema.

---

## Key Takeaways

1. Schema validation maintains consistent database documents.
2. API-level validation protects backend endpoints from invalid and unexpected input.
3. Data sanitization helps normalize user-provided data.
4. Custom validators support application-specific rules.
5. The validator library simplifies common string validation tasks.
6. Unique indexes enforce uniqueness at the database level.
7. Update operations require appropriate validation options.
8. Never trust `req.body`, even when frontend validation exists.

**Core Learning:** A reliable backend does not simply accept user input and store it. It validates, normalizes and enforces data rules before allowing data into the database.

---

**Note:** Episode-related implementation code is maintained in the DevTinder backend project. This README serves as the theory, technical learning and reusable validation reference.
