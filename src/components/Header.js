import { useState } from 'react';
import { LOGO_SRC } from '../utils/constants.js';
import { Link } from 'react-router';
import useOnlineStatus from '../utils/useOnlineStatus.js';

export default function Header(){
    const [btnName, setBtnname] =useState('Login');
    const isOnline = useOnlineStatus();
    console.log("🚀 ~ Header ~ isOnline:", isOnline)
    const handleBtnClick = ()=>{
        setBtnname((prev)=>prev==='Login'?'Logout':'Login');
    }
    return (
        <div>
            <div className='header'>
                <img src={LOGO_SRC}/>
                <ul>
                    <li>Status: {isOnline?"✅":"🔴"}</li>
                    <li><Link to='/'>Home</Link></li>
                    <li><Link to='/about'>About Us</Link></li>
                    <li><Link to='/contact'>Contact Us</Link></li>
                    <li><Link to='/instamart'>Instamart</Link></li>
                    <li>Cart</li>
                    <button className="login-btn" onClick={handleBtnClick}>{btnName}</button>
                </ul>
            </div>
        </div>
    )
}
