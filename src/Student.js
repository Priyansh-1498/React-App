//import {withRouter} from 'react-router-dom';

function Employee(props){
    console.log(props.match.params.id)
    return(
        <div>
            <h4>Hi this is {props.match.params.name}</h4>
        </div>
    )
}

export default Employee;