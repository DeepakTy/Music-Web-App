import React from 'react';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Login from '../pages/Login';
import SignUp from '../pages/SignUp';
import Dashboard from '../pages/Dashboard';
import AddMusic from '../pages/AddMusic/AddMusic';

const publicRoutes = [
    {
        path: "/",
        element: <Login />
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/signup",
        element: <SignUp />
    },
];

const privateRoutes = [
    {
        path: "/dashboard",
        exact: true,
        element: <Dashboard />,
    },
    {
        path: "/addmusic",
        exact: true,
        element: <AddMusic />,
    },
];

const Rout = () => {

    const PublicRoute = ({ children }) => {
        const isLoggedIn = localStorage.getItem("token");
        if (!isLoggedIn) {
            return (
                <React.Fragment>
                    {children}
                </React.Fragment>
            );
        }
        return (
            <React.Fragment>
                <Navigate to="/dashboard" />
            </React.Fragment>
        );
    };

    const PrivateRoute = ({ children }) => {
        const isLoggedIn = localStorage.getItem("token");
        if (isLoggedIn) {
            return (
                <React.Fragment>
                    {children}
                </React.Fragment>
            );
        }
        return (
            <React.Fragment>
                <Navigate to="/" />
            </React.Fragment>
        );
    };

    return (
        <div>
            <Router>
                <Routes>
                    {publicRoutes.map((route, index) => {
                        return (
                            <Route path={route.path} element={<PublicRoute>{route.element}</PublicRoute>} />
                        )
                    })}

                    {privateRoutes.map((route, index) => {
                        return (
                            <Route path={route.path} element={<PrivateRoute>{route.element}</PrivateRoute>} />
                        )
                    })}
                </Routes>
            </Router>
        </div>
    )
};

export default Rout;