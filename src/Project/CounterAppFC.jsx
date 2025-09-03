import React, {useState} from "react";

function CounterAppFC(){
    const [count, setCount]=useState(0)
    return(
        <>
        <h1>Counter APP using Functional Component</h1>
        <p>Count Value - {count}</p>

        <p>
            <button onClick={()=>setCount(count+1)}>Increment</button>
            <button onClick={()=>setCount(0)}>Reset</button>
            <button onClick={()=>setCount(count-1)}>Decrement</button>
        </p>
        </>
    )
}

export default CounterAppFC