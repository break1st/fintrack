import React from "react"
import { FieldWrapper, Label, ErrorText } from "./styles"

export { Input, Select, Textarea } from "./styles"

interface FieldProps {
  label: string
  htmlFor?: string
  error?: string
  children: React.ReactNode
}

/** Envolve um controle com label e mensagem de erro (integra com react-hook-form). */
export const Field: React.FC<FieldProps> = ({ label, htmlFor, error, children }) => {
  return (
    <FieldWrapper>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error && <ErrorText>{error}</ErrorText>}
    </FieldWrapper>
  )
}
