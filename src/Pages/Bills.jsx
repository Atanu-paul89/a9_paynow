import React, { useContext, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { AuthContext } from '../Auth-related/AuthContext';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Bills = () => {
    const initialBills = useLoaderData();
    const [bills, setBills] = useState(initialBills);
    const { balance, updateBalance } = useContext(AuthContext);
    console.log("fetched Data", initialBills);

    const handlePayBill = (billToPay) => {
        const billAmount = billToPay.current_bill_amount_bdt;
        
        if (balance >= billAmount) {
            updateBalance(billAmount);
            const updatedBills = bills.map(bill =>
                bill.id === billToPay.id ? { ...bill, status: 'Paid' } : bill
            );
            setBills(updatedBills); // Update local state to re-render UI
            // **Important:** Backend update would go here
            console.log(`Bill ID: ${billToPay.id} paid successfully.`);
            toast.success(` ${billToPay.service_name} paid successfully!`, {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
        } else {
            toast.error('Insufficient balance to pay this bill.', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
            console.log(`Insufficient balance to pay bill ID: ${billToPay.id}`);
        }
    };


    return (
        <div className="container mx-auto mt-8 mb-5 p-4">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl text-[#2F24AD] font-bold">My Bills</h1>
                <p className="text-lg text-gray-700 font-semibold"><span className='hidden md:flex'>Available Balance:</span> {balance} BDT</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bills.map((bill) => (
                    <div key={bill.id} className={`bg-[#DECEEB] shadow-md rounded-lg overflow-hidden flex flex-col justify-between ${bill.status === 'Paid' ? 'opacity-50' : ''}`}>
                        <div className="p-4">
                            <img
                                src={bill.image}
                                alt={bill.service_name}
                                className="w-20 h-20 object-contain mx-auto mb-4"
                            />
                            <h2 className="text-xl font-semibold mb-2">{bill.service_name}</h2>
                            <p className="text-gray-600">
                                Amount: {bill.current_bill_amount_bdt} BDT
                            </p>
                            <p className="text-gray-600">Due Date: {bill.due_date}</p>
                            {bill.status === 'Paid' && (
                                <p className="text-green-500 font-semibold mt-2">Paid</p>
                            )}
                        </div>
                        <div className="flex justify-between p-4 bg-[#FBF3F1]">
                            <Link
                                to={`/bill-details/${bill.id}`}
                                className="btn bg-[#F5E1DA20] border-2 text-[#804AC4] border-[#B664D2] rounded-lg hover:bg-[#804AC4] hover:text-white"
                            >
                                See Details
                            </Link>
                            <button
                                onClick={() => handlePayBill(bill)}
                                className="btn bg-[#F5E1DA20] border-2 text-[#804AC4] border-[#B664D2] rounded-lg hover:bg-[#804AC4] hover:text-white"
                                disabled={bill.status === 'Paid'}
                            >
                                {bill.status === 'Paid' ? 'Paid' : 'Pay Bill'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <ToastContainer />
        </div>
    );
};

export default Bills;



