import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { RouterProvider, createMemoryRouter } from "react-router"
import { describe, expect, it } from "vitest"

import "@/plugins/language"

import AppLayout from "./AppLayout"

/**
 * Render the layout at a path, with a stub page per route.
 *
 * @param path - The URL the router starts at.
 */
function renderAt(path: string) {
  const router = createMemoryRouter(
    [
      {
        Component: AppLayout,
        children: [
          { path: "/", element: <h1>Home page</h1> },
          { path: "/discover", element: <h1>Discover page</h1> },
          { path: "/journal", element: <h1>Journal page</h1> },
        ],
      },
    ],
    { initialEntries: [path] },
  )
  render(<RouterProvider router={router} />)
}

describe("AppLayout", () => {
  it("renders the page inside main, with the TMDB notice in the footer", () => {
    renderAt("/journal")

    expect(within(screen.getByRole("main")).getByRole("heading")).toHaveTextContent("Journal page")
    expect(screen.getByRole("contentinfo")).toHaveTextContent(/uses the TMDB API/)
  })

  it("marks only the link of the current route as the current page", () => {
    renderAt("/discover")

    const nav = screen.getByRole("navigation", { name: "Main" })
    expect(within(nav).getByRole("link", { name: "Discover" })).toHaveAttribute(
      "aria-current",
      "page",
    )
    expect(within(nav).getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current")
  })

  it("opens the menu drawer and navigates from it, closing the drawer", async () => {
    const user = userEvent.setup()
    renderAt("/")

    // jsdom is 1024px wide, past the `md` breakpoint, so the mobile menu and drawer are
    // display:none there. Hidden elements have no accessible name, so query by label and text.
    const menuButton = screen.getByLabelText("Open menu")
    expect(menuButton).toHaveAttribute("aria-expanded", "false")

    await user.click(menuButton)
    const drawer = screen.getByRole("presentation", { hidden: true })
    await user.click(within(drawer).getByText("Journal"))

    // The page is aria-hidden until the drawer's exit transition ends.
    expect(await screen.findByRole("heading", { name: "Journal page" })).toBeInTheDocument()
    expect(menuButton).toHaveAttribute("aria-expanded", "false")
  })
})
