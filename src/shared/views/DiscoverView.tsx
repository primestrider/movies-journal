import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import { useTranslation } from "react-i18next"

/**
 * Discover page. Placeholder until the TMDB movie lists are built.
 */
export default function DiscoverView() {
  const { t } = useTranslation()

  return (
    <Stack sx={{ gap: 1.5, maxWidth: 640 }}>
      <Typography variant="h3" component="h1">
        {t("utils.pages.discover_title")}
      </Typography>
      <Typography sx={{ color: "text.secondary" }}>
        {t("utils.pages.discover_description")}
      </Typography>
    </Stack>
  )
}
