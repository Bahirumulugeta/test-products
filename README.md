# Product Management System

Enterprise Next.js starter template with TanStack Query, TanStack Table, Zustand, Formik, Yup, Axios, and Shadcn UI.

Built for listing and filtering products using [DummyJSON](https://dummyjson.com) with pagination, search, sorting, and export.

## Tech Stack

- Next.js App Router
- TypeScript
- TanStack Query + Devtools
- TanStack Table
- Zustand (UI state only)
- Axios
- Formik + Yup
- Shadcn UI + Tailwind CSS
- Lucide React

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env.local
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000/products](http://localhost:3000/products)

## Architecture

```
Page → Feature Hook → Service → api → axios → DummyJSON
```

- **Server state**: TanStack Query
- **UI state**: Zustand (pagination, search, filters, drawers)
- **List queries**: `useFetchQuery` (reusable Pattern 2)
- **Detail queries**: `useProductQuery` (Pattern 1)
- **Mutations**: `useMutate` with automatic cache invalidation

## API

Uses [DummyJSON](https://dummyjson.com) products endpoints:

- `GET /products?limit={limit}&skip={skip}` — paginated list
- `GET /products/search?q={query}&limit={limit}&skip={skip}` — search by title/description
- `GET /products/{id}` — product detail
- `POST /products/add` — create product
- `PUT /products/{id}` — update product
- `DELETE /products/{id}` — delete product

## Project Structure

Feature-based architecture under `features/`, shared infrastructure under `lib/`, `components/`, `hooks/`, and `services/`.
