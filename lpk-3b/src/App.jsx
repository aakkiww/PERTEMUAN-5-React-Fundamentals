import { useState } from 'react';
import Header from './components/Header.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskCard from './components/TaskCard.jsx';

const INITIAL_TASKS = [
  {
    id: 1,
    title: 'Membuat Komponen Functional dan JSX',
    course: 'Pemrograman Berbasis Platform',
    completed: true,
  },
  {
    id: 2,
    title: 'Menerapkan Props dan State (useState)',
    course: 'Pemrograman Berbasis Platform',
    completed: false,
  },
];

function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const handleAddTask = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="app-container">
      <Header
        title="Daftar Tugas Mahasiswa (React Fundamental)"
        subtitle="Kelompok 1 - TI24D | Universitas Muhammadiyah Cirebon"
        totalTasks={tasks.length}
        completedTasks={completedCount}
      />

      <main className="app-main">
        <TaskForm onAddTask={handleAddTask} />

        <section className="task-list">
          {tasks.length === 0 ? (
            <p className="empty-state">Belum ada tugas. Silakan tambahkan tugas baru.</p>
          ) : (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={handleToggleTask}
                onDelete={handleDeleteTask}
              />
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
