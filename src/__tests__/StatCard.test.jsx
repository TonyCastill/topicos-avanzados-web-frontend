import { render, screen } from '@testing-library/react';
import StatCard from '../components/StatCard';
import { FiCheckSquare } from 'react-icons/fi';

describe('StatCard Component', () => {
  test('renderiza el título y valor correctamente', () => {
    render(
      <StatCard
        title="Total Tasks"
        value={42}
        icon={<FiCheckSquare />}
        color="#4f46e5"
      />
    );
    
    expect(screen.getByText('Total Tasks')).toBeInTheDocument();
    expect(screen.getByText('42')).toBeInTheDocument();
  });

  test('muestra el icono proporcionado', () => {
    const { container } = render(
      <StatCard
        title="Test"
        value={10}
        icon={<FiCheckSquare data-testid="test-icon" />}
      />
    );
    
    expect(screen.getByTestId('test-icon')).toBeInTheDocument();
  });

  test('aplica el color personalizado', () => {
    const customColor = '#ff0000';
    const { container } = render(
      <StatCard
        title="Test"
        value={5}
        icon={<FiCheckSquare />}
        color={customColor}
      />
    );
    
    const valueElement = screen.getByText('5');
    expect(valueElement).toHaveStyle({ color: customColor });
  });

  test('renderiza con valor 0', () => {
    render(
      <StatCard
        title="Empty Tasks"
        value={0}
        icon={<FiCheckSquare />}
      />
    );
    
    expect(screen.getByText('0')).toBeInTheDocument();
  });
});
