# Episode 03 – Creating Our Express Server

## 1. Project setup

Open the project folder in VS Code and initialize the Node.js project:

```bash
npm init
```

`npm init` asks for project information such as:

- Package name
- Description
- Entry point
- Test command
- Keywords
- Author

Pressing Enter through the prompts creates a `package.json` file.

You can also initialize with defaults using:

```bash
npm init -y
```

## 2. What is package.json?

`package.json` is the configuration and metadata file for a Node.js project.

It can contain:

- Project name and version
- Description and author
- Entry point
- Scripts
- Dependencies and development dependencies

Think of it as the project's index: it describes the project and the packages it relies on.

## 3. What is Express.js?

**Express.js** is a popular, minimalist and flexible web application framework for Node.js.

It makes it easier to build server-side applications and APIs.

### Features discussed in the lesson

- **Server-side development:** Helps build server-side applications.
- **Routing:** Maps URL paths to functions that handle requests.
- **Middleware:** Functions that can process requests and responses at different stages, for example logging, authentication, validation and error handling.
- **HTTP utilities:** Helps work with request and response objects, send text or JSON, set status codes and handle downloads.
- **Template engines:** Can work with EJS, Pug and Handlebars.
- **Building APIs:** Commonly used to build APIs that support CRUD operations.
- **Flexibility:** Lightweight and modular.
- **Open source:** Available under the MIT License.

## 4. Install Express

From the project root, run:

```bash
npm install express
```

Short form:

```bash
npm i express
```

This installs Express and the packages it depends on into `node_modules`.

After installation, you will see:

```text
devTinder/
├── node_modules/
├── src/
│   └── app.js
├── package-lock.json
└── package.json
```

## 5. Understand the three important dependency files

### node_modules

- Contains the installed packages' code.
- In this episode, it contains Express and the packages Express depends on.
- It is generated/managed by npm.
- It is normally not committed to Git; the project can reinstall dependencies from its package files.

### package.json

- Lists the packages the project depends on.
- Stores the allowed version ranges for dependencies.
- Also stores project metadata and scripts.

### package-lock.json

- Records the exact resolved versions of installed packages and their dependency tree.
- Helps npm install a consistent dependency tree across environments.
- Keep it in version control for an application.

### package.json vs package-lock.json

| package.json                                | package-lock.json                                           |
| ------------------------------------------- | ----------------------------------------------------------- |
| Describes project metadata and dependencies | Records the exact resolved dependency versions              |
| Can specify a version range                 | Records the concrete installed versions and dependency tree |
| Expresses what the project depends on       | Helps reproduce the dependency installation                 |

## 6. What are dependencies?

**Dependencies are packages that a project relies on to run.**

When Express is listed under `dependencies`, it means the application needs Express.

Express also depends on other packages. Those are installed as part of its dependency tree.

## 7. Semantic versioning: Major.Minor.Patch

A package version commonly looks like this:

```text
4.19.2
│ │  └── Patch
│ └───── Minor
└─────── Major
```

- **Major (4):** A release that may introduce breaking changes.
- **Minor (19):** Adds functionality while maintaining compatibility within that major version.
- **Patch (2):** Usually contains bug fixes and small compatible changes.

Example version from the notes: `4.19.2`.

## 8. What does the caret (^) mean?

Example:

```json
{
  "dependencies": {
    "express": "^4.19.2"
  }
}
```

The caret allows compatible minor and patch updates while keeping the same major version.

For this example, versions such as `4.19.3` and `4.20.0` can satisfy the range, but `5.0.0` cannot.

The exact version npm resolves is recorded in `package-lock.json`.

## 9. What does the tilde (~) mean?

Example:

```json
{
  "dependencies": {
    "express": "~4.19.2"
  }
}
```

The tilde allows patch-level updates within the same major and minor version.

For this example, `4.19.3` can satisfy the range, but `4.20.0` and `5.0.0` cannot.

### Caret (^) vs Tilde (~)

| Symbol | Allows updates                                        | Example starting at `4.19.2` |
| ------ | ----------------------------------------------------- | ---------------------------- |
| `^`    | Minor and patch updates within the same major version | `4.20.0`, `4.19.3`           |
| `~`    | Patch updates within the same major and minor version | `4.19.3`                     |

These are version ranges used by npm. They do not mean that the installed package changes by itself while the application is running.

## 10. Create the Express application

First import Express:

```js
const express = require("express");
```

Call the Express function to create an application:

```js
const app = express();
```

Start listening on a port:

```js
app.listen(3000);
```

The application is now listening, but it does not yet have a useful request handler.

Add a callback to know when the server starts:

```js
app.listen(3000, () => {
  console.log("Server is successfully listening on port 3000");
});
```

Expected terminal output:

```text
Server is successfully listening on port 3000
```

## 11. Handle an incoming request

```js
app.use((req, res) => {
  res.send("Hello from the server!!");
});
```

- `req` represents the incoming request.
- `res` represents the response that the server sends.
- `res.send()` sends a response to the client.

When you open `http://localhost:3000` in a browser, the page displays:

```text
Hello from the server!!
```

At this stage, the handler is not limited to one specific path. It can respond to requests on different paths.

## 13. Handle specific paths

To handle a particular path, provide the path to `app.use()`:

```js
app.use("/test", (req, res) => {
  res.send("Hello from the server!!");
});
```

Now `/test` is handled by this middleware.

If you visit `http://localhost:3000/`, Express will show `Cannot GET /` because no handler has been defined for the root path in this example.

Add another path:

```js
app.use("/namaste", (req, res) => {
  res.send("namaste!!");
});
```

Now the application has separate handlers for `/test` and `/namaste`.

> Note: `app.use()` is used to handle incoming requests for a specified path. It allows us to define what response the server should send when a client accesses that path.

## 14. Install Nodemon

Restarting the server manually after every code change is inconvenient.

**Nodemon** watches files and automatically restarts the Node.js application when it detects changes.

Install it globally:

```bash
npm install -g nodemon
```

Short form:

```bash
npm i -g nodemon
```

`-g` means global installation. It makes the `nodemon` command available from the command line, rather than installing it as a dependency inside this project.

## 15. Add scripts to package.json

Add or update the `scripts` section:

```json
{
  "scripts": {
    "start": "node src/app.js",
    "dev": "nodemon src/app.js"
  }
}
```

Run normally:

```bash
npm start
```

Run during development with automatic restarts:

```bash
npm run dev
```

- `npm start` runs the application using Node.js.
- `npm run dev` runs it using Nodemon.
- `dev` is a custom script name, so use `npm run dev`.

## 16. Complete app.js for this episode

Create `src/app.js`:

```js
const express = require("express");

// Create an Express application.
const app = express();

// Handle requests whose path starts with /test.
app.use("/test", (req, res) => {
  res.send("Hello from the server!!");
});

// Handle requests whose path starts with /namaste.
app.use("/namaste", (req, res) => {
  res.send("namaste!!");
});

// Start the server on port 3000.
app.listen(3000, () => {
  console.log("Server is successfully listening on port 3000");
});
```

### Run the application

```bash
npm run dev
```

Expected terminal output:

```text
Server is successfully listening on port 3000
```

Open these URLs in your browser:

| URL                             | Browser response          |
| ------------------------------- | ------------------------- |
| `http://localhost:3000/test`    | `Hello from the server!!` |
| `http://localhost:3000/namaste` | `namaste!!`               |
| `http://localhost:3000/`        | `Cannot GET /`            |

The terminal message confirms that the server started. The browser response appears when you visit a matching URL.

## Quick revision

- `npm init` initializes a project.
- `package.json` stores project metadata, scripts and dependency declarations.
- `npm i express` installs Express.
- `node_modules` contains installed packages.
- `package-lock.json` records exact resolved package versions.
- Dependencies are packages the project relies on.
- Major.Minor.Patch describes a package version.
- `^` allows compatible minor and patch updates within the same major version.
- `~` allows patch updates within the same minor version.
- `express()` creates an Express application.
- `app.listen()` starts listening for incoming connections on a port.
- `app.use()` registers middleware.
- `req` represents the request; `res` represents the response.
- `res.send()` sends a response.
- Nodemon restarts the server when watched files change.
- `npm start` runs the start script; `npm run dev` runs the development script.
