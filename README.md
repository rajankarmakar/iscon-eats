# 🍽️ Khabar Khoj — Restaurant Directory Bangladesh

A full-stack Next.js restaurant directory for Bangladesh with auth, filtering, and image uploads.

## Tech Stack

- **Next.js 15** (App Router) + TypeScript
- **Clerk** — Authentication
- **MongoDB** + Mongoose — Database
- **TanStack Query v5** — Data fetching & caching
- **Zustand** — Client filter state
- **Chakra UI v2** — Component library
- **Cloudinary** — Image uploads

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Required variables:

```env
# Clerk — https://clerk.com
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/

# MongoDB — https://cloud.mongodb.com
MONGODB_URI=mongodb+srv://...

# Cloudinary — https://cloudinary.com
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=restaurant_uploads
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

### 3. Set up Cloudinary Upload Preset

1. Log in to [Cloudinary Console](https://console.cloudinary.com)
2. Go to **Settings → Upload → Upload Presets**
3. Create a new preset named `restaurant_uploads`
4. Set **Signing Mode** to **Unsigned**
5. (Optional) Set folder to `restaurants/`

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
src/
├── app/
│   ├── (auth)/sign-in|sign-up    # Clerk auth pages
│   ├── api/
│   │   ├── restaurants/          # GET list, POST create
│   │   ├── restaurants/[id]/     # GET single
│   │   └── users/                # GET & PATCH profile
│   ├── profile/                  # User profile page
│   ├── restaurants/[id]/         # Restaurant detail
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home / landing
│   └── providers.tsx             # Chakra + TanStack wrapper
├── components/
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── MainContent.tsx
│   ├── FilterBar.tsx             # Search + cascading filters
│   ├── RestaurantGrid.tsx        # Paginated grid
│   ├── RestaurantCard.tsx        # Card + skeleton
│   ├── RestaurantDetail.tsx      # Full detail view
│   ├── AddRestaurantModal.tsx    # Add form with image upload
│   └── ProfileContent.tsx       # User profile editor
├── data/
│   └── bangladesh.ts             # Divisions, districts, upazilas
├── hooks/
│   └── useRestaurants.ts         # TanStack Query hooks
├── lib/
│   ├── mongodb.ts                # DB connection
│   ├── cloudinary.ts             # Upload helper
│   ├── theme.ts                  # Chakra theme
│   └── queryProvider.tsx         # TanStack provider
├── models/
│   ├── Restaurant.ts             # Mongoose model
│   └── UserProfile.ts            # Mongoose model
├── store/
│   └── filterStore.ts            # Zustand store
└── types/
    └── index.ts                  # Shared TS interfaces
```

---

## Features

- ✅ Auth via Clerk (Sign In / Sign Up — modal or dedicated pages)
- ✅ Add restaurant (logged-in only): name, address, division, district, upazila, phone, image, map URL
- ✅ Cascading location filters: Division → District → Upazila
- ✅ Full-text search by name, address, and phone
- ✅ Restaurant cards with placeholder images if none uploaded
- ✅ Restaurant detail page with embedded Google Maps
- ✅ User profile page (first name, last name, phone, email, avatar)
- ✅ Cloudinary image upload for restaurants and profile avatars
- ✅ Pagination (12 per page)
- ✅ Responsive layout (mobile-first)

---

## Adding More Upazilas

The upazila list in `src/data/bangladesh.ts` includes common upazilas for the most-used districts. To expand it, follow the same pattern:

```ts
{ id: "unique-id", name: "Upazila Name", districtId: "district-id" }
```

District IDs match the `id` field in the `districts` array.

---

## Deployment

Deploy to Vercel in one click:

1. Push to GitHub
2. Import in [vercel.com](https://vercel.com)
3. Add all environment variables
4. Deploy ✅

MongoDB Atlas free tier works perfectly for this project.
