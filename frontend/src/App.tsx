import React from "react"
import { Toaster } from "react-hot-toast"
import { useTheme } from "@contexts/hooks"
import AppRoutes from "@src/routes"

const App: React.FC = () => {
  const { mode } = useTheme()

  return (
    <>
      <AppRoutes />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: mode === "dark" ? "#1A2338" : "#FFFFFF",
            color: mode === "dark" ? "#EAF0F8" : "#1F2733",
            border: `1px solid ${mode === "dark" ? "#26314A" : "#E7EAF0"}`,
            fontSize: "14px",
          },
        }}
      />
    </>
  )
}

export default App
