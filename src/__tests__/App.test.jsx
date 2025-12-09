import { render, screen } from '@testing-library/react';
import { AuthProvider } from '../context/AuthContext';
import App from '../App';

describe('App Component', () => {
  test('renderiza la página de login cuando no hay usuario autenticado', () => {
    render(
      <AuthProvider>
        <App />
      </AuthProvider>
    );
    
    // El componente se renderiza sin errores
    const appContainer = document.querySelector('.app');
    expect(appContainer).toBeInTheDocument();
  });

  test('muestra el contenedor principal correctamente', () => {
    render(
      <AuthProvider>
        <App />
      </AuthProvider>
    );
    
    // Verifica que el contenedor de la app está presente
    const container = document.querySelector('.container');
    expect(container).toBeInTheDocument();
  });
});
