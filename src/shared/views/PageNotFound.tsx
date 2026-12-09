import Link from "@mui/material/Link"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import { useTranslation } from "react-i18next"
import { Link as RouterLink } from "react-router"

import { UtilsPagePath } from "../models"

export default function PageNotFound() {
  const { t } = useTranslation()

  return (
    <Stack sx={{ minHeight: "100vh", alignItems: "center", justifyContent: "center", gap: 2 }}>
      <Typography variant="h3" component="h1">
        404
      </Typography>
      <Typography sx={{ color: "text.secondary" }}>{t("utils.not_found.message")}</Typography>
      <Link component={RouterLink} to={UtilsPagePath.LANDING_PAGE} underline="hover">
        {t("utils.common.back_home")}
      </Link>
    </Stack>
  )
}
