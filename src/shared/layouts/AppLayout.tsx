import MenuIcon from "@mui/icons-material/Menu"
import AppBar from "@mui/material/AppBar"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Container from "@mui/material/Container"
import Drawer from "@mui/material/Drawer"
import IconButton from "@mui/material/IconButton"
import Link from "@mui/material/Link"
import List from "@mui/material/List"
import ListItem from "@mui/material/ListItem"
import ListItemButton from "@mui/material/ListItemButton"
import ListItemText from "@mui/material/ListItemText"
import Toolbar from "@mui/material/Toolbar"
import Typography from "@mui/material/Typography"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { NavLink, Outlet, Link as RouterLink } from "react-router"

import type { TranslationKey } from "@/plugins/language"

import { UtilsPagePath } from "../models"

/** A destination in the main navigation. */
type NavItem = {
  /** Route path the link opens. */
  to: string
  /** Translation key of the link text. */
  labelKey: TranslationKey
}

const NAV_ITEMS: readonly NavItem[] = [
  { to: UtilsPagePath.LANDING_PAGE, labelKey: "utils.nav.home" },
  { to: UtilsPagePath.DISCOVER, labelKey: "utils.nav.discover" },
  { to: UtilsPagePath.JOURNAL, labelKey: "utils.nav.journal" },
]

const MAIN_ID = "main-content"
const DRAWER_WIDTH = 260

/** Keyboard focus ring: MUI's default focus cue on text buttons is too faint on the dark theme. */
const focusRingSx = {
  "&:focus-visible": { outline: 2, outlineColor: "primary.main", outlineOffset: 2 },
} as const

/** Nav link style: NavLink sets `aria-current="page"` on the link of the current route. */
const navLinkSx = { ...focusRingSx, '&[aria-current="page"]': { color: "primary.main" } } as const

/**
 * App shell for every page: a sticky top bar with the wordmark and main navigation, the page
 * content in a centred container, and a footer with the TMDB attribution that TMDB's terms require.
 * Under the `md` breakpoint the navigation moves into a drawer opened from the menu button.
 */
export default function AppLayout() {
  const { t } = useTranslation()
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  const closeDrawer = () => setIsDrawerOpen(false)

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Link
        href={`#${MAIN_ID}`}
        sx={{
          position: "absolute",
          left: 16,
          top: 8,
          zIndex: "tooltip",
          px: 2,
          py: 1,
          borderRadius: 1,
          bgcolor: "background.paper",
          transform: "translateY(-200%)",
          "&:focus-visible": { ...focusRingSx["&:focus-visible"], transform: "none" },
        }}
      >
        {t("utils.nav.skip_to_content")}
      </Link>

      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "background.default",
          backgroundImage: "none",
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ gap: 1 }}>
            <IconButton
              edge="start"
              color="inherit"
              aria-label={t("utils.nav.open_menu")}
              aria-controls="app-nav-drawer"
              aria-expanded={isDrawerOpen}
              onClick={() => setIsDrawerOpen(true)}
              sx={{ ...focusRingSx, display: { md: "none" } }}
            >
              <MenuIcon />
            </IconButton>

            <Typography
              variant="h6"
              component={RouterLink}
              to={UtilsPagePath.LANDING_PAGE}
              sx={{ ...focusRingSx, color: "text.primary", textDecoration: "none", mr: "auto" }}
            >
              Movies Journal
            </Typography>

            <Box
              component="nav"
              aria-label={t("utils.nav.label")}
              sx={{ display: { xs: "none", md: "flex" }, gap: 0.5 }}
            >
              {NAV_ITEMS.map((item) => (
                <Button
                  key={item.to}
                  component={NavLink}
                  to={item.to}
                  end
                  color="inherit"
                  sx={{ color: "text.secondary", ...navLinkSx }}
                >
                  {t(item.labelKey)}
                </Button>
              ))}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        id="app-nav-drawer"
        open={isDrawerOpen}
        onClose={closeDrawer}
        sx={{ display: { md: "none" } }}
        slotProps={{ paper: { sx: { width: DRAWER_WIDTH } } }}
      >
        <Typography variant="h6" component="p" sx={{ px: 2, py: 2 }}>
          Movies Journal
        </Typography>
        <Box component="nav" aria-label={t("utils.nav.label")}>
          <List>
            {NAV_ITEMS.map((item) => (
              <ListItem key={item.to} disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={item.to}
                  end
                  onClick={closeDrawer}
                  sx={navLinkSx}
                >
                  <ListItemText primary={t(item.labelKey)} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      <Container
        component="main"
        id={MAIN_ID}
        tabIndex={-1}
        maxWidth="lg"
        sx={{ flex: 1, py: { xs: 3, md: 5 }, outline: "none" }}
      >
        <Outlet />
      </Container>

      <Box component="footer" sx={{ borderTop: 1, borderColor: "divider" }}>
        <Container maxWidth="lg" sx={{ py: 3 }}>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {t("utils.footer.tmdb_notice")}
          </Typography>
        </Container>
      </Box>
    </Box>
  )
}
