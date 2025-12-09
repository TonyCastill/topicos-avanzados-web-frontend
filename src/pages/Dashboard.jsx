import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { taskService } from '../services/taskService';
import StatCard from '../components/StatCard';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import { FiCheckSquare, FiClock, FiAlertCircle, FiTrendingUp } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsData, tasksData] = await Promise.all([
        taskService.getTaskStats(),
        taskService.getTasks({ sortBy: '-createdAt' }),
      ]);

      setStats(statsData.data);
      setRecentTasks(tasksData.data.slice(0, 6));
    } catch (error) {
      toast.error('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getTotalTasks = () => {
    return stats?.total?.[0]?.count || 0;
  };

  const getTasksByStatus = (status) => {
    const statusData = stats?.byStatus?.find(item => item._id === status);
    return statusData?.count || 0;
  };

  const getOverdueTasks = () => {
    return stats?.overdue?.[0]?.count || 0;
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleUpdateTask = async (taskData) => {
    try {
      await taskService.updateTask(editingTask._id, taskData);
      toast.success('Task updated successfully');
      setIsModalOpen(false);
      setEditingTask(null);
      fetchDashboardData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update task');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskService.deleteTask(taskId);
        toast.success('Task deleted successfully');
        fetchDashboardData();
      } catch (error) {
        toast.error('Failed to delete task');
      }
    }
  };

  if (loading) {
    return <div className="spinner"></div>;
  }

  return (
    <div>
      <div className="mb-2">
        <h1>Welcome back, {user?.name}! 👋</h1>
        <p className="text-muted">Here's what's happening with your tasks today.</p>
      </div>

      <div className="grid grid-2 mb-2">
        <StatCard
          title="Total Tasks"
          value={getTotalTasks()}
          icon={<FiCheckSquare />}
          color="#4f46e5"
        />
        <StatCard
          title="In Progress"
          value={getTasksByStatus('in-progress')}
          icon={<FiClock />}
          color="#3b82f6"
        />
        <StatCard
          title="Completed"
          value={getTasksByStatus('completed')}
          icon={<FiTrendingUp />}
          color="#10b981"
        />
        <StatCard
          title="Overdue"
          value={getOverdueTasks()}
          icon={<FiAlertCircle />}
          color="#ef4444"
        />
      </div>

      <div className="mb-2">
        <h2>Recent Tasks</h2>
        {recentTasks.length === 0 ? (
          <div className="card text-center">
            <p className="text-muted">No tasks yet. Create your first task to get started!</p>
          </div>
        ) : (
          <div className="grid grid-2">
            {recentTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        )}
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleUpdateTask}
        task={editingTask}
      />
    </div>
  );
};

export default Dashboard;
