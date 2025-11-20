import React, { useState } from "react";
import { UserCard } from "../components/UserCard";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { User } from "../types/User";
import { TextField, Button, Box, Typography } from "@mui/material";

export const Users: React.FC = () => {
  const [users, setUsers] = useLocalStorage<User[]>("users", []);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const addUser = () => {
    if (!name.trim() || !email.trim()) return;

    const newUser: User = {
      id: Date.now(),
      name,
      email,
      isActive: true,
    };

    setUsers([...users, newUser]);
    setName("");
    setEmail("");
  };

  const toggleActive = (id: number) => {
    const updated = users.map(u =>
      u.id === id ? { ...u, isActive: !u.isActive } : u
    );
    setUsers(updated);
  };

  const deleteUser = (id: number) => {
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Users
      </Typography>

      {/* ADD USER FORM */}
      <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
        <TextField
          label="Name"
          variant="outlined"
          size="small"
          fullWidth
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <TextField
          label="Email"
          variant="outlined"
          size="small"
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Button
          variant="contained"
          color="primary"
          onClick={addUser}
          sx={{ whiteSpace: "nowrap" }}
        >
          Add User
        </Button>
      </Box>

      {/* USER LIST */}
      {users.length === 0 ? (
        <Typography>No users yet. Add one above!</Typography>
      ) : (
        users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            toggleActive={toggleActive}
            deleteUser={deleteUser}
          />
        ))
      )}
    </Box>
  );
};
