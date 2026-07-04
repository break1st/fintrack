import styled from "styled-components"

export const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: flex-end;
  margin-bottom: 20px;

  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    label {
      font-size: ${({ theme }) => theme.text.xsmall};
      font-weight: 600;
      color: ${({ theme }) => theme.colors.textSoft};
    }
  }

  .spacer {
    flex: 1;
  }
`

export const Report = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`

export const CompareGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 16px;
`

export const CompareCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  padding: 18px;

  .label {
    font-size: ${({ theme }) => theme.text.xsmall};
    color: ${({ theme }) => theme.colors.textFaint};
  }
  .value {
    font-size: ${({ theme }) => theme.text.xlarge};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
    margin: 4px 0;
  }
  .variation {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: ${({ theme }) => theme.text.xsmall};
    font-weight: 600;
  }
`

export const TwoCol = styled.div`
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 18px;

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

  .chart-area {
    position: relative;
    height: 300px;
  }
`

export const RankItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  &:last-child {
    border-bottom: none;
  }

  .top {
    display: flex;
    justify-content: space-between;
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
      color: ${({ theme }) => theme.colors.text};
    }
    i {
      width: 12px;
      height: 12px;
      border-radius: 4px;
      display: inline-block;
    }
  }
`

export const Highlight = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;

  .box {
    padding: 14px 16px;
    border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.surfaceAlt};
    span {
      font-size: ${({ theme }) => theme.text.xsmall};
      color: ${({ theme }) => theme.colors.textSoft};
    }
    strong {
      display: block;
      margin-top: 4px;
      font-size: ${({ theme }) => theme.text.regular};
      color: ${({ theme }) => theme.colors.text};
    }
  }
`
