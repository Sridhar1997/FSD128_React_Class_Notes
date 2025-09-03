import React from "react";

import { Outlet, Link } from "react-router";

// Outlet  - Renders the Current Route Selected
// Link - Set the URL and Keep Tract of Browsing History


export default function Layout(){

    return(
        <>
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <ul style={{display:"flex", flexDirection:"row", listStyle:"none", gap:"5px"}}>
            
               
                <li className="navbar-brand"><Link to="/" style={{textDecoration:"none"}}>Home</Link></li>
                <li className="navbar-brand"><Link to="/blogs" style={{textDecoration:"none"}}>Blogs</Link></li>
                <li className="navbar-brand"><Link to="/contact" style={{textDecoration:"none"}}>Contact</Link></li>
                <li className="navbar-brand"><Link to="/form" style={{textDecoration:"none"}}>Form</Link></li>
                <li className="navbar-brand"><Link to="/products" style={{textDecoration:"none"}}>Product</Link></li>
                <li className="navbar-brand"><Link to="/ems" style={{textDecoration:"none"}}>EMS</Link></li>
            </ul>
        </nav>

        <Outlet/>
        </>
    )
}
