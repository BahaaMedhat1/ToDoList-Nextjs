import Task from "./Task";

function Tasks({ tasks, dispatch, status }) {
  const filteredTasks =
    status === "complete"
      ? tasks.filter((task) => task.complete)
      : status === "uncomplete"
        ? tasks.filter((task) => !task.complete)
        : tasks;
  return (
    <ul className="px-2">
      {filteredTasks.map((task) => (
        <Task task={task} key={task.id} dispatch={dispatch} />
      ))}
    </ul>
  );
}

export default Tasks;
