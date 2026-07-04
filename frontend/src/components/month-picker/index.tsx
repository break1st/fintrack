import React from "react"
import styled from "styled-components"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { formatMonthLabel } from "@utils/format"
import { shiftMonth } from "@utils/date"

interface MonthPickerProps {
  value: string // "YYYY-MM"
  onChange: (mes: string) => void
}

const Wrapper = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: 4px;

  span {
    min-width: 130px;
    text-align: center;
    font-size: ${({ theme }) => theme.text.small};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text};
    text-transform: capitalize;
  }
`

const Arrow = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: ${({ theme }) => theme.radius.sm};
  color: ${({ theme }) => theme.colors.textSoft};
  transition: 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceHover};
    color: ${({ theme }) => theme.colors.text};
  }
`

/** Seletor de mes com setas (usado no Dashboard e no Orcamento). */
const MonthPicker: React.FC<MonthPickerProps> = ({ value, onChange }) => {
  return (
    <Wrapper>
      <Arrow onClick={() => onChange(shiftMonth(value, -1))} aria-label="Mes anterior">
        <ChevronLeft size={18} />
      </Arrow>
      <span>{formatMonthLabel(value)}</span>
      <Arrow onClick={() => onChange(shiftMonth(value, 1))} aria-label="Proximo mes">
        <ChevronRight size={18} />
      </Arrow>
    </Wrapper>
  )
}

export default MonthPicker
