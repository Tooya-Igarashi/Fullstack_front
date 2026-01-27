import { createBrowserRouter, RouterProvider } from "react-router";
// import je components
import Layout from "./Layout.jsx";
import Trains from "./Trains.jsx";
import GetTrains from "./GetTrains.jsx";
import TrainDetail from "./TrainDetail.jsx";
// import {useEffect, useState} from "react";
import Create from "./Create.jsx";
import Delete from "./Delete.jsx";
import Edit from "./Edit.jsx";
import Error from "./Error.jsx";
import GetPagination from "./GetPagination.jsx";

const router = createBrowserRouter([
    {
        element: <Layout />,
        errorElement: <Error />,
        children: [
            {
                path: "/",
                element: <GetTrains />,
            },
            // {
            //     path: "/products",
            //     element: <Trains />,
            // },

            {
                path: "/trains/:id",
                element: <TrainDetail />,
            },
            {
                path: "/create",
                element: <Create />,
            },
            {
                path: "/trains/edit/:id",
                element: <Edit />,
            },
            {
                path: "/delete/:id",
                element: <Delete />,
            },
            {
                path: "/pages",
                element: <GetPagination />,
            },
        ],
    },
]);

function App() {
    return <>
        <RouterProvider router={router} />
    </>
}

export default App;