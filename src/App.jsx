import { useState } from 'react'
import { objectList } from '../data.js'

function App() {
  const [character, setCharacter] = useState(0)
  const [showMore, setShowMore] = useState(false)

  const changeCharacter = () => {
    character === 0 ? setCharacter(1) : setCharacter(0)
  }

  const show = () => {
    setShowMore(!showMore)
  }

  let personaje = objectList[character]
  return (
    <>
      <h1>Mostar un dato o el otro dato</h1>
      <button onClick={changeCharacter}>Cambiar de personaje</button>
      <h2>{personaje.name} {personaje.lastName}</h2>
      <p>Edad: {personaje.age}</p>
      <button onClick={show}>Mostrar {showMore ? 'Menos' : 'Mas'}</button>
      {showMore && <p>{personaje.emotions}</p>}
    </>
  )
}

export default App
