import React from "react"
import styled from "styled-components"
import CategoryIcon from "@components/icon"
import { ICONES_CATEGORIA } from "@utils/constants"

interface IconPickerProps {
  value: string
  onChange: (icone: string) => void
}

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 8px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}px) {
    grid-template-columns: repeat(6, 1fr);
  }
`

const Cell = styled.button<{ $active: boolean }>`
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ $active, theme }) => ($active ? theme.colors.primary : theme.colors.border)};
  background: ${({ $active, theme }) => ($active ? theme.colors.primarySoft : theme.colors.surfaceAlt)};
  color: ${({ $active, theme }) => ($active ? theme.colors.primary : theme.colors.textSoft)};
  transition: 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`

/** Seletor de icone (lucide-react) para categorias. */
const IconPicker: React.FC<IconPickerProps> = ({ value, onChange }) => {
  return (
    <Grid>
      {ICONES_CATEGORIA.map((icone) => (
        <Cell
          key={icone}
          type="button"
          $active={value === icone}
          onClick={() => onChange(icone)}
          aria-label={icone}
        >
          <CategoryIcon name={icone} size={18} />
        </Cell>
      ))}
    </Grid>
  )
}

export default IconPicker
