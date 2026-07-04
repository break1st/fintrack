import styled from "styled-components"

export const Layout = styled.div`
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 18px;
  align-items: start;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}px) {
    grid-template-columns: 1fr;
  }
`

export const Panel = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  padding: 20px;

  h3 {
    font-size: ${({ theme }) => theme.text.regular};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 16px;
  }
`

export const Control = styled.div`
  margin-bottom: 18px;

  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;
    font-size: ${({ theme }) => theme.text.small};

    .name {
      display: flex;
      align-items: center;
      gap: 8px;
      color: ${({ theme }) => theme.colors.text};
      font-weight: 500;
    }
    .val {
      font-weight: 700;
      color: ${({ theme }) => theme.colors.primary};
    }
  }

  .dot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    border-radius: 7px;
    color: #fff;
  }
`

export const Slider = styled.input<{ $accent?: string }>`
  width: 100%;
  -webkit-appearance: none;
  appearance: none;
  height: 6px;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.surfaceHover};
  outline: none;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: ${({ $accent, theme }) => $accent ?? theme.colors.primary};
    cursor: pointer;
    box-shadow: ${({ theme }) => theme.shadow.sm};
  }
  &::-moz-range-thumb {
    width: 18px;
    height: 18px;
    border: none;
    border-radius: 50%;
    background: ${({ $accent, theme }) => $accent ?? theme.colors.primary};
    cursor: pointer;
  }
`

export const Result = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 18px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}px) {
    grid-template-columns: 1fr;
  }
`

export const ResultBox = styled.div<{ $accent: string }>`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-left: 4px solid ${({ $accent }) => $accent};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 14px;
  background: ${({ theme }) => theme.colors.surfaceAlt};

  span {
    font-size: ${({ theme }) => theme.text.xsmall};
    color: ${({ theme }) => theme.colors.textSoft};
  }
  strong {
    display: block;
    margin-top: 4px;
    font-size: ${({ theme }) => theme.text.large};
    color: ${({ theme }) => theme.colors.text};
  }
`

export const ChartArea = styled.div`
  position: relative;
  height: 320px;
`

export const Horizon = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 16px;

  button {
    padding: 6px 14px;
    border-radius: ${({ theme }) => theme.radius.pill};
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.textSoft};
    font-size: ${({ theme }) => theme.text.small};
    font-weight: 600;

    &.active {
      background: ${({ theme }) => theme.colors.primary};
      border-color: ${({ theme }) => theme.colors.primary};
      color: #fff;
    }
  }
`
