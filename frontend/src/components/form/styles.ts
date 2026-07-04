import styled, { css } from "styled-components"

const controlBase = css`
  width: 100%;
  height: 44px;
  padding: 0 14px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surfaceAlt};
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.text.small};
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textFaint};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primarySoft};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

export const Input = styled.input`
  ${controlBase}
`

export const Select = styled.select`
  ${controlBase}
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%2394a3b8' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 36px;
`

export const Textarea = styled.textarea`
  ${controlBase}
  height: auto;
  min-height: 90px;
  padding: 12px 14px;
  resize: vertical;
`

export const FieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`

export const Label = styled.label`
  font-size: ${({ theme }) => theme.text.small};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textSoft};
`

export const ErrorText = styled.span`
  font-size: ${({ theme }) => theme.text.xsmall};
  color: ${({ theme }) => theme.colors.expense};
`
