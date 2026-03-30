import React from "react";

class UserClass extends React.Component{

    render(){
        return (
            <div>
                <h1>User Compoment {this.props.name}</h1>

            </div>
        )
    }
}

export default UserClass;