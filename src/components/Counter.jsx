import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "../redux/counterSlice";

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  //  Step 1: Create separate functions for each button
  const handleIncrement = () => {
    dispatch(increment());
  };

  const handleDecrement = () => {
    dispatch(decrement());
  };

  const handleReset = () => {
    dispatch(reset());
  };

  return (
    <div >
      <h1>Simple Redux Counter</h1>
      <h2>Count: {count}</h2>

      {/*  Step 2: Call the functions here */}
      <button onClick={handleIncrement}> Increment</button>
      <button onClick={handleDecrement}> Decrement</button>
      <button onClick={handleReset}> Reset</button>
    </div>
  );
}

export default Counter;
