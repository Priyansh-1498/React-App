import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import {Table} from 'react-bootstrap'

function HandleArray(){

    const employee1 =[
        {name:"priyansh", company:"LTI", address:[
          {hn:101, city:'Indore',Country:'India'},
          {hn:101, city:'Indore',Country:'India'}
        ]},
        {name:"Prerna", company:"Techcooper", address:[
          {hn:101, city:'Indore',Country:'India'},
          {hn:101, city:'Indore',Country:'India'}
        ]}
      ]
    
    return(
        <div>
    <Table variant='dark'>
      <tbody>
      <tr>
        <td>name</td>
        <td>company</td>
        <td>Address</td>
      </tr>
     {
      employee1.map((data,i)=>
      <tr key={i}>
        <td>{data.name}</td>
        <td>{data.company}</td>
        <td>
        <Table variant='dark'>
      <tbody>{
        data.address.map((item, i)=>
        <tr key={i}>
          <td>{item.hn}</td>
          <td>{item.city}</td>
          <td>{item.Country}</td>
        </tr>
        )
        }
        </tbody>
        </Table>
          </td>
      </tr>
      )
     }
     </tbody>
     </Table>
      </div>

    )
}

export default HandleArray;