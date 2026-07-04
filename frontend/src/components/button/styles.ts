import styled, { css } from "styled-components"

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger"

interface StyledButtonProps {
  $variant: ButtonVariant
  $fullWidth?: boolean
}

const variants = {
  primary: css`
    background: ${({ theme }) => theme.colors.primary};
    color: #fff;
    &:hover {
      filter: brightness(0.94);
    }
  `,
  secondary: css`
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.text};
    border: 1px solid ${({ theme }) => theme.colors.border};
    &:hover {
      background: ${({ theme }) => theme.colors.surfaceHover};
    }
  `,
  ghost: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.textSoft};
    &:hover {
      background: ${({ theme }) => theme.colors.surfaceHover};
      color: ${({ theme }) => theme.colors.text};
    }
  `,
  danger: css`
    background: ${({ theme }) => theme.colors.expense};
    color: #fff;
    &:hover {
      filter: brightness(0.94);
    }
  `,
}

export const StyledButton = styled.button<StyledButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 42px;
  padding: 0 18px;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: ${({ theme }) => theme.text.small};
  font-weight: 600;
  white-space: nowrap;
  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "auto")};
  transition:
    filter 0.2s ease,
    background 0.2s ease,
    color 0.2s ease,
    opacity 0.2s ease;

  ${({ $variant }) => variants[$variant]}

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
    filter: none;
  }

  svg {
    width: 18px;
    height: 18px;
  }
`
