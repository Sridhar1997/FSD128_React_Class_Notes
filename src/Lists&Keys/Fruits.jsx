// What are Lists abd Keys 

// List - A Collection of data (array or array of objects or object) rendered using .map()
// Key - A Special Prop used by React to identify list items uniquely and efficiently during rendering 

// Why Keys are Important? 

// 1. Helps React Optimize Rendering 
// 2. Avoids Bugs and unexpected behavior during update 
// 3. Keys must be unique within the list

import React, { useState } from "react";
function Fruits(){
    // const fruits=["Apple", "Banana", "Orange", "Mango", "Grapes", "Watermelon", "Pineapple", "Kiwi", "Papaya", "Strawberry", "Lemon", "Coconut", "Pomegranate", "Cherry"]

    const [fruits, setFruits]=useState(["Apple", "Banana", "Orange", "Mango", "Grapes", "Watermelon", "Pineapple", "Kiwi", "Papaya", "Strawberry", "Lemon", "Coconut", "Pomegranate", "Cherry"])

    return(
        <>

        <h1>Fruits List</h1>

        {
            fruits.map((fruit, index)=>(
                <li key={index}>{fruit}</li>
            ))
        }


        {/* <h1>Fruits List</h1>

        <ul>
            {
                fruits.map((fruit, index)=>(
                    <li key={index}>{fruit}</li>
                ))
            }
        </ul>

        <ol>
            {
                fruits.map((fruit, index)=>(
                    <li key={index}>{fruit}</li>
                ))
            }
        </ol>

        <select>
            <option>Please Select any one Fruit</option>
            {
                fruits.map((fruit, index)=>(
                    <option key={index}>{fruit}</option>
                ))
            }
        </select> */}
        </>
    )
}
export default Fruits