import React, { useState } from "react";

function InputField(){
    const [name, setName]=useState("Credo Systemz")

    return(
        <>
        <input type="text" placeholder="Enter Name" value={name} 
        onChange={(event)=>setName(event.target.value)}/>

        <h2>Welcome {name}</h2>
        </>
    )
}

export default InputField