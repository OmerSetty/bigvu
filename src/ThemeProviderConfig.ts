import { createTheme, ThemeOptions  } from '@mui/material/styles';

const defaultTheme = createTheme();

interface IThemeOptions extends ThemeOptions {}

// 1) Tell TS that Typography has these custom variants
declare module '@mui/material/styles' {
  interface TypographyVariants {
    translationInfo: React.CSSProperties;
    cardSubHeadline: React.CSSProperties;
  }
  interface TypographyVariantsOptions {
    translationInfo?: React.CSSProperties;
    cardSubHeadline?: React.CSSProperties;
  }
}

// 2) Allow <Typography variant="translationInfo" /> in JSX
declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    translationInfo: true;
    cardSubHeadline: true;
  }
}

export const theme = createTheme({
    typography: {
      translationInfo: {
        display: 'flex',    
        flexDirection: 'row',
        alignItems: 'center',
        width: 'auto',       
        height: 'auto',      
        backgroundColor: "#FFFFFF4D",
        padding: '11px 23px',           
        borderRadius: '10px',  
        gap: '8px',            
        fontFamily: "Inter, sans-serif",
        fontWeight: 800,
        fontSize: "14px",
        lineHeight: "100%",
        letterSpacing: "0px",
        textAlign: "center",
      },
      cardSubHeadline: {
      ...defaultTheme.typography.body2,
      display: 'block',
      color: defaultTheme.palette.text.secondary,
      textAlign: 'center',
      },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: "20px",
          fontFamily: "Inter, sans-serif",
          fontWeight: 500,
          fontSize: "14px",
          lineHeight: "140%",
          letterSpacing: "0px",
          backgroundColor: "#FFFFFF4D",
          padding: '4px 8px',
          color: "#FFFFFF99",
          "&:hover": {
            backgroundColor: "#FFFFFF66", // lighter on hover
          },
        },
      },
    },
  },
} as IThemeOptions);