import { useParams } from "react-router-dom";

function Parameter(){
    const params = useParams;
    const {name} = params();
    return (
        <div>
            <h2>this is {name}'s Page</h2>
        </div>
    )
}
export default Parameter;