import React, {useState} from "react";

function StateFuntionalComponent(){
    const [msg, setMsg]=useState("Welcome to Credo Systemz")
    return(
        <>
        <h1>State - Hooks - useState() Example Program</h1>
        <p>State Value - {msg}</p>
        <p>
        <button onClick={()=>setMsg("Thank to Visit Credo Systemz")}>Click Me</button>
        <button onClick={()=>setMsg("Welcome to Credo Systemz")}>Reset</button>
        </p>
        </>
    )
}

export default StateFuntionalComponent