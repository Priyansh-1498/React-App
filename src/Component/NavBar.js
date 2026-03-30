import { Link, NavLink } from "react-router-dom"

function NavBar(){
    return (
        <div className="navbar">
            <ul>
                <li><NavLink className="nav-bar-link" style={{color:"red"}} to="/">Home</NavLink></li>
                <li><NavLink className="nav-bar-link" to="/about">About</NavLink></li>
                <li><NavLink className="nav-bar-link" to="/*">Page not Found</NavLink></li>
                <li><NavLink className="nav-bar-link" to="/parameter/anil">Anil</NavLink></li>
                <li><NavLink className="nav-bar-link" to="/parameter/peter">Peter</NavLink></li>
                <li><NavLink className="nav-bar-link" to="contact">Contact</NavLink></li>
                {/*<h4>Link Will Refresh the Page</h4>
                <li><a href="/about">About</a></li>*/}           
                 </ul>
        </div>
    )
}

export default NavBar;