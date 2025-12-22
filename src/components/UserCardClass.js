import React from 'react'
import UserProfileInfo from './UserProfileInfo';

class UserCardClass extends React.Component {
    constructor(props){
        super(props);
        this.state= {
            count:0,
            count1:1
        }
        // console.log(this.props.name,"Child Constructor")
    }

    componentDidMount(){
        // console.log(this.props.name,"Child Did mount called")
    }
    
    render(){
        const {name, location, avatar_url} =this.props;
        const {count, count1}= this.state;
        // console.log(name,"Child Renderer")

        return (
            <div className="user-card">
                <img src={avatar_url} alt="User Avatar" />
                <h2>Name: {name}</h2>
                <h3>Location: {location}</h3>
                <p>Bio: A passionate developer.</p>
                <p>count: {count}</p>
                <button onClick={()=>{
                    this.setState({
                        count: this.state.count+1,
                    })
                }}>Increase count</button>
            </div>
        )
    }

}

export default UserCardClass;