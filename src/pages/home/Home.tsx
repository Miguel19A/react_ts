import { useState, useEffect } from "react"

const Home = () => {

  const [completed, setCompleted] = useState(false);
  const [tarefa, setTarefa] = useState('');

  useEffect(() => {
    if (completed) {
      setTarefa('Tarefa concluída!');
    }
    
  } , [completed]);

  return (
    
   <div>
      <h1>Tarefa</h1>
      <h3>{tarefa}</h3>
      <p>{completed ? 'Tarefa concluída!' : 'Tarefa não concluída'}</p>
      <button onClick={() => setCompleted(true)}>Concluir tarefa</button>

   </div>
    

  )
}

export default Home