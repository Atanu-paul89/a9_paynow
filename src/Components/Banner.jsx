 
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// all banner images and icons //
import blbanner from "../assets/blBanner.jpg";
import gpbanner from "../assets/gpBanner.jpg";
import electricBanner from "../assets/electricBanner.png";
import gasBanner from "../assets/gasBanner.png";
import waterBanner from "../assets/waterBanner.png";
import wifiBanner from "../assets/wifiBanner.jpg";
import akashdthBanner from "../assets/akashdthBanner.jpg";
import bl from "../../public/blSim.jpg";
import gp from "../../public/gpSim.png";
import electric from "../../public/electric.jpg";
import gas from "../../public/gas.jpg";
import water from "../../public/wasa.jpeg";
import wifi from "../../public/wifi.png";
import tv from "../../public/akashDth.jpg";
import desco from "../../public/desco.png";
import nesco from "../../public/Nesco.png";
import robi from "../../public/robiSim.jpg";
import link3 from "../../public/link3.png";
import { Link, NavLink } from 'react-router'; // Use 'react-router-dom' for Link

const companies = [
    { name: 'Desco Ltd.', logo: desco, link: 'https://desco.gov.bd/' },
    { name: 'Nesco Ltd.', logo: nesco, link: 'https://nesco.gov.bd/' },
    { name: 'GrameenPhone', logo: gp, link: 'https://www.grameenphone.com/' },
    { name: 'Banglalink Ltd.', logo: bl, link: 'https://www.banglalink.net/en' },
    { name: 'Robi', logo: robi, link: 'https://www.robi.com.bd/en' },
    { name: 'Cloudone Isp', logo: wifi, link: 'https://cloudone.com.bd/' },
    { name: 'Chattogram Wasa', logo: water, link: 'https://ctg-wasa.org.bd/' },
    { name: 'Link3 Net', logo: link3, link: 'https://link3.net/' },
    { name: 'Akash DTH', logo: tv, link: 'https://akashdth.com/' },
    { name: 'BPDB Ltd.', logo: electric, link: 'https://bpdb.gov.bd/' },
    { name: 'KGDC Ltd.', logo: gas, link: 'https://kgdcl.gov.bd/' },
];

const Banner = () => {
    return (
        <div className='px-5 md:px-10 mt-5'>
            {/* Banner Slider */}
            <NavLink to={'/bills'}>
            <Swiper
                modules={[Autoplay, Pagination, Navigation]}
                spaceBetween={30}
                slidesPerView={1}
                loop={true}
                autoplay={{
                    delay: 2000,
                    disableOnInteraction: false,
                }}
                pagination={{ clickable: true }}
                navigation={true}
                className="mySwiper mb-10" // Added some margin below the banner slider
            >
                {/* ... Your existing SwiperSlides for the banners ... */}
                <SwiperSlide>
                    <div
                        className="bg-no-repeat bg-cover bg-center h-64 md:h-100 rounded-2xl relative"
                        style={{ backgroundImage: `url('${blbanner}')` }}
                    >
                        <div className="text-white text-center py-8 md:py-16">
                            <h2 className="text-xl md:text-3xl font-bold">Welcome to Our Banglalink Payment Service</h2>
                            <p className="text-sm md:text-lg">Pay your monthly phone bill easily and securely.</p>
                        </div>
                        <img src={bl} className="w-6 h-6 absolute bottom-4 left-4 " alt="Banglalink Logo" />
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div
                        className="bg-no-repeat bg-cover bg-center h-64 md:h-100 rounded-2xl relative"
                        style={{ backgroundImage: `url('${gpbanner}')` }}
                    >
                        <div className="text-white text-center py-8 md:py-16">
                            <h2 className="text-xl md:text-3xl font-bold">Welcome to Our Grameenphone Payment Service</h2>
                            <p className="text-sm md:text-lg">Pay your monthly phone bill easily and securely.</p>
                        </div>
                        <img src={gp} className="w-6 h-6 absolute bottom-4 left-4 " alt="Grameenphone Logo" />
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div
                        className="bg-no-repeat bg-cover bg-center h-64 md:h-100 rounded-2xl relative"
                        style={{ backgroundImage: `url('${electricBanner}')` }}
                    >
                        <div className="text-white text-center py-8 md:py-16">
                            <h2 className="text-xl md:text-3xl font-bold">Welcome to Our BEDB Payment Service</h2>
                            <p className="text-sm md:text-lg">Pay your monthly Electric bill easily and securely.</p>
                        </div>
                        <img src={electric} className="w-6 h-6 absolute bottom-4 left-4 " alt="Electricity Logo" />
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div
                        className="bg-no-repeat bg-cover bg-center h-64 md:h-100 rounded-2xl relative"
                        style={{ backgroundImage: `url('${gasBanner}')` }}
                    >
                        <div className="text-white text-center py-8 md:py-16">
                            <h2 className="text-xl md:text-3xl font-bold">Welcome to Our KGDC Payment Service</h2>
                            <p className="text-sm md:text-lg">Pay your monthly Gas bill easily and securely.</p>
                        </div>
                        <img src={gas} className="w-6 h-6 absolute bottom-4 left-4 " alt="Gas Logo" />
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div
                        className="bg-no-repeat bg-cover bg-center h-64 md:h-100 rounded-2xl relative"
                        style={{ backgroundImage: `url('${waterBanner}')` }}
                    >
                        <div className="text-white text-center py-8 md:py-16">
                            <h2 className="text-xl md:text-3xl font-bold">Welcome to Our CWASA Payment Service</h2>
                            <p className="text-sm md:text-lg">Pay your monthly Water bill easily and securely.</p>
                        </div>
                        <img src={water} className="w-6 h-6 absolute bottom-4 left-4 " alt="WASA Logo" />
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div
                        className="bg-no-repeat bg-cover bg-center h-64 md:h-100 rounded-2xl relative"
                        style={{ backgroundImage: `url('${wifiBanner}')` }}
                    >
                        <div className="text-white text-center py-8 md:py-16">
                            <h2 className="text-xl md:text-3xl font-bold">Welcome to Our Cloudone Payment Service</h2>
                            <p className="text-sm md:text-lg">Pay your monthly Wifi bill easily and securely.</p>
                        </div>
                        <img src={wifi} className="w-6 h-6 absolute bottom-4 left-4 " alt="Wifi Logo" />
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div
                        className="bg-no-repeat bg-cover bg-center h-64 md:h-100 rounded-2xl relative"
                        style={{ backgroundImage: `url('${akashdthBanner}')` }}
                    >
                        <div className="text-white text-center py-8 md:py-16">
                            <h2 className="text-xl md:text-3xl font-bold">Welcome to Our AkashDth Payment Service</h2>
                            <p className="text-sm md:text-lg">Pay your monthly TV bill easily and securely.</p>
                        </div>
                        <img src={tv} className="w-6 h-6 absolute bottom-4 left-4 " alt="Akash DTH Logo" />
                    </div>
                </SwiperSlide>
            </Swiper>
            </NavLink>

            {/* Partner Companies Slider */}
            <div>
                <h1 className='text-center text-3xl font-bold mb-10 mt-10 text-[#2F24AD]'> Partner Companies </h1>
                <Swiper
                    modules={[Autoplay, Navigation]}
                    spaceBetween={20}
                    slidesPerView={4}
                    loop={true}
                    autoplay={{
                        delay: 1000,
                        disableOnInteraction: false,
                    }}
                    // pagination={{ clickable: true }}
                    navigation={true}
                    className="mySwiper mb-10"
                    breakpoints={{
                        320: { slidesPerView: 2 }, 
                        640: { slidesPerView: 3 }, 
                        768: { slidesPerView: 4 }, 
                    }}
                >
                    {companies.map((company, index) => (
                        <SwiperSlide key={index}>
                            <div className='shadow-xs h-55 w-full items-center flex flex-col justify-center bg-[#804AC440] rounded-xl p-3'>
                                <Link to={company.link} target='_blank' className='flex flex-col items-center justify-center'>
                                    <img src={company.logo} alt={company.name} className="rounded-md w-24 h-24 object-contain mt-1" />
                                    <p className='font-bold text-md text-center text-[#804AC4] mt-2'>{company.name}</p>
                                </Link>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default Banner;





