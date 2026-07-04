import React, { useState } from "react"
import { Outlet, useLocation } from "react-router-dom"
import {
  LayoutDashboard,
  Wallet,
  Tags,
  ArrowLeftRight,
  PiggyBank,
  Target,
  SlidersHorizontal,
  CalendarDays,
  FileBarChart,
  Moon,
  Sun,
  Menu,
} from "lucide-react"
import { useTheme, useUser } from "@contexts/hooks"
import {
  Layout,
  Sidebar,
  Brand,
  Nav,
  NavGroupLabel,
  NavItem,
  Main,
  Topbar,
  TopbarUser,
  IconButton,
  Content,
  MobileMenuButton,
  Backdrop,
} from "./styles"

const navGeral = [
  { to: "/", label: "Dashboard", icon: <LayoutDashboard />, end: true },
  { to: "/transacoes", label: "Transacoes", icon: <ArrowLeftRight /> },
  { to: "/contas", label: "Contas", icon: <Wallet /> },
  { to: "/categorias", label: "Categorias", icon: <Tags /> },
]

const navPlanejamento = [
  { to: "/orcamento", label: "Orcamento", icon: <PiggyBank /> },
  { to: "/metas", label: "Metas", icon: <Target /> },
  { to: "/simulador", label: "Simulador E se?", icon: <SlidersHorizontal /> },
]

const navAnalise = [
  { to: "/calendario", label: "Calendario", icon: <CalendarDays /> },
  { to: "/relatorios", label: "Relatorios", icon: <FileBarChart /> },
]

/** Layout compartilhado: sidebar fixa + topbar (com toggle de tema) + <Outlet />. */
const Frame: React.FC = () => {
  const { mode, toggle } = useTheme()
  const { usuario } = useUser()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  // Fecha o menu mobile ao trocar de rota.
  React.useEffect(() => setMenuOpen(false), [location.pathname])

  const renderGroup = (label: string, items: typeof navGeral) => (
    <>
      <NavGroupLabel>{label}</NavGroupLabel>
      {items.map((item) => (
        <NavItem key={item.to} to={item.to} end={item.end}>
          {item.icon}
          {item.label}
        </NavItem>
      ))}
    </>
  )

  return (
    <Layout>
      {menuOpen && <Backdrop onClick={() => setMenuOpen(false)} />}
      <Sidebar $open={menuOpen}>
        <Brand>
          <span className="logo">
            <PiggyBank size={20} />
          </span>
          <strong>FinTrack</strong>
        </Brand>
        <Nav>
          {renderGroup("Geral", navGeral)}
          {renderGroup("Planejamento", navPlanejamento)}
          {renderGroup("Analise", navAnalise)}
        </Nav>
      </Sidebar>

      <Main>
        <Topbar>
          <MobileMenuButton onClick={() => setMenuOpen(true)} aria-label="Abrir menu">
            <Menu size={20} />
          </MobileMenuButton>
          <div style={{ flex: 1 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <IconButton onClick={toggle} aria-label="Alternar tema">
              {mode === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </IconButton>
            <TopbarUser>
              <div className="info">
                <strong>{usuario.nome}</strong>
                <span>{usuario.email}</span>
              </div>
              <div className="avatar">{usuario.nome.charAt(0)}</div>
            </TopbarUser>
          </div>
        </Topbar>
        <Content>
          <Outlet />
        </Content>
      </Main>
    </Layout>
  )
}

export default Frame
