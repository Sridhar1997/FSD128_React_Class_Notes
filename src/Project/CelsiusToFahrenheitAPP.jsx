import React, { useState } from "react";
import "./CelsiusToFahrenheit.css"

function CelsiusToFahrenheitAPP(){
    const [celsius, setCelsius]=useState("");
    const [fahrenheit, setFahrenheit]=useState("");

    const convertToFahrenheit=()=>{
        const f=(parseFloat(celsius)*9)/5+32;
        setFahrenheit(f.toFixed(2));
    }

    const clear=()=>{
        setCelsius("")
        setFahrenheit("")
    }

    return(
        <>
        <div className="container">
            <h1>Celsius to Fahrenheit Converter APP</h1>

            <input type="number" placeholder="Enter Celsius"
            value={celsius} 
            onChange={(e)=> setCelsius(e.target.value)}/>

            <button onClick={convertToFahrenheit}>Convert</button> &nbsp;
            <button onClick={clear}>Clear</button>

            {
                fahrenheit && (
                    <p>
                        {celsius}°C = <b>{fahrenheit}°F</b>
                    </p>
                )
            }
        </div>
        </>
    )
}
export default CelsiusToFahrenheitAPP