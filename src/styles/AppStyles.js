import styled from "styled-components";

export const AppContainer = styled.div`
  min-height: 100vh;
`;

export const MainContent = styled.main`
  max-width: 1100px;
  margin: 0 auto;
  padding: 45px 20px 60px;
`;

export const InfoMessage = styled.p`
  color: ${({ theme }) => theme.colors.mutedText};
`;

export const LoadingMessage = styled(InfoMessage)`
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.primary};
  padding: ${({ theme }) => theme.spacing.medium};
  border-radius: ${({ theme }) => theme.radius.small};
  border-left: 4px solid ${({ theme }) => theme.colors.primary};
  font-weight: 600;
`;

export const ErrorContainer = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  padding: 20px;
  border-radius: ${({ theme }) => theme.radius.medium};
  box-shadow: ${({ theme }) => theme.shadow.card};
  margin-bottom: 24px;
  border-left: 4px solid #b42318;
`;

export const RetryButton = styled.button`
  padding: 10px 16px;
  border: none;
  border-radius: ${({ theme }) => theme.radius.small};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.surface};
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryHover};
  }
`;