import { render, screen, fireEvent } from '@testing-library/react';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { describe, it, expect } from 'vitest';

const TestComponent = () => {
  const { isAuthenticated, toggleAuth, isLoginModalOpen, openLoginModal } = useAuth();
  
  return (
    <div>
      <span data-testid="auth-status">{isAuthenticated ? 'Logged In' : 'Logged Out'}</span>
      <span data-testid="modal-status">{isLoginModalOpen ? 'Open' : 'Closed'}</span>
      <button onClick={toggleAuth} data-testid="toggle-btn">Toggle</button>
      <button onClick={openLoginModal} data-testid="open-modal-btn">Open Modal</button>
    </div>
  );
};

describe('AuthContext', () => {
  it('provides default false states', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );
    expect(screen.getByTestId('auth-status').textContent).toBe('Logged Out');
    expect(screen.getByTestId('modal-status').textContent).toBe('Closed');
  });

  it('toggles authentication state', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );
    const toggleBtn = screen.getByTestId('toggle-btn');
    fireEvent.click(toggleBtn);
    expect(screen.getByTestId('auth-status').textContent).toBe('Logged In');
  });

  it('opens login modal', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );
    const openModalBtn = screen.getByTestId('open-modal-btn');
    fireEvent.click(openModalBtn);
    expect(screen.getByTestId('modal-status').textContent).toBe('Open');
  });
});
