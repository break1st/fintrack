import styled from "styled-components"
import { NavLink } from "react-router-dom"

export const Layout = styled.div`
  display: flex;
  min-height: 100vh;
`

export const Sidebar = styled.aside<{ $open: boolean }>`
  width: 248px;
  flex-shrink: 0;
  background: ${({ theme }) => theme.colors.sidebar};
  display: flex;
  flex-direction: column;
  padding: 22px 16px;
  position: sticky;
  top: 0;
  height: 100vh;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}px) {
    position: fixed;
    z-index: 900;
    transform: translateX(${({ $open }) => ($open ? "0" : "-100%")});
    transition: transform 0.3s ease;
    box-shadow: ${({ $open, theme }) => ($open ? theme.shadow.lg : "none")};
  }
`

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 10px 22px;
  color: #fff;

  strong {
    font-size: ${({ theme }) => theme.text.large};
    font-weight: 800;
    letter-spacing: -0.5px;
  }

  .logo {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border-radius: 10px;
    background: ${({ theme }) => theme.gradients.primary};
    color: #fff;
  }
`

export const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 3px;
  overflow-y: auto;
  flex: 1;
`

export const NavGroupLabel = styled.span`
  font-size: ${({ theme }) => theme.text.xxsmall};
  text-transform: uppercase;
  letter-spacing: 1px;
  color: ${({ theme }) => theme.colors.sidebarText};
  opacity: 0.6;
  padding: 16px 12px 6px;
`

export const NavItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.radius.sm};
  color: ${({ theme }) => theme.colors.sidebarText};
  font-size: ${({ theme }) => theme.text.small};
  font-weight: 500;
  transition: 0.18s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.06);
    color: #fff;
  }

  &.active {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.sidebarActive};
    font-weight: 600;
  }

  svg {
    width: 19px;
    height: 19px;
  }
`

export const Main = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
`

export const Topbar = styled.header`
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 28px;
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  position: sticky;
  top: 0;
  z-index: 50;
`

export const TopbarUser = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  .info {
    text-align: right;
    line-height: 1.2;
    strong {
      display: block;
      font-size: ${({ theme }) => theme.text.small};
      color: ${({ theme }) => theme.colors.text};
    }
    span {
      font-size: ${({ theme }) => theme.text.xsmall};
      color: ${({ theme }) => theme.colors.textFaint};
    }
  }

  .avatar {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: ${({ theme }) => theme.gradients.primary};
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
  }
`

export const IconButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: ${({ theme }) => theme.radius.sm};
  color: ${({ theme }) => theme.colors.textSoft};
  transition: 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceHover};
    color: ${({ theme }) => theme.colors.text};
  }
`

export const Content = styled.main`
  flex: 1;
  padding: 28px;
  max-width: 1360px;
  width: 100%;
  margin: 0 auto;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}px) {
    padding: 18px;
  }
`

export const MobileMenuButton = styled(IconButton)`
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}px) {
    display: none;
  }
`

export const Backdrop = styled.div`
  display: none;
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}px) {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 800;
  }
`
