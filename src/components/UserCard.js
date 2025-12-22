import { useState } from "react";

const UserCard = ({name, location})=>{
    const [count, setCount] =useState(0);
    const [count1, setCount1] =useState(1);
    return (
        <div className="user-card">
            <h2>Name: {name}</h2>
            <h3>Location: {location}</h3>
            <p>Bio: A passionate developer.</p>
            <p>count: {count}, count2: {count1}</p>
        </div>
    )
}

export default UserCard;