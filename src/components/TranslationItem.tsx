import { Box, Paper, Typography, Chip, Skeleton } from "@mui/material";
import { Translation, textIndices } from "../App";

interface TranslationItemProps {
  translation: Translation;
  isHovered: boolean;
  onHover: (indices: textIndices) => void;
  onUnHover: () => void;
}

const TranslationItem: React.FC<TranslationItemProps> = ({
  translation,
  isHovered,
  onHover,
  onUnHover,
}) => (
  <Box key={translation.id} sx={{ position: "relative", mt: 2 }}>
    {translation.status !== "loading" && (
      <Chip label={translation.label} sx={{ mb: 1 }} />
    )}
    <Paper
      variant={
        translation.status === "loading"
          ? "translationBoxLoading"
          : "translationBoxNonEmpty"
      }
      sx={{
        p: 2,
        display: "flex",
        flexDirection: "column",
        gap: 1,
        ...(isHovered && {
          backgroundColor: "#4481FD4D",
          cursor: "url('/HoveredMouse.svg') 0 0, pointer",
        }),
      }}
      onMouseEnter={() => onHover(translation.textIndices)}
      onMouseLeave={onUnHover}
      onMouseDown={(e) => e.preventDefault()}
    >
      {translation.status === "loading" ? (
        <>
          <Skeleton variant="rounded" height={12} />
          <Skeleton variant="rounded" width="80%" height={12} />
        </>
      ) : translation.status === "error" ? (
        <Typography variant="translationTextHolder" color="error">
          Translation error
        </Typography>
      ) : (
        <Typography variant="translationTextHolder" color="text.secondary">
          {translation.translatedText}
        </Typography>
      )}
    </Paper>
  </Box>
);

export default TranslationItem;