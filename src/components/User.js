import React, { useEffect } from "react";

const User = (props) =>{

    useEffect(() => {
        fetchData()
    })
     
    const fetchData = async() => {
        const data = await fetch("https://api.github.com/users/pshekhar8984")
        const json = await data.json()
    }

    const {name,location} = props

    return (<div className="card">
         <h1>Name : {name}</h1>
         <h2>Location:{location}</h2>
         <h2>Software Developer</h2>
         <h2>Contact : 7008752236</h2>
    </div>)
}

export default User;