import styled from "styled-components"
import { motion } from "framer-motion"

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 18px;
`

export const GoalCard = styled(motion.div)`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  padding: 22px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;

  .head {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 6px;

    strong {
      font-size: ${({ theme }) => theme.text.regular};
      color: ${({ theme }) => theme.colors.text};
    }

    .actions button {
      display: inline-flex;
      width: 30px;
      height: 30px;
      align-items: center;
      justify-content: center;
      border-radius: ${({ theme }) => theme.radius.sm};
      color: ${({ theme }) => theme.colors.textFaint};
      &:hover {
        background: ${({ theme }) => theme.colors.surfaceHover};
        color: ${({ theme }) => theme.colors.text};
      }
    }
  }

  .ring-value {
    font-size: ${({ theme }) => theme.text.large};
    font-weight: 800;
    color: ${({ theme }) => theme.colors.text};
  }
  .ring-label {
    font-size: ${({ theme }) => theme.text.xxsmall};
    color: ${({ theme }) => theme.colors.textFaint};
  }

  .amounts {
    font-size: ${({ theme }) => theme.text.small};
    color: ${({ theme }) => theme.colors.textSoft};
  }

  .projection {
    width: 100%;
    margin-top: 8px;
    padding: 12px;
    border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.surfaceAlt};
    font-size: ${({ theme }) => theme.text.xsmall};
    color: ${({ theme }) => theme.colors.textSoft};
    line-height: 1.6;

    b {
      color: ${({ theme }) => theme.colors.text};
    }
  }
`

export const FormGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`

export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
`
