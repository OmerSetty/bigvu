import { Box, Paper, Typography, Chip, Skeleton } from "@mui/material";
import TranslationItem from "./TranslationItem";
import { Translation, textIndices } from "../App";

interface TranslationsListProps {
  translations: Translation[];
  curHoveredTextIndices: textIndices;
  onHover: (indices: textIndices) => void;
  onUnHover: () => void;
}

const TranslationsList: React.FC<TranslationsListProps> = ({
  translations,
  curHoveredTextIndices,
  onHover,
  onUnHover,
}) => {
  if (translations.length === 0) {
    return (
      <Paper variant="translationBoxEmpty">
        <Typography variant="translationTextHolder" color="text.secondary">
          No translations, start by selecting a text
        </Typography>
      </Paper>
    );
  }

  return (
    <>
      {translations.map((translation) => {
        const isHovered =
          curHoveredTextIndices.endIndex !== 0 &&
          translation.textIndices.startIndex === curHoveredTextIndices.startIndex &&
          translation.textIndices.endIndex === curHoveredTextIndices.endIndex;
        return (
          <TranslationItem
            key={translation.id}
            translation={translation}
            isHovered={isHovered}
            onHover={onHover}
            onUnHover={onUnHover}
          />
        );
      })}
    </>
  );
};

export default TranslationsList;