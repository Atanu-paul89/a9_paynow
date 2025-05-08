import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import { IoIosCheckmarkCircle } from "react-icons/io";

const BillDetails = () => {
    const bill = useLoaderData();
    const navigate = useNavigate();

    if (!bill) {
        navigate("/error");
        return null; 
    }

    return (
        <div className="container mx-auto mt-8 p-4">
        <h1 className="text-3xl text-[#2F24AD] font-bold mb-6">{bill.service_name} Details</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#8959C9] shadow-md rounded-lg overflow-hidden p-4">
            
        <img
        src={bill.image}
        alt={bill.service_name}
        className="w-32 h-32 object-contain mx-auto mb-4"
        />
        <h2 className="text-xl text-[#2F24AD] font-bold mb-2">{bill.company_name}</h2>
        <p className="text-[#FBF3F1]">Account Number: {bill.account_details.account_number}</p>
        <p className="text-[#FBF3F1]">Customer Name: {bill.account_details.customer_name}</p>
        </div>
        <div className="bg-[#8959C9] shadow-md rounded-lg overflow-hidden p-4">
        <p className="text-[#FBF3F1]">Billing Period: {bill.billing_period.month} ({bill.billing_period.start_date} - {bill.billing_period.end_date})</p>
        <p className="text-[#FBF3F1]">Amount: {bill.current_bill_amount_bdt} BDT</p>
        <p className="text-[#FBF3F1]">Due Date: {bill.due_date}</p>
        <p className="text-[#FBF3F1]">Status: {bill.status}</p>
        <p className="text-[#FBF3F1]">{bill.short_description}</p>
        <h3 className="text-lg text-[#2F24AD] font-bold mt-4">Payment Options:</h3>
        <div className="list-disc list-inside">
        {bill.payment_options.map((option, index) => (
            <div className='flex items-center gap-1'>
                <IoIosCheckmarkCircle className='text-[#F5E1DA]'/>
                <p key={index} className="text-[#FBF3F1]"> {option}</p>
            </div>
        
        ))}
        </div>
        </div>
        </div>
        </div>
    );
};

export default BillDetails;