import React from "react";
function User1(props){

    return (
       <div>
               <button type="button" class="btn btn-primary" onClick={()=>props.data12()}>Call function</button>
        </div>
    );
}
export default User1;