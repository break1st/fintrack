import React from "react"
import styled from "styled-components"

interface PageHeaderProps {
  title: string
  subtitle?: string
  action?: React.ReactNode
}

const Wrapper = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;

  h1 {
    font-size: ${({ theme }) => theme.text.xxlarge};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
  }

  p {
    margin-top: 4px;
    font-size: ${({ theme }) => theme.text.small};
    color: ${({ theme }) => theme.colors.textSoft};
  }
`

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, action }) => {
  return (
    <Wrapper>
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action}
    </Wrapper>
  )
}

export default PageHeader
