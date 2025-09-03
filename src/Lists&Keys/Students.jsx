import React, { useState } from "react";

function Students(){
    const [students, setStudents]=useState([
        {id:1, name:'Sridhar', grade:'A'},
        {id:2, name:'Sasi', grade:'A+'},
        {id:3, name:'Abi', grade:'B'},
        {id:4, name:'Arun', grade:'B+'},
        {id:5, name:'Bala', grade:'C'},
        {id:6, name:'Ravi', grade:'C'},
    ])

    return(
        <>
        <h1>Student List</h1>
       
        <ul>
            {
                students.map((student)=>(
                   <li key={student.id}>ID - {student.id} Name - {student.name} Grade - {student.grade}
                   <button>Delete</button>
                   </li> 
                ))
            }
        </ul>
        </>
    )
}
export default Students