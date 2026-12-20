# OrderFlow UI

Angular frontend for **OrderFlow**, a portfolio project demonstrating the orchestration (saga) pattern with Kafka. The backend is a set of Spring Boot microservices: [orderflow](https://github.com/echcherqaoui/orderflow).

## What it does

- Browse a paginated item catalog
- Add items to a cart
- Place an order and follow its saga progress live over Server-Sent Events (SSE)

## Checkout flow

```
Browser                     Order Service              Saga (Kafka)
   | POST /api/v1/orders         |                          |
   |---------------------------->| reserve items (gRPC)     |
   |<== SSE: ORDER_CREATED ======|                          |
   |<== SSE: PAYMENT_READY ======|<-- payment intent -------|
   |<== SSE: status updates =====|<-- saga events ----------|
```

`POST /api/v1/orders` returns an SSE stream. The order id, payment intent id and secret arrive as events on that stream, read with `fetchEventSource`.

## Stack

- Angular 22 (standalone components, signals, `httpResource`)
- Tailwind CSS
- `@microsoft/fetch-event-source` for the POST-based SSE stream
- Vitest for unit tests

## Project structure

```
src/app/
  core/        app-wide singletons: auth store, guard, storage
  features/    cart, catalog, checkout, login (one folder per feature)
  shared/      reusable UI components, models, pipes
```

Features do not import from each other. Pages are thin containers that inject stores and compose presentational components, which only use `input()` and `output()`.

## Getting started

Prerequisites: Node.js, npm, and the OrderFlow backend running locally.

```bash
npm install
ng serve
```

Open `http://localhost:4200/`. Requests to `/api` are forwarded to the backend by the dev proxy (see `proxy.conf.json`).

## Scripts

| Command    | Purpose                       |
| ---------- | ----------------------------- |
| `ng serve` | Dev server with the API proxy |
| `ng build` | Production build into `dist/` |
| `ng test`  | Unit tests (Vitest)           |

## Known limitations

- **No authentication.** The user only enters an email, stored in `localStorage` and used as the user id. It identifies a user but does not secure anything.
- **Payments are mocked.** The payment service returns mock intent ids and secrets in dev.
- **A dropped SSE connection is not recovered.** Reconnection is disabled, and the client does not yet poll for the final order status.
