import React, { useContext } from "react"
import {LOGO_URL} from "../utils/constant"
import {useState} from "react";
import { Link } from "react-router";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/userContext";
import { useSelector } from "react-redux";


const Header = () => {
    const [loggedIn, setLoggedIn] = useState("Login");

    const onlineStatus = useOnlineStatus()

    const {loggedInUser} = useContext(UserContext)

    const cartItems = useSelector((store) => store.cart.items)

    return (<div className="header">
    <img className="logo" src={LOGO_URL}
     alt="react-logo" />
     <nav className="nav-items">
        <ul >
            <li>
                 Online Status:{onlineStatus ? "🟢" : "🔴"}
            </li>
            <li>
                 <Link to="/">Home </Link>
            </li>
            <li>
                <Link to="/about">About Us </Link>
            </li>
            <li>
                 <Link to="/grocery">Grocery </Link>
            </li>
            <li>
                <Link to="/contact">Contact Us</Link>
            </li>
            <li>
                 <Link to="/cart">Cart-({cartItems.length} items)</Link>
            </li>
            {/* <li>
                 <Link to="/cart">{loggedInUser} </Link>
            </li> */}
            <li className="login" onClick={() => 
            setLoggedIn(loggedIn === "Login" ? "Logout" : "Login")}>{loggedIn}</li>
        </ul>
     </nav>
    </div>)
}

export default Header;