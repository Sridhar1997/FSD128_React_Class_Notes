import React from "react";

function PropsFunctionalComponent(props)
{
    return(
        <>
        <p>Welcome {props.name} - {props.skill}</p>
        {/* <p>2+2</p>
        <p>{2+2}</p> */}
        </>
    )
}

export default PropsFunctionalComponent