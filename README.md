## 🎯 Objective

Develop a REST API in Node.js + Express to manage room bookings, with data stored in memory only (JavaScript arrays), and set up a continuous integration (CI) pipeline on Azure DevOps.

## 🔗 Useful links

- 📁 Azure DevOps repository: https://dev.azure.com/iyadchahid/devOps_groupe13/_git/devOps_groupe13
- 📋 Azure Boards: https://dev.azure.com/iyadchahid/devOps_groupe13/_boards
- ⚙️ Pipelines: https://dev.azure.com/iyadchahid/devOps_groupe13/_build

## 🚧 Progress

| Feature                 | Status | Comment                                                                                |
| :---------------------- | :----- | :------------------------------------------------------------------------------------- |
| Rooms API               | Done   | Full CRUD + multi-criteria search (`minCapacity`, `equipment`, `floor`, `name`)        |
| Users API               | Done   | Full CRUD + unique email validation + user booking history (`GET /users/:id/bookings`) |
| Bookings API            | Done   | Full CRUD + time slot overlap conflict detection (`409 Conflict`)                      |
| CSV export API          | Done   | Group of 4 students (`GET /export/rooms`, `GET /export/users`, `GET /export/bookings`) |
| Unit tests              | Done   | Validation, filters, overlap detection, and CSV formatting                             |
| Integration tests       | Done   | Supertest end-to-end tests across all routes                                           |
| Code coverage (min 70%) | Done   | Current coverage: **99.38%** (12 test suites, 83 passing tests)                        |
| Prettier and ESLint     | Done   | Enforced locally and in the CI pipeline                                                |
| CI pipeline             | Done   | Automated build, lint, format check, and coverage gates on `main`                      |
| Branch policies         | Done   | Reviewer approval, linked work items, and no fast-forward merge required               |
| README documentation    | Done   | Complete project, workflow, and team documentation                                     |

## 📄 Getting started

Clone the repository:

```bash
git clone [https://dev.azure.com/iyadchahid/devOps_groupe13/_git/devOps_groupe13](https://dev.azure.com/iyadchahid/devOps_groupe13/_git/devOps_groupe13)
cd devOps_groupe13




Install the dependencies:
npm install


Start the API in development mode (port 3000):
npm run dev


Check formatting and linting:
npm run format:check
npm run lint

Run the tests with code coverage:
npm run test:coverage

⚙️ CI pipeline
The Azure DevOps pipeline runs on every update of the main branch (after each pull request merge). It:

installs the dependencies and builds the project,

checks the formatting with Prettier,

runs ESLint,

runs the Jest and Supertest tests with code coverage.

The pipeline fails if any of these steps fails or if code coverage is below 70%.

Each team member runs their own self-hosted agent in the Default pool (agent-studentA, agent-studentB, agent-studentC, agent-studentD).

## 🌿 Git workflow
One feature branch per work item, named feature/<id>-<description> (for example feature/21-csv-export).

Commit messages follow the format <type>: <description> #<id> (for example feat: implement CSV export endpoints #21).

Pull requests are merged with Basic merge (no fast-forward), never squashed.

Branch policies on main: at least one reviewer from another team member, linked work items required, basic merge only.



## 👥 Team roles

| Name | Role |
| :--- | :--- |
| **Iyad Chahid** | Initial project setup, Azure DevOps CI/CD pipeline, user booking history (`GET /users/:id/bookings`), CSV export API (`GET /export/*`) + tests, and final README documentation |
| **Gareth Colin** | Rooms API (full CRUD + room search filters) + unit and integration tests |
| **Abdullah Noorzai** | Users API (full CRUD) + unit and integration tests |
| **Maxime Legru** | Bookings API (full CRUD + time slot conflict verification) + unit and integration tests |

## Conclusion

Our biggest challenges were setting up the self-hosted Azure DevOps agents, coordinating pull request approvals without creating merge conflicts, and maintaining high test coverage across all edge cases. What we liked most was the immediate feedback from the Azure CI pipeline after each merge and learning how Boards, Repos, and Pipelines work together in a real team workflow.
```
