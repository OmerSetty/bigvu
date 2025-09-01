import { createTheme, ThemeOptions } from '@mui/material/styles';

import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/800.css";

const defaultTheme = createTheme();

interface IThemeOptions extends ThemeOptions { }

declare module '@mui/material/styles' {
  interface TypographyVariants {
    translationInfo: React.CSSProperties;
    translationsHeadline: React.CSSProperties;
    translationResult: React.CSSProperties;
    translationBoxEmpty: React.CSSProperties;
    translationBoxNonEmpty: React.CSSProperties;
    translationTextHolder: React.CSSProperties;
  }
  interface TypographyVariantsOptions {
    translationInfo?: React.CSSProperties;
    translationsHeadline?: React.CSSProperties;
    translationResult?: React.CSSProperties;
    translationBoxEmpty?: React.CSSProperties;
    translationBoxNonEmpty?: React.CSSProperties;
    translationTextHolder?: React.CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    translationInfo: true;
    translationsHeadline: true;
    translationResult: true;
    translationBoxEmpty: true;
    translationBoxNonEmpty: true;
    translationTextHolder: true;
  }
}

declare module '@mui/material/Paper' {
  interface PaperPropsVariantOverrides {
    translationBoxEmpty: true;
    translationBoxNonEmpty: true;
    translationBoxLoading: true;
  }
}

export const theme = createTheme({
  typography: {
    fontFamily: "Inter, sans-serif",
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
      fontWeight: 800,
      fontSize: "14px",
      lineHeight: "100%",
      letterSpacing: "0px",
      textAlign: "center",
    },
    translationsHeadline: {
      marginTop: '20px',
      fontWeight: 600,
      fontSize: "24px",
      lineHeight: "100%",
      letterSpacing: "0px",
      color: '#253658'
    },
    translationTextHolder: {
      fontWeight: 400,
      fontSize: "16px",
      lineHeight: "140%",
      letterSpacing: "0px",
      color: "#253658",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          minHeight: "100vh",
          margin: 0,
          background: "linear-gradient(to bottom, #F4FBFE, #F6F8FF)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: "20px",
          fontWeight: 500,
          fontSize: "14px",
          lineHeight: "140%",
          letterSpacing: "0px",
          backgroundColor: "#FFFFFF4D",
          padding: '4px 8px',
          color: "#FFFFFF99",
          "&:hover": {
            backgroundColor: "#FFFFFF66",
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          width: '653px',
          backgroundColor: '#FFFFFF',
          borderRadius: '20px',
          padding: '8px',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: '10px',
          "& fieldset": {
            border: "none",
          },
          "&:hover fieldset": {
            border: "none",
          },
          "&.Mui-focused fieldset": {
            border: "none",
          },
          "& ::selection": {
            backgroundColor: "#00ABFE4D",
          },
        },
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      variants: [
        {
          props: { variant: 'translationBoxEmpty' },
          style: {
            width: '653px',
            backgroundColor: '#4481FD14',
            borderRadius: '20px',
            padding: '24px',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: '10px',
            "& fieldset": {
              border: "none",
            },
            "&:hover fieldset": {
              border: "none",
            },
            "&.Mui-focused fieldset": {
              border: "none",
            },
          },
        },
        {
          props: { variant: 'translationBoxNonEmpty' },
          style: {
            width: '653px',
            backgroundColor: '#FFFFFF',
            borderRadius: '20px',
            padding: '24px',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: '10px',
            "& fieldset": {
              border: "none",
            },
            "&:hover fieldset": {
              border: "none",
            },
            "&.Mui-focused fieldset": {
              border: "none",
            },
          },
        },
        {
          props: { variant: "translationBoxLoading" },
          style: {
            backgroundColor: "#4481FD14",
            borderRadius: "20px",
            padding: "24px",
            opacity: 0.7,
          },
        },
      ],
    },
    MuiMenu: {
      defaultProps: {
      disableAutoFocus: true,
      disableEnforceFocus: true,
      disableRestoreFocus: true,
      slotProps: {
        paper: {
          sx: {
            borderRadius: "10px",
            backgroundColor: "#FFFFFF",
            boxShadow: "0px 24px 48px rgba(0, 0, 0, 0.12)",
            minWidth: 288,
            minHeight: 188,
          },
        },
        list: {
          sx: {
            p: 0,
            display: "flex",
            flexDirection: "column",
            color: '#253658',
            fontFamily: "Inter, sans-serif",
            fontWeight: 400,
            fontSize: 14,
            lineHeight: "140%",
            letterSpacing: 0,
          },
        },
      },
    },
      styleOverrides: {
        paper: {
          borderRadius: "10px",
          // padding: "12px 0",
          backgroundColor: "#FFFFFF",
          boxShadow: "0px 24px 48px rgba(0, 0, 0, 0.12)",
          minWidth: "288px",
          minHeight: "188px",
        },
        list: {
          padding: 0,
          display: "flex",
          flexDirection: "column",
          color: '#253658',
          fontFamily: "Inter, sans-serif",
          fontWeight: 400,
          fontStyle: "normal",
          fontSize: "14px",
          lineHeight: "140%",
          letterSpacing: "0px",
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          padding: "8px 24px",
          "&:hover": {
            backgroundColor: "rgba(25, 118, 210, 0.08)",
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({
          position: "absolute",
          right: `calc(100% + ${theme.spacing(1.5)})`,
          backgroundColor: "#4481FD99",
          color: "#fff",
          fontWeight: "bold",
          height: 28,
          borderRadius: 0,
          clipPath:
            "polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%)",
          "& .MuiChip-label": {
            paddingLeft: '12px',
            paddingRight: '29px',
          },
        }),
        label: {
          fontWeight: 600,
          fontSize: '12px',
          lineHeight: '24px',
          letterSpacing: 0,
          textAlign: 'center',
          color: '#FFFFFF',
        },
      },
    },
  },
} as IThemeOptions);