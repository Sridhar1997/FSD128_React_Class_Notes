import React, { useState } from "react";

function Person(){
    const [user, setUser]=useState({
        name:"Sridhar Raj P",
        age:27,
        location:"Chennai",
        email:"psridharraj97@gmail.com"
    })

    return(
        <>
        <ul>
            <li>Name : {user.name}</li>
            <li>Age : {user.age}</li>
            <li>Location : {user.location}</li>
            <li>Email : {user.email}</li>
        </ul>
        </>
    )
}
export default Person