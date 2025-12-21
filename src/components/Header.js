import { LOGO_SRC } from '../utils/constants.js';

export default function Header(){
    return (
        <div>
            <div className='header'>
                <img src={LOGO_SRC}/>
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Contact Us</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    )
}
