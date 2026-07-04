import styled from "styled-components"

export const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 18px;
  align-items: center;
`

export const SearchBox = styled.div`
  position: relative;
  flex: 1;
  min-width: 220px;

  svg {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: ${({ theme }) => theme.colors.textFaint};
  }

  input {
    padding-left: 38px;
  }
`

export const FilterBar = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
  margin-bottom: 18px;
  padding: 16px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
`

export const TableCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  overflow: hidden;
`

export const TableScroll = styled.div`
  overflow-x: auto;
`

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 720px;

  th,
  td {
    padding: 14px 18px;
    text-align: left;
    font-size: ${({ theme }) => theme.text.small};
    white-space: nowrap;
  }

  thead th {
    background: ${({ theme }) => theme.colors.surfaceAlt};
    color: ${({ theme }) => theme.colors.textSoft};
    font-weight: 600;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    user-select: none;

    &.sortable {
      cursor: pointer;
      &:hover {
        color: ${({ theme }) => theme.colors.text};
      }
    }

    .th-inner {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
  }

  tbody tr {
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    transition: background 0.15s ease;
    &:last-child {
      border-bottom: none;
    }
    &:hover {
      background: ${({ theme }) => theme.colors.surfaceHover};
    }
  }

  td.desc {
    display: flex;
    align-items: center;
    gap: 10px;
    color: ${({ theme }) => theme.colors.text};
    font-weight: 500;
  }

  .row-actions {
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
      &:hover {
        background: ${({ theme }) => theme.colors.surfaceAlt};
        color: ${({ theme }) => theme.colors.text};
      }
    }
  }
`

export const CatDot = styled.span<{ $color: string }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  color: #fff;
  background: ${({ $color }) => $color};
  flex-shrink: 0;
`

export const Amount = styled.span<{ $income: boolean }>`
  font-weight: 700;
  color: ${({ $income, theme }) => ($income ? theme.colors.income : theme.colors.expense)};
`

export const Pagination = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  gap: 12px;
  flex-wrap: wrap;

  .info {
    font-size: ${({ theme }) => theme.text.small};
    color: ${({ theme }) => theme.colors.textSoft};
  }

  .controls {
    display: flex;
    gap: 6px;
    button {
      min-width: 34px;
      height: 34px;
      padding: 0 8px;
      border-radius: ${({ theme }) => theme.radius.sm};
      border: 1px solid ${({ theme }) => theme.colors.border};
      background: ${({ theme }) => theme.colors.surface};
      color: ${({ theme }) => theme.colors.text};
      font-size: ${({ theme }) => theme.text.small};
      font-weight: 600;
      &:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      &.active {
        background: ${({ theme }) => theme.colors.primary};
        color: #fff;
        border-color: ${({ theme }) => theme.colors.primary};
      }
    }
  }
`

export const FormGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}px) {
    grid-template-columns: 1fr;
  }
`

export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
`
