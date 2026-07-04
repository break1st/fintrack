import React from "react"
import styled from "styled-components"
import { motion } from "framer-motion"

interface ProgressBarProps {
  /** 0-100 (pode passar de 100; a barra satura visualmente). */
  value: number
  /** Cor explicita; se ausente, escolhe verde/amarelo/vermelho pelo percentual. */
  color?: string
  height?: number
}

/** Cor semaforica conforme o percentual de uso do orcamento. */
export function corPorPercentual(pct: number): string {
  if (pct >= 100) return "#EF4444"
  if (pct >= 80) return "#F59E0B"
  return "#16A34A"
}

const Track = styled.div<{ $height: number }>`
  width: 100%;
  height: ${({ $height }) => $height}px;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.surfaceHover};
  overflow: hidden;
`

const Fill = styled(motion.div)<{ $color: string }>`
  height: 100%;
  border-radius: 999px;
  background: ${({ $color }) => $color};
`

const ProgressBar: React.FC<ProgressBarProps> = ({ value, color, height = 10 }) => {
  const pct = Math.max(0, Math.min(value, 100))
  const fillColor = color ?? corPorPercentual(value)

  return (
    <Track $height={height}>
      <Fill
        $color={fillColor}
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
    </Track>
  )
}

export default ProgressBar
