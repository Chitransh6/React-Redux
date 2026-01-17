import './App.css'
import {useSelector, useDispatch } from 'react-redux'
import { decrement, increment, incrementByAmount } from './Feature/Counter/CounterSlice';
import { useState } from 'react';
function App() {

  const [value,setValue] = useState(0);

  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value)

 function handleInc(){
    dispatch(increment());
 }

 function handleDec(){
    dispatch(decrement());
 }

 function handleIncByValue(){
  dispatch(incrementByAmount(value));
 }
 return (
    <div>
      <button onClick={handleInc}>+</button>
      <br />
      <p>Count:{count} </p>
      <br />
      <button onClick={handleDec}>-</button>
      <br />
      <br />
      <input type="text" placeholder='enter value' 
      onChange={(e)=> setValue(e.target.value)} />
   <br />
   <br />
      <button onClick={handleIncByValue}>increment by value </button>
    </div>
 )
}

export default App
