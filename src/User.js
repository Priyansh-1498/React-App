function User(props){

    return (
       <div style={{backgroundColor:"yellow", margin:10}}>
               <h1>Hello {props.name}</h1>
        </div>
    );
}
export default User;