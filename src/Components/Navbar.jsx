import React, { useContext, useState } from 'react';
import logo from "../assets/logoRaw.png";
import { NavLink, useNavigate } from 'react-router';
import { FaUserCircle } from 'react-icons/fa';
import { auth } from '../firebase.config';
import { AuthContext } from '../Auth-related/AuthContext';
import { signOut } from 'firebase/auth';

const Navbar = () => {
    const { user, balance } = useContext(AuthContext); 
    const navigate = useNavigate();
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

    const links = (
        <div className='space-x-7 text-[#804AC4] space-y-3 md:space-y-0 font-bold flex flex-col md:flex-row lg:flex-row'>
            <NavLink to={"/"} className={({ isActive }) => (isActive ? 'border-b-2 border-b-[#804AC4]' : 'hover:border-b-2 border-b-[#804AC4]')}   >Home</NavLink>
            <NavLink to={"/bills"} className={({ isActive }) => (isActive ? 'border-b-2 border-b-[#804AC4]' : 'hover:border-b-2 border-b-[#804AC4]')}>Bills</NavLink>
            <NavLink to={"/profile"} className={({ isActive }) => (isActive ? 'border-b-2 border-b-[#804AC4]' : 'hover:border-b-2 border-b-[#804AC4]')}>Profile</NavLink>
        </div>
    );

    const openLogoutModal = () => {
        setIsLogoutModalOpen(true);
    };

    const closeLogoutModal = () => {
        setIsLogoutModalOpen(false);
    };

    const handleLogoutConfirm = async () => {
        try {
            await signOut(auth);
            console.log("User logged out");
            navigate('/');
        } catch (error) {
            console.error("Error during logout:", error);
            alert("Error signing out");
        }
        closeLogoutModal();
    };

    return (
        <div className="navbar bg-[#F5E1DA40] md:px-8 lg:px-12">
            <div className="navbar-start">
                <div className="dropdown ">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <NavLink to={"/"} className="flex items-center gap-1 text-xl text-[#804AC4] font-extrabold ">
                    <img src={logo} className='w-12 h-12' alt="Logo" />PayNow</NavLink>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end">
                {user ? (
                    <div className="flex items-center">
                        <div className="dropdown dropdown-end">
                            <div tabIndex={0} role="button" className="cursor-pointer">
                                <FaUserCircle size={30} className="text-[#804AC4]" />
                            </div>
                            <ul tabIndex={0} className="menu menu-sm dropdown-content bg-linear-to-r from-[#DECEEB] to-[#804AC4] rounded-box z-1 mt-3 w-52 p-2 shadow">
                                <li><p className='text-[#FBF3F1] font-bold '>Balance: {balance} BDT</p></li> {/* Display balance */}
                            </ul>
                        </div>
                        <button onClick={openLogoutModal} className="btn bg-[#F5E1DA20] ml-3 border-2 text-[#804AC4] border-[#B664D2] rounded-lg hover:bg-[#804AC4] hover:text-white">Logout</button>
                    </div>
                ) : (
                    <>
                        <NavLink to={"/login"} className="btn bg-[#F5E1DA20] border-2 text-[#804AC4] border-[#B664D2] rounded-lg hover:bg-[#804AC4] hover:text-white hidden md:flex">Login</NavLink>
                        <NavLink to={"/register"} className="btn bg-[#F5E1DA20] ml-3 border-2 text-[#804AC4] border-[#B664D2] rounded-lg hover:bg-[#804AC4] hover:text-white">Register</NavLink>
                    </>
                )}
            </div>

            {/* Logout Confirmation Modal */}
            {isLogoutModalOpen && (
                <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#FBF3F1] rounded-md p-8 shadow-lg z-50">
                    <h2 className="text-xl font-bold mb-6 text-[#804AC4]">Confirm Logout</h2>
                    <p className="mb-6 text-gray-700 text-center">Are you sure you want to log out?</p>
                    <div className="flex justify-center md:justify-end gap-4">
                        <button
                            onClick={closeLogoutModal}
                            className="btn bg-[#F5E1DA20] border-2 text-[#804AC4] border-[#B664D2] rounded-lg hover:bg-[#3FFF0070] hover:text-[#2F24AD]"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleLogoutConfirm}
                            className="btn bg-[#F5E1DA20] border-2 text-[#804AC4] border-[#B664D2] rounded-lg hover:bg-[#FF000075] hover:text-[#2F24AD]"
                        >
                            Log Out
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Navbar;
