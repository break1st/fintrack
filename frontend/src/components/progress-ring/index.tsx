import React from "react"
import { motion } from "framer-motion"
import { useTheme } from "@contexts/hooks"

interface ProgressRingProps {
  /** 0-100 */
  value: number
  size?: number
  stroke?: number
  color?: string
  /** Conteudo central (ex.: percentual). */
  children?: React.ReactNode
}

/** Anel de progresso circular animado (usado nas Metas de Economia). */
const ProgressRing: React.FC<ProgressRingProps> = ({
  value,
  size = 120,
  stroke = 10,
  color = "#338BF2",
  children,
}) => {
  const { mode } = useTheme()
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const pct = Math.max(0, Math.min(value, 100))
  const offset = circumference - (pct / 100) * circumference

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={mode === "dark" ? "#26314A" : "#E7EAF0"}
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>
    </div>
  )
}

export default ProgressRing
