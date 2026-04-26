# Election Process Assistant (VoteWise)

VoteWise is an AI-powered platform designed to help citizens understand and navigate the democratic process with ease. From eligibility checks to locating polling booths, VoteWise provides clear, actionable information.

## Features

- **AI Chat Assistant**: Get instant, step-by-step answers to your election-related questions powered by Google's Gemini 1.5 Flash.
- **Eligibility Checker**: A quick 3-step guide to determine if you are ready to vote.
- **Interactive Timeline**: Visualize the entire election lifecycle from registration to result declaration.
- **Polling Booth Finder**: Locate your nearest station using Google Maps integration.
- **Voting Day Checklist**: Stay organized with an interactive, persistent checklist.
- **Voter Registration Guide**: Comprehensive online/offline registration steps.
- **Secure Authentication**: Firebase-powered login, signup, and guest mode.
- **Responsive Dashboard**: Track your activities and explore popular topics.

## Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion
- **AI**: Google Gemini API
- **Backend**: Next.js API Routes
- **Database/Auth**: Firebase (Firestore & Auth)
- **Maps**: Google Maps API

## Getting Started

### Prerequisites

- Node.js 18+
- Firebase Project
- Google Cloud Project (for Gemini and Maps API)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Setup environment variables:
   Create a `.env.local` file in the root directory and add the following:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_id
   GEMINI_API_KEY=your_gemini_key
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_maps_key
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

## Folder Structure

- `src/app`: Routes and API endpoints
- `src/components`: Reusable UI components (Navbar, Footer, Cards, etc.)
- `src/lib`: Configuration for Firebase and Gemini API
- `src/hooks`: Custom React hooks for auth and data
- `public`: Static assets

## Deployment

This app is optimized for deployment on **Vercel** or **Firebase Hosting**.
Ensure all environment variables are added to your deployment platform's dashboard.

---
Built with ❤️ for a stronger democracy.
