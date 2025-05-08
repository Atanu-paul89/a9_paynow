import React from 'react';
import errorimg from "../src/assets/Error404.png"
import { NavLink } from 'react-router';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
const Error = () => {
    return (
        <div className='bg-[#F5E1DA30] min-h-screen'>
            <Navbar></Navbar>
            <div className='mx-auto mt-11 place-content-center'>
                <div className='justify-center place-content-center place-items-center'>
                    <img className='shadow-lg rounded-2xl' src={errorimg} height="400" width="400" alt="" />
                </div>

                <h1 className='text-center mt-3 text-[#804AC4] font-extrabold text-2xl'>404-Page Not Found</h1>

                <p className='text-center mt-0 text-gray-600 text-sm'>Oops! The page you're looking for dosen't exist</p>

                <div className='items-center text-center mt-5 mb-5'>
                    <NavLink to={"/"} className="btn shadow-md bg-[#0EA106] text-white font-bold rounded-lg hover:bg-white hover:text-[#804AC4] hover:boder-2 hover:border-green-500">Back to Home</NavLink>
                </div>
            </div>
            <Footer></Footer>
        </div>
    );
};
export default Error;