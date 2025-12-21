import { useState } from 'react';
import { LOGO_SRC } from '../utils/constants.js';
import { Link } from 'react-router';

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
                    <li><Link to='/'>Home</Link></li>
                    <li><Link to='/about'>About Us</Link></li>
                    <li><Link to='/contact'>Contact Us</Link></li>
                    <li>Cart</li>
                    <button className="login-btn" onClick={handleBtnClick}>{btnName}</button>
                </ul>
            </div>
        </div>
    )
}
