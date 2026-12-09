import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import { useTranslation } from "react-i18next"

/**
 * Home page. Placeholder until the trending list and latest journal entries are built.
 */
export default function LandingPageView() {
  const { t } = useTranslation()

  return (
    <Stack sx={{ gap: 1.5, maxWidth: 640 }}>
      <Typography variant="h3" component="h1">
        {t("utils.pages.home_title")}
      </Typography>
      <Typography sx={{ color: "text.secondary" }}>{t("utils.pages.home_description")}</Typography>
    </Stack>
  )
}
