import styled from "styled-components";
import { Link } from "react-router-dom";

export const DetailMain = styled.main`
  max-width: 1000px;
  margin: 0 auto;
  padding: 45px 20px 60px;
`;

export const BackLink = styled(Link)`
  display: inline-block;
  margin-bottom: 24px;
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: none;
  font-weight: 600;

  &:hover {
    text-decoration: underline;
  }
`;

export const DetailCard = styled.div`
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 32px;
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.radius.large};
  padding: 28px;
  box-shadow: ${({ theme }) => theme.shadow.card};

  @media (max-width: 750px) {
    grid-template-columns: 1fr;
  }
`;

export const AlbumImage = styled.img`
  width: 100%;
  border-radius: ${({ theme }) => theme.radius.medium};
  object-fit: cover;
`;

export const DetailTitle = styled.h1`
  margin-top: 0;
  margin-bottom: 20px;
`;

export const DetailText = styled.p`
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.mutedText};

  strong {
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const Description = styled.p`
  margin-top: 24px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.mutedText};
`;

export const RetryButton = styled.button`
  margin-right: 16px;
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