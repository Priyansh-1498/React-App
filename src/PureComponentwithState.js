import React, {PureComponent} from "react";

class PureComponentwithState extends PureComponent{
    constructor(){
        super();
        this.state = {
            count: 1
        }
    }

    render(){
        console.log("rerendering")

        return(
            <div>
                <h4>Pure Component in react{this.state.count}</h4>
                <button type="button" class="btn btn-primary" onClick={()=>this.setState({count:this.state.count+1})}>Update Count</button>
            </div>
        )
    }
}

export default PureComponentwithState;