# Lumina - Photography Portfolio

Lumina is a premium, minimalist Photography Portfolio Web Application built with React, TypeScript, and Tailwind CSS. It is designed to demonstrate professional software engineering practices, clean architecture, and modern web capabilities.

## ✨ Features
- **Browse Visual Artists**: View a curated list of photographers, search by name, and filter by location.
- **Minimalist User Profiles**: View a specific photographer's profile and their elegant portfolio of images.
- **Access Control via Login**: 
  - **Visitors (Logged Out)**: Restricted to viewing only the first 3 images.
  - **Users (Logged In)**: Granted access to view all images in the portfolio with a maximum of 5 images per page.
  - Test the flow easily using the integrated **"Use Demo Credentials"** button in the sleek Login Modal.
- **Interactive Lightbox**: Click on any image to open a full-screen, immersive lightbox carousel with keyboard navigation.
- **Pagination**: Implemented client-side pagination on the profile page, ensuring performance and structured viewing of high-volume portfolios.

## 🚀 Bonus Features Implemented
As requested, this project goes beyond the core requirements:
1. **Lazy Loading & Performance Optimization**:
   - Implemented **React Suspense** and `lazy()` for route-level code-splitting, dramatically reducing the initial bundle size.
   - Utilized native `loading="lazy"` on all grid images to defer loading off-screen images.
   - Extensively used `useMemo` and `useCallback` to prevent unnecessary re-renders during state changes (e.g., location filtering).
2. **Automated Testing**:
   - Integrated **Vitest** and **React Testing Library**.
   - Logic is unit-tested (`npm test`) to ensure state stability and interactions work as expected.
3. **Accessibility (a11y) Considerations**:
   - Ensured robust semantic HTML structure.
   - Added comprehensive `aria-labels` and `role="dialog"` to the Lightbox and Modals for screen reader support.
   - Tested keyboard navigation to ensure users can fully navigate the Lightbox and interface using `Tab`, `Enter`, `Arrow` keys, and `Escape`.

## 🛠️ Technologies Used
- **React (Vite)**: For fast development and heavily optimized production builds.
- **TypeScript**: Ensures type safety, fewer runtime errors, and self-documenting code.
- **Tailwind CSS v3**: For rapid, consistent, and highly customized styling without CSS bloat.
- **React Router v6**: For dynamic client-side routing.
- **Vitest & React Testing Library**: For blazingly fast unit testing.
- **Lucide React**: For sleek, lightweight vector icons.

## 📦 Setup & Running locally

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Run Tests**
   ```bash
   npm test
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## 📐 Architecture & Key Decisions

- **State Management**: A custom `AuthContext` provides a clean and scalable way to manage both the mocked authentication state and the global visibility of the Login Modal without prop-drilling.
- **Data Handling**: To adhere to the lightweight nature of the assessment while proving concept validity, data is mocked via `src/data/db.json` and manipulated locally. Every user has 10 uniquely and descriptively named photographs.
- **Design Philosophy**: We avoided generic UI cards and heavy borders, opting for a minimalist "slate" monochrome palette (`bg-[#fafafa]`). This allows the photography to take center stage, mimicking real-world high-end portfolio websites.

## 🔮 Future Improvements
With more time, I would:
1. **Real Backend Integration**: Replace the `db.json` with a real REST or GraphQL API (Node.js/Express with MongoDB) to handle real user accounts and persistent image uploads.
2. **Cloud Storage**: Integrate Cloudinary or AWS S3 for hosting high-resolution images rather than using external mock URLs.
3. **Enhanced Animation**: Add framer-motion for smoother page transitions and modal entries.
4. **Advanced Search**: Implement fuzzy search and multi-tag filtering for images.

