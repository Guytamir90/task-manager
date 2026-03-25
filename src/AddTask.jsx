import styled from "styled-components";
import { useState } from "react";

const FormContainer = styled.form`
  display: flex;
  gap: 10px;
  margin: 20px auto;
  padding: 0 10px;
  width: 100%;
  max-width: 600px;
  justify-content: center;
`;

const StyledInput = styled.input`
  flex: 1;
  padding: 12px 15px;
  border-radius: 8px;
  border: 2px solid #eee;
  font-size: 1rem;
  outline: none;
  transition: all 0.3s ease;

  &:focus {
    border-color: #667eea;
    box-shadow: 0 0 8px rgba(102, 126, 234, 0.2);
  }

  &::placeholder {
    color: #ccc;
  }
`;

const StyledSelect = styled.select`
  padding: 12px;
  border-radius: 8px;
  border: 2px solid #eee;
  background: white;
  font-weight: bold;
  cursor: pointer;

  border-left: 8px solid
    ${(props) =>
      props.value === "high"
        ? "#e74c3c"
        : props.value === "low"
          ? "#2ecc71"
          : "#f1c40f"};
`;

const AddButton = styled.button`
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition:
    transform 0.2s,
    box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(118, 75, 162, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`;

const DateInput = styled.input`
  padding: 10px;
  border-radius: 8px;
  border: 2px solid #eee;
  font-family: inherit;
  outline: none;
  cursor: pointer;

  &:focus {
    border-color: #667eea;
  }
`;

export default function AddTask(props) {
  const [priority, setPriority] = useState("normal");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); /*מניעת רענון של הדפדפן*/
    props.addTaskToList(priority, dueDate);
    setPriority("normal");
    setDueDate("");
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      <StyledInput
        type="text"
        placeholder="Write your new task here"
        value={props.task}
        onChange={(e) => props.setTask(e.target.value)}
      />

      <DateInput
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />
      <StyledSelect
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="low">Low</option>
        <option value="normal">Normal</option>
        <option value="high">High</option>
      </StyledSelect>
      <AddButton type="submit">Add Task</AddButton>
    </FormContainer>
  );
}
