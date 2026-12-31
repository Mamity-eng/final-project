import { Link, Outlet } from "react-router-dom"
import Searchbar from "../common/SearchBar"
import SeekerSidebar from "./Seekersidebar"
import "./jobdashboard.css"
function SeekerDashboard() {
    return(
        <>
            <div style={{display: "flex", justifyContent: "space-between"}}>
                <div className="siding-all">
                <SeekerSidebar/>
            </div>
            <div className="almighty">
                <Searchbar/>
                <div>
                    <Outlet/>
                </div>
            </div>
            </div>
        </>
    )
}
export default SeekerDashboard