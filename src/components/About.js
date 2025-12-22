import UserCard from "./UserCard";
import UserCardClass from "./UserCardClass";
import React from "react";

class About extends React.Component{
    constructor(props){
        super(props);
        console.log("Parent Constructor")
        this.state={
            getUserInfo: {}
        }
    }

    

    async componentDidMount(){
        console.log("Parent Component Did Mount")
        const data= await fetch("https://api.github.com/users/inikhilgarg");
        const json= await data.json();
        console.log(json);
        this.setState({
            getUserInfo: json
        })
    }

    componentDidUpdate(){
        console.log("Parent Component Did Update")
    }

    componentWillUnmount(){
        console.log("Parent Component Will Unmount")
    }

    render(){
        console.log("Parent Render")
        // debugger;
        return (
            <div>
                <h1>About Us</h1>
                <p>This is Namaste React Course.</p>
                <p>We are learning React framework.</p>
                <div className="user-card-container">
                    {/* <UserCard name="nikhil garg" location = "Palwal"/>  */}
                    <UserCardClass name={this.state.getUserInfo.name} location={this.state.getUserInfo.location} avatar_url={this.state.getUserInfo.avatar_url}/>
                </div>
            </div>
        )
    }
}

export default About;