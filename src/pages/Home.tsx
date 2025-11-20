import React from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export const Home: React.FC = () => {
  return (
    <Box>
      <Header title="Welcome to Typed Productivity Hub" />
      <Box sx={{ p: 2 }}>
        <Typography variant="body1">Manage your tasks and users efficiently!</Typography>
      </Box>
      <Footer />
    </Box>
  );
};
