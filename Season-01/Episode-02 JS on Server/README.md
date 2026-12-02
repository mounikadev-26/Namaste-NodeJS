# Episode 02 – JS on Server

## 1. What is a server?

A **server** is a computer or system that provides data, services, resources, or programs to other computers (called **clients**) over a network.

- A server can be thought of as a remote computer.
- Other computers and applications communicate with it over a network.
- A client sends a request, and the server provides the required resource or service.

## 2. How does a computer communicate with a server?

A computer communicates with a server over a network. The request is sent to the server using its network address, such as an **IP address**.

## 3. What is an IP address?

An **IP (Internet Protocol) address** is a numerical address used to identify a device on an IP network.

It helps network communication reach the correct device.

## 4. What is V8?

- **V8** is Google's open-source, high-performance JavaScript and WebAssembly engine.
- It is written in **C++**.
- It is used by Chrome and Node.js.
- V8 executes JavaScript and can compile it into machine code that the computer can execute.
- V8 can be embedded into a C++ application.

## 5. What is Node.js?

**Node.js is a C++ application with the V8 JavaScript engine embedded in it.**

The important idea from this episode:

- V8 provides the JavaScript engine.
- Node.js embeds V8 and provides additional APIs and runtime capabilities.
- Those Node.js APIs allow JavaScript to do server-side work, such as working with files, making network requests, and communicating with databases through suitable libraries.

V8 alone is not the same thing as the complete Node.js runtime.

## 6. What is ECMAScript?

**ECMAScript** is the language specification/standard that defines JavaScript.

JavaScript engines such as V8 follow ECMAScript standards so that JavaScript behaves consistently across different environments.

Examples of JavaScript engines mentioned in the lesson:

- V8
- SpiderMonkey
- Chakra

## 7. How does JavaScript code run?

A simplified view:

1. A developer writes JavaScript (a high-level programming language).
2. The JavaScript engine, such as V8, processes the code.
3. V8 compiles code into machine code that the computer can execute.

The lesson describes this as JavaScript being translated into lower-level instructions the computer can understand.

## 8. What is low-level code?

Low-level code is closer to machine language and computer hardware. It provides less abstraction from the computer's architecture.

### Machine language

- The most basic form of low-level code.
- Consists of binary instructions (0s and 1s).
- The CPU can execute these instructions directly.

### Assembly language

- Uses symbolic instructions (mnemonics) instead of writing everything as binary.
- Is more readable for humans than machine code.
- Each assembly instruction corresponds to a machine-language instruction.

## 9. Important relationship to remember

```text
JavaScript code
      |
      v
V8 JavaScript engine (written in C++)
      |
      v
Machine code
      |
      v
Computer executes the instructions
```

And:

```text
Node.js = V8 + Node.js APIs and runtime capabilities
```

This is a simplified learning model, not a complete internal architecture diagram.

## Quick revision

- **Server:** A system that provides services/resources to clients over a network.
- **Client:** A computer or application that requests a service/resource.
- **IP address:** A network address used to identify a device.
- **V8:** Google's JavaScript engine, written in C++.
- **Node.js:** A C++ application with V8 embedded, along with Node.js APIs.
- **ECMAScript:** The standard that defines JavaScript.
- **Machine language:** Binary instructions executed by the CPU.
- **Assembly language:** A symbolic, human-readable representation of machine instructions.

## Episode takeaway

Before Node.js, JavaScript was primarily associated with browser execution. Node.js made it possible to use JavaScript outside the browser, including for server-side development.
