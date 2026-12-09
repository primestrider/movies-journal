import CssBaseline from "@mui/material/CssBaseline"
import { ThemeProvider } from "@mui/material/styles"
import type { PropsWithChildren } from "react"

import { theme } from "./theme"

/**
 * Provide the MUI theme and CssBaseline (global reset, background and font).
 *
 * @param props.children - The app tree that uses MUI components.
 */
export function MuiProvider({ children }: PropsWithChildren) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}
