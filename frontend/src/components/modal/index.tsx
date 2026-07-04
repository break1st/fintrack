import React, { useEffect } from "react"
import { AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { Overlay, Content, Header, CloseButton, Body } from "./styles"

interface ModalProps {
  open: boolean
  title: string
  onClose: () => void
  children: React.ReactNode
}

/** Modal reutilizavel com animacao (framer-motion), fecha no ESC e no clique fora. */
const Modal: React.FC<ModalProps> = ({ open, title, onClose, children }) => {
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    if (open) document.addEventListener("keydown", onEsc)
    return () => document.removeEventListener("keydown", onEsc)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <Overlay
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <Content
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Header>
              <h3>{title}</h3>
              <CloseButton onClick={onClose} aria-label="Fechar">
                <X size={20} />
              </CloseButton>
            </Header>
            <Body>{children}</Body>
          </Content>
        </Overlay>
      )}
    </AnimatePresence>
  )
}

export default Modal
