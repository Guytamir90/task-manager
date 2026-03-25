import "./TaskItem.css";

export default function TaskItem({
  item,
  deleteTask,
  updateStatus,
  updatePriority,
  updateDueDate,
}) {
  const isOverdue = () => {
    if (!item.dueDate || item.status === "done") return false;
    // האם המשימה באיחור
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    // מאפס את השעה
    const taskDate = new Date(item.dueDate);

    return taskDate < today;
    // אם המשימה באיחור true מחזיר
  };

  return (
    <li className={`task-item-row ${isOverdue() ? "overdue" : ""}`}>
      <div className="col-text">
        <strong
          className={`
          ${item.status === "done" ? "task-done" : ""} 
          ${isOverdue() ? "text-overdue" : ""}
        `}
        >
          {item.text}
        </strong>
      </div>

      <div className="col-date">{item.createdAt}</div>
      <div className="col-due-date">
        <input
          type="date"
          value={item.dueDate}
          onChange={(e) => updateDueDate(item.id, e.target.value)}
          className="due-date-input"
        />
      </div>
      <div className="col-priority">
        <select
          className={`priority-select ${item.priority}`}
          value={item.priority}
          onChange={(e) => updatePriority(item.id, e.target.value)}
        >
          <option value="low">Low</option>
          <option value="normal">Normal</option>
          <option value="high">High</option>
        </select>
      </div>

      <div className="col-status">
        <select
          className={`status-select ${item.status}`}
          value={item.status}
          onChange={(e) => updateStatus(item.id, e.target.value)}
        >
          <option value="planned">Planned</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>

      <div className="col-delete">
        <button
          className="delete-btn"
          onClick={() => deleteTask(item.id)}
          style={{ color: "red", marginLeft: "10px" }}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
