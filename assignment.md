# Rentora Rental Property Platform
## Comprehensive Academic Project Report

---

## 1. Introduction

### 1.1 Project Overview
Rentora is a full-stack web-based rental property platform designed to help people discover, evaluate, and manage rental homes through a curated digital experience. The project combines a public-facing property browsing website with authenticated user features and an administrator dashboard for listing management. The system is implemented as a modern web application with a Next.js frontend and a Hono-based backend API deployed as a Cloudflare Worker.

The application presents rental listings such as houses, villas, and apartments with rich information including price, location, images, amenities, availability, landlord details, and map-based location context. Visitors can browse the collection, filter properties, open detailed property pages, and save homes of interest. Registered users can authenticate using a one-time email code or Google sign-in, access a personal account page, and keep saved homes synchronized with their account. Administrators can create, edit, delete, and publish property listings, including uploading property images.

### 1.2 Reason for Development
Finding a trustworthy rental home often involves fragmented information, unclear pricing, poor listing quality, and inefficient communication. The Rentora project was developed to address these issues by providing a centralized platform where rental properties can be presented in a structured, verified, and user-friendly manner. The project also demonstrates how modern web technologies can be used to build a secure, maintainable, and scalable rental listing system.

### 1.3 Importance of the Project
The project is important for both practical and academic reasons. Practically, it provides a digital solution for presenting rental properties and managing listing data. Academically, it demonstrates the implementation of a complete software system that includes frontend user interfaces, backend APIs, authentication, database persistence, role-based access control, third-party service integration, and administrative content management.

### 1.4 Intended Users
The system serves three main categories of users:

- **Visitors (guests):** Unauthenticated users who browse listings, search and filter properties, view property details, and save homes locally in the browser.
- **Registered users (renters):** Authenticated users who sign in to manage their account and persist saved homes across sessions.
- **Administrators:** Authorized users who manage property listings through a protected admin dashboard, including image uploads and listing publication.

### 1.5 Overall Purpose
The overall purpose of Rentora is to provide a calm, transparent, and reliable rental-home discovery and management platform. It aims to simplify property exploration for renters while giving administrators a practical workflow for maintaining the property catalog.

---

## 2. Problem Statement

### 2.1 Real-World Problem
In many rental markets, prospective tenants must search across multiple channels to find suitable homes. Listings may be incomplete, inconsistent, outdated, or difficult to compare. Users often struggle to evaluate key details such as monthly price, property type, location, amenities, availability, and trustworthiness of the listing. At the same time, property managers need a simple way to publish and maintain accurate listing information.

### 2.2 Limitations of Existing Approaches
Traditional or informal rental discovery approaches have several limitations:

- **Information fragmentation:** Property details may be scattered across social media posts, messages, or disconnected listings.
- **Inconsistent data quality:** Listings may omit important details such as beds, baths, area, lease terms, or availability.
- **Poor search experience:** Users may not be able to filter homes by location, type, or budget efficiently.
- **Low trust:** Without verification cues, clear pricing, and structured landlord information, users may not trust listings.
- **Manual listing management:** Administrators may lack a dedicated interface for creating, updating, and removing listings.
- **Weak persistence of user interest:** Users may not have a reliable way to save and revisit homes they like.

### 2.3 Challenges Faced by Intended Users
Renters face the challenge of quickly identifying homes that match their needs and budget. They also need a clear way to inspect property details, understand availability, and contact the property owner. Administrators face the challenge of keeping listing data accurate, uploading images, and controlling access to management operations.

### 2.4 Why a Software Solution Is Useful
A software solution is useful because it centralizes property data, standardizes how listings are presented, and provides interactive tools for search, filtering, authentication, and administration. Rentora addresses these needs by offering a structured property catalog, a responsive user interface, secure authentication, database-backed persistence, and an admin workflow for listing management.

---

## 3. Project Objectives

### 3.1 General Objective
The general objective of the Rentora project is to design and implement a web-based rental property platform that enables users to browse and evaluate rental listings while enabling administrators to securely manage property data.

### 3.2 Specific Objectives
The specific objectives of the project are as follows:

| No. | Specific Objective | Status |
|---|---|---|
| 1 | To provide a public interface for browsing rental properties with key details such as price, type, location, beds, baths, and area. | Achieved |
| 2 | To implement search and filtering functionality based on location, property type, and monthly budget. | Achieved |
| 3 | To provide a detailed property page with images, description, amenities, availability, landlord information, and map location. | Achieved |
| 4 | To allow users to save and unsave favorite properties. | Achieved |
| 5 | To persist guest favorites locally and synchronize them with the user account after sign-in. | Achieved |
| 6 | To implement passwordless authentication using email one-time passwords (OTP). | Achieved |
| 7 | To support Google OAuth sign-in as an alternative authentication method. | Implemented in code; requires valid external configuration |
| 8 | To provide a protected admin dashboard for creating, updating, and deleting property listings. | Achieved |
| 9 | To support property image uploads through an external file upload service. | Implemented in code; requires valid UploadThing configuration |
| 10 | To store users, sessions, accounts, verifications, properties, and favorites in a relational PostgreSQL database. | Achieved in schema and application code |
| 11 | To provide a rental request workflow that stores booking/rental inquiries for admin follow-up. | Implemented (request stored in database and visible in admin) |
| 12 | To provide direct messaging between renters and landlords through the system. | Not implemented (mailto/phone links and local UI feedback only) |

---

## 4. Project Scope

### 4.1 What the Application Covers
Rentora covers the core functionality of a rental listing platform. It includes:

- A landing page introducing the platform and featured homes.
- A property collection page with search, filters, and sorting.
- Dynamic property detail pages.
- Guest and authenticated favorite-home management.
- Passwordless authentication (email OTP) and Google social sign-in.
- An account page for signed-in users.
- An admin dashboard for listing management.
- Backend API endpoints for properties, favorites, admin operations, session access, and authentication.
- PostgreSQL data models for authentication and application data.

### 4.2 Target Users
The application is intended for:

- People looking for rental homes.
- Property administrators or platform operators managing rental listings.

### 4.3 Supported Operations
The system supports the following operations:

- Browse property listings.
- Search properties by location text.
- Filter by property type and price range.
- Sort properties by featured status, price, or rating.
- View property details and image gallery.
- Save/unsave properties as favorites.
- Sign up/sign in using email OTP.
- Sign in using Google OAuth.
- View account information and sign out.
- Access admin status and admin property management.
- Create, edit, and delete properties.
- Upload property images.

### 4.4 Technical Boundaries
The current implementation has the following technical boundaries:

- The frontend is a Next.js application using the App Router.
- The backend is a Hono API running on Cloudflare Workers.
- Data persistence uses Neon PostgreSQL through Drizzle ORM.
- Authentication is handled by Better Auth.
- Email OTP delivery depends on Resend.
- Image uploads depend on UploadThing.
- The property detail map uses Google Maps embed URLs.

### 4.5 Features Outside Current Implementation
The following features are not fully implemented as backend business processes:

- Payment collection and final rental transaction processing.
- In-app landlord-renter messaging/chat.
- Lease agreement generation.
- Real-time notifications.
- Automated availability calendar management.
- Review submission workflow (ratings/reviews are stored/displayed as listing data).

### 4.6 Current Limitations
- The "Contact landlord" action sets local UI state and the page provides phone/email links; there is no internal messaging system.
- Payment is not collected online; the rental request workflow stores inquiries for follow-up but does not complete a financial transaction.
- The repository originally contained one auth migration; rental request support adds `0001_rental_requests.sql`. The full schema also includes `property` and `favorite` tables, so `drizzle-kit push` remains an important synchronization option depending on database state.
- Some UI sections/components (such as Categories and How It Works) exist but are not currently rendered on the home page.
- No automated test scripts are defined in the frontend or backend `package.json` files.

---

## 5. Technologies and Development Tools

### 5.1 Technology Stack Summary

| Category | Technology | Purpose in Rentora |
|---|---|---|
| Programming Language | TypeScript | Used across frontend and backend for typed application code |
| Frontend Framework | Next.js 16.4.6 | Provides App Router pages, layouts, metadata, routing, and server/client rendering |
| UI Library | React 19.3.0 | Builds interactive user interface components |
| Styling | Tailwind CSS 4.3.3 | Provides utility-based styling and design system classes |
| UI Primitives | Base UI (`@base-ui/react`) | Used for dialog primitives (mobile menu, saved homes dialog) |
| Icons | Lucide React | Provides SVG icons across the interface |
| Animation | Motion (`motion`) | Used for transitions in property details UI |
| Backend Framework | Hono 4.13.16 | Handles HTTP routing, middleware, and API responses |
| Runtime/Deployment | Cloudflare Workers (Wrangler) | Runs the backend API at the edge/serverless runtime |
| Database | PostgreSQL (Neon serverless) | Stores users, auth data, properties, and favorites |
| ORM | Drizzle ORM + Drizzle Kit | Defines schema, queries database, and manages schema tooling |
| Authentication | Better Auth | Manages sessions, email OTP, Google OAuth, and admin plugin |
| Email Service | Resend | Sends one-time verification codes by email |
| File Upload | UploadThing | Handles admin property image uploads |
| Package Manager | Bun (packageManager: bun@1.4.3; lockfiles present) | Installs dependencies and runs scripts |
| Linting | ESLint 9 + eslint-config-next | Provides lint rules for frontend code |
| Development Tools | Wrangler, Drizzle Kit, TypeScript compiler | Supports local dev, deployment, schema generation, and type checking |

### 5.2 Frontend Technologies

#### 5.2.1 Next.js
Next.js is the main frontend framework. It is used in `frontend/app` with the App Router. The root layout (`frontend/app/layout.tsx`) defines global metadata, fonts, and the HTML body. Route groups are used for landing pages (`(landingpage)`) and authentication pages (`(auth)`). The property details page uses `generateStaticParams` and `generateMetadata` for seed properties.

#### 5.2.2 React
React is used to build client and server components. Client components handle interactive behavior such as search filters, dialogs, forms, favorites, admin CRUD, and map location actions. Server components/pages provide route structure and metadata.

#### 5.2.3 TypeScript
TypeScript is used in both frontend and backend. It defines domain types such as `Property`, `Amenity`, `Landlord`, and API payload types, reducing data-shape errors between UI and backend.

#### 5.2.4 Tailwind CSS 4
Tailwind CSS is used for styling through global styles (`app/globals.css`) and utility classes in components. The frontend includes `@tailwindcss/turbopack` and Tailwind configuration through the Next.js/Turbopack setup.

#### 5.2.5 Base UI, Lucide, and Motion
Base UI provides accessible dialog behavior for the mobile navigation menu and saved homes drawer. Lucide React supplies icons used throughout navigation, forms, property cards, and admin controls. Motion is used to animate property image transitions and request confirmation feedback.

### 5.3 Backend Technologies

#### 5.3.1 Hono
Hono is the backend web framework. The main application (`backend/src/index.ts`) defines CORS middleware, route mounting, health endpoints, session endpoint, and error handling.

#### 5.3.2 Cloudflare Workers and Wrangler
The backend is configured as a Worker through `backend/wrangler.jsonc` with entry point `src/index.ts` and `nodejs_compat` enabled. Wrangler scripts provide local development (`wrangler dev`) and deployment (`wrangler deploy --minify`).

#### 5.3.3 Drizzle ORM and Drizzle Kit
Drizzle ORM defines the PostgreSQL schema and performs typed queries. Drizzle Kit is configured in `backend/drizzle.config.ts` for schema generation/migration workflows. The schema is split into auth schema and app schema and combined in `backend/src/db/schema.ts`.

#### 5.3.4 Neon Serverless PostgreSQL
The database driver is `@neondatabase/serverless` using the Neon HTTP client. This is appropriate for Workers because it is stateless and does not rely on persistent TCP database connections across requests.

### 5.4 Authentication and Security Technologies

#### 5.4.1 Better Auth
Better Auth is configured in `backend/src/lib/auth.ts`. It uses the Drizzle adapter with PostgreSQL schema, supports email OTP sign-in, supports Google social sign-in when credentials are configured, and includes the admin plugin.

#### 5.4.2 Resend
Resend is used to send styled OTP emails for sign-in verification. The system checks for `RESEND_API_KEY` and returns an error if email delivery is not configured.

#### 5.4.3 Google OAuth
Google OAuth is conditionally enabled when `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are present. The frontend triggers social sign-in through `authClient.signIn.social`.

### 5.5 External Services and Tools

#### 5.5.1 UploadThing
UploadThing is used in the admin upload endpoint (`POST /api/admin/upload`) to store property images. Uploaded files are validated as images and uploaded through `UTApi`.

#### 5.5.2 Google Maps Embed
The property details page includes a Google Maps iframe embed. It can show the property location or a route from the user's current location to the property.

### 5.6 Development and Configuration Tools
- **Bun:** Used for package management and scripts.
- **ESLint:** Used for frontend linting.
- **TypeScript compiler:** Used through Next.js and backend typecheck scripts.
- **Drizzle Studio:** Available via script for database inspection.
- **Git metadata not present:** The workspace was inspected as a non-git directory (`Is directory a git repo: no`).

---

## 6. System Architecture

### 6.1 Overall Architecture
Rentora follows a client-server architecture with a separated frontend and backend.

- **Frontend layer:** Next.js App Router application responsible for UI rendering, routing, user interaction, and calling backend APIs.
- **Backend layer:** Hono API responsible for authentication handling, business logic, authorization, validation, and database access.
- **Data layer:** Neon PostgreSQL stores authentication and rental application data.
- **External services:** Resend sends OTP emails, Google provides OAuth, UploadThing stores uploaded images, and Google Maps provides map embeds.

### 6.2 Frontend Architecture
The frontend uses the Next.js `app/` directory:

- `app/layout.tsx`: global root layout and metadata.
- `app/(landingpage)/layout.tsx`: shared landing layout with header, footer, provider, and saved-properties dialog.
- `app/(landingpage)/page.tsx`: home page composed from section components.
- `app/(landingpage)/properties/page.tsx`: listings page.
- `app/(landingpage)/properties/[slug]/page.tsx`: property detail route with static params for seed data.
- `app/(landingpage)/account/page.tsx`: account page.
- `app/(auth)/login/page.tsx` and `signup/page.tsx`: authentication screens.
- `app/admin/page.tsx`: admin dashboard.

State and data access are organized through:

- `components/providers/rentora-provider.tsx`: global app state for properties and favorites.
- `components/providers/rentora-context.tsx`: React context contract.
- `lib/api.ts`: API client wrapper.
- `lib/auth-client.ts`: Better Auth React client.

### 6.3 Backend Architecture
The backend entry point (`src/index.ts`) initializes a Hono app and:

1. Applies CORS for `/api/*`.
2. Mounts Better Auth handler on `/api/auth/*`.
3. Mounts property routes on `/api/properties`.
4. Mounts favorite routes on `/api/favorites`.
5. Mounts admin routes on `/api/admin`.
6. Exposes `/`, `/health`, and `/api/session`.
7. Handles 404 and global errors.

The backend uses a small modular structure:

- `routes/`: HTTP route handlers.
- `lib/`: auth, session, origin parsing, and property payload normalization.
- `db/`: Drizzle database client and schemas.

### 6.4 Request and Response Flow
A typical request flows as follows:

1. The user interacts with a Next.js page or component.
2. The frontend calls a same-origin `/api/...` path using `fetch`.
3. Next.js rewrites the request to the Hono backend based on `next.config.ts`.
4. Hono applies CORS and routes the request to the appropriate handler.
5. The handler validates input and/or checks session authorization.
6. Drizzle ORM executes the database query against Neon PostgreSQL.
7. The backend returns JSON (or an auth response from Better Auth).
8. The frontend updates UI state and renders the result.

### 6.5 Architecture Diagram

```mermaid
flowchart LR
    U[Visitor / User / Admin] --> B[Browser]
    B --> F[Next.js Frontend\nApp Router]
    F -->|/api/auth, /api/session, /api/properties,\n/api/favorites, /api/admin| P[Next.js Rewrites Proxy]
    P --> H[Hono API on Cloudflare Worker]

    H --> A[Better Auth]
    H --> R1[Properties Routes]
    H --> R2[Favorites Routes]
    H --> R3[Admin Routes]
    H --> S[Session/Admin Guards]

    A --> D[(Neon PostgreSQL)]
    R1 --> ORM[Drizzle ORM]
    R2 --> ORM
    R3 --> ORM
    S --> ORM
    ORM --> D

    A --> G[Google OAuth]
    A --> RS[Resend Email OTP]
    R3 --> UT[UploadThing]
    F --> GM[Google Maps Embed]
``` 

### 6.6 Architectural Notes
- The Next.js proxy keeps auth-related requests on the frontend origin, which simplifies cookie handling.
- The backend is stateless in runtime design, suitable for Cloudflare Workers.
- The database client and auth instance are cached per Worker isolate using `WeakMap`.
- The frontend keeps a seed property dataset in code as fallback initial data and for static property metadata generation.

---

## 7. Functional Requirements

The table below documents the main functional requirements identified from the source code.

| ID | Functional Requirement | Description | Implementation Status |
|---|---|---|---|
| FR-01 | Browse property listings | The system shall display rental properties with image, title, location, type, price, beds, baths, area, and rating. | Implemented |
| FR-02 | Search properties | The system shall allow users to search listings by location, city, neighborhood, address, title, or type text. | Implemented |
| FR-03 | Filter properties | The system shall allow users to filter listings by property type and monthly price range. | Implemented |
| FR-04 | Sort properties | The system shall allow users to sort listings by featured order, price ascending/descending, and rating. | Implemented |
| FR-05 | View property details | The system shall display a detailed page for a selected property including gallery, description, amenities, availability, and landlord contact details. | Implemented |
| FR-06 | Display property location on map | The system shall show a property location map and optionally a route from the user's current location. | Implemented |
| FR-07 | Save favorite properties | The system shall allow users to save and remove properties from a saved-homes list. | Implemented |
| FR-08 | Persist guest favorites | The system shall store guest favorites in browser local storage when the user is not signed in. | Implemented |
| FR-09 | Synchronize favorites after login | The system shall merge guest favorites into the authenticated account and load server-side favorites. | Implemented |
| FR-10 | Email OTP sign-in | The system shall send a one-time code to a user's email and allow sign-in after verification. | Implemented |
| FR-11 | Google sign-in | The system shall allow sign-in with Google when Google OAuth credentials are configured. | Implemented (configuration-dependent) |
| FR-12 | Session retrieval | The system shall provide the current session through `/api/session` and auth client session hooks. | Implemented |
| FR-13 | User account view | The system shall display signed-in user information and allow sign-out. | Implemented |
| FR-14 | Admin access control | The system shall restrict admin endpoints and admin dashboard operations to authorized admin users. | Implemented |
| FR-15 | Admin listing management | The system shall allow admins to list, create, update, and delete property records. | Implemented |
| FR-16 | Property image upload | The system shall allow admins to upload property images and store resulting URLs in listing data. | Implemented (configuration-dependent) |
| FR-17 | Health/configuration status | The system shall expose a health endpoint indicating service status and configured integrations. | Implemented |
| FR-18 | Rental request submission | The system shall submit rental requests to backend storage for admin follow-up. | Implemented |
| FR-19 | Admin rental request management | The system shall allow admins to view rental requests and update their status. | Implemented |
| FR-20 | Internal landlord messaging | The system shall provide in-app messaging between renter and landlord. | Not implemented |
| FR-21 | Payment processing | The system shall process deposits or rental payments. | Not implemented |

---

## 8. System Modules and Features

### 8.1 Public Landing and Marketing Module

#### Purpose
This module introduces Rentora, communicates its value proposition, and directs users to explore listings.

#### Main Features
- Hero section with primary call to action.
- Featured houses section.
- Why Choose Us section.
- Testimonials section.
- Call-to-action section.
- Shared header and footer.

#### User Interface
The home page (`app/(landingpage)/page.tsx`) composes `Hero`, `FeaturedHouses`, `WhyChooseUs`, `Testimonials`, and `CallToAction`. The `Categories` and `HowItWorks` components exist in the codebase but are commented out in the home page.

#### Workflow
1. User opens the home page.
2. The landing layout renders the header, content, footer, and saved-homes dialog.
3. The Rentora provider loads properties from `/api/properties`.
4. Featured/listing sections render property data.

#### Backend Processing
The module mainly consumes `GET /api/properties` through the shared provider.

#### Database Interaction
Property records are read from the `property` table.

#### Validation and Error Handling
If property loading fails, the provider logs the error and keeps existing seed data as fallback state.

#### Relationships
This module connects to the property catalog, property details pages, and saved-homes functionality.

### 8.2 Property Discovery Module

#### Purpose
This module allows users to browse and find suitable rental homes.

#### Main Features
- Text search by location/neighborhood/city/address/title/type.
- Filter by property type.
- Filter by monthly budget range.
- Sort by featured, price, or rating.
- Property cards with key listing information.

#### User Interface
`properties/page.tsx` displays the collection heading and renders `PropertyExplorer`. `PropertyExplorer` provides search controls, type chips, sort selection, active filter badges, and a results grid.

#### Workflow
1. User opens `/properties`.
2. The explorer reads properties from `RentoraProvider`.
3. User enters search criteria and/or selects filters.
4. The component computes matching results using `matchesFilters`.
5. Results are sorted and rendered as `PropertyCard` components.

#### Backend Processing
No dedicated search API is used; filtering is performed client-side on already loaded property data.

#### Database Interaction
Indirectly uses property data loaded from the `property` table.

#### Validation and Error Handling
The UI handles empty results by showing a "No homes match that search" state and a reset action.

#### Relationships
Links to property details pages and uses favorites state from the provider.

### 8.3 Property Details Module

#### Purpose
This module presents complete information about a selected property and supports user decision-making.

#### Main Features
- Image gallery with thumbnail navigation.
- Property specs (beds, baths, area, type).
- Description and tagline.
- Amenities list.
- Availability information.
- Landlord contact details.
- Save/unsave action.
- Rental request form (submits to backend and stores in database).
- Contact landlord action (UI-level mail/phone links).
- Location map and directions.

#### User Interface
The route `properties/[slug]/page.tsx` resolves a slug and renders `PropertyPageClient`. `PropertyDetails` renders the full page. `PropertyLocationMaps` renders the map and geolocation-based route controls.

#### Workflow
1. User opens `/properties/[slug]`.
2. Server route provides initial seed property (if slug matches seed data).
3. Client component fetches latest property data from `/api/properties/:id`.
4. User views gallery, amenities, and availability.
5. User may save the home, submit a rental request, or use contact/map links.
6. When a rental request is submitted, the frontend sends request data to `/api/requests`.

#### Backend Processing
`GET /api/properties/:id` fetches a property by ID. If not found, API returns 404. `POST /api/requests` validates the payload and creates a rental request record.

#### Database Interaction
Reads one row from `property` by `id`. Inserts one row into `rental_request` when a rental request is submitted.

#### Validation and Error Handling
- Property page shows loading skeleton while fetching.
- Missing property shows a not-found style message.
- Request form requires name, email, move-in date, and lease length.
- Backend validates required fields, email format, and property existence.
- Contact action remains a UI-level action (mailto/phone/local state), not an internal messaging record.

#### Relationships
Connected to favorites, property catalog, and external map/communication links.

### 8.4 Favorites and Saved Homes Module

#### Purpose
This module allows users to keep a shortlist of properties they are interested in.

#### Main Features
- Save/unsave from property cards and detail page.
- Saved homes count in header.
- Saved homes dialog (drawer).
- Local guest persistence.
- Server persistence for authenticated users.

#### User Interface
`RentoraProvider` manages state. The site header shows a saved count badge. `SavedPropertiesDialog` displays saved items and links to property details.

#### Workflow
1. User clicks the heart/save control.
2. `toggleSaved` updates local state immediately.
3. If guest, IDs are stored in `localStorage` under `rentora_saved_ids`.
4. If authenticated, API POST/DELETE is called.
5. On login, guest favorites are pushed to the server and then cleared from local storage.

#### Backend Processing
- `GET /api/favorites` returns saved IDs and property objects for the logged-in user.
- `POST /api/favorites` inserts a favorite record.
- `DELETE /api/favorites/:propertyId` removes a favorite record.

#### Database Interaction
Uses `favorite` table and joins `property` for favorite listing retrieval. A unique index on `(user_id, property_id)` prevents duplicate favorites.

#### Validation and Error Handling
- Unauthorized requests return 401.
- Missing `propertyId` returns 400.
- Unknown property returns 404.
- Frontend rolls back optimistic favorite toggle if API request fails.

#### Relationships
Connected to auth/session state, property catalog, header, cards, and account experience.

### 8.5 Authentication and Account Module

#### Purpose
This module manages user identity, sign-in, session access, and account viewing.

#### Main Features
- Email OTP sign-up/sign-in flow.
- Google OAuth sign-in.
- Session-aware redirects.
- Account page with user details.
- Sign-out.

#### User Interface
`AuthForm` provides email/name input, OTP send/verify flow, Google button, and error messages. `AccountView` displays user profile data, member since date, saved homes shortcut, admin link (if admin), and sign-out.

#### Workflow
1. User opens `/login` or `/signup`.
2. User enters email (and name for signup) and requests OTP.
3. Backend/Better Auth sends OTP via Resend.
4. User enters 6-digit code and verifies.
5. Session is created and user is redirected.
6. Account page loads session and displays account details.

#### Backend Processing
- Better Auth handles `/api/auth/*`.
- `createAuth` configures email OTP plugin, Google provider, Drizzle adapter, and trusted origins.
- `GET /api/session` returns the current session.

#### Database Interaction
Reads/writes `user`, `session`, `account`, and `verification` tables through Better Auth and Drizzle adapter.

#### Validation and Error Handling
- Frontend validates email format and OTP length.
- Frontend maps common OTP errors (`OTP_EXPIRED`, `INVALID_OTP`, `TOO_MANY_ATTEMPTS`).
- Backend throws clear error when `RESEND_API_KEY` is missing.
- Auth layout and account page handle loading states.

#### Relationships
Connected to favorites synchronization, admin authorization, and protected account access.

### 8.6 Admin Property Management Module

#### Purpose
This module enables authorized administrators to manage rental listings and review rental requests.

#### Main Features
- Admin access gate (checking, signed out, forbidden, ready, error).
- Property statistics (total, featured, available now).
- Create new listing.
- Edit existing listing.
- Delete listing.
- Upload listing images.
- Set cover image.
- Mark listing as featured.
- Manage amenities, availability, coordinates, and landlord fields.
- View rental requests submitted from property pages.
- Update rental request status (`pending`, `contacted`, `approved`, `closed`).

#### User Interface
`frontend/app/admin/page.tsx` is a client-side dashboard with a listing form, property table, and a rental requests table. It includes inputs for property details, image uploader, amenity toggles, request status controls, and action buttons.

#### Workflow
1. Admin opens `/admin`.
2. Page checks session and calls `/api/admin/status`.
3. If authorized, dashboard loads `/api/admin/properties` and `/api/admin/requests`.
4. Admin creates/edits/deletes listings or updates rental request statuses.
5. UI refreshes data and displays success/error feedback.

#### Backend Processing
- `GET /api/admin/status` verifies admin access.
- `GET /api/admin/properties` lists properties.
- `POST /api/admin/properties` validates and creates a property.
- `PATCH /api/admin/properties/:id` validates and updates a property.
- `DELETE /api/admin/properties/:id` deletes a property.
- `POST /api/admin/upload` validates and uploads an image to UploadThing.
- `GET /api/admin/requests` lists rental requests.
- `PATCH /api/admin/requests/:id` validates and updates a rental request status.

#### Database Interaction
Creates, reads, updates, and deletes rows in `property`. Reads and updates rows in `rental_request`. Favorite rows are removed automatically when a property is deleted due to `ON DELETE CASCADE` on `favorite.property_id`; rental requests are also removed by cascade when a related property is deleted.

#### Validation and Error Handling
- `requireAdmin` enforces authentication and admin role.
- `buildPropertyRecord` validates required fields and numeric values.
- Admin form validates required fields and coordinate formats.
- Rental request status updates accept only allowed status values.
- API returns 400 for invalid input, 401/403 for auth issues, 404 for missing records, 500 for upload misconfiguration.

#### Relationships
Connected to auth/session, property catalog, rental request workflow, image upload service, and public property pages.

### 8.7 Backend Platform and Integration Module

#### Purpose
This module provides API infrastructure, cross-origin access, configuration visibility, and external integrations.

#### Main Features
- CORS configuration for API routes.
- Health endpoint.
- Better Auth route mounting.
- Global 404 and error handlers.
- Environment-based configuration.

#### User Interface
No direct end-user UI; consumed by frontend and deployment operators.

#### Workflow
1. Request reaches Worker.
2. CORS headers are applied for allowed origins.
3. Route handler executes.
4. Response is returned as JSON.

#### Backend Processing
`allowedOrigins` parses trusted origins. `parseOrigins` normalizes values and removes duplicates. Errors are logged and returned as a 500 JSON response.

#### Database Interaction
Indirect through mounted routes.

#### Validation and Error Handling
Includes centralized not-found and error handlers. Health endpoint reports whether key integrations are configured.

#### Relationships
Supports all other modules.

---

## 9. Database Design

### 9.1 Database Technology
The project uses **PostgreSQL** as the relational database, accessed through **Neon serverless HTTP driver** and **Drizzle ORM**. The schema is defined in TypeScript under `backend/src/db/`.

### 9.2 Schema Organization
The schema is split into two parts:

- `auth-schema.ts`: Better Auth tables (`user`, `session`, `account`, `verification`) generated/maintained for authentication.
- `app-schema.ts`: application tables (`property`, `favorite`, `rental_request`).
- `schema.ts`: barrel export combining both schemas.

### 9.3 Tables and Purposes

#### 9.3.1 `user`
Stores application users.

| Field | Type | Description |
|---|---|---|
| id | text (PK) | Unique user identifier |
| name | text | User display name |
| email | text, unique, not null | User email address |
| email_verified | boolean, default false | Whether email is verified |
| image | text, nullable | Profile image URL |
| created_at | timestamp | Creation time |
| updated_at | timestamp | Last update time |
| role | text, nullable | User role (e.g., admin) |
| banned | boolean, nullable/default false | Ban flag |
| ban_reason | text, nullable | Reason for ban |
| ban_expires | timestamp, nullable | Ban expiration |

#### 9.3.2 `session`
Stores authenticated sessions.

| Field | Type | Description |
|---|---|---|
| id | text (PK) | Session ID |
| expires_at | timestamp | Session expiry |
| token | text, unique | Session token |
| created_at | timestamp | Creation time |
| updated_at | timestamp | Update time |
| ip_address | text, nullable | Client IP metadata |
| user_agent | text, nullable | Client user agent |
| user_id | text (FK) | References `user.id` |
| impersonated_by | text, nullable | Admin impersonation reference |

#### 9.3.3 `account`
Stores authentication provider accounts.

| Field | Type | Description |
|---|---|---|
| id | text (PK) | Account record ID |
| account_id | text | Provider account ID |
| provider_id | text | Provider name/id |
| user_id | text (FK) | References `user.id` |
| access_token | text, nullable | OAuth access token |
| refresh_token | text, nullable | OAuth refresh token |
| id_token | text, nullable | OAuth ID token |
| access_token_expires_at | timestamp, nullable | Access token expiry |
| refresh_token_expires_at | timestamp, nullable | Refresh token expiry |
| scope | text, nullable | OAuth scope |
| password | text, nullable | Password field (not used by current OTP/Google flow) |
| created_at | timestamp | Creation time |
| updated_at | timestamp | Update time |

#### 9.3.4 `verification`
Stores verification tokens/codes.

| Field | Type | Description |
|---|---|---|
| id | text (PK) | Verification record ID |
| identifier | text | Identifier (e.g., email) |
| value | text | Verification value/code |
| expires_at | timestamp | Expiry time |
| created_at | timestamp | Creation time |
| updated_at | timestamp | Update time |

#### 9.3.5 `property`
Stores rental listings.

| Field | Type | Description |
|---|---|---|
| id | text (PK) | Property slug/identifier |
| title | text | Listing title |
| type | text | Property type (`Apartment`, `Villa`, `House`) |
| tagline | text | Short marketing tagline |
| tag | text, nullable | Label such as "New listing" |
| featured | boolean | Featured flag |
| location | jsonb | Neighborhood, city, state, address, lat, lng |
| price | integer | Monthly rent |
| beds | integer | Bedroom count |
| baths | integer | Bathroom count |
| area | integer | Area in square meters |
| rating | double precision | Rating value |
| reviews | integer | Review count |
| year_built | integer | Build year |
| images | jsonb | Array of image URLs |
| description | jsonb | Array of description paragraphs |
| amenities | jsonb | Array of amenity strings |
| landlord | jsonb | Landlord contact/profile object |
| availability | jsonb | Availability status and lease info |
| created_at | timestamp | Creation time |
| updated_at | timestamp | Update time |

#### 9.3.6 `favorite`
Stores user-saved properties.

| Field | Type | Description |
|---|---|---|
| id | text (PK) | Favorite record ID |
| user_id | text (FK) | References `user.id` |
| property_id | text (FK) | References `property.id` |
| created_at | timestamp | Time saved |

#### 9.3.7 `rental_request`
Stores rental inquiries submitted from property detail pages.

| Field | Type | Description |
|---|---|---|
| id | text (PK) | Rental request ID |
| property_id | text (FK) | References `property.id` |
| property_title | text | Property title snapshot at request time |
| user_id | text (FK, nullable) | References `user.id` when requester is signed in |
| name | text | Requester full name |
| email | text | Requester email |
| phone | text, nullable | Requester phone number |
| move_in_date | text | Requested move-in date |
| lease_length | text | Requested lease duration |
| monthly_rent | integer | Rent amount at request time |
| status | text | Request status (`pending`, `contacted`, `approved`, `closed`) |
| note | text, nullable | Optional note |
| created_at | timestamp | Request creation time |
| updated_at | timestamp | Last update time |

### 9.4 Relationships and Integrity
- One `user` can have many `session` records.
- One `user` can have many `account` records.
- One `user` can have many `favorite` records.
- One `user` can have many `rental_request` records (optional, when signed in).
- One `property` can have many `favorite` records.
- One `property` can have many `rental_request` records.
- `favorite` acts as a link table between `user` and `property`.

Integrity mechanisms observed in code:

- Primary keys on all tables.
- Unique constraints on `user.email`, `session.token`, and (`favorite.user_id`, `favorite.property_id`).
- Foreign keys from `session.user_id`, `account.user_id`, `favorite.user_id` to `user.id` with cascade delete.
- Foreign key from `favorite.property_id` to `property.id` with cascade delete.
- Foreign key from `rental_request.property_id` to `property.id` with cascade delete.
- Foreign key from `rental_request.user_id` to `user.id` with set null on delete.
- Not-null constraints on core fields.
- Indexes on auth lookup fields, favorite/property timestamps, and rental request lookup timestamps.

### 9.5 Migration Observation
The `drizzle/0000_bright_snowbird.sql` migration creates auth tables (`user`, `session`, `account`, `verification`) and related indexes/foreign keys. The `drizzle/0001_rental_requests.sql` migration creates the `rental_request` table and its indexes/foreign keys. The application tables `property` and `favorite` are defined in `app-schema.ts` but are not present in the SQL migration files. The backend also provides `db:push` and the seed script inserts properties. Therefore, depending on database state, `drizzle-kit push` may still be used to synchronize the full schema.

### 9.6 Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ SESSION : has
    USER ||--o{ ACCOUNT : has
    USER ||--o{ FAVORITE : saves
    USER ||--o{ RENTAL_REQUEST : submits
    PROPERTY ||--o{ FAVORITE : is_saved_in
    PROPERTY ||--o{ RENTAL_REQUEST : receives

    USER {
        text id PK
        text name
        text email UK
        boolean email_verified
        text image
        timestamp created_at
        timestamp updated_at
        text role
        boolean banned
        text ban_reason
        timestamp ban_expires
    }

    SESSION {
        text id PK
        timestamp expires_at
        text token UK
        text ip_address
        text user_agent
        text user_id FK
        text impersonated_by
        timestamp created_at
        timestamp updated_at
    }

    ACCOUNT {
        text id PK
        text account_id
        text provider_id
        text user_id FK
        text access_token
        text refresh_token
        text id_token
        timestamp access_token_expires_at
        timestamp refresh_token_expires_at
        text scope
        text password
        timestamp created_at
        timestamp updated_at
    }

    VERIFICATION {
        text id PK
        text identifier
        text value
        timestamp expires_at
        timestamp created_at
        timestamp updated_at
    }

    PROPERTY {
        text id PK
        text title
        text type
        text tagline
        text tag
        boolean featured
        jsonb location
        integer price
        integer beds
        integer baths
        integer area
        double rating
        integer reviews
        integer year_built
        jsonb images
        jsonb description
        jsonb amenities
        jsonb landlord
        jsonb availability
        timestamp created_at
        timestamp updated_at
    }

    FAVORITE {
        text id PK
        text user_id FK
        text property_id FK
        timestamp created_at
    }

    RENTAL_REQUEST {
        text id PK
        text property_id FK
        text property_title
        text user_id FK
        text name
        text email
        text phone
        text move_in_date
        text lease_length
        integer monthly_rent
        text status
        text note
        timestamp created_at
        timestamp updated_at
    }
```

---

## 10. Main System Workflows

### 10.1 Workflow: Browse and Filter Properties

#### Explanation
1. **Start:** A user opens the home page or properties page.
2. **User action:** The user enters a location, selects property type, selects budget, or changes sort.
3. **Frontend processing:** `RentoraProvider` loads properties from `/api/properties`. `PropertyExplorer` applies `matchesFilters` and sorts the result.
4. **Backend processing:** `GET /api/properties` queries all properties ordered by featured and creation date.
5. **Database operation:** Drizzle selects rows from `property`.
6. **Result:** Matching properties are displayed as cards; empty state is shown when no results match.

```mermaid
flowchart TD
    A[User opens Properties page] --> B[RentoraProvider fetches /api/properties]
    B --> C[Hono property route handles GET]
    C --> D[Drizzle selects property rows]
    D --> E[API returns property JSON]
    E --> F[PropertyExplorer applies filters and sort]
    F --> G{Matches found?}
    G -->|Yes| H[Render property cards]
    G -->|No| I[Render empty-state message]
```

### 10.2 Workflow: View Property Details

#### Explanation
1. **Start:** User clicks a property card.
2. **User action:** Browser navigates to `/properties/[slug]`.
3. **Frontend processing:** Next.js renders the route and passes `slug` and optional seed property to `PropertyPageClient`; client fetches latest data.
4. **Backend processing:** `GET /api/properties/:id` looks up the property.
5. **Database operation:** Drizzle selects one property by ID.
6. **Result:** Property details are rendered, or a missing-property message is shown.

```mermaid
flowchart TD
    A[User selects a property] --> B[Next.js property route loads]
    B --> C[PropertyPageClient requests /api/properties/:id]
    C --> D[Hono route queries property by id]
    D --> E{Property exists?}
    E -->|Yes| F[Return property JSON]
    F --> G[Render gallery, details, map, landlord info]
    E -->|No| H[Return 404]
    H --> I[Render not found message]
```

### 10.3 Workflow: Save a Favorite Property

#### Explanation
1. **Start:** User clicks the heart icon.
2. **User action:** Toggle save/unsave.
3. **Frontend processing:** `RentoraProvider` optimistically updates `savedIds`. Guest users are stored in localStorage; signed-in users call favorites API.
4. **Backend processing:** Favorites routes authenticate the session, validate property ID, and insert/delete favorite records.
5. **Database operation:** Insert into `favorite` or delete matching `favorite` row.
6. **Result:** Saved homes dialog and badges reflect the new state.

```mermaid
flowchart TD
    A[User clicks Save/Heart] --> B[RentoraProvider updates local savedIds]
    B --> C{User signed in?}
    C -->|No| D[Write IDs to localStorage]
    C -->|Yes| E{Already saved?}
    E -->|No| F[POST /api/favorites]
    E -->|Yes| G[DELETE /api/favorites/:propertyId]
    F --> H[DB insert favorite]
    G --> I[DB delete favorite]
    D --> J[UI shows saved state]
    H --> J
    I --> J
```

### 10.4 Workflow: Email OTP Authentication

#### Explanation
1. **Start:** User opens login or signup page.
2. **User action:** User enters email (and name for signup) and requests code.
3. **Frontend processing:** `AuthForm` validates input and calls `authClient.emailOtp.sendVerificationOtp`.
4. **Backend processing:** Better Auth email OTP plugin generates/verifies OTP; `sendOtpEmail` sends the code through Resend.
5. **Database operation:** Better Auth stores verification/session/user data in auth tables.
6. **Result:** User verifies OTP, session is created, and user is redirected to account/next page.

```mermaid
sequenceDiagram
    participant U as User
    participant FE as Next.js AuthForm
    participant API as Hono/Better Auth
    participant RS as Resend
    participant DB as Neon PostgreSQL

    U->>FE: Enter email and request code
    FE->>API: POST /api/auth/email-otp/send-verification-otp
    API->>DB: Create/store verification record
    API->>RS: Send OTP email
    RS-->>U: Email with 6-digit code
    U->>FE: Enter OTP
    FE->>API: POST /api/auth/sign-in/email-otp
    API->>DB: Validate OTP and create session
    API-->>FE: Session/auth response
    FE-->>U: Redirect to account page
```

### 10.5 Workflow: Admin Creates or Updates a Listing

#### Explanation
1. **Start:** Admin opens `/admin`.
2. **User action:** Admin fills listing form and submits; optionally uploads images.
3. **Frontend processing:** Admin page checks admin status, validates required fields/coordinates, uploads images, then sends create/update request.
4. **Backend processing:** `requireAdmin` authorizes request; `buildPropertyRecord` normalizes and validates payload; route inserts or updates property.
5. **Database operation:** Insert/update `property` row; return saved row.
6. **Result:** Dashboard refreshes list and public site can display updated listing data.

```mermaid
flowchart TD
    A[Admin opens /admin] --> B[GET /api/admin/status]
    B --> C{Authorized admin?}
    C -->|No| D[Show sign-in or forbidden state]
    C -->|Yes| E[Load properties]
    E --> F[Admin submits form]
    F --> G[Optional image upload to /api/admin/upload]
    G --> H[POST or PATCH /api/admin/properties]
    H --> I[requireAdmin + buildPropertyRecord]
    I --> J[Drizzle insert/update property]
    J --> K[Return saved property]
    K --> L[Dashboard refreshes and shows notice]
```

### 10.6 Workflow: Submit a Rental Request

#### Explanation
1. **Start:** User opens a property detail page.
2. **User action:** User fills name, email, phone (optional), move-in date, and lease length, then submits the request form.
3. **Frontend processing:** `PropertyDetails` validates required fields in the browser and calls `POST /api/requests`.
4. **Backend processing:** The requests route validates input, confirms the property exists, and creates a rental request record.
5. **Database operation:** Drizzle inserts a row into `rental_request` with `pending` status.
6. **Result:** The UI shows a confirmation with a request reference, and the request becomes visible in the admin dashboard.

```mermaid
flowchart TD
    A[User opens property detail page] --> B[User fills rental request form]
    B --> C[Frontend POST /api/requests]
    C --> D[Backend validates request and property]
    D --> E{Valid?}
    E -->|No| F[Return 400/404 error]
    E -->|Yes| G[Insert rental_request row]
    G --> H[Return created request]
    H --> I[UI shows confirmation]
    H --> J[Admin can view request]
```

### 10.7 Workflow: Admin Reviews Rental Requests

#### Explanation
1. **Start:** Admin opens `/admin`.
2. **User action:** Admin reviews the Rental requests table and changes a status.
3. **Frontend processing:** Admin page loads requests and sends `PATCH /api/admin/requests/:id` when status changes.
4. **Backend processing:** `requireAdmin` authorizes the action and the route validates the status value.
5. **Database operation:** Drizzle updates the `rental_request` row and returns the updated record.
6. **Result:** The dashboard shows the updated status for follow-up tracking.

```mermaid
flowchart TD
    A[Admin opens dashboard] --> B[GET /api/admin/requests]
    B --> C[Render requests table]
    C --> D[Admin changes status]
    D --> E[PATCH /api/admin/requests/:id]
    E --> F[requireAdmin + validate status]
    F --> G[Update rental_request row]
    G --> H[Return updated request]
    H --> I[Dashboard updates status]
```

---

## 11. Non-Functional Requirements

### 11.1 Security
**Meaning:** The system should protect access, data, and administrative operations.

**How Rentora addresses it:**
- Uses Better Auth for session-based authentication.
- Uses email OTP and optional Google OAuth instead of local password storage in the custom app code.
- Protects admin routes with `requireAdmin`.
- Uses CORS allowlist based on configured origins.
- Uses parameterized Drizzle ORM queries rather than raw SQL string concatenation.
- Avoids exposing secrets in source code; `.env.example` files contain variable names only.

**Status/limitations:** Partially strong. The code includes role checks and session checks, but there is no evidence of automated security testing, rate-limit customization beyond Better Auth defaults/config, CSRF-specific documentation, or production secret auditing.

### 11.2 Performance
**Meaning:** The system should respond efficiently to common user actions.

**How Rentora addresses it:**
- Uses stateless Neon HTTP driver suitable for serverless requests.
- Caches auth and DB instances per Worker isolate.
- Uses Next.js image optimization and static params for seed property detail pages.
- Loads properties once in provider and filters client-side for small datasets.

**Status/limitations:** Adequate for a small catalog. Client-side filtering may become less efficient as property count grows; pagination is not implemented.

### 11.3 Usability
**Meaning:** The system should be easy to understand and use.

**How Rentora addresses it:**
- Clear navigation, property cards, and detail pages.
- Search/filter controls with visible active filters.
- Loading skeletons and empty states.
- Clear auth flow with OTP instructions and error messages.
- Responsive layouts and mobile menu.

**Status/limitations:** Good for core flows. Rental requests are saved and visible to admins, but contact-landlord is still a mail/phone/local UI action (not in-app messaging) and there is no payment/booking completion flow.

### 11.4 Reliability
**Meaning:** The system should behave consistently and handle errors gracefully.

**How Rentora addresses it:**
- API error handling with JSON responses.
- Frontend `ApiError` wrapper.
- Optimistic favorite toggle rollback on failure.
- Property page handles missing listings.

**Status/limitations:** Basic reliability measures exist, but there is no evidence of automated tests, monitoring dashboards beyond observability setting, or retry strategies.

### 11.5 Maintainability
**Meaning:** The code should be organized and easy to modify.

**How Rentora addresses it:**
- Separation of frontend and backend.
- Backend split into routes, lib, and db modules.
- Shared property type shapes.
- Reusable UI components.

**Status/limitations:** Moderate. Some files are large (notably admin page), and seed data is duplicated conceptually between frontend seed and DB seed workflow.

### 11.6 Scalability
**Meaning:** The system should support growth in users or data.

**How Rentora addresses it:**
- Serverless backend deployment model.
- PostgreSQL relational storage.
- Stateless API design.

**Status/limitations:** Limited by current design choices such as loading all properties at once, no pagination/caching layer, and image/map external service dependence.

### 11.7 Availability
**Meaning:** The system should remain accessible when deployed correctly.

**How Rentora addresses it:**
- Cloudflare Worker deployment target.
- Health endpoint for basic configuration/status checks.
- External managed services (Neon, Resend, UploadThing, Google).

**Status/limitations:** Availability depends on external service configuration and network availability. No fallback queue for emails/uploads is implemented.

### 11.8 Data Integrity
**Meaning:** Stored data should remain accurate and consistent.

**How Rentora addresses it:**
- Database constraints, foreign keys, unique indexes.
- Backend payload normalization/validation in `buildPropertyRecord`.
- Unique favorite pair prevents duplicates.

**Status/limitations:** Good baseline. Some fields (e.g., rating/reviews/yearBuilt defaults) are set by admin payload logic and not constrained by business rules beyond basic types.

### 11.9 Accessibility
**Meaning:** The interface should be usable by a wide range of users.

**How Rentora addresses it:**
- Semantic labels, `aria-label` attributes, breadcrumb nav labels, alert roles, and dialog usage.
- Keyboard-focusable controls and visible text labels in many forms.

**Status/limitations:** Partial. A full accessibility audit was not evidenced, and some visual/icon-only controls may need further testing.

---

## 12. Testing and Acceptance Criteria

### 12.1 Testing Approach
No automated test scripts were found in `frontend/package.json` or `backend/package.json`. The repository also does not contain visible test files for unit/integration/end-to-end testing in the application source. Therefore, the assessment below is based on static code inspection and expected behavior from implementation.

**Important note:** No tests were executed during this analysis. The table distinguishes implementation evidence from actual test execution.

### 12.2 Acceptance Criteria and Test Scenarios

| Test ID | Test Scenario | Expected Result | Actual Implementation Status |
|---|---|---|---|
| TC-01 | Load properties list | `GET /api/properties` returns property array ordered by featured/created date. | Implemented in code; not executed |
| TC-02 | View existing property detail | `GET /api/properties/:id` returns property details for valid ID. | Implemented in code; not executed |
| TC-03 | View missing property detail | `GET /api/properties/:id` returns 404 and UI shows not-found message. | Implemented in code; not executed |
| TC-04 | Search by location text | Explorer filters properties by title/location/address/type containing query. | Implemented in code; not executed |
| TC-05 | Filter by type and price | Explorer shows only properties matching selected type and price range. | Implemented in code; not executed |
| TC-06 | Save property as guest | Favorite ID is stored in localStorage and appears in saved dialog. | Implemented in code; not executed |
| TC-07 | Save property while signed in | `POST /api/favorites` stores favorite for current user. | Implemented in code; not executed |
| TC-08 | Prevent duplicate favorite | Inserting same user/property favorite does not create duplicate record. | Implemented by unique index + `onConflictDoNothing`; not executed |
| TC-09 | Favorites unauthorized access | Favorites endpoints return 401 when no session exists. | Implemented in code; not executed |
| TC-10 | Send OTP with invalid email | Frontend shows email validation error; no OTP request sent. | Implemented in code; not executed |
| TC-11 | Verify OTP with wrong/expired code | User receives understandable error message. | Implemented in code; not executed |
| TC-12 | Sign in with Google | User is redirected to Google flow and returned to callback URL. | Implemented in code; configuration-dependent; not executed |
| TC-13 | Access account while signed out | Account page redirects to login with next parameter. | Implemented in code; not executed |
| TC-14 | Admin status for non-admin user | `/api/admin/status` returns authenticated/forbidden state; UI shows no-admin access. | Implemented in code; not executed |
| TC-15 | Admin creates valid property | `POST /api/admin/properties` stores property and returns 201. | Implemented in code; not executed |
| TC-16 | Admin create invalid property | Missing title/price/beds/baths/area returns 400 with validation message. | Implemented in code; not executed |
| TC-17 | Admin update property | `PATCH /api/admin/properties/:id` updates existing listing. | Implemented in code; not executed |
| TC-18 | Admin delete property | `DELETE /api/admin/properties/:id` removes listing and cascades favorites. | Implemented in code; cascade supported by schema; not executed |
| TC-19 | Upload non-image file | Upload endpoint rejects file with 400 error. | Implemented in code; not executed |
| TC-20 | Upload image without UploadThing token | Upload endpoint returns 500 configuration error. | Implemented in code; not executed |
| TC-21 | Rental request submission | `POST /api/requests` stores a rental request and the property page shows confirmation. | Implemented in code; not executed |
| TC-22 | Admin views rental requests | `/api/admin/requests` returns stored requests for authorized admins. | Implemented in code; not executed |
| TC-23 | Admin updates rental request status | `PATCH /api/admin/requests/:id` updates request status when admin selects a new value. | Implemented in code; not executed |
| TC-24 | Contact landlord internal message | Message is stored/sent through platform backend. | Not implemented (mailto/phone/local state only) |

---

## 13. Challenges and Limitations

The following challenges and limitations were identified from code inspection:

1. **Booking is request-based, not transactional:** Rental requests are stored in the database and managed by admins, but there is no payment, deposit, contract, or final booking confirmation transaction.
2. **No internal messaging workflow:** The "Contact landlord" action only sets local state and the page exposes phone/email links; there is no persisted messaging feature.
3. **Migration history is partial:** SQL migrations cover auth tables and `rental_request`, while the Drizzle schema also defines `property` and `favorite`. Depending on database state, `drizzle-kit push` may still be needed to fully synchronize the schema.
4. **Seed data coupling:** The backend seed script imports data from `../../frontend/lib/properties`, coupling backend seeding to frontend source files.
5. **Client-side filtering scalability:** Property filtering and sorting are performed in the browser after loading all properties. This is fine for small datasets but may not scale well.
6. **No automated tests:** There are no configured test scripts or test suites in the inspected package manifests.
7. **External service dependency:** OTP email, Google sign-in, and image uploads depend on correctly configured third-party credentials.
8. **Admin bootstrap behavior:** The first-admin bootstrap/promote logic is convenient but should be carefully controlled in production environments.
9. **Limited observability details:** Observability is enabled in Wrangler config, but there is no custom monitoring or audit logging beyond console errors.
10. **Some UI content appears static/placeholder:** Testimonials, counts, and some marketing claims are hard-coded content and not driven by database records.

---

## 14. Future Recommendations

### 14.1 Security Improvements
- Add automated tests for authorization rules (admin-only routes, favorites ownership).
- Add audit logging for admin create/update/delete actions.
- Review first-admin bootstrap rules for production deployments.
- Add stricter rate limiting and monitoring for auth and upload endpoints.

### 14.2 Feature Improvements
- Extend rental requests into a full booking flow with payments, contracts, and availability calendar updates.
- Add in-app messaging or inquiry records.
- Add review and rating submission workflows.
- Add pagination, advanced filters, and map-based search.
- Add user profile editing and rental request history.

### 14.3 Performance Improvements
- Add server-side filtering/pagination for large property catalogs.
- Add caching strategies for public property listings.
- Optimize image sizes and use responsive media management policies.

### 14.4 User Experience Improvements
- Connect "Contact landlord" to a real in-app messaging workflow.
- Add confirmation emails for rental requests and status updates.
- Add accessibility audit and keyboard/screen-reader testing.
- Make marketing metrics and testimonials data-driven where appropriate.

### 14.5 Database Improvements
- Add complete migrations for `property` and `favorite` tables.
- Consider normalizing landlord/location/availability into separate tables if complex querying is needed.
- Add constraints/enums for status fields where appropriate.
- Add audit timestamps or soft-delete fields for admin-managed listings.

### 14.6 Deployment and Maintenance Improvements
- Add CI checks for linting, typechecking, and tests.
- Add environment validation at startup.
- Document production deployment for both frontend and Worker backend.
- Add backup and restore procedures for the PostgreSQL database.

---

## 15. Conclusion

Rentora is a full-stack rental property web application that addresses the problem of fragmented and unreliable rental discovery by providing a structured, visually clear, and database-backed property platform. The project combines a Next.js frontend with a Hono/Cloudflare Worker backend, Neon PostgreSQL storage, Drizzle ORM, Better Auth authentication, Resend email OTP delivery, Google OAuth support, and UploadThing image uploads.

The implemented system successfully supports property browsing, search and filtering, detailed property presentation, favorites management, passwordless authentication, account access, admin property CRUD operations, and database-backed rental request submission/management. Its architecture separates concerns between user interface, API/business logic, and persistent data storage. The database design covers both authentication and application entities, with relationships linking users to sessions, accounts, saved properties, and rental requests.

Some features remain limited, especially payment/transaction completion, internal messaging, complete migration history for all application tables, and automated testing. Overall, Rentora demonstrates a solid academic and practical software engineering project with a clear real-world purpose, modern architecture, and meaningful opportunities for future enhancement.

---

## 16. References

The following official documentation sources are relevant to the technologies actually used in this project:

1. Next.js Documentation — https://nextjs.org/docs
2. React Documentation — https://react.dev/
3. TypeScript Documentation — https://www.typescriptlang.org/docs/
4. Tailwind CSS Documentation — https://tailwindcss.com/docs
5. Hono Documentation — https://hono.dev/docs/
6. Cloudflare Workers Documentation — https://developers.cloudflare.com/workers/
7. Wrangler Documentation — https://developers.cloudflare.com/workers/wrangler/
8. Drizzle ORM Documentation — https://orm.drizzle.team/docs/overview
9. Drizzle Kit Documentation — https://orm.drizzle.team/docs/kit-overview
10. Neon Documentation — https://neon.tech/docs
11. Better Auth Documentation — https://www.better-auth.com/docs
12. Resend Documentation — https://resend.com/docs
13. UploadThing Documentation — https://docs.uploadthing.com/
14. Lucide Documentation — https://lucide.dev/guide/
15. Base UI Documentation — https://base-ui.com/react/overview/quick-start
16. Motion Documentation — https://motion.dev/docs/react-quick-start
17. Google Maps Embed API Documentation — https://developers.google.com/maps/documentation/embed/get-started
18. MDN Web Docs (Geolocation API) — https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API
