# Episode 01 – Introduction to Node.js

## 1. What is Node.js?

Node.js is a JavaScript runtime environment built on Chrome's V8 JavaScript engine. It allows JavaScript code to run outside a web browser.

Traditionally, JavaScript was mainly associated with browsers. Node.js extends where JavaScript can run, such as:

- Servers
- Desktops
- Embedded systems

### Understand the Difference

Think of it this way:

- **JavaScript:** The programming language we write.
- **V8:** The engine that executes JavaScript code.
- **Node.js:** The runtime environment that uses V8 to run JavaScript outside the browser.

The lecture uses the phrase **"Run JavaScript Everywhere"** to describe this wider use of JavaScript.

Node.js also has an event-driven architecture and supports asynchronous / non-blocking I/O. These topics are explored in detail in later episodes.

---

## 2. Why Does JavaScript Need an Engine?

JavaScript code needs a JavaScript engine to execute it.

The engine understands and executes JavaScript instructions.

| Term              | Meaning                                                                |
| ----------------- | ---------------------------------------------------------------------- |
| JavaScript        | The programming language we write                                      |
| JavaScript Engine | Executes JavaScript code                                               |
| V8                | The engine used by Node.js and Chrome                                  |
| Node.js           | Runtime environment that uses V8 to run JavaScript outside the browser |

The lecture mentions that Ryan Dahl initially tried SpiderMonkey (used by Firefox), then moved to V8.

**Important:** V8 is the JavaScript engine. Node.js is not another name for V8. Node.js embeds and uses the V8 engine.

---

## 3. How Node.js Began

- Node.js was created by Ryan Dahl in 2009.
- Joyent was an early supporter of Node.js and helped fund the project.

### From Web.js to Node.js

The earlier project name mentioned in the lecture was Web.js.

Ryan Dahl later renamed it Node.js because the project was intended to do more than just create web servers.

---

## 4. Blocking vs Non-Blocking Servers

The lecture compares the traditional Apache HTTP Server with the non-blocking approach associated with Node.js.

| Blocking Approach                                                                       | Non-Blocking Approach                                                              |
| --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| A task can make the server wait while an operation completes.                           | The server can continue dealing with other work while an I/O operation is waiting. |
| Handling many requests can require more threads and resources.                          | Can handle multiple requests with fewer threads.                                   |
| The server waits for an operation to complete before making progress on dependent work. | The server can make progress on other work instead of sitting idle.                |

### Why is Non-Blocking I/O Useful?

A server does not need to sit idle waiting for one I/O operation to finish before it can make progress on other requests.

This helps Node.js handle multiple requests efficiently.

The detailed working mechanism is covered in later episodes.

---

## 5. NPM – Node Package Manager

NPM stands for Node Package Manager.

It is the package manager associated with Node.js.

### Why do we need NPM?

- Helps install packages.
- Helps manage dependencies.
- Allows developers to use reusable code in their projects.

### Important Points from the Lecture

- NPM was introduced in 2010.
- It played an important role in the growth of Node.js.
- Windows support arrived in 2011, after the initial macOS and Linux support.

---

## 6. Node.js History Timeline

| Year           | Milestone                                                                      |
| -------------- | ------------------------------------------------------------------------------ |
| 2009           | Ryan Dahl builds Node.js; the project begins.                                  |
| 2010           | NPM is introduced.                                                             |
| 2011           | Node.js gains support for Microsoft Windows.                                   |
| 2012           | Isaac Z. Schlueter begins maintaining Node.js.                                 |
| 2014           | Fedor Indutny creates a fork called io.js.                                     |
| September 2015 | Node.js and io.js merge; the combined project is named the Node.js Foundation. |
| 2019           | JS Foundation and Node.js Foundation merge to form the OpenJS Foundation.      |

---

## 7. Who Maintains Node.js?

The lecture and repository notes identify the **OpenJS Foundation** as the organisation that maintains Node.js.

### History in One Line

Node.js begins → NPM is introduced → Windows support arrives → io.js fork → Node.js and io.js reunite → OpenJS Foundation.

---

## Quick Revision

| Concept           | Remember This                                                                     |
| ----------------- | --------------------------------------------------------------------------------- |
| Node.js           | JavaScript runtime built on Chrome's V8 engine; runs JavaScript outside browsers. |
| V8                | JavaScript engine that executes the code.                                         |
| Ryan Dahl         | Creator associated with Node.js in 2009.                                          |
| Web.js            | Earlier project name mentioned in the lecture.                                    |
| Non-Blocking I/O  | Helps the server make progress on other work while I/O is waiting.                |
| NPM               | Package manager used to install and manage packages.                              |
| SpiderMonkey      | JavaScript engine used by Firefox.                                                |
| io.js             | Fork of Node.js created in 2014; merged back in 2015.                             |
| OpenJS Foundation | Organisation identified in the course as maintaining Node.js.                     |

### Key Takeaway

Node.js allows JavaScript to run outside the browser using Google's V8 JavaScript engine.

Its non-blocking I/O approach helps servers handle multiple requests efficiently, while NPM makes it easier to install and manage reusable packages.
