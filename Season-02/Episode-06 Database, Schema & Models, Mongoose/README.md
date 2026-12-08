# Episode 06: Database, Schema & Models | Mongoose

## 1. Overview

In this episode of Namaste NodeJS, I learned how to integrate MongoDB with a Node.js application using Mongoose.

The primary focus was understanding database connectivity, Schema and Model architecture, document creation, and managing database operations in an Express application.

## 2. Important Concepts & Theory

### 2.1 Config Folder

The `config` folder is used to organize configuration-related files required by an application.

Examples:

- Database configuration
- Environment configuration
- Third-party service configurations

Keeping configuration logic separate makes the project easier to maintain and organize.

### 2.2 What is Mongoose?

Mongoose is an ODM (Object Data Modeling) library for MongoDB and Node.js.

It provides a structured way to interact with MongoDB using JavaScript objects.

**Why Mongoose?**

- Define document structures using schemas.
- Create models to interact with collections.
- Perform data validation.
- Execute CRUD operations.
- Manage relationships between documents.

### 2.3 Database Connection

A database connection establishes communication between a Node.js application and MongoDB.

Mongoose provides the `mongoose.connect()` method to establish a connection using a MongoDB connection string.

In this episode, I connected my application to a MongoDB Atlas cluster and used the `devTinder` database.

### 2.4 Why Connect the Database Before Starting the Server?

The database should be connected successfully before the Express server starts listening for incoming API requests.

**Reason:**

If the server starts before the database connection is established, incoming requests that depend on database operations might fail.

**Recommended application startup sequence:**

1. Start the application.
2. Establish the MongoDB connection.
3. Wait for the connection to succeed.
4. Start the Express server.
5. Accept incoming API requests.

This ensures the application has its required database connection before serving requests.

### 2.5 What is a Schema?

A Schema defines the structure of documents inside a MongoDB collection.

It specifies:

- Field names.
- Data types.
- Required fields.
- Default values.
- Validation rules.

For example, a User Schema can define fields such as `firstName`, `lastName`, `emailId`, `password`, `age`, and `gender`.

A Schema acts as a blueprint for the structure of documents.

### 2.6 What is a Model?

A Model is created using a Mongoose Schema.

It provides an interface to interact with the corresponding MongoDB collection.

Using a Model, we can:

- Create documents.
- Retrieve documents.
- Update documents.
- Delete documents.

A Model connects the schema definition with database operations.

### 2.7 Schema vs Model

| Schema                           | Model                                              |
| -------------------------------- | -------------------------------------------------- |
| Defines document structure.      | Provides an interface for database operations.     |
| Specifies fields and data types. | Performs CRUD operations.                          |
| Acts as a blueprint.             | Is created using a Schema.                         |
| Defines validation rules.        | Uses the schema rules when working with documents. |

**Remember:** Schema defines the structure; Model provides the interface to interact with the database.

### 2.8 What is a Document?

A Document is an individual record stored inside a MongoDB collection.

For example, a user with a first name, last name, email, age and gender represents one document.

MongoDB stores documents in BSON (Binary JSON) format.

### 2.9 What is a Collection?

A Collection is a group of MongoDB documents.

For example:

- Database: `devTinder`
- Collection: `users`
- Documents: Individual user records.

Unlike relational databases, MongoDB collections do not require every document to have an identical structure. Mongoose schemas provide an application-level structure.

### 2.10 Creating and Saving Documents

Mongoose provides methods to create and persist documents.

Important methods:

| Method                | Purpose                            |
| --------------------- | ---------------------------------- |
| `new User()`          | Creates a model instance.          |
| `save()`              | Saves a document to MongoDB.       |
| `find()`              | Retrieves matching documents.      |
| `findById()`          | Retrieves a document using its ID. |
| `findByIdAndUpdate()` | Updates a document using its ID.   |
| `findByIdAndDelete()` | Deletes a document using its ID.   |

### 2.11 Asynchronous Operations and Error Handling

Database operations are asynchronous.

JavaScript provides `async/await` to work with asynchronous operations in a more readable way.

`try/catch` is used to handle errors that occur during asynchronous execution.

- `try`: Contains the operation that might fail.
- `catch`: Handles the error if the operation fails.

Proper error handling prevents unexpected failures from going unhandled.

## 3. Important Technical Learnings

1. Mongoose is an ODM library for MongoDB.
2. The config folder keeps configuration-related logic organized.
3. Database connectivity should be established before starting the server.
4. A Schema defines the structure of documents.
5. A Model provides an interface to interact with collections.
6. A Document represents an individual record.
7. A Collection stores multiple documents.
8. `mongoose.connect()` establishes the database connection.
9. `save()` persists a document into MongoDB.
10. `async/await` helps manage asynchronous operations.
11. `try/catch` handles errors during asynchronous execution.
12. Environment variables help protect sensitive configuration values.

## 4. Practical Learning Outcomes

- Created a MongoDB Atlas cluster.
- Integrated MongoDB with Node.js using Mongoose.
- Established a database connection.
- Created a User Schema and Model.
- Implemented a signup API.
- Inserted user documents into MongoDB.
- Tested the API using Postman.
- Implemented basic error handling.

> **Note:** The code implementations and practical work related to this episode are available in the `DevTinder` project folder.
