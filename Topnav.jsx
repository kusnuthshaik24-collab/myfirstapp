import {NavLink } from "react-router-dom"
import "./TopNav.css"
function Topnav(){
    return(
        <div className="topnavdiv">
            <div className="Navlinkdiv">
            <NavLink to="/linktag" className="topnavlink">LinkTag</NavLink>
            </div>
            <div className="Navlinkdiv">
            <NavLink to="/Navtag" className="topnavlink">NavTAg</NavLink>
            </div>
            <div className="Navlinkdiv">
            <NavLink to="/counter" className="topnavlink">Counter </NavLink>
            </div>
            <div className="Navlinkdiv">
            <NavLink to="/media" className="topnavlink">Media</NavLink>
            </div>
            <div className="Navlinkdiv">
            <NavLink to="/" className="topnavlink">ButtonNav</NavLink>
            </div>
            <div className="Navlinkdiv">
            <NavLink to="/forms
            " className="topnavlink">Forms</NavLink>
            </div>
        </div>
    )
}
export default Topnav