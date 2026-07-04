import styled from "styled-components"

export const Summary = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 22px;
`

export const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`

export const BudgetCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  padding: 18px 20px;
`

export const CardHead = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;

  .icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    color: #fff;
    flex-shrink: 0;
  }

  .title {
    flex: 1;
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

  .pct {
    font-weight: 700;
    font-size: ${({ theme }) => theme.text.regular};
  }
`

export const SliderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 14px;

  label {
    font-size: ${({ theme }) => theme.text.xsmall};
    color: ${({ theme }) => theme.colors.textFaint};
    white-space: nowrap;
  }

  output {
    font-size: ${({ theme }) => theme.text.small};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
    white-space: nowrap;
    min-width: 96px;
    text-align: right;
  }
`

export const Slider = styled.input`
  flex: 1;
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
    background: ${({ theme }) => theme.colors.primary};
    cursor: pointer;
    box-shadow: ${({ theme }) => theme.shadow.sm};
  }

  &::-moz-range-thumb {
    width: 18px;
    height: 18px;
    border: none;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.primary};
    cursor: pointer;
  }
`
