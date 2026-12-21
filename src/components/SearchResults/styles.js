import styled from "styled-components";
import { Link } from "react-router-dom";

export const ResultsSection = styled.section`
  margin-bottom: 40px;
`;

export const ResultsTitle = styled.h2`
  margin-bottom: 20px;
  font-size: 1.6rem;
`;

export const ResultsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const ResultItem = styled.div`
  display: flex;
  flex-direction: column;
`;

export const DetailLink = styled(Link)`
  display: inline-block;
  margin-top: 12px;
  text-align: center;
  padding: 10px 16px;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.radius.small};
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: none;
  font-weight: 600;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.surface};
  }
`;