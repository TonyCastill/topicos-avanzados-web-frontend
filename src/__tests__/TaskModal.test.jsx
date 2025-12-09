import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import TaskModal from '../components/TaskModal';

describe('TaskModal Component', () => {
  const mockOnClose = jest.fn();
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('no renderiza cuando isOpen es false', () => {
    render(
      <TaskModal
        isOpen={false}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
      />
    );
    
    expect(screen.queryByText(/Create New Task/i)).not.toBeInTheDocument();
  });

  test('renderiza el modal cuando isOpen es true', () => {
    render(
      <TaskModal
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
      />
    );
    
    expect(screen.getByText(/Create New Task/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Enter task title/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Enter task description/i)).toBeInTheDocument();
  });

  test('muestra "Edit Task" cuando hay una tarea existente', () => {
    const existingTask = {
      title: 'Existing Task',
      description: 'Description',
      status: 'pending',
      priority: 'medium',
      category: 'work',
    };

    render(
      <TaskModal
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        task={existingTask}
      />
    );
    
    expect(screen.getByText(/Edit Task/i)).toBeInTheDocument();
  });

  test('carga los valores de la tarea al editar', async () => {
    const existingTask = {
      title: 'Task to Edit',
      description: 'Edit this',
      status: 'in-progress',
      priority: 'high',
      category: 'personal',
      dueDate: '2024-12-15',
      tags: ['tag1', 'tag2'],
    };

    render(
      <TaskModal
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        task={existingTask}
      />
    );
    
    await waitFor(() => {
      expect(screen.getByDisplayValue('Task to Edit')).toBeInTheDocument();
      expect(screen.getByDisplayValue('Edit this')).toBeInTheDocument();
      expect(screen.getByDisplayValue('tag1, tag2')).toBeInTheDocument();
    });
  });

  test('permite crear una nueva tarea', () => {
    render(
      <TaskModal
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
      />
    );
    
    const titleInput = screen.getByPlaceholderText(/Enter task title/i);
    const submitButton = screen.getByRole('button', { name: /Create Task/i });
    
    fireEvent.change(titleInput, { target: { value: 'New Task' } });
    fireEvent.click(submitButton);
    
    expect(mockOnSubmit).toHaveBeenCalled();
  });

  test('cierra el modal al hacer click en Cancel', () => {
    render(
      <TaskModal
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
      />
    );
    
    const cancelButton = screen.getByRole('button', { name: /Cancel/i });
    fireEvent.click(cancelButton);
    
    expect(mockOnClose).toHaveBeenCalled();
  });

  test('muestra todos los campos del formulario', () => {
    render(
      <TaskModal
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
      />
    );
    
    expect(screen.getByPlaceholderText(/Enter task title/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Enter task description/i)).toBeInTheDocument();
    // Verifica que los selects tengan opciones
    const statusOptions = screen.getAllByRole('option');
    expect(statusOptions.length).toBeGreaterThan(0);
  });
});
