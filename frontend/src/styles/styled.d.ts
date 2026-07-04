import "styled-components"

// Augmenta o DefaultTheme do styled-components com o formato de tema do FinTrack.
declare module "styled-components" {
  export interface DefaultTheme {
    mode: "light" | "dark"
    colors: {
      primary: string
      primaryStrong: string
      primarySoft: string
      income: string
      incomeSoft: string
      expense: string
      expenseSoft: string
      warning: string
      info: string
      bg: string
      surface: string
      surfaceAlt: string
      surfaceHover: string
      border: string
      text: string
      textSoft: string
      textFaint: string
      sidebar: string
      sidebarText: string
      sidebarActive: string
      overlay: string
    }
    shadow: {
      sm: string
      md: string
      lg: string
    }
    gradients: {
      primary: string
      income: string
      expense: string
    }
    text: {
      xxlarge: string
      xlarge: string
      large: string
      regular: string
      small: string
      xsmall: string
      xxsmall: string
    }
    radius: {
      sm: string
      md: string
      lg: string
      pill: string
    }
    breakpoints: {
      mobile: number
      tablet: number
      desktop: number
    }
  }
}
