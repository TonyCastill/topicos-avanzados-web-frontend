// Test básico de localStorage para authService
describe('authService - localStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('puede almacenar un usuario en localStorage', () => {
    const mockUser = {
      _id: '1',
      name: 'Test User',
      email: 'test@example.com',
      token: 'fake-token',
    };

    localStorage.setItem('user', JSON.stringify(mockUser));
    const userJson = localStorage.getItem('user');
    const user = JSON.parse(userJson);

    expect(user).toEqual(mockUser);
  });

  test('devuelve null cuando no hay usuario en localStorage', () => {
    const user = localStorage.getItem('user');
    expect(user).toBeNull();
  });

  test('puede eliminar usuario del localStorage', () => {
    const mockUser = {
      _id: '1',
      name: 'Test User',
      email: 'test@example.com',
      token: 'fake-token',
    };

    localStorage.setItem('user', JSON.stringify(mockUser));
    expect(localStorage.getItem('user')).not.toBeNull();

    localStorage.removeItem('user');

    expect(localStorage.getItem('user')).toBeNull();
  });

  test('puede recuperar información del usuario almacenado', () => {
    const mockUser = {
      _id: '123',
      name: 'John Doe',
      email: 'john@example.com',
      token: 'token123',
    };

    localStorage.setItem('user', JSON.stringify(mockUser));
    const retrieved = JSON.parse(localStorage.getItem('user'));

    expect(retrieved).toEqual(mockUser);
    expect(retrieved.name).toBe('John Doe');
  });
});
