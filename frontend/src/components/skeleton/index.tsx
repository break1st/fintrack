import styled, { keyframes } from "styled-components"

const shimmer = keyframes`
  0% { background-position: -400px 0; }
  100% { background-position: 400px 0; }
`

/** Placeholder animado de carregamento. Aceita width/height/borderRadius via style. */
const Skeleton = styled.div<{ $height?: string; $width?: string; $radius?: string }>`
  height: ${({ $height }) => $height ?? "16px"};
  width: ${({ $width }) => $width ?? "100%"};
  border-radius: ${({ $radius, theme }) => $radius ?? theme.radius.sm};
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.surfaceAlt} 25%,
    ${({ theme }) => theme.colors.surfaceHover} 37%,
    ${({ theme }) => theme.colors.surfaceAlt} 63%
  );
  background-size: 800px 100%;
  animation: ${shimmer} 1.4s ease-in-out infinite;
`

export default Skeleton
