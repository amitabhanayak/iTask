import { useState } from "react";
import { FaEdit, FaTrash, FaCheck } from "react-icons/fa";

const TaskItem = ({ task, setTaskList, onDelete, onCheck }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.task);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setIsEditing(false);
    setTaskList((prevList) =>
      prevList.map((t) => (t.id === task.id ? { ...t, task: editText } : t)),
    );
  };

  return (
    <div className="task-item">
      <input
        type="checkbox"
        checked={task.isComplete}
        name={task.id}
        onChange={onCheck}
      />
      {isEditing ? (
        <input
          type="text"
          value={editText}
          autoFocus
          onChange={(e) => setEditText(e.target.value)}
        />
      ) : (
        <p className={task.isComplete ? "completed" : ""}>{task.task}</p>
      )}
      <div className="action-btns">
        {isEditing ? (
          <button id={task.id} onClick={handleSave} className="saveBtn">
            Save
            <FaCheck size={17} />
          </button>
        ) : (
          <button id={task.id} onClick={handleEditClick} className="editBtn">
            Edit
            <FaEdit size={17} />
          </button>
        )}
        <button id={task.id} onClick={onDelete} className="deleteBtn">
          Delete
          <FaTrash size={17} />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
