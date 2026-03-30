function Child(props){

    const data = "Prerna";
    return (
        <div>
            <h2>{props.name}</h2>
            <button type="button" class="btn btn-primary" onClick={()=>props.alert(data)}>Click me</button>
        </div>
    )
}

export default Child;