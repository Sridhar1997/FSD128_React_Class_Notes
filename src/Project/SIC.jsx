import React, { useState } from "react";

function SIC(){
    const [principal, setPrincipal]=useState("")
    const [rate, setRate]=useState("")
    const [time, setTime]=useState("")
    const [interest, setInterest]=useState(null)

    const calculateSI=()=>{
        if(principal && rate && time){
            let si=(principal*rate*time)/100;
            setInterest(si)
        }
        else{
            setInterest("Please fill all fields!!!")
        }
    }
    

    return(
        <>
        <div className="container mt-5 p-4 border rounded shadow w-50">
            <h2 className="text-center mb-4" >Simple Interest Calculator App</h2>

            <div className="mb-3">
                <label>Principal Amount : </label>
                <input type="number" className="form-control" value={principal}
                onChange={(e)=>setPrincipal(e.target.value)}/>
            </div>

            <div className="mb-3">
                <label>Rate of Interest (%) : </label>
                <input type="number" className="form-control" value={rate}
                onChange={(e)=>setRate(e.target.value)}/>
            </div>

            <div className="mb-3">
                <label>Time (in years)</label>
                <input type="number" className="form-control" value={time}
                onChange={(e)=>setTime(e.target.value)}/>
            </div>

            <button className="btn btn-primary w-100" onClick={calculateSI}>Calculate Interest</button>

            {
                interest !== null && (
                    <div className="alert alert-info text-center mt-3">
                        {
                            typeof interest === "number" ? `Simple Interest: ${interest}` : interest
                        }
                    </div>
                )
            }

        </div>
        </>
    )

}
export default SIC