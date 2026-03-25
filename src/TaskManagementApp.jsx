import React, { useState, useEffect } from "react";
import styled from "styled-components";

import Title from "./Title";
import AddTask from "./AddTask";
import TaskList from "./TaskList";
import FilterToolbar from "./FilterToolbar";
import SortToolbar from "./SortToolbar";
import TaskStatistics from "./TaskStatistics";

const StyledDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 40px;
  margin: 20px 0;
  padding: 0 100px;
`;

export default function TaskManagementApp() {
  const saveTasksToLocalStorage = (tasksToSave) => {
    localStorage.setItem("savedTasks", JSON.stringify(tasksToSave));
  };

  const loadTasksFromLocalStorage = () => {
    const tasksFromStorage = localStorage.getItem("savedTasks");
    return tasksFromStorage ? JSON.parse(tasksFromStorage) : [];
  };

  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState(loadTasksFromLocalStorage());
  const [filterByStatus, setFilterByStatus] = useState("all");
  const [sortBy, setSortBy] = useState("createdAt");

  const addTaskToList = (priority, dueDate) => {
    if (task.trim().length > 100) {
      alert("Task is too long (Max 100 characters)");
      return;
    }
    if (task.trim() === "") {
      alert("Task cannot be empty");
      return;
    }
    const isDuplicate = taskList.find(
      (item) => item.text.toLowerCase() === task.trim().toLowerCase(),
    );
    if (isDuplicate) {
      const isConfirmed = window.confirm(
        "This task already exists. Do you want to add it anyway?",
      );
      if (!isConfirmed) {
        return;
      }
    }

    setTaskList([
      ...taskList,
      {
        id: Date.now(),
        text: task,
        status: "planned",
        priority: priority || "normal",
        createdAt: new Date().toLocaleDateString(`he-IL`),
        dueDate: dueDate || "",
      },
    ]);
    setTask("");
  };

  const deleteTask = (idTaskToDelete) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this task?",
    );
    if (isConfirmed) {
      const newList = taskList.filter((item) => item.id !== idTaskToDelete);
      setTaskList(newList);
    }
  };

  const updateStatus = (idToChangeStatus, newStatus) => {
    const newList = taskList.map((item) => {
      if (item.id === idToChangeStatus) {
        return { ...item, status: newStatus };
      }
      return item;
    });
    setTaskList(newList);
  };

  const updatePriority = (idToChange, newPriority) => {
    const newList = taskList.map((item) => {
      if (item.id === idToChange) {
        return { ...item, priority: newPriority };
      }
      return item;
    });
    setTaskList(newList);
  };

  const updateDueDate = (idToChange, newDate) => {
    const newList = taskList.map((item) => {
      if (item.id === idToChange) {
        return { ...item, dueDate: newDate };
      }
      return item;
    });
    setTaskList(newList);
  };

  const priorityWeight = { high: 3, normal: 2, low: 1 };
  const statusWeight = { planned: 1, "in-progress": 2, done: 3 };

  const getSortedList = () => {
    return [...taskList].sort((a, b) => {
      if (sortBy === "createdAt") {
        return b.id - a.id;
      }
      if (sortBy === "dueDate") {
        if (!a.dueDate) return 1;
        // האיבר הראשון ללא תאריך -> הולך לסוף
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
        // מעביר את התאריך למספר
      }
      if (sortBy === "priority") {
        return priorityWeight[b.priority] - priorityWeight[a.priority];
      }
      if (sortBy === "status") {
        return statusWeight[a.status] - statusWeight[b.status];
      }
      return 0;
    });
  };

  useEffect(() => {
    saveTasksToLocalStorage(taskList);
  }, [taskList]);

  return (
    <div>
      <Title></Title>
      <TaskStatistics taskList={taskList} />
      <AddTask
        task={task}
        setTask={setTask}
        addTaskToList={addTaskToList}
      ></AddTask>
      <StyledDiv>
        <FilterToolbar setFilterByStatus={setFilterByStatus}></FilterToolbar>
        <SortToolbar sortBy={sortBy} setSortBy={setSortBy} />
      </StyledDiv>
      <TaskList
        taskList={getSortedList()}
        deleteTask={deleteTask}
        updateStatus={updateStatus}
        filterByStatus={filterByStatus}
        updatePriority={updatePriority}
        updateDueDate={updateDueDate}
      ></TaskList>
    </div>
  );
}
