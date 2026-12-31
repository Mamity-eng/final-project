import { Outlet } from "react-router-dom"
import Employerheader from "./EmployerHeader"
import EmployerSidebar from "./Employersidebar"
import "./employerdashboard.css"
function Employerdashboard() {
    return(
        <>
        
        <div style={{display: "flex", justifyContent: "space-between"}}>
                <div className="siding-all">
                <EmployerSidebar/>
            </div>
            <div className="almighty">
                <Employerheader/>
                <div>
                    <Outlet/>
                </div>
            </div>
            </div>
        </>
    )
}

export default Employerdashboard