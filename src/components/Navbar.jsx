import moment from 'moment';
import logo from '../assets/logo.png';
import Marquee from "react-fast-marquee";
import { NavLink } from 'react-router-dom';
import { FaUserCircle } from "react-icons/fa";

const Navbar = () => {
    return (
        <>
            <div className="lg:w-5/6 mx-auto">
                <img className="block mx-auto w-1/3 mt-5" src={logo} />
                <p className='text-gray-600 text-center text-base mt-3'>Journalism Without Fear or Favour</p>
                <p className="font-bold text-center mt-3">{moment().format('LLLL')}</p>
                <div className="flex mx-auto bg-gray-100">
                    <button className="bg-pink-800 text-white py-1 px-2 rounded">
                        Latest
                    </button>
                    <Marquee.default >
                        I can be a React component, multiple React components, or just some text.
                    </Marquee.default>
                </div>
            </div>
            <div className="flex mt-3 lg:w-5/6 mx-auto">
                <ul className="flex gap-3 text-gray-600 w-5/6 justify-center">
                    <li><NavLink to='/'>Home</NavLink></li>
                    <li><NavLink to='/about'>About</NavLink></li>
                    <li><NavLink to='/career'>Career</NavLink></li>
                </ul>
                <div className="flex w-1/6 items-center">
                    <FaUserCircle className='text-xl mr-1 text-center' />
                    <button className="bg-gray-800 px-3 py-1 text-white">Login</button>
                </div>
            </div>

        </>
    );
};

export default Navbar;