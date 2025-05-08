import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../RootLayout/Root';
import Error from '../Error';
import Home from '../Pages/Home';
import Bills from "../Pages/Bills";
import Login from '../Auth-related/Login';
import Register from '../Auth-related/Register';
import billData from "../../public/BillData.json"
import BillDetails from '../Pages/BillDetails';
import AuthGuard from '../Auth-related/AuthGuard';
import Profile from '../Pages/Profile';


const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index:true ,path: "/", Component: Home },
      {
        path: "/bills",
        element: <AuthGuard><Bills></Bills></AuthGuard>,
        loader: () => { return billData; }
      },
      {
        path: "/profile",
        element: <AuthGuard><Profile></Profile></AuthGuard>,
      },

      { path: "/login", Component: Login },
      { path: "/register", Component: Register },
      {
        path: '/bill-details/:id',
        Component: BillDetails,
        loader: ({ params }) => {
          const billId = params.id;
          const bill = billData.find((bill) => bill.id === billId);
          console.log(`Bill with ID ${billId} loaded:`, bill);
          return bill || null;
        },
      },
    ]
  },
  {
    path: "/*",
    Component: Error,
  },

]);


export default router;






