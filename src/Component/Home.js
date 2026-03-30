import {useNavigate } from "react-router-dom";

function Home(){
    const Navigate = useNavigate();
    const navToPage = ()=>{
        let x =false;
        if(x)
        Navigate('/about');
        else
        Navigate('/');

    }
    return (
    <div>
        <h1>Home Page</h1>
        <button onClick={()=>Navigate('/about')}>go to about page</button>
        <button onClick={()=>navToPage()}>go to about page</button>
        </div>
    )
}

export default Home;