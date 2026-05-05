import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';

// Performance: Lazy load route components for smaller initial bundle size
const Home = lazy(() => import('./pages/Home').then(module => ({ default: module.Home })));
const Profile = lazy(() => import('./pages/Profile').then(module => ({ default: module.Profile })));

const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh]">
    <div className="w-10 h-10 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin"></div>
    <p className="mt-4 text-slate-400 font-light tracking-widest uppercase text-sm">Loading</p>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-[#fafafa] flex flex-col font-sans selection:bg-slate-200 selection:text-slate-900">
          <Navbar />
          <main className="flex-grow">
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/profile/:id" element={<Profile />} />
              </Routes>
            </Suspense>
          </main>
          <footer className="bg-white border-t border-slate-200 py-12 mt-20">
            <div className="max-w-7xl mx-auto px-4 text-center text-sm font-light text-slate-400">
              &copy; {new Date().getFullYear()} Lumina. All rights reserved.
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
