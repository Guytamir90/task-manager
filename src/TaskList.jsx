import TaskItem from "./TaskItem";

export default function TaskList({
  taskList,
  deleteTask,
  updateStatus,
  filterByStatus,
  updatePriority,
  updateDueDate,
}) {
  const filteredList = taskList.filter((item) => {
    if (filterByStatus === "all") return true;
    return item.status === filterByStatus;
  });

  return (
    <div>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {filteredList.map((item) => (
          <TaskItem
            key={item.id}
            item={item}
            deleteTask={deleteTask}
            updateStatus={updateStatus}
            updatePriority={updatePriority}
            updateDueDate={updateDueDate}
          ></TaskItem>
        ))}
      </ul>
    </div>
  );
}
