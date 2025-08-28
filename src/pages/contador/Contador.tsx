import { useState } from "react";

function Contador() {
const [contador, setContador] = useState(0);

  return (
    <>  
      <h1>Contador: {contador}</h1>
      <button onClick={() => setContador(contador + 2)}>Aumentar</button>
      <button onClick={() => setContador(contador - 2)}>Diminuir</button>
    
    </>
    
  )
}

export default Contador