# TODO: Miele Spine-IoT Dashboard Implementation

## Phase 1: Environment & Infrastructure

- [ ] Create `Dockerfile` for Next.js (optimized for Node 20+).
- [ ] Configure `docker-compose.yml` with port mapping (3000:3000).
- [ ] Verify connectivity to the application at `http://192.168.1.252:3000`.
- [ ] Set up environment variables for Spine-IoT API base URL and credentials.

## Phase 2: API & Data Layer

Refer documents mieleApiAuthorization.md and spine-iot.yaml

- [ ] Define TypeScript interfaces for Spine-IoT Resource models.
- [ ] Implement Next.js Route Handler (`app/api/webhook/route.ts`) for POST requests.
- [ ] Build a service layer to fetch device and resource data via GET requests.
- [ ] Set up TanStack Query for data fetching and manual refresh logic.

## Phase 3: UI & Visualization

- [ ] Design a responsive dashboard layout with a device grid.
- [ ] Create "Resource Cards" to visualize specific data (Temperature, Status Enums, Progress).
- [ ] Implement UI update logic when a Webhook payload is received.
- [ ] Add a global loading state and error handling for API failures.

## Phase 4: Deployment & Validation

- [ ] Perform a production build and containerize the application.
- [ ] Deploy the stack via Docker Compose to the Ubuntu Server.
- [ ] Test the End-to-End flow: Trigger an appliance event -> Receive Webhook -> UI updates.
- [ ] Finalize logging for incoming Webhook payloads for debugging purposes.
