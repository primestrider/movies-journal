import "@fontsource-variable/fraunces"
import "@fontsource-variable/inter"
import { createTheme } from "@mui/material/styles"

const headingFont = '"Fraunces Variable", Georgia, serif'

/**
 * App-wide MUI theme: dark, with Inter for UI text and Fraunces (editorial serif) for headings.
 */
export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#f5c518" },
    background: { default: "#111214", paper: "#1a1b1f" },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: '"Inter Variable", system-ui, sans-serif',
    h1: { fontFamily: headingFont, fontWeight: 700 },
    h2: { fontFamily: headingFont, fontWeight: 700 },
    h3: { fontFamily: headingFont, fontWeight: 600 },
    h4: { fontFamily: headingFont, fontWeight: 600 },
    h5: { fontFamily: headingFont, fontWeight: 600 },
    h6: { fontFamily: headingFont, fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
})
