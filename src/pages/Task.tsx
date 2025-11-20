import React, { useState } from "react";
import { Task } from "../types/Task";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { TaskCard } from "../components/TaskCard";
import { TextField, Button, Box, Typography, Select, MenuItem } from "@mui/material";
import { useLocalStorage as useLS } from "../hooks/useLocalStorage";
import { User } from "../types/User";

export const Tasks: React.FC = () => {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);
  const [users] = useLS<User[]>("users", []);

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [assigned, setAssigned] = useState<number | "">("");

  const addTask = () => {
    if (!title.trim() || !desc.trim() || assigned === "") return;

    const newTask: Task = {
      id: Date.now(),
      title,
      description: desc,
      completed: false,
      assignedTo: Number(assigned),
    };

    setTasks([...tasks, newTask]);
    setTitle("");
    setDesc("");
    setAssigned("");
  };

  const toggleCompleted = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4">Tasks</Typography>

      <Box sx={{ display: "flex", gap: 2, my: 3 }}>
        <TextField
          label="Task Title"
          fullWidth
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <TextField
          label="Description"
          fullWidth
          value={desc}
          onChange={e => setDesc(e.target.value)}
        />

        <Select
          fullWidth
          value={assigned}
          onChange={e => setAssigned(e.target.value as number)}
          displayEmpty
        >
          <MenuItem value="">Assign To...</MenuItem>
          {users.map(u => (
            <MenuItem key={u.id} value={u.id}>
              {u.name}
            </MenuItem>
          ))}
        </Select>

        <Button variant="contained" onClick={addTask}>
          Add Task
        </Button>
      </Box>

      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          toggleCompleted={toggleCompleted}
          deleteTask={deleteTask}
        />
      ))}
    </Box>
  );
};
