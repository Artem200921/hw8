import styled from "styled-components";

export const FeedbackDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 50px;
  font-size: 20px;
  row-gap: 30px;
  section {
    display: flex;
    flex-direction: column;
    align-items: center;
    row-gap: 20px;
    h2 {
    margin-bottom: 10px
  }
  button {
    cursor: pointer;
    width: 100%;
    height: 40px;
    font-size: 20px;
    &:hover {
      background-color: lightgrey;
    }
`;
