import React from "react"
import styled from "styled-components"
import { Inbox } from "lucide-react"
import { rgba } from "@utils/format"

interface EmptyStateProps {
  title: string
  description?: string
  icon?: React.ReactNode
  action?: React.ReactNode
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 48px 24px;
  gap: 10px;

  h4 {
    font-size: ${({ theme }) => theme.text.large};
    color: ${({ theme }) => theme.colors.text};
  }

  p {
    font-size: ${({ theme }) => theme.text.small};
    color: ${({ theme }) => theme.colors.textSoft};
    max-width: 340px;
  }
`

const IconCircle = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  margin-bottom: 6px;
  color: ${({ theme }) => theme.colors.primary};
  background: ${({ theme }) => rgba(theme.colors.primary, 0.12)};
`

const EmptyState: React.FC<EmptyStateProps> = ({ title, description, icon, action }) => {
  return (
    <Wrapper>
      <IconCircle>{icon ?? <Inbox size={30} />}</IconCircle>
      <h4>{title}</h4>
      {description && <p>{description}</p>}
      {action && <div style={{ marginTop: 8 }}>{action}</div>}
    </Wrapper>
  )
}

export default EmptyState
