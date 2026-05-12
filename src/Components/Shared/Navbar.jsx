import Button from './Button';
import { FaPlus } from 'react-icons/fa';
import Logo from './Logo';
import { motion } from "motion/react"


const Navbar = () => {
    const links = <>
        <li><a>Services <FaPlus className='text-[12px]'></FaPlus></a></li>
        <li><a>Internation <FaPlus className='text-[12px]'></FaPlus></a></li>
        <li><a>About <FaPlus className='text-[12px]'></FaPlus></a></li>
        <li><a>Work</a></li>
        <li><a>Career</a></li>
        <li><a>Blog</a></li>
        <li><a>Webiner</a></li>
    </>
    return (
        <div className="navbar shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <motion.ul
                        layout
                        tabIndex="-1"
                        className="text-white menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow *:hover:bg-white *:hover:text-black *:hover:rounded-full">
                        {links}
                    </motion.ul>
                </div>
                <a><Logo></Logo> </a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <motion.ul
                layout
                className="menu menu-horizontal px-1 text-white text-[16px] font-semibold space-x-2 *:hover:bg-white *:hover:text-black *:rounded-full">
                    {links}
                </motion.ul>
            </div>
            <div className="navbar-end">
                <a><Button btnText={"Get in Touch"}></Button></a>
            </div>
        </div>
    );
};

export default Navbar;
