import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router';
import { auth } from '../firebase.config';
import { signOut, updateProfile } from 'firebase/auth';
import { AuthContext } from '../Auth-related/AuthContext';
import { RxAvatar } from "react-icons/rx";


const Profile = () => {
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [newName, setNewName] = useState('');
    const [newAge, setNewAge] = useState('28');
    const [newImageURL, setNewImageURL] = useState('');
    const navigate = useNavigate();
    const { user, balance } = useContext(AuthContext);
    console.log(user);
    const openLogoutModal = () => {
        setIsLogoutModalOpen(true);
    };

    const closeLogoutModal = () => {
        setIsLogoutModalOpen(false);
    };

    const openUpdateModal = () => {
        setIsUpdateModalOpen(true);
        setNewName(user?.displayName || '');
        setNewAge(user?.Age || '');
        setNewImageURL(user?.photoURL || '');
    };

    const closeUpdateModal = () => {
        setIsUpdateModalOpen(false);
    };

    const handleSignOut = () => {
        signOut(auth)
            .then(() => {
                navigate('/');
            })
            .catch(error => {
                console.error("Error signing out:", error);
                alert("Error signing out");
            });
        closeLogoutModal();
    };

    const handleUpdateProfile = async () => {
        try {
            await updateProfile(auth.currentUser, {
                displayName: newName,
                Age: newAge,
                photoURL: newImageURL,
                
            });
            
            window.location.reload(); 
            closeUpdateModal();
        } catch (error) {
            console.error("Error updating profile:", error);
            alert("Error updating profile");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-6">
            <div className=" bg-linear-to-r from-[#DECEEB] to-[#804AC4] shadow-md rounded-lg p-8 w-full max-w-md ">
                <div className="relative w-32 h-32 rounded-full overflow-hidden mx-auto mb-4">
                    <img
                        src={user?.photoURL || 'https://via.placeholder.com/300/804AC4/FFFFFF?Text=User'}
                        alt='...Profile'
                        className="object-cover w-full h-full"
                    />
                </div>

                <div className="text-center mb-4">
                    <h2 className="text-xl text-[#2F24AD] font-bold">{user?.displayName || 'Guest User'}</h2>
                    <p className="text-[#FBF3F1]">Age: {newAge || 'N/A'}</p> 
                    <p className="text-[#FBF3F1]">{user?.email || 'No Email'}</p>
                    <p className="text-[#FBF3F1]">Available Balance: {balance} BDT</p>
                </div>

                <div className="flex flex-col space-y-3">
                    <button
                        onClick={openLogoutModal}
                        className="bg-red-500 opacity-60 hover:opacity-85 hover:bg-red-600 text-white hover:text-[#2F24AD] font-semibold rounded-md py-2 cursor-pointer"
                    >
                        Log Out
                    </button>
                    <button
                        onClick={openUpdateModal}
                        className="bg-[#804AC4] hover:bg-linear-to-r from-[#804AC4] to-[#DECEEB] text-[#FBF3F1] hover:text-[#2F24AD] font-bold rounded-md py-2 text-center cursor-pointer"
                    >
                        Update Profile
                    </button>
                </div>
            </div>

            {/* Logout Confirmation Modal */}
            {isLogoutModalOpen && (
                <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#FBF3F1] rounded-md p-8 shadow-lg z-50">
                    <h2 className="text-xl font-bold mb-6 text-[#804AC4]">Confirm Logout</h2>
                    <p className="mb-6 text-center text-gray-700">Are you sure you want to sign out?</p>
                    <div className="flex justify-center md:justify-end gap-4">
                        <button onClick={closeLogoutModal} className="btn bg-[#F5E1DA20] border-2 text-[#804AC4] border-[#B664D2] rounded-lg hover:bg-[#3FFF0070] hover:text-[#2F24AD]">Cancel</button>
                        <button onClick={handleSignOut} className="btn bg-[#F5E1DA20] border-2 text-[#804AC4] border-[#B664D2] rounded-lg hover:bg-[#FF000075] hover:text-[#2F24AD]">Log Out</button>
                    </div>
                </div>
            )}

            {/* Update Profile Modal */}
            {isUpdateModalOpen && (
                <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#FBF3F1] rounded-md p-8 shadow-lg z-50">
                    <h2 className="text-xl font-bold mb-6 text-[#804AC4]">Update Profile</h2>
                    <div className="mb-4">
                        <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Name:</label>
                        <input
                            type="text"
                            id="name"
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="age" className="block text-gray-700 text-sm font-bold mb-2">Age:</label>
                        <input
                            type="number"
                            id="age"
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            value={newAge}
                            onChange={(e) => setNewAge(e.target.value)}
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="imageURL" className="block text-gray-700 text-sm font-bold mb-2">Image URL:</label>
                        <input
                            type="text"
                            id="imageURL"
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            value={newImageURL}
                            onChange={(e) => setNewImageURL(e.target.value)}
                        />
                    </div>
                    <div className="flex justify-end gap-4">
                        <button onClick={closeUpdateModal} className="btn bg-[#F5E1DA20] border-2 text-[#804AC4] border-[#B664D2] rounded-lg hover:bg-[#3FFF0070] hover:text-[#2F24AD]">Cancel</button>
                        <button onClick={handleUpdateProfile} className="btn bg-[#804AC4] text-[#FBF3F1] font-bold rounded-md hover:bg-linear-to-r from-[#804AC4] to-[#DECEEB] hover:text-[#2F24AD]">Update</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Profile;








