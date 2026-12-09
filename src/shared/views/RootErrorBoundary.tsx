import Button from "@mui/material/Button"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import { useTranslation } from "react-i18next"
import { Link, isRouteErrorResponse, useRouteError } from "react-router"

import { UtilsPagePath } from "../models"

/**
 * Root route error boundary.
 *
 * Catches anything thrown while loading or rendering a route: component errors,
 * failed lazy chunks (e.g. after a new deploy), and `throw data(...)` responses.
 * Add an `ErrorBoundary` to a nested route to contain errors to that area instead.
 *
 * @see https://reactrouter.com/how-to/error-boundary
 */
export default function RootErrorBoundary() {
  const error = useRouteError()
  const { t } = useTranslation()

  let title = t("utils.error_boundary.title")
  let message = t("utils.error_boundary.message")

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`
    message = typeof error.data === "string" ? error.data : message
  } else if (import.meta.env.DEV && error instanceof Error) {
    message = error.message
  }

  if (import.meta.env.DEV) console.error(error)

  return (
    <Stack
      role="alert"
      sx={{
        minHeight: "100vh",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        px: 3,
        textAlign: "center",
      }}
    >
      <Typography variant="h4" component="h1">
        {title}
      </Typography>
      <Typography sx={{ maxWidth: 576, color: "text.secondary" }}>{message}</Typography>

      <Stack direction="row" sx={{ gap: 2 }}>
        <Button variant="contained" onClick={() => window.location.reload()}>
          {t("utils.common.reload")}
        </Button>
        <Button variant="outlined" component={Link} to={UtilsPagePath.LANDING_PAGE} reloadDocument>
          {t("utils.common.back_home")}
        </Button>
      </Stack>
    </Stack>
  )
}
