import React, {createRef} from "react";

class Ref extends React.Component{

    constructor(){
        super();
        this.inputRef = createRef();
    }

    componentDidMount(){

    }
    getVal(){
        console.log(this.inputRef.current.value);
        this.inputRef.current.style.color = "red";
        this.inputRef.current.style.backgroundColor = "black";
    }

    render(){
        return(
            <div className="Ref">
                <input type="text" ref={this.inputRef}></input> &nbsp;
                <button type="button" class="btn btn-primary" onClick={()=>this.getVal()}>Check Ref</button>
            </div>
        )
    }
}

export default Ref;