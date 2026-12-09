import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import { useTranslation } from "react-i18next"

/**
 * Journal page. Placeholder until the watched-film entries are built.
 */
export default function JournalView() {
  const { t } = useTranslation()

  return (
    <Stack sx={{ gap: 1.5, maxWidth: 640 }}>
      <Typography variant="h3" component="h1">
        {t("utils.pages.journal_title")}
      </Typography>
      <Typography sx={{ color: "text.secondary" }}>
        {t("utils.pages.journal_description")}
      </Typography>
    </Stack>
  )
}
