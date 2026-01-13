import styled from "styled-components";

export const Input = styled.input`
  padding: 15px;
  border-radius: 10px;
  border: 1.7px solid #c7c7c7;
  margin-right: 10px;
  width: 70%;

  &:focus {
    outline-color: #4e4eff;
  }
`;

export const AddButton = styled.button`
  background-color: #4e4eff;
  color: #ffffff;
  padding: 15px;
  border-radius: 10px;
  border: none;
  font-weight: bold;
  width: 20%;
  margin-bottom: 40px;
  margin-top: 30px;
  transition: 0.3s ease-in-out;

  &:hover {
    transform: scale(1.03);
    background-color: #3a3aff;
    cursor: pointer;
  }
`;

export const Container = styled.div`
  background: #f0f0f0;
  width: 500px;
  border-radius: 20px;
  padding: 20px;
  box-shadow: 2px 2px 15px #b3b3b3;

  h1 {
    font-weight: bolder;
    color: #4e4eff;
    text-align: center;
    padding: 20px 0;
  }

  div#cards {
      max-height: 250px;
    overflow-y: scroll;
  }
`;

export const Card = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  background-color: #eaeaea;
  box-shadow: 2px 2px 5px #9c9c9c;
  margin-top: 15px;
  border-radius: 10px;

  h3 {
    color: #7575ff;
    font-size: 17px;
  }

  button {
    padding: 5px;
    border-radius: 5px;
    border: 1.4px solid #ff2222;
    color: #ff2222;
    background-color: #ffffff;
    font-weight: bold;
    font-size: 12px;
    transition: 0.3s ease-in-out;
  }

  button:hover {
    transform: scale(1.03);
    background-color: #ff2222;
    color: #ffffff;
    cursor: pointer;
  }
`;
