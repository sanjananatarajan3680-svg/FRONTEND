# Document Access Control System — Frontend

React + Vite frontend for the FSD-16 assignment. The application consumes the existing Spring Boot API; it does not replace or modify the backend.

## Requirements
- Node.js 20.19+ or 22.12+
- npm
- Running/deployed backend API

## Run locally
1. Extract the project and open this folder in VS Code.
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` to your backend base URL (no trailing slash).
4. Start: `npm run dev`
5. Open the local URL printed by Vite.

## Build
`npm run build`

## Backend endpoints used
- `POST /api/auth/register` and `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/documents`, `GET /api/documents/{id}`
- `POST /api/documents` (multipart: file, title, description, category; ADMIN)
- `PUT /api/documents/{id}` and `DELETE /api/documents/{id}` (ADMIN)
- `POST /api/documents/{id}/access-request` (USER)
- `GET /api/access-requests/my` (USER)
- `GET /api/access-requests?status=PENDING|APPROVED|REJECTED` (ADMIN)
- `PUT /api/access-requests/{id}/approve` and `/reject` (ADMIN)
- `GET /api/documents/{id}/download`

## Roles and access rules
- Registration creates a regular USER account according to the backend contract. ADMIN accounts must be provisioned by the backend/admin process.
- USER can browse documents, request access, see their requests, and download only when the backend marks the document downloadable.
- ADMIN can upload/delete documents and approve/reject access requests.
- The frontend attaches the JWT as `Authorization: Bearer <token>`. The backend remains the authority for all permissions and download approval.

## Deployment note
The backend CORS allow-list is configured by its `app.cors.allowed-origins` property. Add the exact deployed frontend origin there before testing from Vercel. Never put backend secrets in this frontend repository.

## Structure
`src/components` reusable UI; `src/context` authentication; `src/hooks` shared hooks; `src/pages` route screens; `src/services` API integration; `src/styles` global styling.
