import React from "react";
import { Task } from "../types/Task";
import { Card, CardContent, Button, Typography } from "@mui/material";

interface Props {
  task: Task;
  toggleCompleted: (id: number) => void;
  deleteTask: (id: number) => void;
}

export const TaskCard: React.FC<Props> = ({ task, toggleCompleted, deleteTask }) => {
  return (
    <Card sx={{ mb: 2, p: 2 }}>
      <CardContent>
        <Typography variant="h6">{task.title}</Typography>
        <Typography variant="body2">{task.description}</Typography>
        <Typography color={task.completed ? "green" : "red"}>
          {task.completed ? "Completed" : "Pending"}
        </Typography>

        <Button
          variant="outlined"
          sx={{ mt: 1, mr: 1 }}
          onClick={() => toggleCompleted(task.id)}
        >
          Toggle Completed
        </Button>

        <Button
          variant="contained"
          color="error"
          sx={{ mt: 1 }}
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </Button>
      </CardContent>
    </Card>
  );
};
