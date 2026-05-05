import { Link } from 'react-router-dom';
import { Camera, LogIn, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { LoginModal } from '../auth/LoginModal';

export const Navbar = () => {
  const { isAuthenticated, toggleAuth, isLoginModalOpen, openLoginModal, closeLoginModal } = useAuth();

  return (
    <>
      <nav className="bg-white shadow-sm border-b border-slate-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center space-x-2 text-slate-900 hover:text-slate-600 transition-colors">
              <Camera className="h-7 w-7" strokeWidth={1.5} />
              <span className="font-light text-2xl tracking-wide">Lumina</span>
            </Link>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={isAuthenticated ? toggleAuth : openLoginModal}
                className={`flex items-center space-x-2 px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  isAuthenticated
                    ? 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {isAuthenticated ? (
                  <>
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </>
                ) : (
                  <>
                    <LogIn className="h-4 w-4" />
                    <span>Sign In</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>
      <LoginModal isOpen={isLoginModalOpen} onClose={closeLoginModal} />
    </>
  );
};
