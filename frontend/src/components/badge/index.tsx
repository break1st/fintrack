import React from "react"
import styled from "styled-components"
import { rgba } from "@utils/format"

interface BadgeProps {
  /** Cor base (hex). Padrao usa o primary do tema. */
  color?: string
  children: React.ReactNode
}

const Chip = styled.span<{ $color: string }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: ${({ theme }) => theme.radius.pill};
  font-size: ${({ theme }) => theme.text.xsmall};
  font-weight: 600;
  color: ${({ $color }) => $color};
  background: ${({ $color }) => rgba($color, 0.14)};
  white-space: nowrap;
`

const Badge: React.FC<BadgeProps> = ({ color, children }) => {
  return <Chip $color={color ?? "#338BF2"}>{children}</Chip>
}

export default Badge
