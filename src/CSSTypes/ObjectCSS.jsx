import React from "react";

function ObjectCSS(){

    const headingStyle={
        color:"green",
        backgroundColor:"lightyellow",
        padding:"10px"
    }

    const paragraphStyle={
        fontSize:"20px",
        fontStyle:"italic"
    }

    return(
        <>
        <h1 style={headingStyle}>Welcome to Credo Systemz</h1>
        <p style={paragraphStyle}>Present By Sridhar Raj P</p>
        </>
    )

}
export default ObjectCSS