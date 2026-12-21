import styled from "styled-components";

export const LibrarySection = styled.section`
  margin-top: 40px;
  padding-top: 30px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export const LibraryTitle = styled.h2`
  margin-bottom: 20px;
  font-size: 1.6rem;
`;

export const LibraryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const EmptyLibrary = styled.p`
  background: ${({ theme }) => theme.colors.surface};
  padding: 20px;
  border-radius: ${({ theme }) => theme.radius.medium};
  color: ${({ theme }) => theme.colors.mutedText};
  box-shadow: ${({ theme }) => theme.shadow.card};
`;