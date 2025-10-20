export default function ToDoList() {
  // Static list of tasks
  const tasks = ["Learn React", "Build a project", "Read documentation"];

  return (
    <section>
      <ul className="todo-list">
        {tasks.map((task) => (
          <li key={task}>{task}</li>
        ))}
      </ul>
    </section>
  );
}
