import React, { useEffect, useState } from "react";

export default function UseEffectHook(){
    const [count, setCount]=useState(0)
    const [calculation, setCalculations]=useState(0)

    useEffect(()=>{
        setCalculations(()=>count*5)
    }, [count])

    // useEffect(()=>{
    //     setTimeout(()=>{
    //         setCount((count)=>count+1)
    //     }, 1000)
    // })

    //  useEffect(()=>{
    //     setTimeout(()=>{
    //         setCount((count)=>count+1)
    //     }, 1000)
    // },[])

    return(
        <>
        <h3>{count} Seconds</h3>
        <button onClick={()=> setCount((count)=>count+1)}>Click</button>
        <p>Calculation: {calculation}</p>
        </>
    )
}