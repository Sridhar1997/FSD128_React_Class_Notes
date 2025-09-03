import React, { useReducer } from "react";

// const [state, dispatch]=useReducer(reducer, initalState)

const initalState = 0

function reducer(state, action) {
    switch (action.type) {
        case "INCREMENT":
            return state + 1
        case "DECREMENT":
            return state - 1
        case "RESET":
            return 0
        default:
            return state
    }
}

export default function NewHookuseReducer() {

    const [count, dispatch] = useReducer(reducer, initalState)

    return (
        <>
            <h1>Counter App - useReducer</h1>
            <h2>{count}</h2>

            <label>
                <button onClick={() => dispatch({ type: "INCREMENT" })}>Increment</button>
                <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
                <button onClick={() => dispatch({ type: "DECREMENT" })}>Decrement</button>
            </label>
        </>
    )

}