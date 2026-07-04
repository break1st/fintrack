import React from "react"
import { Routes, Route } from "react-router-dom"

import Frame from "@components/frame"
import Dashboard from "@pages/dashboard"
import Transacoes from "@pages/transacoes"
import Contas from "@pages/contas"
import Categorias from "@pages/categorias"
import Orcamento from "@pages/orcamento"
import Metas from "@pages/metas"
import Simulador from "@pages/simulador"
import Calendario from "@pages/calendario"
import Relatorios from "@pages/relatorios"
import NotFound from "@pages/not-found"

/**
 * Rotas da aplicacao com layout compartilhado (Frame + <Outlet />) e rota 404.
 */
const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route element={<Frame />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transacoes" element={<Transacoes />} />
        <Route path="/contas" element={<Contas />} />
        <Route path="/categorias" element={<Categorias />} />
        <Route path="/orcamento" element={<Orcamento />} />
        <Route path="/metas" element={<Metas />} />
        <Route path="/simulador" element={<Simulador />} />
        <Route path="/calendario" element={<Calendario />} />
        <Route path="/relatorios" element={<Relatorios />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default AppRoutes
