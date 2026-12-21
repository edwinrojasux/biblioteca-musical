import styled from "styled-components";

export const SongCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.radius.large};
  padding: 24px;
  box-shadow: ${({ theme }) => theme.shadow.card};

  border: 2px solid
    ${({ $isSearchResult, theme }) =>
      $isSearchResult
        ? theme.colors.primary
        : "transparent"};
`;

export const SongTitle = styled.h2`
  margin-top: 0;
  margin-bottom: 18px;
  font-size: 1.35rem;
`;

export const SongText = styled.p`
  margin: 8px 0;
  color: ${({ theme }) => theme.colors.mutedText};

  strong {
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const AddButton = styled.button`
  margin-top: 16px;
  padding: 10px 16px;
  border: none;
  border-radius: ${({ theme }) => theme.radius.small};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.surface};
  cursor: pointer;
  font-size: 0.95rem;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryHover};
  }
`;