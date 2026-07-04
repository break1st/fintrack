import styled from "styled-components"

export const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
`

export const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 16px;
  margin-bottom: 20px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}px) {
    grid-template-columns: 1fr;
  }
`

export const ChartCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  padding: 20px;
  display: flex;
  flex-direction: column;

  h3 {
    font-size: ${({ theme }) => theme.text.regular};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 16px;
  }

  .chart-area {
    position: relative;
    height: 280px;
  }
`

export const RecentCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  padding: 20px;

  h3 {
    font-size: ${({ theme }) => theme.text.regular};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 8px;
  }
`

export const RecentItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  &:last-child {
    border-bottom: none;
  }

  .dot {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 10px;
    color: #fff;
    flex-shrink: 0;
  }

  .meta {
    flex: 1;
    min-width: 0;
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
`
