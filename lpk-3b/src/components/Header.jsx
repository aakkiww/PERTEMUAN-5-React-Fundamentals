function Header({ title, subtitle, totalTasks, completedTasks }) {
  return (
    <header className="app-header">
      <h1>{title}</h1>
      <p className="subtitle">{subtitle}</p>
      <div className="stats-bar">
        <span>Total Tugas: <strong>{totalTasks}</strong></span>
        <span>Selesai: <strong>{completedTasks}</strong></span>
      </div>
    </header>
  );
}

export default Header;
