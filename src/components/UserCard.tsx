import React from "react";
import { User } from "../types/User";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Switch from "@mui/material/Switch";

interface UserCardProps {
  user: User;
  toggleActive: (id: number) => void;
  deleteUser: (id: number) => void;
}

export const UserCard: React.FC<UserCardProps> = ({ user, toggleActive, deleteUser }) => {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">{user.name}</Typography>
        <Typography variant="body2">{user.email}</Typography>
        <Switch checked={user.isActive} onChange={() => toggleActive(user.id)} />
        <Typography variant="caption">{user.isActive ? "Active" : "Inactive"}</Typography>
        <button onClick={() => deleteUser(user.id)}>Delete</button>
      </CardContent>
    </Card>
  );
};
