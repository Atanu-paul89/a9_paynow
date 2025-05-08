import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';


const Root = () => {
    return (
        <div className='bg-[#F5E1DA30] min-h-screen'>
            <Navbar></Navbar>
            <main className="min-h-[calc(100vh-260px)] md:px-8 lg:px-12">
                <Outlet></Outlet>
            </main>
            <Footer></Footer>

        </div>
    );
};

export default Root;