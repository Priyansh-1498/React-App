import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import {Table} from 'react-bootstrap'

function HandleArray(){

    const student = ['priyansh', 'Priyanka', 'Prerna'];

    const employees =[
        {id:1, name:"priyansh", company:"LTI"},
        {id:2, name:"Prerna", company:"Techcooper"}
      ]

    return(
        <div>
        {
            student.map((item)=>
            <h3>{item}</h3>
            )
           }
           <Table border="1" variant='dark'>
            <tbody>
            <tr>
              <td>name</td>
              <td>company</td>
            </tr>
           {
            employees.map((data,i)=>
            <tr key={i}>
              <td>{data.name}</td>
              <td>{data.company}</td>
            </tr>
            )
           }
           </tbody>
           </Table>
  
      </div>

    )
}

export default HandleArray;