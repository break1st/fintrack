import styled from "styled-components"
import { motion } from "framer-motion"

export const CalendarCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  padding: 20px;
`

export const Weekdays = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
  margin-bottom: 8px;

  span {
    text-align: center;
    font-size: ${({ theme }) => theme.text.xsmall};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textFaint};
    text-transform: uppercase;
  }
`

export const DaysGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
`

export const DayCell = styled(motion.button)<{ $tone: "none" | "pos" | "neg"; $today: boolean }>`
  aspect-ratio: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  padding: 8px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid
    ${({ theme, $today }) => ($today ? theme.colors.primary : theme.colors.border)};
  background: ${({ theme, $tone }) =>
    $tone === "pos"
      ? theme.colors.incomeSoft
      : $tone === "neg"
        ? theme.colors.expenseSoft
        : theme.colors.surfaceAlt};
  cursor: ${({ $tone }) => ($tone === "none" ? "default" : "pointer")};
  transition: transform 0.12s ease;
  min-height: 62px;
  text-align: left;

  &:hover {
    transform: ${({ $tone }) => ($tone === "none" ? "none" : "translateY(-2px)")};
  }

  .num {
    font-size: ${({ theme }) => theme.text.small};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text};
  }

  .net {
    font-size: 10px;
    font-weight: 700;
    color: ${({ $tone, theme }) =>
      $tone === "pos" ? theme.colors.income : $tone === "neg" ? theme.colors.expense : "transparent"};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}px) {
    padding: 5px;
    min-height: 48px;
    .net {
      font-size: 8px;
    }
  }
`

export const Empty = styled.div``

export const Legend = styled.div`
  display: flex;
  gap: 18px;
  margin-top: 16px;
  font-size: ${({ theme }) => theme.text.xsmall};
  color: ${({ theme }) => theme.colors.textSoft};

  span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  i {
    width: 12px;
    height: 12px;
    border-radius: 4px;
    display: inline-block;
  }
`

export const DayList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  .item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px;
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.colors.surfaceAlt};

    .dot {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 34px;
      border-radius: 9px;
      color: #fff;
    }
    .meta {
      flex: 1;
      strong {
        display: block;
        font-size: ${({ theme }) => theme.text.small};
        color: ${({ theme }) => theme.colors.text};
      }
      span {
        font-size: ${({ theme }) => theme.text.xsmall};
        color: ${({ theme }) => theme.colors.textFaint};
      }
    }
  }
`
