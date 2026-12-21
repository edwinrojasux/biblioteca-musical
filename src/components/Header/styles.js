import styled from "styled-components";

export const HeaderContainer = styled.header`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.surface};
  text-align: center;
  padding: 45px 20px;
`;

export const Title = styled.h1`
  margin: 0 0 10px;
  font-size: 2.5rem;
`;

export const Subtitle = styled.p`
  margin: 0;
  color: #c8c8cc;
  font-size: 1rem;
`;