export const actionButtonSx = (active: boolean) => ({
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