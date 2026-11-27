import styled from "styled-components";
import { FaRocket, FaTrash } from "react-icons/fa";

export const Container = styled.div`
  background: linear-gradient(90deg, #383838 0%, #000000 81.25%);
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`


export const SubContainer = styled.div`
  background: #fff;
  padding: 30px 20px;
  border-radius: 5px;
  width: 541px;

   ul {
    margin-top: 30px;
    padding: 0;
   }
`

export const Input = styled.input`
  border: 2px solid rgba(209, 211, 212, 0.4);
  border-radius: 5px;
  height: 40px;
  margin-right: 40px;
  width: 340px;
`

export const Button = styled.button`
  background: #8052ec;
  border-radius: 5px;
  border: none;
  color: #fff;
  line-height: 2px;
  font-size: 17px;
  font-weight: 900;
  height: 40px;
  width: 130px;
  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }

  &:active {
    opacity: 0.6;
  }
`


export const ListItem = styled.div`
  background: ${(props) => (props.isFinished ? "#E8ff8b" : "#e4e4e4")};
  box-shadow: 1px 4px 4px rgba(0, 0, 0, 0.2);
  border-radius: 5px;
  height: 60px;
  margin: 0 10px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  display: flex;
  margin-bottom: 30px;
  align-items: center;
  justify-content: space-between;

  li {
    list-style: none;
  }
`

export const RocketIcon = styled(FaRocket)`
  width: 13px;
  height: 13px;
  color: #4f0fc5;
  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }

  &:active {
    opacity: 0.6;
  }

`
export const TrashIcon = styled(FaTrash)`
  width: 13px;
  height: 13px;
  color: #ff0000;
  cursor: pointer;
  
  &:hover {
    opacity: 0.8;
  }

  &:active {
    opacity: 0.6;
  }
`