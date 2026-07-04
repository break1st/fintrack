import React from "react"
import * as LucideIcons from "lucide-react"
import { LucideProps, Circle } from "lucide-react"

interface CategoryIconProps extends LucideProps {
  /** Nome do icone em kebab-case (ex.: "heart-pulse"), como salvo na categoria. */
  name?: string
}

/** kebab-case -> PascalCase ("heart-pulse" -> "HeartPulse"). */
function toPascalCase(name: string): string {
  return name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")
}

/**
 * Renderiza dinamicamente um icone do lucide-react a partir do nome salvo na
 * categoria. Cai para um circulo quando o nome nao existe.
 */
const CategoryIcon: React.FC<CategoryIconProps> = ({ name, ...props }) => {
  const icons = LucideIcons as unknown as Record<string, React.FC<LucideProps>>
  const Component = name ? icons[toPascalCase(name)] : undefined
  const Resolved = Component ?? Circle
  return <Resolved {...props} />
}

export default CategoryIcon
