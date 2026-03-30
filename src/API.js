import React, {useEffect, useState} from 'react'
import User from './User';

function API(){
    const [data, setData] = useState([]);

    useEffect(()=>{
        getList();
    },[])
    console.log(data);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [userId, setUserId] = useState("");

    function getList(){
        fetch("url").then((result)=>{
            result.json().then((res)=>{
                console.log("result",res)
                setData(res);
            })
        })
    }

    function saveData(){
        console.log(name, email, mobile);
        let data = {name, email, mobile};
        fetch("url", {
            method:'POST',
            headers:{
                'Accept': 'application/json',
                'Content-Type':'application/json'
            },
            body:JSON.stringify(data)
        }).then((result)=>{
            console.log("result", result);
            result.json().then((res)=>{
                console.log("res", res);
            })
        })
    }

    function deleteUser(id){
        alert(id);
        fetch("url"+id);
        fetch(`url/${id}`,{
            method:'DELETE'
        }).then((result)=>{
            result.json().then((res)=>{
                console.log(res);
                getList();
            })
        })
    }

    function SelectUser(id){
        console.log(data[id-1]);
        let item = data[id-1];
        setName(item.name);
        setEmail(item.email);
        setMobile(item.mobile);
        setUserId(item.id);
    }

    function UpdateUser(){
        console.log(name, email, mobile, userId);
        let item = {name, email, mobile, userId};
        fetch("url"+userId);
        fetch(`url/${userId}`,{
            method:'PUT',
            headers:{
                'Accept':'application/json',
                'content-Type':'application/json'
            },
            body: JSON.stringify(item)
        }).then((result)=>{
            result.json().then((res)=>{
                console.log(res);
                getList();
            })
        })
    }

    return (
        <div>
            <div>
            <h2>Get API Call</h2>
            <table border="1">
                <tr>
                    <td>id</td>
                    <td>Name</td>
                    <td>Operation</td>
                </tr>
                {
                    data.map((item)=>
                    <tr>
                        <td>{item.id}</td>
                        <td>{item.name}</td>
                        <td><button onClick={()=>deleteUser(item.id)}>Delete</button></td>
                        <td><button onClick={()=>SelectUser(item.id)}>UpDate</button></td>
                    </tr>
                    )
                }
            </table>
            </div>

            <div>
            <h2>Post API</h2>
            <input type='text'  value={name} onChange={(e)=>{setName(e.target.value)}} name='name'/><br/><br/>
            <input type='text' value={email} onChange={(e)=>{setEmail(e.target.value)}} name='name'/><br/><br/>
            <input type='text' value={mobile} onChange={(e)=>{setMobile(e.target.value)}} name='name'/><br/><br/>
            <button type='button' class="btn btn-primary" onClick={saveData}>Save New User</button>
            </div>

            <div>
            <h2>UpDate API</h2>
            <input type='text' value={name} /><br/><br/>
            <input type='text' value={email} /><br/><br/>
            <input type='text' value={mobile} /><br/><br/>
            <button type='button' class="btn btn-primary" onClick={UpdateUser}>Update User</button>
            </div>

        </div>
    )
}

export default API;