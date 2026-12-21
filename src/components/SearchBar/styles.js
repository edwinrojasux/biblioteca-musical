import styled from "styled-components";

export const SearchForm = styled.form`
  display: flex;
  gap: 12px;
  margin-bottom: 35px;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

export const SearchInput = styled.input`
  flex: 1;
  padding: 14px 16px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.medium};
  font-size: 1rem;
  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const SearchButton = styled.button`
  padding: 14px 24px;
  border: none;
  border-radius: ${({ theme }) => theme.radius.medium};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.surface};
  cursor: pointer;
  font-size: 1rem;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryHover};
  }
`;