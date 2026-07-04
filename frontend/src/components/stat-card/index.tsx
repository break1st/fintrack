import React from "react"
import styled from "styled-components"
import { motion } from "framer-motion"
import { useCountUp } from "@hooks/useCountUp"
import { formatCurrency } from "@utils/format"
import { rgba } from "@utils/format"

interface StatCardProps {
  label: string
  value: number
  icon: React.ReactNode
  color: string
  /** Quando true, formata como moeda; senao mostra o numero puro. */
  currency?: boolean
  hint?: React.ReactNode
  delay?: number
}

const Wrapper = styled(motion.div)`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`

const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  span {
    font-size: ${({ theme }) => theme.text.small};
    color: ${({ theme }) => theme.colors.textSoft};
    font-weight: 500;
  }
`

const IconBox = styled.div<{ $color: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: ${({ theme }) => theme.radius.md};
  color: ${({ $color }) => $color};
  background: ${({ $color }) => rgba($color, 0.14)};
`

const Value = styled.strong`
  font-size: ${({ theme }) => theme.text.xxlarge};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`

/** Cartao de indicador com contador animado (efeito "count up"). */
const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon,
  color,
  currency = true,
  hint,
  delay = 0,
}) => {
  const animated = useCountUp(value)
  const display = currency
    ? formatCurrency(animated)
    : Math.round(animated).toLocaleString("pt-BR")

  return (
    <Wrapper
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <Top>
        <span>{label}</span>
        <IconBox $color={color}>{icon}</IconBox>
      </Top>
      <Value>{display}</Value>
      {hint}
    </Wrapper>
  )
}

export default StatCard
