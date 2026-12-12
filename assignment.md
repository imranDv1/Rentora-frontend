# Rentora Rental Property Platform
## Comprehensive Academic Project Report

---

## 1. Introduction

### 1.1 Project Overview
Rentora is a full-stack web-based rental property platform designed to help people discover, evaluate, and manage rental homes through a curated digital experience. The project combines a public-facing property browsing website with authenticated renter and landlord features and an administrator dashboard for listing review and management. The system is implemented as a single modern Next.js application that serves both the user interface (App Router pages) and the backend API (route handlers under `app/api`) from the same codebase.

The application presents rental listings such as houses, villas, and apartments with rich information including price, location, images, amenities, availability, landlord details, and map-based location context. Visitors can browse the collection, filter properties, open detailed property pages, and save homes of interest. Registered users can authenticate using a one-time email code or Google sign-in, maintain a public profile (photo, bio, phone, location), and keep saved homes synchronized with their account. Renters can submit rental requests and receive in-app and email notifications when the landlord changes a request's status. Users can securely switch their own account to the landlord role, submit homes for admin review, manage their own listings, and handle rental requests privately in a landlord dashboard. Administrators review landlord submissions (accept to publish or remove to reject), manage published listings, and see only aggregate rental-request counts. Property images are uploaded through a file upload service.

### 1.2 Reason for Development
Finding a trustworthy rental home often involves fragmented information, unclear pricing, poor listing quality, and inefficient communication. The Rentora project was developed to address these issues by providing a centralized platform where rental properties can be presented in a structured, verified, and user-friendly manner. The project also demonstrates how modern web technologies can be used to build a secure, maintainable, and scalable rental listing system.

### 1.3 Importance of the Project
The project is important for both practical and academic reasons. Practically, it provides a digital solution for presenting rental properties and managing listing data. Academically, it demonstrates the implementation of a complete software system that includes frontend user interfaces, backend APIs, authentication, database persistence, role-based access control, third-party service integration, and administrative content management.

### 1.4 Intended Users
The system serves three main categories of users:

- **Visitors (guests):** Unauthenticated users who browse listings, search and filter properties, and view property details.
- **Registered users (renters):** Authenticated users who sign in to manage their account and profile, persist saved homes across sessions, submit rental requests, and receive notifications about request status changes.
- **Landlords:** Authenticated users who switch their account to the landlord role, maintain a public landlord profile, submit homes for admin review, and privately manage rental requests for their own properties.
- **Administrators:** Authorized users who manage published property listings through a protected admin dashboard, review landlord submissions, and see aggregate request counts.

### 1.5 Overall Purpose
The overall purpose of Rentora is to provide a calm, transparent, and reliable rental-home discovery and management platform. It aims to simplify property exploration for renters, give landlords a private workflow for submitting homes and handling requests, and give administrators a review process that keeps the public catalog trustworthy while exposing only aggregate request counts.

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
Renters face the challenge of quickly identifying homes that match their needs and budget. They also need a clear way to inspect property details, request a home, and hear back when the landlord responds. Landlords face the challenge of publishing homes through a trusted review process and handling requests privately. Administrators face the challenge of keeping listing data accurate, uploading images, and controlling access to management operations.

### 2.4 Why a Software Solution Is Useful
A software solution is useful because it centralizes property data, standardizes how listings are presented, and provides interactive tools for search, filtering, authentication, and administration. Rentora addresses these needs by offering a structured property catalog, a responsive user interface, secure authentication, database-backed persistence, and an admin workflow for listing management.

---

## 3. Project Objectives

### 3.1 General Objective
The general objective of the Rentora project is to design and implement a web-based rental property platform that enables users to browse and evaluate rental listings, landlords to submit homes and handle their own rental requests, and administrators to securely review submissions and manage published property data.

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
| 8 | To provide a protected admin dashboard for creating, updating, and deleting property listings, and for reviewing landlord submissions. | Achieved |
| 9 | To support property image uploads through an external file upload service. | Implemented in code; requires valid UploadThing configuration |
| 10 | To store users, sessions, accounts, verifications, properties, favorites, rental requests, and notifications in a relational PostgreSQL database. | Achieved in schema and application code |
| 11 | To provide a rental request workflow owned by the landlord of the property, with in-app and email notifications to the landlord on new requests and to the renter on status changes. | Achieved |
| 12 | To provide direct messaging between renters and landlords through the system. | Not implemented (mailto/phone links and local UI feedback only) |
| 13 | To let users create and edit a public profile (photo, bio, phone, location) and view public landlord profiles with their published homes. | Achieved |
| 14 | To provide a landlord dashboard for submitting homes for review (including empty/unfurnished homes with no amenities) and managing only their own listings and requests. | Achieved |
| 15 | To allow administrators to accept or remove landlord submissions after viewing full details, while pending homes stay off the public site and admin sees only request counts. | Achieved |
| 16 | To provide in-app notifications (with unread badge) plus notification emails for submission decisions, new requests, and request status changes. | Achieved (email delivery requires Resend configuration) |
| 17 | To let a signed-in renter securely switch their own account role from user to landlord (footer/account/dashboard entry points), without ever demoting an admin. | Achieved |

---

## 4. Project Scope

### 4.1 What the Application Covers
Rentora covers the core functionality of a rental listing platform. It includes:

- A landing page introducing the platform and featured homes.
- A property collection page with search, filters, and sorting.
- Dynamic property detail pages.
- Guest and authenticated favorite-home management.
- Passwordless authentication (email OTP) and Google social sign-in.
- An account page for signed-in users, plus a profile editor (photo, bio, phone, location) and public landlord profile pages (`/landlords/[id]`) listing their published homes.
- A landlord dashboard (`/landlord`) for submitting homes for review, editing/withdrawing pending homes, and handling rental requests for the landlord's own properties only.
- An admin dashboard (`/admin`) for listing management, reviewing landlord submissions (view details, accept/remove), and aggregate rental-request counts.
- A notifications page and header bell for submission decisions, new rental requests, and request status changes (in-app, plus email when configured).
- A secure "Become a Landlord" role switch (footer, account page, and landlord dashboard) available only to the signed-in account owner.
- Backend API endpoints implemented as Next.js route handlers for properties, favorites, requests, landlord operations, admin operations, profile, notifications, session access, and authentication.
- PostgreSQL data models for authentication and application data.

### 4.2 Target Users
The application is intended for:

- People looking for rental homes.
- Renters submitting rental requests and tracking their status via notifications.
- Landlords submitting homes for review and managing requests on their own properties.
- Property administrators or platform operators managing published listings and reviewing submissions.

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
- View account information, edit a public profile (photo, bio, phone, location), and sign out.
- Switch the signed-in account from renter (`user`) to landlord via the secure role endpoint.
- Submit a home (including an empty/unfurnished home with no amenities) for admin review; edit or withdraw it while pending.
- View public landlord profiles and their published homes.
- Access admin status and admin property management.
- Review landlord submissions: view full details, accept to publish, or remove to reject.
- Submit rental requests; landlords view/update status on their own requests; renters are notified of status changes.
- Create, edit, and delete properties (admin); upload property images.

### 4.4 Technical Boundaries
The current implementation has the following technical boundaries:

- The application is a single Next.js application: the App Router serves pages and API route handlers (`app/api/**`) in the same deployment, so API calls are same-origin.
- Data persistence uses Neon PostgreSQL through Drizzle ORM.
- Authentication is handled by Better Auth (configured in `lib/auth.ts`).
- Email delivery (OTP codes and notification emails) depends on Resend.
- Image uploads depend on UploadThing.
- The property detail map uses Google Maps embed URLs.

### 4.5 Features Outside Current Implementation
The following features are not fully implemented as backend business processes:

- Payment collection and final rental transaction processing.
- In-app landlord-renter messaging/chat.
- Lease agreement generation.
- Real-time push notifications (notifications are stored in the database and loaded in-app on navigation; notification emails are sent when Resend is configured).
- Automated availability calendar management.
- Review submission workflow (ratings/reviews are stored/displayed as listing data).

### 4.6 Current Limitations
- The "Contact landlord" action sets local UI state and the page provides phone/email links; there is no internal messaging system. Rental requests themselves are stored, landlord-managed, and notification-backed.
- Payment is not collected online; the rental request workflow stores inquiries for landlord follow-up but does not complete a financial transaction.
- The schema is kept in sync with `drizzle-kit push` (auth tables, `property`, `favorite`, `rental_request`, and `notification`); landlord ownership on a property is stored in the denormalized `landlord` JSON (`userId`/`email`) and matched on both values.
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
| Backend Framework | Next.js Route Handlers (`app/api/**`) | Handles HTTP routing, authorization, validation, and API responses in the same Next.js app |
| Runtime/Deployment | Next.js server runtime (Node/serverless) | Serves pages and API routes from one deployment |
| Database | PostgreSQL (Neon serverless) | Stores users, auth data, properties, and favorites |
| ORM | Drizzle ORM + Drizzle Kit | Defines schema, queries database, and manages schema tooling |
| Authentication | Better Auth | Manages sessions, email OTP, Google OAuth, and admin plugin |
| Email Service | Resend | Sends one-time verification codes and notification emails |
| File Upload | UploadThing | Handles admin, landlord, and profile image uploads |
| Package Manager | Bun (packageManager: bun@1.4.3; lockfiles present) | Installs dependencies and runs scripts |
| Linting | ESLint 9 + eslint-config-next | Provides lint rules for frontend code |
| Development Tools | Drizzle Kit, TypeScript compiler | Supports local dev, deployment, schema generation, and type checking |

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

#### 5.3.1 Next.js Route Handlers
Server logic lives in Next.js route handlers under `app/api/`. Public routes serve properties; authenticated routes serve favorites, profile, notifications, and rental requests; landlord routes (`/api/landlord/**`) act only on the signed-in landlord's own listings and requests; admin routes (`/api/admin/**`) are restricted with `requireAdmin`. Shared server helpers live in `lib/` — notably `lib/session.ts` (session and role guards), `lib/property-payload.ts` (property payload validation/normalization), and `lib/notify.ts` (in-app notification creation plus Resend email delivery).

#### 5.3.3 Drizzle ORM and Drizzle Kit
Drizzle ORM defines the PostgreSQL schema and performs typed queries. Drizzle Kit (`drizzle.config.ts` in the frontend root) is used for schema generation/push workflows. The schema is split into auth schema and app schema and combined in `lib/db/schema.ts`.

#### 5.3.4 Neon Serverless PostgreSQL
The database driver is `@neondatabase/serverless` using the Neon HTTP client, accessed through the shared Drizzle client in `lib/db/index.ts`.

### 5.4 Authentication and Security Technologies

#### 5.4.1 Better Auth
Better Auth is configured in `lib/auth.ts`. It uses the Drizzle adapter with the PostgreSQL schema, supports email OTP sign-in, supports Google social sign-in when credentials are configured, includes the admin plugin, and declares the profile fields (`bio`, `phone`, `location`) as additional user fields so they are returned with the session.

#### 5.4.2 Resend
Resend is used to send styled OTP emails for sign-in verification and notification emails (submission decisions, new rental requests, and request status changes) through `lib/notify.ts`. The system checks for `RESEND_API_KEY` and skips email delivery with a warning if email is not configured, while in-app notifications are still stored.

#### 5.4.3 Google OAuth
Google OAuth is conditionally enabled when `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are present. The frontend triggers social sign-in through `authClient.signIn.social`.

### 5.5 External Services and Tools

#### 5.5.1 UploadThing
UploadThing is used by the upload endpoints (`POST /api/admin/upload`, `POST /api/landlord/upload`, and `POST /api/profile/upload`) to store property and profile images. Uploaded files are validated as images and uploaded through `UTApi`.

#### 5.5.2 Google Maps Embed
The property details page includes a Google Maps iframe embed. It can show the property location or a route from the user's current location to the property.

### 5.6 Development and Configuration Tools
- **Bun:** Used for package management and scripts.
- **ESLint:** Used for frontend linting.
- **TypeScript compiler:** Used through the Next.js build/typecheck.
- **Drizzle Studio:** Available via script for database inspection.
- **Git:** The project is tracked in a Git repository.

---

## 6. System Architecture

### 6.1 Overall Architecture
Rentora follows a full-stack, single-application architecture: one Next.js deployment serves the user interface and the API.

- **Frontend layer:** Next.js App Router application responsible for UI rendering, routing, and user interaction.
- **Backend layer:** Next.js route handlers (`app/api/**`) responsible for authentication handling, business logic, authorization, validation, notifications, and database access.
- **Data layer:** Neon PostgreSQL stores authentication and rental application data.
- **External services:** Resend sends OTP and notification emails, Google provides OAuth, UploadThing stores uploaded images, and Google Maps provides map embeds.

### 6.2 Frontend Architecture
The frontend uses the Next.js `app/` directory:

- `app/layout.tsx`: global root layout and metadata.
- `app/(landingpage)/layout.tsx`: shared landing layout with header, footer, provider, and saved-properties dialog.
- `app/(landingpage)/page.tsx`: home page composed from section components.
- `app/(landingpage)/properties/page.tsx`: listings page.
- `app/(landingpage)/properties/[slug]/page.tsx`: property detail route with static params for seed data.
- `app/(landingpage)/account/page.tsx`: account page.
- `app/(landingpage)/profile/page.tsx`: public-profile editor (photo, bio, phone, location).
- `app/(landingpage)/landlords/[id]/page.tsx`: public landlord profile with their published homes.
- `app/(landingpage)/landlord/page.tsx`: landlord dashboard (submit/manager homes, handle rental requests).
- `app/(landingpage)/notifications/page.tsx`: in-app notifications list.
- `app/(auth)/login/page.tsx` and `signup/page.tsx`: authentication screens.
- `app/admin/page.tsx`: admin dashboard (listing management, submission review, request counts).

State and data access are organized through:

- `components/providers/rentora-provider.tsx`: global app state for properties and favorites.
- `components/providers/rentora-context.tsx`: React context contract.
- `lib/api.ts`: API client wrapper.
- `lib/auth-client.ts`: Better Auth React client.

### 6.3 Backend Architecture
API endpoints are Next.js route handlers organized by audience:

- `app/api/properties*`: public published-property reads.
- `app/api/favorites*`: authenticated saved homes.
- `app/api/requests`: rental request submission (notifies the owning landlord).
- `app/api/landlord/**`: landlord-only listing CRUD/upload and request list/status updates, always scoped to properties whose landlord matches the session user (`userId` or email).
- `app/api/profile*`: signed-in profile read/update, profile image upload, and the secure role-switch endpoint.
- `app/api/landlords/[id]`: public landlord profile plus published homes.
- `app/api/notifications`: list/mark-read for the signed-in user's notifications.
- `app/api/admin/**`: admin-only status, property CRUD/upload, submission accept/remove side effects, and aggregate request counts (never requester details).
- `app/api/auth/[...path]` and `app/api/session`: Better Auth handler and session response.

Shared server code lives in `lib/`: `session.ts` (guards), `auth.ts` (Better Auth config), `property-payload.ts` (validation/normalization), `notify.ts` (notification + email delivery), and `db/` (Drizzle client and schemas).

### 6.4 Request and Response Flow
A typical request flows as follows:

1. The user interacts with a Next.js page or component.
2. The frontend calls a same-origin `/api/...` path using `fetch` (credentials included).
3. The Next.js route handler for that path runs in the same application.
4. The handler validates input and/or checks session authorization and ownership (admin, landlord, or account owner).
5. Drizzle ORM executes the database query against Neon PostgreSQL.
6. Where relevant, `lib/notify.ts` stores an in-app notification and emails the recipient via Resend.
7. The route handler returns JSON (or an auth response from Better Auth).
8. The frontend updates UI state and renders the result.

### 6.5 Architecture Diagram

```mermaid
flowchart LR
    U[Visitor / Renter / Landlord / Admin] --> B[Browser]
    B --> F[Next.js App\nApp Router pages + API route handlers]
    F --> A[Better Auth\napp/api/auth]
    F --> R1[Public Routes\nproperties, landlords]
    F --> R2[User Routes\nfavorites, profile, requests, notifications]
    F --> R3[Landlord Routes\nown properties + requests]
    F --> R4[Admin Routes\nlistings, reviews, counts]
    F --> N[notify.ts\nin-app + email]

    A --> ORM[Drizzle ORM]
    R1 --> ORM
    R2 --> ORM
    R3 --> ORM
    R4 --> ORM
    N --> ORM
    ORM --> D[(Neon PostgreSQL)]

    A --> G[Google OAuth]
    A --> RS[Resend Email OTP]
    N --> RS2[Resend Notification Email]
    R4 --> UT[UploadThing]
    F --> GM[Google Maps Embed]
``` 

### 6.6 Architectural Notes
- Same-origin API route handlers keep auth cookies on the frontend origin, which simplifies session handling; sensitive actions (role switch) additionally verify the `Origin` header server-side.
- Authorization is enforced per route audience: public reads only return `published` properties, landlord routes are scoped to the owner's listings/requests, and admin routes require the admin role while exposing only aggregate request counts.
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
| FR-13 | User account and profile | The system shall display signed-in user information, allow sign-out, and let the user edit a public profile (photo, bio, phone, location). | Implemented |
| FR-14 | Admin access control | The system shall restrict admin endpoints and admin dashboard operations to authorized admin users. | Implemented |
| FR-15 | Admin listing management | The system shall allow admins to list, create, update, and delete property records. | Implemented |
| FR-16 | Property image upload | The system shall allow admins to upload property images and store resulting URLs in listing data. | Implemented (configuration-dependent) |
| FR-17 | Health/configuration status | The system shall expose a health endpoint indicating service status and configured integrations. | Implemented |
| FR-18 | Rental request submission | The system shall submit rental requests to backend storage, notify the property's landlord, and auto-fill the signed-in renter's phone number from their profile when available. | Implemented |
| FR-19 | Landlord rental request management | The system shall let only the owning landlord view requests for their properties (including requester photo) and update status (`pending`, `contacted`, `approved`, `closed`); admins shall see only per-property request counts. | Implemented |
| FR-20 | Internal landlord messaging | The system shall provide in-app messaging between renter and landlord. | Not implemented |
| FR-21 | Payment processing | The system shall process deposits or rental payments. | Not implemented |
| FR-22 | Public landlord profiles | The system shall show a public landlord profile (photo, bio, contact, stats) with their published homes. | Implemented |
| FR-23 | Landlord submission review | The system shall store landlord submissions as `pending`, keep them off the public site, and let admins view full details then accept (publish) or remove them, notifying the landlord either way. | Implemented |
| FR-24 | Notifications | The system shall create in-app notifications (with unread badge) and notification emails for submission decisions, new rental requests, and request status changes. | Implemented (email configuration-dependent) |
| FR-25 | Secure role switch | The system shall let a signed-in renter switch their own role to landlord only, via a same-origin, explicitly confirmed request that re-checks the database role and never demotes an admin. | Implemented |
| FR-26 | Empty-home listings | The system shall allow listings with no amenities (empty/unfurnished homes) and render an appropriate empty state instead of forcing default amenities. | Implemented |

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
The route `properties/[slug]/page.tsx` resolves a slug and renders `PropertyPageClient`. `PropertyDetails` renders the full page, pre-fills the request form phone number from the signed-in user's profile (editable), links to the landlord's public profile when the listing belongs to a real account, and shows a friendly empty state when a home has no amenities. `PropertyLocationMaps` renders the map and geolocation-based route controls.

#### Workflow
1. User opens `/properties/[slug]`.
2. Server route provides initial seed property (if slug matches seed data).
3. Client component fetches latest property data from `/api/properties/:id`.
4. User views gallery, amenities, and availability.
5. User may save the home, submit a rental request, or use contact/map links.
6. When a rental request is submitted, the frontend sends request data to `/api/requests`.

#### Backend Processing
`GET /api/properties/:id` fetches a published property by ID. If not found, API returns 404. `POST /api/requests` validates the payload, creates a rental request record, and notifies the owning landlord (in-app + email) when the listing belongs to a real account.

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
- Account page with user details, role display, saved homes shortcut, and sign-out.
- Profile editor (`/profile`) for name, photo upload/remove, bio, phone, and location, with a live public-preview and link to the public landlord profile.
- Secure "Become a Landlord" role switch (footer link with confirmation dialog, account page, and landlord dashboard gate) that upgrades only the signed-in account from `user` to `landlord`.
- Profile phone number is reused automatically in forms that ask for it (rental request phone, landlord contact phone on new submissions) while remaining editable.

#### User Interface
`AuthForm` provides email/name input, OTP send/verify flow, Google button, and error messages. `AccountView` displays user profile data (including uploaded avatar), member since date, saved homes shortcut, admin/landlord links when applicable, and sign-out. `ProfileEditor` edits and previews the public profile.

#### Workflow
1. User opens `/login` or `/signup`.
2. User enters email (and name for signup) and requests OTP.
3. Backend/Better Auth sends OTP via Resend.
4. User enters 6-digit code and verifies.
5. Session is created and user is redirected.
6. Account page loads session and displays account details.

#### Backend Processing
- Better Auth handles `/api/auth/*`.
- `lib/auth.ts` configures the email OTP plugin, Google provider, Drizzle adapter, and the additional profile fields (`bio`, `phone`, `location`).
- `GET /api/session` returns the current session.
- `GET/PATCH /api/profile` reads/updates the signed-in user's profile and keeps the denormalized landlord snapshot on their listings in sync; `POST /api/profile/upload` uploads a profile photo.
- `POST /api/profile/role` performs the secure renter-to-landlord switch described in FR-25.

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
This module enables authorized administrators to manage published rental listings and review landlord submissions.

#### Main Features
- Admin access gate (checking, signed out, forbidden, ready, error).
- Property statistics (total, featured, available now, rental requests).
- Create new listing.
- Edit existing listing.
- Delete listing.
- Upload listing images.
- Set cover image.
- Mark listing as featured.
- Manage amenities, availability, coordinates, and landlord fields.
- Review landlord submissions in a dedicated "Landlord submissions" section: view full details in a modal dialog, then **Accept** to publish or **Remove** to reject (the landlord is notified either way).
- "House listings" shows only live (`published`) homes; pending submissions never appear there.
- Rental requests are shown only as aggregate counts per property (e.g. "This house has 5 requests"); requester details and status handling stay private to the owning landlord.

#### User Interface
`frontend/app/admin/page.tsx` is a client-side dashboard with a listing form, a published-listings section, aggregate request counts, and a `PendingSubmissions` section for landlord submissions. The submission details modal shows photos, price, beds/baths/area, minimum lease, amenities, description, location, and landlord contact, with Accept/Remove actions inside the dialog.

#### Workflow
1. Admin opens `/admin`.
2. Page checks session and calls `/api/admin/status`.
3. If authorized, dashboard loads `/api/admin/properties` and the aggregate counts from `/api/admin/requests`.
4. Admin creates/edits/deletes published listings, or reviews a landlord submission (View → Accept publishes it; Remove rejects and deletes it, notifying the landlord).
5. UI refreshes data and displays success/error feedback.

#### Backend Processing
- `GET /api/admin/status` verifies admin access.
- `GET /api/admin/properties` lists properties.
- `POST /api/admin/properties` validates and creates a property.
- `PATCH /api/admin/properties/:id` validates and updates a property.
- `DELETE /api/admin/properties/:id` deletes a property.
- `POST /api/admin/upload` validates and uploads an image to UploadThing.
- `GET /api/admin/requests` returns per-property rental request counts only (no requester details).
- Accepting a submission patches the property status to `published` and removes the pending row from review; removing deletes it. Both notify the landlord.

#### Database Interaction
Creates, reads, updates, and deletes rows in `property` (including the `pending`/`published` status used for submission review). Reads `rental_request` only in aggregate for counts. Favorite rows are removed automatically when a property is deleted due to `ON DELETE CASCADE` on `favorite.property_id`; rental requests are also removed by cascade when a related property is deleted. Accept/remove decisions insert `notification` rows for the landlord.

#### Validation and Error Handling
- `requireAdmin` enforces authentication and admin role.
- `buildPropertyRecord` validates required fields and numeric values; an explicitly empty amenities array is preserved so empty/unfurnished homes can be listed.
- Admin form validates required fields and coordinate formats.
- There is deliberately no admin rental-request status endpoint: requester-level handling is landlord-only.
- API returns 400 for invalid input, 401/403 for auth issues, 404 for missing records, 500 for upload misconfiguration.

#### Relationships
Connected to auth/session, property catalog, rental request workflow, image upload service, and public property pages.

### 8.7 Landlord Dashboard, Public Profiles, and Notifications Module

#### Purpose
This module lets landlords own the full lifecycle of their homes and requests, gives every user a public profile, and keeps all parties informed through stored notifications and emails.

#### Main Features
- **Landlord dashboard (`/landlord`):** simplified add-home form (title, type, price, beds, baths, area, city, full-width state, address, description, photos, optional amenities, minimum-lease selector, contact phone auto-filled from the profile); tag/tagline/availability are set automatically. Amenities are optional — an empty/unfurnished home can be submitted with none selected.
- **Submission lifecycle:** new landlord homes are stored as `pending` and stay off the public site until an admin accepts them; landlords can edit or withdraw pending homes and see request counts per property.
- **Private rental requests:** a landlord sees only requests for their own properties (matched by landlord `userId` or email), including the requester's photo (or initials), contact details, move-in date, lease, budget, and note; status changes are allowed only for the owning landlord.
- **Public profiles:** `/profile` editor (photo, bio, phone, location) and `/landlords/[id]` pages showing avatar, bio, contact info, ownership stats, and published homes as property cards. Property pages link to the landlord's public profile when one exists.
- **Notifications:** `lib/notify.ts` creates in-app notifications (submission received/approved/removed, new rental request, request status changed) and sends matching emails via Resend when configured. The header bell shows the unread count and `/notifications` lists and marks items read. When a landlord changes a request status, the renter is notified (matched by account id or email, so guests receive the email and see the notification after signing in with that email).

#### Backend Processing
- `GET/POST /api/landlord/properties`, `PATCH/DELETE /api/landlord/properties/:id`, `POST /api/landlord/upload`: owner-scoped listing operations.
- `GET /api/landlord/requests`, `PATCH /api/landlord/requests/:id`: owner-scoped request list (joined with the requester's current profile image) and status updates that notify the renter on actual changes.
- `GET /api/landlords/[id]`: public profile resolved by user id or email, with published homes only.
- `GET/PATCH /api/notifications`: the signed-in user's notifications (matched by user id or email) and read marking.

#### Validation and Error Handling
- Landlord routes return 401 without a session and 403 for non-landlords or non-owners.
- Status updates accept only `pending`, `contacted`, `approved`, `closed`, and notify the renter only when the status actually changes.
- Profile updates validate lengths (name, bio 600 chars, phone, location, image URL) and sync name/photo/phone onto the user's existing listings.

#### Relationships
Connected to authentication/roles, the property catalog (`pending` vs `published`), rental requests, favorites, and the admin review workflow.

### 8.8 Backend Platform and Integration Module

#### Purpose
This module provides the shared API infrastructure, configuration handling, and external integrations behind all other modules.

#### Main Features
- Next.js route handlers for every API surface (public, user, landlord, admin).
- Better Auth route mounting at `/api/auth/*` plus `/api/session`.
- Shared guards (`requireAdmin`, `requireLandlord`, session checks) and payload validation (`buildPropertyRecord`).
- Notification/email delivery through `lib/notify.ts` (Resend; emails are skipped with a warning when unconfigured).
- Environment-based configuration (database, auth secret/URL, Resend, UploadThing, Google OAuth, admin/landlord email lists).

#### User Interface
No direct end-user UI; consumed by the frontend and deployment operators.

#### Workflow
1. Request reaches the Next.js route handler.
2. The handler validates input, session, role, and ownership.
3. Database/email/upload side effects run as needed.
4. Response is returned as JSON.

#### Backend Processing
Route handlers return JSON errors with appropriate status codes (400/401/403/404/500). Email and notification failures are logged and never fail the underlying user action (for example, a request still saves if the notification email cannot be sent).

#### Database Interaction
Indirect through mounted routes via the shared Drizzle client.

#### Validation and Error Handling
Centralized semantics: unauthorized 401, forbidden 403, validation 400, missing records 404, misconfigured integrations 500. The secure role-switch endpoint additionally requires a same-origin `Origin` header and an explicit confirmation body.

#### Relationships
Supports all other modules.

---

## 9. Database Design

### 9.1 Database Technology
The project uses **PostgreSQL** as the relational database, accessed through **Neon serverless HTTP driver** and **Drizzle ORM**. The schema is defined in TypeScript under `frontend/lib/db/`.

### 9.2 Schema Organization
The schema is split into two parts:

- `auth-schema.ts`: Better Auth tables (`user`, `session`, `account`, `verification`) generated/maintained for authentication. The `user` table also carries public-profile fields (`bio`, `phone`, `location`) alongside the profile `image`.
- `app-schema.ts`: application tables (`property`, `favorite`, `rental_request`, `notification`).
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
| role | text, nullable | User role (`user` renter, `landlord`, or `admin`) |
| bio | text, nullable | Public profile bio |
| phone | text, nullable | Profile phone number (auto-filled into forms that ask for it) |
| location | text, nullable | Public profile location |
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
| landlord | jsonb | Landlord contact/profile object (`userId`, name, avatar, since, responseTime, verified, phone, email) |
| availability | jsonb | Availability status and lease info |
| status | text | Publication status (`pending` landlord submission awaiting review, or `published` live listing) |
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

#### 9.3.8 `notification`
Stores in-app notifications for users.

| Field | Type | Description |
|---|---|---|
| id | text (PK) | Notification ID |
| user_id | text (FK, nullable) | References `user.id` when the recipient has an account |
| email | text | Recipient email (notifications are matched by user id or email) |
| type | text | Notification type (`property_approved`, `property_removed`, `property_submitted`, `request_received`, `request_status`) |
| title | text | Notification title |
| message | text | Notification body |
| property_id | text, nullable | Related property, when applicable |
| property_title | text | Property title snapshot |
| read_at | timestamp, nullable | When the user marked it read |
| created_at | timestamp | Creation time |

### 9.4 Relationships and Integrity
- One `user` can have many `session` records.
- One `user` can have many `account` records.
- One `user` can have many `favorite` records.
- One `user` can have many `rental_request` records (optional, when signed in).
- One `user` can have many `notification` records; a notification may also exist for an email with no account yet and is matched on sign-in.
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
- Foreign key from `notification.user_id` to `user.id` with cascade delete.
- Landlord ownership is denormalized in `property.landlord` JSON (`userId` plus email); landlord-scoped queries match either value so older listings keep working, and profile edits sync name/avatar/phone back into that snapshot.
- Not-null constraints on core fields.
- Indexes on auth lookup fields, favorite/property timestamps, property status, rental request timestamps, and notification user/creation timestamps.

### 9.5 Migration Observation
The Drizzle schema in `lib/db/` is the source of truth for all tables: auth tables (`user`, `session`, `account`, `verification`) plus application tables (`property` — including its `pending`/`published` status — `favorite`, `rental_request`, and `notification`). The schema is synchronized to Neon PostgreSQL with `drizzle-kit push` (`bun run db:push`); a one-off backfill script (`scripts/backfill-landlord-user-ids.ts`) populated `landlord.userId` on pre-existing listings.

### 9.6 Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ SESSION : has
    USER ||--o{ ACCOUNT : has
    USER ||--o{ FAVORITE : saves
    USER ||--o{ RENTAL_REQUEST : submits
    USER ||--o{ NOTIFICATION : receives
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
        text bio
        text phone
        text location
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
        text status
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

    NOTIFICATION {
        text id PK
        text user_id FK
        text email
        text type
        text title
        text message
        text property_id
        text property_title
        timestamp read_at
        timestamp created_at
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
    B --> C[API route handles GET]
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
    C --> D[API route queries property by id]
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
    participant API as Next.js API / Better Auth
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
6. **Result:** The UI shows a confirmation with a request reference, and the request becomes visible in the owning landlord's private dashboard, which also receives an in-app notification (and email when configured).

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
    H --> J[Owning landlord is notified]
```

### 10.7 Workflow: Landlord Reviews Rental Requests (Admin Sees Counts Only)

#### Explanation
1. **Start:** Landlord opens `/landlord`; the dashboard loads only that landlord's requests via `GET /api/landlord/requests` (including each requester's current profile photo).
2. **User action:** Landlord changes a request status (`pending`, `contacted`, `approved`, `closed`).
3. **Frontend processing:** The dashboard sends `PATCH /api/landlord/requests/:id`.
4. **Backend processing:** `requireLandlord` authorizes the caller, the route verifies the property belongs to the caller (landlord `userId` or email), validates the status, and updates the row.
5. **Database operation:** Drizzle updates the `rental_request` row; if the status actually changed, a `request_status` notification is stored for the renter and an email is sent.
6. **Result:** The landlord dashboard shows the updated status; the renter sees the notification in-app (bell badge) and by email. Admins never see requester details — `/admin` shows only per-property counts from `GET /api/admin/requests`.

```mermaid
flowchart TD
    A[Landlord opens /landlord] --> B[GET /api/landlord/requests]
    B --> C[Render own requests with requester photos]
    C --> D[Landlord changes status]
    D --> E[PATCH /api/landlord/requests/:id]
    E --> F[requireLandlord + ownership + validate]
    F --> G[Update rental_request row]
    G --> H{Status changed?}
    H -->|Yes| I[Notify renter in-app + email]
    H -->|No| J[No notification]
    I --> K[Both dashboards update]
    J --> K
```

### 10.8 Workflow: Landlord Submits a Home and Admin Reviews It

#### Explanation
1. **Start:** A signed-in renter clicks "Become a Landlord" (footer/account/dashboard) and confirms the switch (see 10.9), or a landlord opens `/landlord` directly.
2. **User action:** Landlord fills the simplified add-home form (amenities optional — empty/unfurnished homes allowed) and submits for review.
3. **Frontend processing:** The dashboard validates title, city, price, beds, baths, and area, then posts the property with status `pending`.
4. **Backend processing:** Landlord routes verify ownership fields; admins are notified of the new submission.
5. **Database operation:** Drizzle inserts the `property` row as `pending`; it does not appear in public listings or in the admin "House listings" section.
6. **User action:** Admin opens `/admin`, clicks **View** on the submission to inspect full details, then **Accept** or **Remove**.
7. **Result:** Accepting publishes the home; removing deletes it. The landlord receives an in-app notification (and email when configured) either way.

```mermaid
flowchart TD
    A[Landlord submits home] --> B[POST /api/landlord/properties]
    B --> C[Insert property as pending]
    C --> D[Admins notified]
    D --> E[Admin clicks View details]
    E --> F{Decision}
    F -->|Accept| G[Status published - home goes live]
    F -->|Remove| H[Delete submission]
    G --> I[Landlord notified]
    H --> I
```

### 10.9 Workflow: Securely Become a Landlord (Role Switch)

#### Explanation
1. **Start:** Signed-out user clicks the footer "Become a Landlord" link and signs in first; a signed-in renter clicks it directly.
2. **User action:** Renter confirms the switch in the dialog.
3. **Frontend processing:** `BecomeLandlordLink` posts `{ confirm: true }` to `/api/profile/role` through the shared API helper.
4. **Backend processing:** The route requires a same-origin `Origin`, an explicit confirmation body, and a valid session; it re-reads the caller's current role and ban flag from the database.
5. **Database operation:** Only a current `user` (or null-role) account that is not banned is atomically updated to `landlord`; admins are returned unchanged and never demoted.
6. **Result:** The session is refetched, the renter lands on `/landlord`, and the footer link now points to the landlord dashboard.

---

## 11. Non-Functional Requirements

### 11.1 Security
**Meaning:** The system should protect access, data, and administrative operations.

**How Rentora addresses it:**
- Uses Better Auth for session-based authentication.
- Uses email OTP and optional Google OAuth instead of local password storage in the custom app code.
- Protects admin routes with `requireAdmin` and landlord routes with `requireLandlord` plus per-property ownership checks matched on landlord `userId`/email.
- Keeps rental-request details private: only the owning landlord can view or change them; admins receive aggregate counts only.
- Secures the renter-to-landlord role switch: same-origin `Origin` required, explicit confirmation body required, current role and ban flag re-checked in the database, admins never demoted, and the transition is applied atomically.
- Public property reads return only `published` listings, so pending submissions are invisible until accepted.
- Uses parameterized Drizzle ORM queries rather than raw SQL string concatenation.
- Avoids exposing secrets in source code; `.env.example` files contain variable names only.

**Status/limitations:** Partially strong. The code includes role checks and session checks, but there is no evidence of automated security testing, rate-limit customization beyond Better Auth defaults/config, CSRF-specific documentation, or production secret auditing.

### 11.2 Performance
**Meaning:** The system should respond efficiently to common user actions.

**How Rentora addresses it:**
- Uses stateless Neon HTTP driver suitable for serverless requests.
- Caches/creates the shared Drizzle client once per server process and reuses it across route handlers.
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

**Status/limitations:** Good for core flows. Rental requests are landlord-managed with two-way notifications, but contact-landlord is still a mail/phone/local UI action (not in-app messaging) and there is no payment/booking completion flow. Renters see request outcomes via notifications rather than a dedicated "my requests" history page.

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
- Separation of UI pages, API route handlers by audience (public/user/landlord/admin), and shared `lib/` services (session, payload validation, notifications).
- Shared property type shapes.
- Reusable UI components.

**Status/limitations:** Moderate. Some files are large (notably the admin page and landlord dashboard), and seed data is duplicated conceptually between frontend seed data and database records.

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
- Single Next.js deployment serving pages and API routes (deployable to Vercel or any Node/serverless host).
- Health/configuration visibility through the admin status endpoint.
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
No automated test suite (unit/integration/end-to-end) is configured in `package.json`; there are no `test` scripts. Verification during development therefore relied on static and runtime checks:

- `npx tsc --noEmit` (TypeScript) — passes.
- ESLint on touched files — passes (only pre-existing warnings in unrelated files).
- `bun run build` (production Next.js build) — passes; all routes compile.
- Live smoke checks against the dev server: `/`, `/properties`, `/account`, `/admin`, `/landlord` return 200; security probes against `POST /api/profile/role` return `403` without a same-origin header, `400` without `{ confirm: true }`, and `401` when signed out; footer "Become a Landlord" link renders on the home page.
- Payload logic checks: an explicitly empty amenities array is preserved (`[]`) so empty/unfurnished homes save correctly, while omitting amenities still applies defaults for legacy callers.

The acceptance table below distinguishes implementation evidence from actual execution; rows marked "Verified" were exercised by the checks above, the rest are implemented in code but were not executed as formal test cases.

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
| TC-21 | Rental request submission | `POST /api/requests` stores a rental request, the property page shows confirmation, and the owning landlord is notified. | Implemented in code; verified via build/smoke |
| TC-22 | Admin request visibility | `/api/admin/requests` returns only per-property counts; no requester details are exposed to admins. | Implemented in code; not executed |
| TC-23 | Landlord updates rental request status | Owning landlord updates status via `PATCH /api/landlord/requests/:id`; renter receives in-app + email notification on actual change; non-owners are rejected. | Implemented in code; not executed |
| TC-24 | Contact landlord internal message | Message is stored/sent through platform backend. | Not implemented (mailto/phone/local state only) |
| TC-25 | Become a Landlord (secure role switch) | Signed-out → 401; missing same-origin header → 403; missing confirmation → 400; signed-in renter confirm → role becomes `landlord`; admin caller remains `admin`. | Verified (403/400/401 probes + build) |
| TC-26 | Landlord submission review | Landlord-submitted home stays `pending` and off public/admin live listings; admin View shows details; Accept publishes; Remove deletes; landlord notified either way. | Implemented in code; verified via build/smoke |
| TC-27 | Empty/unfurnished home | Listing submitted with no amenities saves with an empty amenities list and the detail page shows the empty state instead of forced defaults. | Verified (payload logic check) |
| TC-28 | Public landlord profile | `/landlords/[id]` shows photo, bio, contact, stats, and only published homes; property pages link to it for real accounts. | Implemented in code; not executed |
| TC-29 | Profile phone auto-fill | Phone saved on the profile pre-fills the rental-request phone and the landlord add-home contact phone, while remaining editable. | Implemented in code; not executed |
| TC-30 | Notifications list/badges | Header bell shows unread count; `/notifications` lists items newest-first and marks them read (matched by user id or email). | Implemented in code; not executed |

---

## 13. Challenges and Limitations

The following challenges and limitations were identified from code inspection:

1. **Booking is request-based, not transactional:** Rental requests are stored in the database and managed privately by the owning landlord with two-way notifications, but there is no payment, deposit, contract, or final booking confirmation transaction.
2. **No internal messaging workflow:** The "Contact landlord" action only sets local state and the page exposes phone/email links; there is no persisted messaging feature.
3. **Schema synchronization via push:** The Drizzle schema (auth, `property`, `favorite`, `rental_request`, `notification`) is applied with `drizzle-kit push`; landlord ownership is denormalized into the `property.landlord` JSON (`userId`/email), which needs the backfill/sync logic to stay consistent for older listings.
4. **Seed data coupling:** Seed listings in `lib/properties` double as fallback/static data, so seed rows and code defaults must be kept conceptually in sync.
5. **Client-side filtering scalability:** Property filtering and sorting are performed in the browser after loading all properties. This is fine for small datasets but may not scale well.
6. **No automated tests:** There are no configured test scripts or test suites in the inspected package manifests.
7. **External service dependency:** OTP email, Google sign-in, and image uploads depend on correctly configured third-party credentials.
8. **Admin bootstrap behavior:** The first-admin bootstrap/promote logic is convenient but should be carefully controlled in production environments. (The self-service landlord switch is separate and hardened: same-origin + confirmation + database role re-check, admins never demoted.)
9. **Limited observability details:** There is platform logging from the Next.js/host runtime, but no custom monitoring or audit logging beyond console errors.
10. **Some UI content appears static/placeholder:** Testimonials, counts, and some marketing claims are hard-coded content and not driven by database records.
11. **Denormalized landlord snapshot:** Listing pages read landlord name/avatar/phone from the `landlord` JSON snapshot; profile edits sync it, but very old/seed listings may only match by email.

---

## 14. Future Recommendations

### 14.1 Security Improvements
- Add automated tests for authorization rules (admin-only routes, landlord ownership scoping, the secure role-switch endpoint, favorites ownership).
- Add audit logging for admin create/update/delete actions.
- Review first-admin bootstrap rules for production deployments.
- Add stricter rate limiting and monitoring for auth and upload endpoints.

### 14.2 Feature Improvements
- Extend rental requests into a full booking flow with payments, contracts, and availability calendar updates.
- Add in-app messaging or inquiry records.
- Add review and rating submission workflows.
- Add pagination, advanced filters, and map-based search.
- Add a dedicated renter "my requests" history page (statuses currently arrive via notifications).

### 14.3 Performance Improvements
- Add server-side filtering/pagination for large property catalogs.
- Add caching strategies for public property listings.
- Optimize image sizes and use responsive media management policies.

### 14.4 User Experience Improvements
- Connect "Contact landlord" to a real in-app messaging workflow.
- Add accessibility audit and keyboard/screen-reader testing.
- Make marketing metrics and testimonials data-driven where appropriate.

### 14.5 Database Improvements
- Replace ad-hoc `drizzle-kit push` syncing with versioned migrations covering all application tables (`property`, `favorite`, `rental_request`, `notification`).
- Consider normalizing landlord/location/availability into separate tables if complex querying is needed.
- Add constraints/enums for status fields where appropriate.
- Add audit timestamps or soft-delete fields for admin-managed listings.

### 14.6 Deployment and Maintenance Improvements
- Add CI checks for linting, typechecking, and tests.
- Add environment validation at startup.
- Document production deployment for the Next.js application and its environment variables.
- Add backup and restore procedures for the PostgreSQL database.

---

## 15. Conclusion

Rentora is a full-stack rental property web application that addresses the problem of fragmented and unreliable rental discovery by providing a structured, visually clear, and database-backed property platform. The project is a single Next.js application (App Router pages plus API route handlers) using Neon PostgreSQL storage, Drizzle ORM, Better Auth authentication, Resend email delivery, Google OAuth support, and UploadThing image uploads.

The implemented system successfully supports property browsing, search and filtering, detailed property presentation, favorites management, passwordless authentication, public user/landlord profiles, a secure renter-to-landlord role switch, landlord self-service submissions with admin review (accept/remove), private landlord-managed rental requests with two-way in-app/email notifications, admin listing CRUD with aggregate request counts, and a notification center. Its architecture separates concerns between pages, audience-scoped API routes, and shared `lib/` services (session guards, payload validation, notifications). The database design covers both authentication/application entities and profile/notification data, with relationships linking users to sessions, accounts, saved properties, rental requests, and notifications.

Some features remain limited, especially payment/transaction completion, internal messaging, a dedicated renter request-history page, and automated testing (verification currently relies on typecheck, lint, production build, and smoke checks). Overall, Rentora demonstrates a solid academic and practical software engineering project with a clear real-world purpose, modern architecture, and meaningful opportunities for future enhancement.

---

## 16. References

The following official documentation sources are relevant to the technologies actually used in this project:

1. Next.js Documentation — https://nextjs.org/docs
2. React Documentation — https://react.dev/
3. TypeScript Documentation — https://www.typescriptlang.org/docs/
4. Tailwind CSS Documentation — https://tailwindcss.com/docs
5. Drizzle ORM Documentation — https://orm.drizzle.team/docs/overview
6. Drizzle Kit Documentation — https://orm.drizzle.team/docs/kit-overview
7. Neon Documentation — https://neon.tech/docs
8. Better Auth Documentation — https://www.better-auth.com/docs
9. Resend Documentation — https://resend.com/docs
10. UploadThing Documentation — https://docs.uploadthing.com/
11. Lucide Documentation — https://lucide.dev/guide/
12. Base UI Documentation — https://base-ui.com/react/overview/quick-start
13. Motion Documentation — https://motion.dev/docs/react-quick-start
14. Google Maps Embed API Documentation — https://developers.google.com/maps/documentation/embed/get-started
15. MDN Web Docs (Geolocation API) — https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API
