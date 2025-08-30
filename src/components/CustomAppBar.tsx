import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

// import your SVGs as React components
import { ReactComponent as UndoSvg } from "../icons/Undo.svg";
import { ReactComponent as RedoSvg } from "../icons/Redo.svg";

interface CustomAppBarProps {
  wordsAmount: number;
}

const CustomAppBar: React.FC<CustomAppBarProps> = ({wordsAmount}) => {
  return (
    <AppBar
      position="static"
      sx={{
        background: "linear-gradient(to right, #506AFF, #28B3F7)",
        height: "60px",
        justifyContent: "center",
      }}
    >
      <Toolbar sx={{ display: "flex" }}>
        <Box sx={{ flex: 1 }} />

        <Box sx={{ flex: 0, display: "flex", gap: 3 }}>
          <Button endIcon={<UndoSvg />}>Undo</Button>
          <Button startIcon={<RedoSvg />}>Redo</Button>
        </Box>

        <Box sx={{ flex: 1, display: "flex", justifyContent: "flex-end", gap: 2 }}>
          <Typography variant="translationInfo">{wordsAmount} words</Typography>
          <Typography variant="translationInfo">No text to detect</Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default CustomAppBar;
