import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';
import { Container, SubContainer, Input, Button, ListItem, RocketIcon, TrashIcon } from './style';



function App() {

  const [list, setList] = useState([])
  const [inputTask, setInputTask] = useState("")

  function InputMudou(event) {
    setInputTask(event.target.value)
  }

  function cliqueiNoBotao() {
    if (inputTask) {
      setList([...list, {
        id: uuidv4(),
        task: inputTask, finished: false
      }])
    }
  }

  function finalizarTarefa(id) {
    const newList = list.map((item) =>
      item.id === id ? { ...item, finished: !item.finished } : item,
    );
    setList(newList);
  }

  function deletarTarefa(id) {
    const newList = list.filter((item) => item.id !== id);
    setList(newList);
  }

  return (
    <Container>
      <SubContainer>
        <Input onChange={InputMudou} type="text" placeholder="Digite o que tenho para fazer..." />
        <Button onClick={cliqueiNoBotao}>Adicionar</Button>


        <ul>
          {
            list.length > 0 ? (
              list.map((item) => (
                <ListItem isFinished={item.finished} key={item.id}>
                  <RocketIcon onClick={() => finalizarTarefa(item.id)} />
                  <li>
                    {item.task}
                  </li>
                  <TrashIcon onClick={() => deletarTarefa(item.id)} />
                </ListItem>
              ))
            ) : (

              <h3>
                Nenhuma tarefa cadastrada
              </h3>

            )
          }
        </ul>
      </SubContainer>
    </Container>
  )
}

export default App;
