import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import { FiUser, FiMail, FiLock } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    avatar: user?.avatar || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const getInitials = (name) => {
    return name
      ?.split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || '??';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Only allow submission when in editing mode
    if (!isEditing) {
      return;
    }

    if (formData.newPassword) {
      if (formData.newPassword !== formData.confirmPassword) {
        toast.error('New passwords do not match');
        return;
      }
      if (formData.newPassword.length < 6) {
        toast.error('Password must be at least 6 characters');
        return;
      }
    }

    setLoading(true);

    try {
      const updateData = {
        name: formData.name,
        email: formData.email,
        avatar: formData.avatar,
      };

      if (formData.newPassword) {
        updateData.password = formData.newPassword;
      }

      const updatedUser = await authService.updateProfile(updateData);
      updateUser(updatedUser);
      toast.success('Profile updated successfully');
      setIsEditing(false);
      setFormData({
        ...formData,
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div className="flex-between mb-2">
        <h1 style={{ margin: 0 }}>Profile Settings</h1>
        {!isEditing && (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="btn btn-primary"
          >
            Edit Profile
          </button>
        )}
      </div>

      <div className="card">
        <div className="flex-center mb-2">
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '3px solid var(--primary-color)'
              }}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
          ) : null}
          <div
            style={{
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              backgroundColor: 'var(--primary-color)',
              color: 'white',
              display: user?.avatar ? 'none' : 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '36px',
              fontWeight: 'bold',
              border: '3px solid var(--primary-color)'
            }}
          >
            {getInitials(user?.name)}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label><FiUser /> Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-control"
              disabled={!isEditing}
              required
            />
          </div>

          <div className="form-group">
            <label><FiMail /> Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control"
              disabled={!isEditing}
              required
            />
          </div>

          <div className="form-group">
            <label>Avatar URL</label>
            <input
              type="url"
              name="avatar"
              value={formData.avatar}
              onChange={handleChange}
              className="form-control"
              disabled={!isEditing}
              placeholder="https://i.imgur.com/yourimage.jpg"
            />
            <small className="text-muted" style={{ display: 'block', marginTop: '4px', fontSize: '12px' }}>
              Enter a URL to your profile picture (e.g., from Imgur, Gravatar, or any image hosting service)
            </small>
          </div>

          {isEditing && (
            <>
              <hr style={{ margin: '20px 0', border: 'none', borderTop: '1px solid var(--border-color)' }} />
              <h3 className="mb-1"><FiLock /> Change Password</h3>
              <p className="text-muted mb-2" style={{ fontSize: '14px' }}>
                Leave blank if you don't want to change your password
              </p>

              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter new password"
                />
              </div>

              <div className="form-group">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Confirm new password"
                />
              </div>
            </>
          )}

          {isEditing && (
            <div className="flex gap-1 mt-2">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                style={{ flex: 1 }}
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setFormData({
                    name: user?.name || '',
                    email: user?.email || '',
                    avatar: user?.avatar || '',
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: '',
                  });
                }}
                className="btn btn-outline"
              >
                Cancel
              </button>
            </div>
          )}
        </form>

        <div className="mt-2" style={{ paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
          <p className="text-muted" style={{ fontSize: '14px' }}>
            <strong>Account Info:</strong><br />
            Role: {user?.role?.toUpperCase()}<br />
            Email: {user?.email}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
