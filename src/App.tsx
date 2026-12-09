import { RouterProvider } from "react-router/dom"

import { MuiProvider } from "./plugins/mui"
import { TanstackProvider } from "./plugins/tanstack"
import router from "./router"

export default function App() {
  return (
    <MuiProvider>
      <TanstackProvider>
        <RouterProvider router={router} />
      </TanstackProvider>
    </MuiProvider>
  )
}
