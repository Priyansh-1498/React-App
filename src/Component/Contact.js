import { Link, Outlet } from "react-router-dom";

function Contact(){
    return (
        <div>
            <Link to="company">Company</Link>
            <Outlet/>
        </div>
    )
}
export default Contact;