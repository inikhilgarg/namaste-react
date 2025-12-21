import { useState } from 'react';
import { LOGO_SRC } from '../utils/constants.js';

export default function Header(){
    const [btnName, setBtnname] =useState('Login');
    const handleBtnClick = ()=>{
        setBtnname((prev)=>prev==='Login'?'Logout':'Login');
    }
    return (
        <div>
            <div className='header'>
                <img src={LOGO_SRC}/>
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Contact Us</li>
                    <li>Cart</li>
                    <button className="login-btn" onClick={handleBtnClick}>{btnName}</button>
                </ul>
            </div>
        </div>
    )
}
