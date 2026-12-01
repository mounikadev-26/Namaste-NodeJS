# Episode 01 – Microservices vs Monolith: How to Build a Project

## 1. Waterfall Model (SDLC)

The Waterfall Model is a sequential software development approach where development progresses through different phases.

### Stages

1. **Requirements**
   - Understanding what the product needs.
   - Usually involves Product Managers and Designers.

2. **Design**
   - Planning the architecture and structure of the application.
   - Includes HLD (High-Level Design) and LLD (Low-Level Design).
   - Usually involves Senior Engineers and Architects.

3. **Development**
   - Writing the actual code based on requirements and design.
   - Done by Software Development Engineers (SDEs).

4. **Testing**
   - Checking whether the application works correctly.
   - Identifying bugs and verifying functionality.
   - Involves Software Development Engineers in Test (SDETs).

5. **Deployment**
   - Releasing the application into the production environment.
   - Often involves DevOps Engineers.

6. **Maintenance**
   - Fixing bugs, updating features and maintaining the application after release.

---

## 2. Monolithic Architecture

A monolithic architecture is an approach where different components of an application are maintained together in a single codebase.

### Components

- Frontend
- Backend
- Database-related code
- Authentication
- Analytics
- Additional features

All components are tightly integrated.

### Advantages

- Easier to start and manage for smaller applications.
- Lower infrastructure costs.
- Easier initial testing and debugging.
- Simpler deployment structure.

### Disadvantages

- Maintaining the codebase becomes harder as the project grows.
- Changes in one component can affect other components.
- Scaling individual components is difficult.
- Different parts generally share the same technology stack.
- The entire application may need to be redeployed for a small change.

---

## 3. Microservices Architecture

Microservices architecture divides an application into smaller, independent services.

Each service handles a specific functionality and can be developed, deployed and maintained separately.

### Examples

- Authentication Service
- Notification Service
- Payment Service
- Booking Service
- Analytics Service

### Advantages

- Independent development and deployment.
- Individual services can be scaled independently.
- Better fault isolation.
- Different services can use different technology stacks.
- Separate teams can own individual services.
- Individual services can be modified without changing the entire application.

### Disadvantages

- Higher infrastructure costs.
- More complex initial setup.
- Communication between services needs to be managed.
- Testing and debugging can become difficult.
- Managing multiple deployments requires additional effort.

---

## 4. Monolith vs Microservices – Comparison

| Aspect               | Monolith                                         | Microservices                                        |
| -------------------- | ------------------------------------------------ | ---------------------------------------------------- |
| Development Speed    | Can slow down as the codebase grows              | Teams can develop services independently             |
| Fault Isolation      | One failure can affect the entire application    | Failures can be isolated to individual services      |
| Code Repository      | Usually a single repository                      | Usually multiple repositories                        |
| Testing              | Initially easier to manage                       | Requires testing across independent services         |
| Scalability          | Scaling individual components is difficult       | Services can be scaled independently                 |
| Ownership            | Shared ownership of the codebase                 | Separate teams can own individual services           |
| Deployment           | Usually deploy the entire application            | Services can be deployed independently               |
| Maintenance          | Becomes harder as the application grows          | Smaller services are easier to maintain individually |
| Tech Stack           | Generally a common technology stack              | Different services can use different technologies    |
| Reworks              | Changes can affect other components              | Individual services can be modified independently    |
| Infrastructure Cost  | Generally lower                                  | Generally higher                                     |
| Debugging            | Easier to trace within one application initially | More difficult across multiple services              |
| Complexity           | Simpler for smaller projects                     | More complex to set up and manage                    |
| Developer Experience | Shared codebase and restrictions                 | Greater independence and flexibility                 |

---

## 5. Real-World Example – NamasteDev.com

The architecture discussed in the session:

### Student Web Application

- Built using Next.js.
- Used by students.

### Admin Web Dashboard

- Built using React.
- Used by administrators.

### Backend

- Built using Node.js.
- Manages both the student web application and admin web dashboard.
- If the application grows, individual responsibilities such as analytics, notifications and emails could potentially be separated into independent services.

### Student Mobile Application

- Built using React Native.

**Why is this example important?**

It helps understand how different applications can communicate with a backend and how an existing architecture might evolve as the product grows.

---

## 6. DevTinder – Project Architecture

In DevTinder, we'll explore building an application using microservices architecture.

The services discussed:

- **Frontend:** React.js
- **Backend:** Node.js

The goal is to understand how different parts of an application are structured and managed.

---

## Quick Revision

- **SDLC:** Software Development Life Cycle.
- **Waterfall Model:** A sequential approach to software development.
- **Monolith:** An application where its components are maintained together in one codebase.
- **Microservices:** An architecture where an application is divided into smaller, independent services.
- **HLD:** High-Level Design.
- **LLD:** Low-Level Design.
- **SDE:** Software Development Engineer.
- **SDET:** Software Development Engineer in Test.
- **DevOps:** Practices and responsibilities involved in deployment, infrastructure and operations.

### Key Takeaway

Monolithic architecture is generally simpler to start with, especially for smaller applications. Microservices provide greater independence and flexibility for large applications, but introduce additional complexity and infrastructure costs.

Understanding both architectures helps developers make better decisions when designing applications.
