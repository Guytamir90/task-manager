import styled from "styled-components";

const ToolbarContainer = styled.div`
  display: flex;
  gap: 10px;
`;

const FilterButton = styled.button`
  padding: 8px 20px;
  border-radius: 20px;
  border: 2px solid #667eea;
  background-color: white;
  color: #667eea;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;

  &:hover {
    background-color: #f0f2ff;
    transform: translateY(-1px);
  }

  &:active {
    background-color: #667eea;
    color: white;
  }
`;

export default function FilterToolbar({ setFilterByStatus }) {
  return (
    <ToolbarContainer>
      <FilterButton onClick={() => setFilterByStatus("all")}>All</FilterButton>
      <FilterButton onClick={() => setFilterByStatus("planned")}>
        Planned
      </FilterButton>
      <FilterButton onClick={() => setFilterByStatus("in-progress")}>
        In Progress
      </FilterButton>
      <FilterButton onClick={() => setFilterByStatus("done")}>
        Done
      </FilterButton>
    </ToolbarContainer>
  );
}
