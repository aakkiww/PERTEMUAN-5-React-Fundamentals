import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [taskTitle, setTaskTitle] = useState('');
  const [courseName, setCourseName] = useState('Pemrograman Berbasis Platform');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    onAddTask({
      id: Date.now(),
      title: taskTitle.trim(),
      course: courseName.trim() || 'Umum',
      completed: false,
    });

    setTaskTitle('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Masukkan nama tugas baru..."
        value={taskTitle}
        onChange={(e) => setTaskTitle(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Mata kuliah..."
        value={courseName}
        onChange={(e) => setCourseName(e.target.value)}
      />
      <button type="submit">Tambah Tugas</button>
    </form>
  );
}

export default TaskForm;
