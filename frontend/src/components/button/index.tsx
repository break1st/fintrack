import React from "react"
import { Loader2 } from "lucide-react"
import { StyledButton, ButtonVariant } from "./styles"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  fullWidth?: boolean
  loading?: boolean
  icon?: React.ReactNode
}

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  fullWidth,
  loading,
  icon,
  children,
  disabled,
  ...rest
}) => {
  return (
    <StyledButton
      $variant={variant}
      $fullWidth={fullWidth}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? <Loader2 className="spin" size={18} style={{ animation: "spin 1s linear infinite" }} /> : icon}
      {children}
    </StyledButton>
  )
}

export default Button
