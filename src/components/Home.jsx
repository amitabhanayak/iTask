import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import TaskItem from "./TaskItem";

const Home = () => {
  const [task, setTask] = useState("");
  const [isHidden, setIsHidden] = useState(false);
  const [taskList, setTaskList] = useState(() => {
    const savedTasks = localStorage.getItem("myTasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("myTasks", JSON.stringify(taskList));
  }, [taskList]);

  const addTask = () => {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }
    setTaskList([...taskList, { id: uuidv4(), task, isComplete: false }]);
    setTask("");
  };

  const handleChange = (event) => {
    setTask(event.target.value);
  };

  const handleCheckbox = (e) => {
    const id = e.target.name;
    const newTaskList = taskList.map((t) =>
      t.id === id ? { ...t, isComplete: !t.isComplete } : t,
    );
    setTaskList(newTaskList);
  };

  const handleDelete = (e) => {
    const id = e.currentTarget.id;
    const newTaskList = taskList.filter((t) => t.id !== id);
    setTaskList(newTaskList);
  };

  const toggleHide = () => {
    setIsHidden((prev) => !prev);
  };

  const visibleTasks = isHidden
    ? taskList.filter((t) => !t.isComplete)
    : taskList;

  return (
    <div className="taskPage">
      <h1>Add Todo</h1>
      <div className="input-section">
        <input
          className="input"
          type="text"
          value={task}
          placeholder="Enter your task"
          onChange={handleChange}
        />
        <button className="addBtn" onClick={addTask}>
          Add Task
        </button>
      </div>
      <div className="task-list">
        {taskList.length === 0 ? (
          <p className="noTask">No tasks to display.</p>
        ) : (
          <>
            {taskList.some((t) => t.isComplete) && (
              <button className="toggleHide" onClick={toggleHide}>
                {isHidden ? "Show Completed Task" : "Hide Completed Task"}
              </button>
            )}

            {visibleTasks.map((t) => (
              <TaskItem
                key={t.id}
                task={t}
                onCheck={handleCheckbox}
                onDelete={handleDelete}
                setTaskList={setTaskList}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
