# Episode 02 – Features, HLD, LLD & Planning

## 1. What is DevTinder?

DevTinder is an application where developers can explore other developers and connect with them.

Users can:

- Create their profile.
- Explore other developers.
- Swipe right to show interest.
- Swipe left to ignore a profile.
- Send and receive connection requests.
- See their matches (connections).
- Chat with connected developers.

## 2. Features of DevTinder

1. Create an account.
2. Login.
3. Update your profile.
4. Feed Page – Explore other developers.
5. Send connection requests.
6. See your matches.
7. See the connection requests you have sent.
8. See the connection requests you have received.

Additional features:

- Block profiles.
- Create chat groups.
- Chat with connected developers.

## 3. Technical Planning

### Architecture

We are going to create two microservices:

1. Frontend
2. Backend

### Tech Stack

**Frontend**

- React.js

**Backend**

- Node.js
- Express.js
- MongoDB

## 4. HLD & LLD

- **HLD (High-Level Design):** Overall architecture of the application.
- **LLD (Low-Level Design):** Detailed design of the application.

The two important parts of LLD covered in this session:

1. Database Design
2. API Design

## 5. Database Design

Database design involves deciding which collections are required and how data will be stored.

In MongoDB, we use the term **Collection** instead of Table.

### 5.1 User Collection

Stores user information.

Fields:

- firstName
- lastName
- emailId
- password
- age
- gender
- etc.

**Where is it used?**

- Signup – Store user information.
- Login – Verify user credentials.
- Feed Page – Display user information.

### 5.2 ConnectionRequest Collection

We need a separate collection to store connection relationships between users.

Example:

User A sends a connection request to User B.

We need to store:

- Who is sending the request?
- Who is receiving the request?
- What is the current status?

Fields:

| Field      | Description                       |
| ---------- | --------------------------------- |
| fromUserId | User who sends the request        |
| toUserId   | User who receives the request     |
| status     | Current connection request status |

Example:

```js
{
  fromUserId: "userA",
  toUserId: "userB",
  status: "pending"
}
```

### Connection Request Status

Possible statuses:

- `pending`
- `accepted`
- `rejected`
- `ignored`
- `blocked`

Status flow:

```text
User A → User B

       pending
       /     \
  accepted  rejected

Swipe Left → ignored

Blocked → blocked
```

- Swipe Right – Request status becomes `pending`.
- Swipe Left – Request status becomes `ignored`.
- The received request can be accepted or rejected.
- Blocking can also be another status.

## 6. API Design

API stands for Application Programming Interface.

An API allows two software applications to communicate with each other.

### What is a REST API?

REST stands for Representational State Transfer.

A REST API is a way for the frontend and backend to communicate using HTTP.

The frontend sends HTTP requests to backend endpoints, and the backend processes them and sends responses, usually in JSON format.

**Example:**

When a user logs in:

1. User enters email and password in the frontend.
2. Frontend sends a POST request to the backend.
3. Backend receives the login request.
4. Backend checks the user details in the database.
5. Database returns the matching user information.
6. Backend verifies the password.
7. Backend sends a success or failure response.
8. Frontend displays the result.

### REST API Communication Flow

```text
Frontend (React)
       |
       | HTTP Request
       v
Backend (Node.js)
       |
       | Database Query
       v
Database (MongoDB)
       |
       | Database Response
       v
Backend
       |
       | JSON Response
       v
Frontend
```

### Example – Login API

**Request:**

```http
POST /login
```

Request body:

```json
{
  "email": "user@example.com",
  "password": "mypassword"
}
```

**Backend Processing:**

- Checks whether the email exists.
- Retrieves the user's stored password hash.
- Compares the submitted password with the stored hash.

**Success Response:**

```json
{
  "status": "success",
  "token": "abc123"
}
```

**Failure Response:**

```json
{
  "status": "fail",
  "message": "Invalid credentials"
}
```

### Important REST API Concepts

- Uses HTTP methods.
- Uses endpoints to identify resources or operations.
- Exchanges data commonly in JSON format.
- Statelessness: Each request contains the information required by the server to process it.

## 7. HTTP Methods

HTTP methods define what operation we want to perform.

| HTTP Method | Purpose                       | Example         |
| ----------- | ----------------------------- | --------------- |
| GET         | Fetch data                    | GET /profile    |
| POST        | Submit data / Create resource | POST /signup    |
| PUT         | Replace complete resource     | PUT /profile    |
| PATCH       | Partially update resource     | PATCH /profile  |
| DELETE      | Delete resource               | DELETE /profile |

### GET

Used to retrieve data from the server.

Example:

```http
GET /profile
```

### POST

Used to submit data to the server and commonly create a new resource.

Example:

```http
POST /signup
```

### PUT

Used to replace the complete representation of an existing resource.

Example:

```http
PUT /profile
```

### PATCH

Used to update specific fields of an existing resource.

Example:

```http
PATCH /profile
```

### DELETE

Used to delete a resource.

Example:

```http
DELETE /profile
```

## 8. Difference Between POST and PUT

| POST                                              | PUT                                                     |
| ------------------------------------------------- | ------------------------------------------------------- |
| Commonly used to create resources                 | Used to create or replace a resource at a known URL     |
| Server generally determines the resource URL      | Client specifies the resource URL                       |
| Not guaranteed to be idempotent                   | Idempotent                                              |
| Repeating a request may create multiple resources | Repeating the same request has the same intended effect |

### What is Idempotency?

Idempotency means performing the same operation multiple times has the same intended effect as performing it once.

**POST Example:**

```http
POST /users
```

Sending this request multiple times may create multiple user records.

**PUT Example:**

```http
PUT /users/101
```

Sending the same request multiple times replaces the same user's information with the same data.

## 9. APIs Required for DevTinder

### User APIs

| HTTP Method | Endpoint | Purpose           |
| ----------- | -------- | ----------------- |
| POST        | /signup  | Create an account |
| POST        | /login   | Login             |
| GET         | /profile | Get profile       |
| POST        | /profile | Create profile    |
| PATCH       | /profile | Update profile    |
| DELETE      | /profile | Delete profile    |

### Connection Request APIs

| HTTP Method | Endpoint       | Purpose                           |
| ----------- | -------------- | --------------------------------- |
| POST        | /sendRequest   | Send request (Ignore, Interested) |
| POST        | /reviewRequest | Review request (Accept, Reject)   |
| GET         | /requests      | Get all received requests         |
| GET         | /connections   | Get all connections               |

## 10. CRUD Operations

CRUD represents four basic database operations.

| Operation | Meaning              | HTTP Method |
| --------- | -------------------- | ----------- |
| Create    | Create new data      | POST        |
| Read      | Retrieve data        | GET         |
| Update    | Modify existing data | PUT / PATCH |
| Delete    | Delete existing data | DELETE      |

## Quick Revision

- HLD – High-Level Design.
- LLD – Low-Level Design.
- Database Design – Deciding how data is stored.
- API Design – Deciding how the frontend and backend communicate.
- REST – Representational State Transfer.
- HTTP – Hypertext Transfer Protocol.
- GET – Fetch data.
- POST – Submit data.
- PUT – Replace complete resource.
- PATCH – Partially update resource.
- DELETE – Delete resource.
- CRUD – Create, Read, Update, Delete.
- Idempotency – Repeating an operation has the same intended effect.
