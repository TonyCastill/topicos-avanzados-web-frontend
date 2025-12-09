import { FiEdit2, FiTrash2, FiCalendar, FiTag } from 'react-icons/fi';
import { format } from 'date-fns';

const TaskCard = ({ task, onEdit, onDelete }) => {
  const getStatusBadgeClass = (status) => {
    return `badge badge-${status}`;
  };

  const getPriorityBadgeClass = (priority) => {
    return `badge badge-${priority}`;
  };

  return (
    <div className="card">
      <div className="flex-between mb-1">
        <h3 style={{ margin: 0, fontSize: '18px' }}>{task.title}</h3>
        <div className="flex gap-1">
          <button
            onClick={() => onEdit(task)}
            className="btn btn-outline"
            style={{ padding: '5px 10px' }}
          >
            <FiEdit2 size={16} />
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="btn btn-danger"
            style={{ padding: '5px 10px' }}
          >
            <FiTrash2 size={16} />
          </button>
        </div>
      </div>

      {task.description && (
        <p className="text-muted mb-1" style={{ fontSize: '14px' }}>
          {task.description}
        </p>
      )}

      <div className="flex gap-1 mb-1" style={{ flexWrap: 'wrap' }}>
        <span className={getStatusBadgeClass(task.status)}>
          {task.status.replace('-', ' ')}
        </span>
        <span className={getPriorityBadgeClass(task.priority)}>
          {task.priority}
        </span>
        <span className="badge" style={{ backgroundColor: '#f3f4f6', color: '#4b5563' }}>
          {task.category}
        </span>
      </div>

      <div className="flex gap-2" style={{ fontSize: '13px', color: '#6b7280' }}>
        {task.dueDate && (
          <div className="flex gap-1" style={{ alignItems: 'center' }}>
            <FiCalendar size={14} />
            <span>Due: {format(new Date(task.dueDate), 'MMM dd, yyyy')}</span>
          </div>
        )}
        {task.tags && task.tags.length > 0 && (
          <div className="flex gap-1" style={{ alignItems: 'center' }}>
            <FiTag size={14} />
            <span>{task.tags.join(', ')}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
