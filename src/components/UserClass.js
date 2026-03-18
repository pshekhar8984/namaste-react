import React from "react"

class UserClass extends React.Component{
    constructor(props){
        super(props);
        
        this.state = {
            userInfo:{
             name:"dummy",
             location:"Anywhere",
            },
            count :0,
          
        }
    }

    async componentDidMount(){
        const data = await fetch("https://api.github.com/users/pshekhar8984")
        const json = await data.json()

        this.setState({
            userInfo:json,
        })
    }

    render(){
        const {name, location, avatar_url} = this.state.userInfo

        return (<div className="card">
            <img className="avatar" src={avatar_url}/>
         <h2>Name:  {name}</h2>
         <h3>Count : {this.state.count}</h3>
         <button onClick={() => {
            this.setState({
                count: this.state.count + 1,
            })
         }}>Inc Count</button>
         <h3>Location:  {location}</h3>
         <h3>Contact : 7008752236</h3>
    </div>)
    }
     
}

export default UserClass;