import React, {useRef, useState} from "react";

function HOC(){

    return (
        <div>
            <HOCRed cmp={Counter}/>
            <HOCGreen cmp={Counter}/>
            <HOCYelow cmp={Counter}/>

        </div>
    )
}

function HOCRed(props){
    return <h3 style={{backgroundColor:"red"}}>Red<props.cmp/></h3>
}

function HOCGreen(props){
    return <h3 style={{backgroundColor:"green"}}>Red<props.cmp/></h3>
}

function HOCYelow(props){
    return <h3 style={{backgroundColor:"yellow"}}>Red<props.cmp/></h3>
}

function Counter(){
    const [counter, setCounter] = useState(0);

    return(
    <div>
        <h4>{counter}</h4>
        <button type="button" class="btn btn-primary" onClick={()=>setCounter(counter+1)}>Update</button>
    </div>
    )
}

export default HOC;