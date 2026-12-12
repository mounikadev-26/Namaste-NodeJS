Episode-09 | Encrypting Passwords

1. Overview

In this episode, we learned how to securely store user passwords using the bcrypt library in Node.js.

Storing passwords as plain text in a database is a serious security risk. If a database is compromised, attackers could directly access users' passwords.

To prevent this, we use password hashing.

Topics Covered

- Data validation in the Signup API.
- Installing and integrating the bcrypt library.
- Understanding password hashing.
- Generating password hashes using "bcrypt.hash()".
- Understanding salt and salt rounds.
- Comparing passwords using "bcrypt.compare()".

---

2. Important Concepts & Theory

2.1 Password Hashing

Password hashing is the process of converting a plain-text password into a fixed-length hash value using a hashing algorithm.

Why do we hash passwords?

- Prevent storing passwords in plain text.
- Protect user credentials if the database is compromised.
- Make it computationally expensive for attackers to recover passwords.
- Secure the authentication process.

Important:

- Hashing is a one-way process.
- A hashed password cannot be decrypted to retrieve the original password.
- During login, we verify the entered password against the stored hash.

2.2 Hashing vs Encryption

Hashing| Encryption
One-way process| Reversible process
Cannot be decrypted| Can be decrypted using a key
Used for password storage| Used for protecting data that must be recovered
Example: bcrypt| Examples: AES, RSA

Remember: Bcrypt is a password-hashing algorithm, not an encryption algorithm.

2.3 What is Bcrypt?

Bcrypt is a password-hashing library used in Node.js applications to securely hash and verify passwords.

It is designed to make password guessing computationally expensive.

Installation:

npm install bcrypt

Import:

const bcrypt = require("bcrypt");

2.4 What is Salt?

A salt is a randomly generated value added to a password during the hashing process.

Why do we need salt?

- Prevents identical passwords from producing identical hashes.
- Makes precomputed hash attacks, such as rainbow table attacks, less effective.
- Adds uniqueness to every generated password hash.

Important points:

- Bcrypt automatically generates a salt when using "bcrypt.hash(password, saltRounds)".
- The salt is stored as part of the resulting hash.
- We don't need to store the salt separately when using bcrypt normally.

2.5 What are Salt Rounds?

Salt rounds represent the computational cost factor used by bcrypt.

Example:

const passwordHash = await bcrypt.hash(password, 10);

Here, "10" represents the cost factor.

Important points:

- Higher cost factors require more computation.
- Higher cost factors increase password-hashing time.
- Bcrypt uses an exponential cost factor ("2^n").
- The appropriate value should be selected based on security requirements and server performance.

---

3. Bcrypt Password Hashing Techniques

Bcrypt supports two commonly used techniques for generating password hashes.

Technique 1: Generate Salt Separately

First generate a salt using "bcrypt.genSalt()" and then pass that salt to "bcrypt.hash()".

Conceptual flow:

1. Generate salt.
2. Pass password and salt to hash().
3. Store the generated hash.

Technique 2: Automatic Salt Generation

This is the technique used in our episode.

We directly pass the password and salt rounds to "bcrypt.hash()".

Bcrypt automatically generates the salt and produces the password hash.

Syntax:

bcrypt.hash(password, saltRounds);

Example:

const passwordHash = await bcrypt.hash(password, 10);

Why Technique 2?

- Less code.
- Automatically generates salt.
- Easier to implement.
- Convenient for real-world signup APIs.

Both techniques produce bcrypt password hashes.

---

4. Commonly Used Bcrypt Methods

These are important methods to understand when working with password authentication.

Method| Purpose
"bcrypt.hash()"| Generates a password hash asynchronously.
"bcrypt.compare()"| Compares a plain-text password with a stored hash.
"bcrypt.genSalt()"| Generates a salt asynchronously.
"bcrypt.hashSync()"| Generates a password hash synchronously.
"bcrypt.compareSync()"| Compares a password synchronously.
"bcrypt.genSaltSync()"| Generates a salt synchronously.
"bcrypt.getRounds()"| Extracts the cost factor from a bcrypt hash.
"bcrypt.getSalt()"| Extracts the salt portion from a bcrypt hash.

Important Methods Explained

1. bcrypt.hash()

- Converts a plain-text password into a bcrypt hash.
- Accepts a password and salt or salt rounds.
- Returns a Promise when used without a callback.

2. bcrypt.compare()

- Verifies whether the entered password matches the stored password hash.
- Returns "true" when passwords match.
- Returns "false" when passwords don't match.

3. bcrypt.genSalt()

- Generates a random salt.
- Accepts the number of salt rounds.
- The generated salt can be passed to "bcrypt.hash()".

4. bcrypt.getRounds()

- Extracts the cost factor from an existing bcrypt hash.
- Useful for inspecting password-hashing configuration.

5. bcrypt.getSalt()

- Extracts the salt portion from an existing bcrypt hash.
- Mainly useful for inspecting hash information.

Asynchronous vs Synchronous Methods

Asynchronous| Synchronous
"hash()"| "hashSync()"
"compare()"| "compareSync()"
"genSalt()"| "genSaltSync()"

Which should we use?

Prefer asynchronous methods in Node.js server applications.

Bcrypt operations are computationally expensive. Synchronous methods block the Node.js event loop while executing, which can prevent the server from processing other requests.

---

5. Signup and Login Authentication Workflow

Understanding the complete workflow is important when implementing authentication in real-world applications.

Signup Workflow

1. Receive user registration details.
2. Validate the incoming data.
3. Extract the password from "req.body".
4. Generate a password hash using "bcrypt.hash()".
5. Create a user document with the hashed password.
6. Save the user in MongoDB.

Login Workflow

1. Receive email and password.
2. Find the user using their email.
3. Retrieve the stored password hash.
4. Compare the entered password using "bcrypt.compare()".
5. If the password matches, continue authentication.
6. If it doesn't match, reject the login request.

Important: Never compare passwords using normal string equality against the stored bcrypt hash.

---

6. Important Technical Learnings

- Validating incoming data before creating a user.
- Installing and integrating third-party npm packages.
- Understanding password hashing and salt generation.
- Using "bcrypt.hash()" with async/await.
- Understanding the difference between hashing and encryption.
- Generating password hashes using automatic salt generation.
- Understanding password verification using "bcrypt.compare()".
- Storing hashed passwords instead of plain-text passwords.
- Understanding asynchronous and synchronous bcrypt methods.

---

7. Security Best Practices

1. Never store plain-text passwords in MongoDB.
2. Always hash passwords before saving user records.
3. Prefer asynchronous bcrypt methods in server applications.
4. Never return password hashes in API responses.
5. Never expose passwords or password hashes in application logs.
6. Validate user input before processing it.
7. Use an appropriate bcrypt cost factor based on security and performance requirements.
8. Never store passwords in GitHub repositories or configuration files.
9. Avoid revealing whether an email exists during login; use appropriate generic authentication error messages.

Important Bcrypt Limitation

Bcrypt processes a maximum of 72 password bytes.

This is a byte limit, not necessarily a 72-character limit. Applications should account for this when defining password-length validation.

---

8. Common Mistakes to Avoid

Mistake| Correct Approach
Storing plain-text passwords| Store bcrypt hashes.
Forgetting to use "await"| Await asynchronous bcrypt operations.
Comparing passwords using "==="| Use "bcrypt.compare()".
Generating a new hash during login| Compare against the existing stored hash.
Using synchronous methods in request handlers| Prefer asynchronous methods.
Returning password hashes in API responses| Exclude sensitive fields from responses.

---

9. Practical Learning Outcomes

After completing this episode, I learned how to:

- Implement data validation in the Signup API.
- Install and configure bcrypt in a Node.js application.
- Generate secure password hashes.
- Understand automatic salt generation.
- Store hashed passwords in MongoDB.
- Understand how password verification works.
- Recognize commonly used bcrypt methods.

---

10. Key Takeaways

- Bcrypt is used for secure password hashing.
- Hashing is a one-way process.
- Salt helps ensure identical passwords produce different hashes.
- Salt rounds control the computational cost.
- "bcrypt.hash()" generates password hashes.
- "bcrypt.compare()" verifies passwords.
- Prefer asynchronous bcrypt methods in Node.js applications.
- Never store plain-text passwords in the database.

---

11. Interview Revision Questions

1. What is password hashing?
2. What is the difference between hashing and encryption?
3. What is bcrypt?
4. Why do we use bcrypt instead of storing plain-text passwords?
5. What is salt in password hashing?
6. What are salt rounds?
7. What happens when we increase salt rounds?
8. What is the difference between "bcrypt.hash()" and "bcrypt.compare()"?
9. Why does bcrypt generate a different hash for the same password?
10. Can we decrypt a bcrypt hash?
11. What is the difference between synchronous and asynchronous bcrypt methods?
12. Why should we prefer asynchronous methods in Node.js?
13. What happens if the entered password doesn't match the stored hash?
14. Why should password hashes never be returned in API responses?
15. What is the maximum password length supported by bcrypt?

---

12. Additional Resources

- "Bcrypt npm Documentation" (https://www.npmjs.com/package/bcrypt)
- "Bcrypt GitHub Repository" (https://github.com/kelektiv/node.bcrypt.js)

Note: Episode-related implementation code is available inside the Devtinder folder.