import { useState } from "react";

function Profile(){

   // const [loggedIn, setloggedIn] = useState(true);
    const [loggedIn1, setloggedIn1] = useState(1);

    return (
    <div>
        {
            loggedIn1 == 1?<h3>welcome Profile 1</h3>:
            loggedIn1 == 2?<h3>welcome Profile 2</h3>:
            <h3>welcome Profile 3</h3>
        }
    </div>
    );
   /* if(loggedIn){
        return (
            <div>
                <h4>User Component</h4>
            </div>
        )
    }
    else{
        return (
            <div>
                <h4>Guest Compoment</h4>
            </div>
        )
    }*/
}
export default Profile;