import styled from "styled-components"
import { motion } from "framer-motion"

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 18px;
`

export const AccountCard = styled(motion.div)<{ $accent: string }>`
  position: relative;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: ${({ $accent }) => $accent};
  }
`

export const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const AccountIcon = styled.div<{ $accent: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.radius.md};
  color: #fff;
  background: ${({ $accent }) => $accent};
`

export const CardActions = styled.div`
  display: flex;
  gap: 4px;

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: ${({ theme }) => theme.radius.sm};
    color: ${({ theme }) => theme.colors.textFaint};
    transition: 0.15s ease;

    &:hover {
      background: ${({ theme }) => theme.colors.surfaceHover};
      color: ${({ theme }) => theme.colors.text};
    }
  }
`

export const Balance = styled.div`
  .label {
    font-size: ${({ theme }) => theme.text.xsmall};
    color: ${({ theme }) => theme.colors.textFaint};
  }
  .value {
    font-size: ${({ theme }) => theme.text.xlarge};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
  }
  .initial {
    margin-top: 4px;
    font-size: ${({ theme }) => theme.text.xsmall};
    color: ${({ theme }) => theme.colors.textSoft};
  }
`

export const FormGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
`
