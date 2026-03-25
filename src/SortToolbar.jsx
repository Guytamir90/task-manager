import React from "react";
import styled from "styled-components";

const ToolbarWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const SelectLabel = styled.span`
  font-weight: bold;
  color: #666;
  font-size: 0.9rem;
`;

const StyledSelect = styled.select`
  padding: 8px 15px;
  border-radius: 20px;
  border: 2px solid #764ba2;
  background: white;
  color: #764ba2;
  font-weight: 600;
  cursor: pointer;
  outline: none;

  &:hover {
    background: #f8f6ff;
  }
`;

export default function SortToolbar({ sortBy, setSortBy }) {
  return (
    <ToolbarWrapper>
      <SelectLabel>Sort by:</SelectLabel>
      <StyledSelect value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="createdAt">Date Created (Newest)</option>
        <option value="dueDate">Due Date (Closest)</option>
        <option value="priority">Priority (High to Low)</option>
        <option value="status">Status (Planned to Done)</option>
      </StyledSelect>
    </ToolbarWrapper>
  );
}
