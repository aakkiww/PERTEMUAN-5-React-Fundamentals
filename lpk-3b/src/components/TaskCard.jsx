function TaskCard({ task, onToggle, onDelete }) {
  return (
    <div className={`task-card ${task.completed ? 'completed' : ''}`}>
      <div className="task-info">
        <span className="course-badge">{task.course}</span>
        <h3>{task.title}</h3>
      </div>
      <div className="task-actions">
        <button
          type="button"
          className="btn-toggle"
          onClick={() => onToggle(task.id)}
        >
          {task.completed ? 'Batalkan' : 'Selesai'}
        </button>
        <button
          type="button"
          className="btn-delete"
          onClick={() => onDelete(task.id)}
        >
          Hapus
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
