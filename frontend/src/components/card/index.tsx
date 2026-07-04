import styled from "styled-components"
import { motion } from "framer-motion"

/**
 * Card base do design system: fundo de superficie, cantos arredondados e sombra
 * suave. E um motion.div para permitir animacoes de entrada onde necessario.
 */
const Card = styled(motion.div)`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  padding: 22px;
`

export default Card
