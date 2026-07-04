import React from "react"
import { useNavigate } from "react-router-dom"
import styled from "styled-components"
import { motion } from "framer-motion"
import { Compass } from "lucide-react"
import Button from "@components/button"

const Wrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 14px;
  padding: 24px;
  background: ${({ theme }) => theme.colors.bg};

  h1 {
    font-size: 72px;
    font-weight: 800;
    background: ${({ theme }) => theme.gradients.primary};
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  p {
    color: ${({ theme }) => theme.colors.textSoft};
    max-width: 360px;
  }
`

const NotFound: React.FC = () => {
  const navigate = useNavigate()
  return (
    <Wrapper>
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
      >
        <Compass size={64} color="#338BF2" />
      </motion.div>
      <h1>404</h1>
      <p>A pagina que voce procura nao existe ou foi movida.</p>
      <Button onClick={() => navigate("/")}>Voltar ao Dashboard</Button>
    </Wrapper>
  )
}

export default NotFound
