import React from 'react'

class UserProfileInfo extends React.Component{
    constructor(props){
        super(props);
        console.log(this.props.name, "Beta Constructor called");
    }
    componentDidMount(){
        console.log(this.props.name,"Beta Did mount called")
    }
    render(){
        console.log(this.props.name,"Beta renderer called")
        return (
            <div>User Profile: Incoginito</div>
        )
    }
}

export default UserProfileInfo;