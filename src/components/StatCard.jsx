const StatCard = ({ title, value, icon, color = '#4f46e5' }) => {
  return (
    <div className="card">
      <div className="flex-between">
        <div>
          <p className="text-muted" style={{ fontSize: '14px', marginBottom: '8px' }}>
            {title}
          </p>
          <h2 style={{ margin: 0, fontSize: '32px', color }}>{value}</h2>
        </div>
        <div style={{
          width: '60px',
          height: '60px',
          borderRadius: '12px',
          backgroundColor: `${color}20`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '28px',
          color,
        }}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
