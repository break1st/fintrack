import React from "react"
import styled from "styled-components"
import Modal from "@components/modal"
import Button from "@components/button"

interface ConfirmDialogProps {
  open: boolean
  title?: string
  message: string
  confirmLabel?: string
  loading?: boolean
  onConfirm: () => void
  onCancel: () => void
}

const Text = styled.p`
  font-size: ${({ theme }) => theme.text.regular};
  color: ${({ theme }) => theme.colors.textSoft};
  line-height: 1.5;
`

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 24px;
`

/** Dialogo de confirmacao reutilizavel para exclusoes. */
const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title = "Confirmar exclusao",
  message,
  confirmLabel = "Excluir",
  loading,
  onConfirm,
  onCancel,
}) => {
  return (
    <Modal open={open} title={title} onClose={onCancel}>
      <Text>{message}</Text>
      <Actions>
        <Button variant="secondary" onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button variant="danger" onClick={onConfirm} loading={loading}>
          {confirmLabel}
        </Button>
      </Actions>
    </Modal>
  )
}

export default ConfirmDialog
