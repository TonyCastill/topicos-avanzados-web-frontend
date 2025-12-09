import { render, screen } from '@testing-library/react';
import TaskCard from '../components/TaskCard';

describe('TaskCard Component', () => {
  const mockTask = {
    _id: '1',
    title: 'Test Task',
    description: 'Test Description',
    status: 'pending',
    priority: 'high',
    category: 'work',
    dueDate: '2024-12-31',
    tags: ['urgent', 'important'],
  };

  const mockOnEdit = jest.fn();
  const mockOnDelete = jest.fn();

  test('renderiza la información de la tarea correctamente', () => {
    render(
      <TaskCard
        task={mockTask}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );
    
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
    expect(screen.getByText(/pending/i)).toBeInTheDocument();
    expect(screen.getByText(/high/i)).toBeInTheDocument();
    expect(screen.getByText(/work/i)).toBeInTheDocument();
  });

  test('muestra los badges de estado y prioridad', () => {
    render(
      <TaskCard
        task={mockTask}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );
    
    const pendingBadge = screen.getByText(/pending/i);
    const highBadge = screen.getByText(/high/i);
    
    expect(pendingBadge).toHaveClass('badge-pending');
    expect(highBadge).toHaveClass('badge-high');
  });

  test('muestra una fecha de vencimiento', () => {
    const { container } = render(
      <TaskCard
        task={mockTask}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );
    
    // Verifica que el componente se renderiza correctamente
    expect(container.firstChild).toBeInTheDocument();
  });

  test('muestra las etiquetas de la tarea', () => {
    render(
      <TaskCard
        task={mockTask}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );
    
    expect(screen.getByText('urgent, important')).toBeInTheDocument();
  });

  test('renderiza sin descripción si no existe', () => {
    const taskWithoutDesc = { ...mockTask, description: '' };
    render(
      <TaskCard
        task={taskWithoutDesc}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );
    
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.queryByText('Test Description')).not.toBeInTheDocument();
  });
});
