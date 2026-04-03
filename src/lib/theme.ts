import { extendTheme, type ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "light",
  useSystemColorMode: false,
};

const theme = extendTheme({
  config,
  fonts: {
    heading: "'Playfair Display', Georgia, serif",
    body: "'DM Sans', system-ui, sans-serif",
  },
  colors: {
    brand: {
      50: "#FFF7ED",
      100: "#FFEDD5",
      200: "#FED7AA",
      300: "#FDBA74",
      400: "#FB923C",
      500: "#F97316",
      600: "#EA580C",
      700: "#C2410C",
      800: "#9A3412",
      900: "#7C2D12",
    },
    stone: {
      50: "#FAFAF9",
      100: "#F5F5F4",
      200: "#E7E5E4",
      300: "#D6D3D1",
      400: "#A8A29E",
      500: "#78716C",
      600: "#57534E",
      700: "#44403C",
      800: "#292524",
      900: "#1C1917",
    },
    accent: {
      green: "#16A34A",
      red: "#DC2626",
      gold: "#D97706",
    },
  },
  styles: {
    global: {
      body: {
        bg: "stone.50",
        color: "stone.800",
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: "500",
        borderRadius: "2px",
        letterSpacing: "0.02em",
      },
      variants: {
        solid: {
          bg: "brand.600",
          color: "white",
          _hover: { bg: "brand.700" },
        },
        outline: {
          borderColor: "stone.300",
          color: "stone.700",
          _hover: { bg: "stone.100" },
        },
        ghost: {
          color: "stone.600",
          _hover: { bg: "stone.100" },
        },
      },
    },
    Input: {
      variants: {
        outline: {
          field: {
            borderColor: "stone.300",
            borderRadius: "2px",
            _focus: { borderColor: "brand.500", boxShadow: "0 0 0 1px #F97316" },
          },
        },
      },
      defaultProps: { variant: "outline" },
    },
    Select: {
      variants: {
        outline: {
          field: {
            borderColor: "stone.300",
            borderRadius: "2px",
            _focus: { borderColor: "brand.500", boxShadow: "0 0 0 1px #F97316" },
          },
        },
      },
      defaultProps: { variant: "outline" },
    },
    Card: {
      baseStyle: {
        container: {
          borderRadius: "4px",
          overflow: "hidden",
          border: "1px solid",
          borderColor: "stone.200",
          bg: "white",
          _hover: { boxShadow: "lg", borderColor: "stone.300" },
          transition: "all 0.2s ease",
        },
      },
    },
    Badge: {
      baseStyle: {
        borderRadius: "2px",
        textTransform: "none",
        fontWeight: "500",
        fontSize: "xs",
        letterSpacing: "0.02em",
      },
    },
    Modal: {
      baseStyle: {
        dialog: { borderRadius: "4px" },
      },
    },
  },
  shadows: {
    card: "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
    cardHover: "0 10px 25px rgba(0,0,0,0.08), 0 4px 10px rgba(0,0,0,0.05)",
  },
});

export default theme;
