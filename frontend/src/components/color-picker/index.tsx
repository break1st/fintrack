import React from "react"
import styled from "styled-components"
import { Check } from "lucide-react"
import { CORES_PALETA } from "@utils/constants"

interface ColorPickerProps {
  value: string
  onChange: (color: string) => void
}

const Grid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`

const Swatch = styled.button<{ $color: string; $active: boolean }>`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  border: 2px solid ${({ $active, theme }) => ($active ? theme.colors.text : "transparent")};
  transition: transform 0.15s ease;

  &:hover {
    transform: scale(1.12);
  }
`

/** Seletor de cor por swatches (categorias e contas). */
const ColorPicker: React.FC<ColorPickerProps> = ({ value, onChange }) => {
  return (
    <Grid>
      {CORES_PALETA.map((cor) => (
        <Swatch
          key={cor}
          type="button"
          $color={cor}
          $active={value.toLowerCase() === cor.toLowerCase()}
          onClick={() => onChange(cor)}
          aria-label={cor}
        >
          {value.toLowerCase() === cor.toLowerCase() && <Check size={16} />}
        </Swatch>
      ))}
    </Grid>
  )
}

export default ColorPicker
