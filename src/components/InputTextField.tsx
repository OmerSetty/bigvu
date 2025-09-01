import React from "react";
import { TextField } from "@mui/material";
import { textIndices } from "../App";

interface InputTextFieldProps {
  textBind: {
    value: string;
    onChange: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
    inputRef: React.RefObject<HTMLTextAreaElement | HTMLInputElement>;
    inputProps: any;
  };
  hoveredIndices: textIndices;
  onMouseUp: (e: React.MouseEvent) => void;
}

const InputTextField: React.FC<InputTextFieldProps> = ({
  textBind,
  hoveredIndices,
  onMouseUp,
}) => (
  <TextField
    multiline
    fullWidth
    placeholder="Write your text here"
    variant="outlined"
    value={textBind.value}
    onChange={textBind.onChange}
    inputRef={textBind.inputRef}
    onMouseUp={onMouseUp}
    onDragStart={(e) => e.preventDefault()}
    sx={
      hoveredIndices.endIndex !== 0
        ? {
            "& .MuiInputBase-input::selection": {
              backgroundColor: "#FF86BC4D",
            },
          }
        : undefined
    }
  />
);

export default InputTextField;