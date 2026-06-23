# Product Requirement Document (PRD): Astro + Sanity.io CMS Integration

This document outlines the product and technical requirements for integrating Sanity.io as a headless CMS into the Astro portfolio project. The goal is to migrate all static data into Sanity, allowing content editing without code modifications.

---

## 1. Objectives & Scope

### Goal
Empower the portfolio owner to manage all layout elements (bio, profile, projects, work experience, education, tools, certifications, and contact links) dynamically using Sanity Studio, while maintaining Astro's lightning-fast static load times.

### Out of Scope
- Multi-user authentication roles (only single-editor dashboard access is required).
- Dynamic client-side search or filtering (all content will be pre-fetched at build time).

---

## 2. Architecture & Data Flow

Sanity.io is a headless CMS. The content is hosted in Sanity's Content Lake (database) and fetched at build time in Astro.

```mermaid
graph TD
    A[Sanity Studio UI] -->|Publishes edits| B(Sanity Content Lake)
    B -->|Fetched at Build Time using GROQ| C(Astro Site Builder)
    C -->|SSG Compilation| D[Production HTML/CSS]
    D -->|Hosted Frontend| E[Web Browser]
```

### Key Technical Packages
- **`@sanity/astro`**: The official Astro integration providing the pre-configured Sanity client.
- **`@sanity/image-url`**: Utility to generate optimized responsive image assets from Sanity's CDN.
- **GROQ**: Graph-Relational Object Queries (Sanity's query language) used to fetch data in Astro frontmatter.

---

## 3. Schema Specifications (Content Models)

We will define 8 schemas inside Sanity:

### 3.1. Profile (Singleton)
Contains core identity details.
* **Fields**:
  * `name` (String, required): "John Doe"
  * `avatar` (Image, required): Profile photo
  * `title` (String): "Senior UX Designer"
  * `location` (String): "City, Country"
  * `isAvailable` (Boolean): Available for Work status flag
  * `cvFile` (File): PDF file upload for CV download

### 3.2. Overview (Singleton)
A short summary of the candidate's background.
* **Fields**:
  * `paragraphs` (Array of Text): List of descriptions

### 3.3. Project (Document)
List of work projects.
* **Fields**:
  * `title` (String, required): Project title
  * `category` (String): Industry/Domain tag (e.g. "Streetwear", "Eyewear")
  * `image` (Image, required): Visual preview
  * `link` (URL): Project external link
  * `order` (Number): Custom sort order weight

### 3.4. Experience (Document)
Work timeline roles.
* **Fields**:
  * `company` (String, required): Company name
  * `role` (String, required): Job title
  * `description` (Text): Details of duties
  * `duration` (String): e.g. "July 2024 - Now"
  * `location` (String): e.g. "Zurich, CH"
  * `logoText` (String): One-letter initial for logo (e.g., "S")
  * `logoBg` (String): Hex code for logo background (e.g., "#FF2D55")
  * `logoColor` (String, select): "white" or "black" text
  * `order` (Number): Chronological sorting

### 3.5. Education (Document)
Academic timeline.
* **Fields**:
  * `institution` (String, required): School/University name
  * `degree` (String, required): Degree title
  * `description` (Text): Study description
  * `duration` (String): e.g. "September 2016 - June 2020"
  * `location` (String): Location details

### 3.6. Certification (Document)
Professional courses/certificates.
* **Fields**:
  * `title` (String, required): Certificate name
  * `date` (String): Issue date (e.g. "April 2024")
  * `link` (URL): Certificate verification link

### 3.7. Tool (Document)
Software applications list.
* **Fields**:
  * `name` (String, required): Tool name (e.g. "Framer")
  * `role` (String): Description (e.g. "No-Code Website Builder")
  * `iconClass` (String): Phosphor icon class (e.g., "ph-fill ph-framer-logo")
  * `colorClass` (String): Optional custom CSS color styling override

### 3.8. Contact Link (Document)
Individual social and communication channels.
* **Fields**:
  * `label` (String, required): e.g. "E-mail", "LinkedIn"
  * `value` (String, required): Display text (e.g. "hi@jonathanunti.com")
  * `href` (String, required): Action link (e.g. "mailto:hi@jonathanunti.com")

---

## 4. Non-Functional & Layout Requirements

- **Design Consistency**: Must retain the single-column layout centered with `max-w-lg` on mobile and `md:max-w-3xl` on desktop.
- **Image Performance**: Images retrieved from Sanity CDN must use `@sanity/image-url` to perform operations like scaling, compression, and converting to WebP automatically.
- **No FOUC (Flash of Unstyled Content)**: The current theme initialization script and custom dark-variant Tailwind setup must be preserved.
- **Fallback to Default Identity Details**: If Sanity client fails to fetch content (due to network, missing configuration, or empty dataset during setup), components **MUST** gracefully fall back to generic placeholder details (e.g. "John Doe" profile, placeholder avatar image, Lorem Ipsum texts, and generic timeline projects/experiences). This ensures the portfolio remains fully functional and unbroken during initial setup or configuration periods.

---

## 5. Implementation Roadmap

### Phase 1: Sanity Project Setup
1. Create a new Sanity project via [Sanity Manage](https://www.sanity.io/manage) or using the Sanity CLI.
2. Define the schema files locally or in a separate studio folder.

### Phase 2: Astro Integration
1. Run `npx astro add @sanity/astro` to install the official integration.
2. Add Sanity project ID, dataset, and read API tokens in `.env` and `astro.config.mjs`.

### Phase 3: Component Migration
1. Replace static component arrays (e.g. projects lists) with GROQ queries executed inside component frontmatter blocks using `sanityClient.fetch()`.
2. Implement image helper utility using `@sanity/image-url` to format image sources dynamically.

### Phase 4: Production Deployment
1. Set up build hooks in Vercel/Netlify so that editing content in Sanity automatically rebuilds the static Astro site.
