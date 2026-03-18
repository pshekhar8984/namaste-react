import React from "react"
import User from "./User";
import UserClass from "./UserClass";

const About = () => {
    return (<div>
        <h1>About Us</h1>
        <p>These are the Personal Details of the author</p>
        <UserClass name= {"Anjali Singh"} location={"Varansi"}/>
    </div>)
}

export default About;