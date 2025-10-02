import './App.css'
import Counter from './Counter'
import Batsman from './Batsman'

function App() {

  function handleClick(){
    alert("I am clicked")
  }

  const handleClick3=()=> alert('clicked 3')

  const handleAdd=(num)=>{
    const newNum=num+5;
    alert(newNum);
  }

  return (
    <>
    <h3>Vite+React</h3>
    <Batsman></Batsman>
    <Counter></Counter>

    <button onClick={handleClick}>Click Me</button>

    <button onClick={function handleClick2(){
      alert('clicked 2')
    }}>Click Me2</button>

    <button onClick={handleClick3}>Click Me3</button>
    
    <button onClick={()=>alert('clicked 4')}>Click Me4</button>
    
    <button onClick={()=>handleAdd(1)}>Add 5</button>
    </>
  )
}

export default App
