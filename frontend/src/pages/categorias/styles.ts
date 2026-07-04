import styled from "styled-components"
import { motion } from "framer-motion"

export const Section = styled.section`
  margin-bottom: 32px;
`

export const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: ${({ theme }) => theme.text.large};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 14px;

  span {
    font-size: ${({ theme }) => theme.text.small};
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textFaint};
  }
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 14px;
`

export const CategoryCard = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 14px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  padding: 16px;

  .info {
    flex: 1;
    min-width: 0;
    strong {
      display: block;
      font-size: ${({ theme }) => theme.text.regular};
      color: ${({ theme }) => theme.colors.text};
    }
    span {
      font-size: ${({ theme }) => theme.text.xsmall};
      color: ${({ theme }) => theme.colors.textSoft};
    }
  }

  .actions {
    display: flex;
    gap: 2px;
    button {
      display: flex;
      width: 30px;
      height: 30px;
      align-items: center;
      justify-content: center;
      border-radius: ${({ theme }) => theme.radius.sm};
      color: ${({ theme }) => theme.colors.textFaint};
      transition: 0.15s ease;
      &:hover {
        background: ${({ theme }) => theme.colors.surfaceHover};
        color: ${({ theme }) => theme.colors.text};
      }
    }
  }
`

export const IconCircle = styled.div<{ $color: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  color: #fff;
  background: ${({ $color }) => $color};
  flex-shrink: 0;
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
