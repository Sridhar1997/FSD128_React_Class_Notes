import React, { useState } from "react";
import "./MileToKMStyle.css";

function MileToKMApp(){
    const [miles, setMiles]=useState("")
    const [kilometers, setKilometers]=useState("")

    const convertToKM=()=>{
        if(miles === "" || isNaN(miles)){
            alert("Please Enter a Valid Number !!!")
            
        }
        setKilometers((miles*1.69934).toFixed(2))
    }

    return(
        <>
        <div className="container">
            <h1>Miles to Kilometers Converter</h1>

            <input type="text" placeholder="Enter Miles" value={miles}
            onChange={(e)=> setMiles(e.target.value)}/>

            <button onClick={convertToKM}>Convert</button>

           {miles &&  <h2>{miles} Miles = {kilometers} KM</h2>}
        </div>
        </>
    )
}
export default MileToKMApp