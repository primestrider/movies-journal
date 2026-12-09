import Box from "@mui/material/Box"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import { useTranslation } from "react-i18next"

const highlight = { color: "primary.main", fontWeight: 600 } as const

export default function LandingPageView() {
  const { t } = useTranslation()

  return (
    <Stack sx={{ minHeight: "100vh", alignItems: "center", justifyContent: "center", px: 3 }}>
      <Box sx={{ maxWidth: 672, textAlign: "center", animation: "fade-in 0.8s ease-out" }}>
        <Typography variant="h2" component="h1" sx={{ mb: 2 }}>
          <Box component="span" sx={{ color: "primary.main" }}>
            React
          </Box>{" "}
          Boilerplate
        </Typography>

        <Typography
          variant="h6"
          component="p"
          sx={{ mb: 3, fontFamily: "inherit", fontWeight: 400, color: "text.secondary" }}
        >
          {t("utils.landing.description_prefix")}{" "}
          <Box component="span" sx={highlight}>
            React 19
          </Box>
          ,{" "}
          <Box component="span" sx={highlight}>
            TypeScript
          </Box>
          , {t("utils.landing.and")}{" "}
          <Box component="span" sx={highlight}>
            Material UI
          </Box>
          .
        </Typography>

        <Stack sx={{ alignItems: "center", gap: 1 }}>
          <Typography sx={{ color: "text.secondary" }}>
            {t("utils.landing.generate_hint")}
          </Typography>
          <Box
            component="code"
            sx={{
              px: 1.5,
              py: 0.5,
              borderRadius: 1,
              bgcolor: "background.paper",
              color: "primary.main",
            }}
          >
            npm run create-feature my-feature
          </Box>
        </Stack>
      </Box>

      <Typography
        component="footer"
        variant="body2"
        sx={{ mt: 10, color: "text.disabled", animation: "fade-in 1.5s ease-out" }}
      >
        © {new Date().getFullYear()} {t("utils.landing.footer")}
      </Typography>
    </Stack>
  )
}
