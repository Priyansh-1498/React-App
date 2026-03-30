import logo from './logo.svg';
import './App.css';
import React, {useMemo, useState, useRef} from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import User from './User';
import User1 from './User1';
import User2 from './User2';
import UserClass from './UserClass';
import Profile from './Profile';
import Child from './Child';
import RefInClass from './RefInClass';
import PureComponentwithState from './PureComponentwithState';
import HandleArray from './HandleArray';
import NestedArray from './NestedArray';
import  ForwardRef  from './forwardRef';
import UnControlled from './UnControlledComponent';
import HOC from './HOC';
import Home from './Component/Home';
import About from './Component/About';
import NavBar from './Component/NavBar';
import Page404 from './Component/Page404';
import Parameter from './Component/Parameter';
import Contact from './Component/Contact';
import Company from './Component/Company';
import API from './API';

function App() {
  
  let data = "priyansh";
  const [data1, setdata1] = useState("Priyansh");
  const [name, setname] = useState("Priyansh");
  const [name1, setname1] = useState("Priyansh");
  const [status, setStatus] = useState(true);
  const [count, setCount] = useState(0);
  const [item, setItem] = useState(10);
  const [val, setVal] = useState("000");

  let inputRef = useRef(null);
  
  function multiCount(){
    console.log("multiCount");
    return count*5;
  }


  const multiCountMemo = useMemo(function multiCount(){
    console.log("multiCount");
    return count*5;
  }, [count])
  
  function event(){
     data = "priyanka";
    alert(data);
  }  
  function state(){
    setdata1("Dhaketa");  
  }

  function getData(){
    alert("Hello from App");
  }

  const student = ['priyansh', 'Priyanka', 'Prerna'];

  const employee =[
    {name:"priyansh", company:"LTI"},
    {name:"Prerna", company:"Techcooper"}
  ]

  for(let i=0;i<student.length;i++)
     {
      console.log("from For loop"+student[i]);
     }

     function parentAlert(child){
      alert(child);
     }

     function handleInput(){
      console.log("function called");
      inputRef.current.value = "1000";
      inputRef.current.focus();
      //inputRef.current.style.display = "none";

     }
     
  return (
    <div className="App">
     <API/>
      <p style={{color:"green"}}>Click Event & Function Start</p>
      <h1>{data}</h1>
      <button type="button" class="btn btn-primary" onClick={event}>Click Me</button> &nbsp;
      <button type="button" class="btn btn-primary" onClick={()=>event()}>Click Me</button>
      <p style={{color:"red"}}>Click Event & Function End</p>

      <p style={{color:"green"}}>State in Function Start</p>
      <h1>{data1}</h1>
      <button type="button" class="btn btn-primary" onClick={state}>UpDate Data</button>
      <p style={{color:"red"}}>State in Function end</p>

      <p style={{color:"green"}}>Props in Function Start</p>
      <User name={name}></User>
      <button type="button" class="btn btn-primary" onClick={()=>setname("Priyanka")}>Update Name</button>
      <p style={{color:"red"}}>Props in Function end</p>

      <p style={{color:"green"}}>Hide/Show/Toggle Start</p>
      {
      status?<h1>Hello World!</h1> : null
}
      <button type="button" class="btn btn-primary" onClick={()=>setStatus(false)}>Hide</button>&nbsp;&nbsp;
      <button type="button" class="btn btn-primary" onClick={()=>setStatus(true)}>Show</button>&nbsp;&nbsp;
      <button type="button" class="btn btn-primary" onClick={()=>setStatus(!status)}>Toggle</button>
      <p style={{color:"red"}}>Hide/Show/Toggle end</p>

      <p style={{color:"green"}}>Conditional Statement start</p>
      <Profile></Profile>
      <p style={{color:"red"}}>Conditional Statement end</p>

      <p style={{color:"green"}}>Pass Function as Props start</p>
      <User1 data12={getData}></User1>
      <p style={{color:"red"}}>Pass Function as Props end</p>
      
      <p style={{color:"green"}}>Render life cycle method start</p>
      <UserClass name={name1}></UserClass>
      <button type="button" class="btn btn-primary" onClick={()=>setname1("Prerna")}>UpDate Name</button>
      <p style={{color:"red"}}>Render life cycle method end</p>

      <p style={{color:"green"}}>Handle Array with list start</p>
      <HandleArray/>  
      <p style={{color:"red"}}>Handle Array with list end</p>

      <p style={{color:"green"}}>nested array start</p>
      <NestedArray/>
      <p style={{color:"red"}}>nested array end</p>

      <p style={{color:"green"}}>Render life cycle method start</p>
      {
      employee.map((item)=>
      <User2 data={item}></User2>
      )
     }
      <p style={{color:"red"}}>Render life cycle method end</p>

      <p style={{color:"green"}}>Lifting state Up/Send Data from parent to Child Component start</p>
      <Child name = {data}></Child>
      <p style={{color:"red"}}>Lifting state Up/Send Data from parent to Child Component end</p>

      <p style={{color:"green"}}>Lifting state Up/Send Data from child to parent Component start</p>
      <Child alert={parentAlert}></Child>
      <p style={{color:"red"}}>Lifting state Up/Send Data from child to parent Component end</p>

      <p style={{color:"green"}}>Pure Component start</p>
      <PureComponentwithState/>
      <p style={{color:"red"}}>Pure Component end</p>

      <p style={{color:"green"}}>Use Memo hook start</p>
      <h3>Count:{count}</h3>
      <h3>Item:{item}</h3>
      <h3>{multiCountMemo}</h3>
      <h3>{multiCount()}</h3>
      <button type="button" class="btn btn-primary" onClick={()=>setCount(count+1)}>Update Count</button> &nbsp;
      <button type="button" class="btn btn-primary" onClick={()=>setItem(item*10)}>Update Item</button>
      <p style={{color:"red"}}>Use Memo hook end</p>

      <p style={{color:"green"}}>ref in class start</p>
      <RefInClass/>
      <p style={{color:"red"}}>ref in class end</p>

      <p style={{color:"green"}}>ref in function start</p>
      <input type='text' ref={inputRef}/>
      <button type="button" class="btn btn-primary" onClick={handleInput} >Handle Input</button>
      <p style={{color:"red"}}>ref in function end</p>

      <p style={{color:"green"}}>Forwardref in function start</p>
      <ForwardRef ref={inputRef}/>
      <button type="button" class="btn btn-primary" onClick={handleInput} >Handle Input</button>
      <p style={{color:"red"}}>Forwardref in function end</p>

      <p style={{color:"green"}}>Controlled Compoment start</p>
      <input type='text' value={val} onChange={(e)=>setVal(e.target.value)}/>
      <h4>Value {val}</h4>
      <p style={{color:"red"}}>Controlled Compoment end</p>

      <p style={{color:"green"}}>UnControlled Compoment start</p>
      <UnControlled/>
      <p style={{color:"red"}}>UnControlled Compoment end</p>

      <p style={{color:"green"}}>HOC start</p>
      <HOC/>
      <p style={{color:"red"}}>HOC end</p>

      <p style={{color:"green"}}>Router start</p>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        {/*<Route path="/*" element={<Page404/>} />*/}
        <Route path='/parameter/:name' element={<Parameter/>}></Route>
        <Route path="/*" element={<Navigate to="/about"/>} />
        <Route path="/contact/" element={<Contact/>} >
          <Route path="company" element={<Company/>}/>
        </Route>
      </Routes>
      <NavBar/>
      </BrowserRouter>
      <p style={{color:"red"}}>Router end</p>







    </div> 
  );
}
 /* return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}*/

export default App;
