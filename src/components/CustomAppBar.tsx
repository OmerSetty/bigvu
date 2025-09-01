import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import SvgIcon from "@mui/material/SvgIcon";
import { ReactComponent as UndoSvg } from "../icons/Undo.svg";
import { ReactComponent as RedoSvg } from "../icons/Redo.svg";

const UndoIcon = () => <SvgIcon component={UndoSvg} inheritViewBox />;
const RedoIcon = () => <SvgIcon component={RedoSvg} inheritViewBox />;

interface CustomAppBarProps {
  onUndo: () => void;
  onRedo: () => void;
  undoDisabled?: boolean;
  redoDisabled?: boolean;
  wordsAmount: number;
  detectedLanguage?: string;
}

const CustomAppBar: React.FC<CustomAppBarProps> = ({wordsAmount, onUndo, onRedo, undoDisabled, redoDisabled, detectedLanguage}) => {
  const actionButtonSx = (active: boolean) => ({
    textTransform: "none",
    fontWeight: 600,
    borderRadius: "999px",
    px: 2.5,
    ...(active
      ? {
          backgroundColor: "#FFFFFF",
          color: "#253658",
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          "&:hover": { backgroundColor: "#FFFFFF" },
          "& .MuiButton-startIcon, & .MuiButton-endIcon": { color: "#00ABFE" },
        }
      : {
          backgroundColor: "#FFFFFF4D",
          color: "#FFFFFFCC",
          "& .MuiButton-startIcon, & .MuiButton-endIcon": { color: "#FFFFFFCC" },
          "&.Mui-disabled": {
            backgroundColor: "#FFFFFF4D",
            color: "#FFFFFF99",
            "& .MuiButton-startIcon, & .MuiButton-endIcon": { color: "#FFFFFF99" },
          },
        }),
  });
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
          <Button endIcon={<UndoIcon />} onClick={onUndo} disabled={undoDisabled} sx={actionButtonSx(!undoDisabled)}>Undo</Button>
          <Button startIcon={<RedoIcon />} onClick={onRedo} disabled={redoDisabled} sx={actionButtonSx(!redoDisabled)}>Redo</Button>
        </Box>

        <Box sx={{ flex: 1, display: "flex", justifyContent: "flex-end", gap: 2 }}>
          <Typography variant="translationInfo">{wordsAmount} words</Typography>
          <Typography variant="translationInfo">{detectedLanguage
              ? `Detected: ${detectedLanguage}`
              : "No text to detect"}</Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default CustomAppBar;
