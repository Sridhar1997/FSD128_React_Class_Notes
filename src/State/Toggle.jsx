import React, { useState } from "react";

function Toggle(){
    const [isVisible, setIsVisible]=useState(true)

    return(
        <>
        <button onClick={()=>setIsVisible(!isVisible)}>
            {
                isVisible ? "Hide" : "Show"
            } Message
        </button>

        {
            isVisible && <h1>Welcome to Credo Systemz</h1>
        }
        </>
    )
}
export default Toggle