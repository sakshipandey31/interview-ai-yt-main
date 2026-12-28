
import { createBrowserRouter } from "react-router";

import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from "./features/auth/components/Protected";

import Home from "./features/interview/pages/Home";
import Interview from "./features/interview/pages/Interview";

import CodingPractice from "./features/coding/pages/CodingPractice";
import CodingQuestion from "./features/coding/pages/CodingQuestion";

export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/",
        element: <Protected><Home /></Protected>
    },
    {
        path: "/interview/:interviewId",
        element: <Protected><Interview /></Protected>
    },
    {
        path: "/coding",
        element: <Protected><CodingPractice /></Protected>
    },
    {
    path: "/coding/:id",
    element: <Protected><CodingQuestion /></Protected>
}
]);
