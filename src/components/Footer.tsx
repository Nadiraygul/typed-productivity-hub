import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export const Footer: React.FC = () => {
  return (
    <Box component="footer" sx={{ textAlign: "center", py: 2, mt: 4, bgcolor: "#f5f5f5" }}>
      <Typography variant="body2">© 2025 Typed Productivity Hub</Typography>
    </Box>
  );
};
