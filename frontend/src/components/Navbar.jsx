import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium ${
        isActive ? "bg-orange-100 text-orange-700" : "text-gray-700 hover:bg-gray-100"
    }`;

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);

    const handleLogout = () => {
        setOpen(false);
        logout().finally(() => navigate("/"));
    };

    return (
        <nav className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
            <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-2">
                <Link to="/" className="text-2xl font-extrabold text-orange-700 mr-4">
                    Kickza
                </Link>

                <button
                    onClick={() => setOpen(!open)}
                    className="ml-auto md:hidden border rounded-lg px-3 py-1"
                >
                    {open ? "Close" : "Menu"}
                </button>

                <div
                    onClick={() => setOpen(false)}
                    className={`${
                        open ? "flex" : "hidden"
                    } absolute left-0 top-full w-full flex-col gap-1 bg-white border-b p-4 md:static md:flex md:w-auto md:flex-1 md:flex-row md:items-center md:border-0 md:p-0`}
                >
                    <NavLink to="/" end className={linkClass}>Browse Arenas</NavLink>
                    {!user && (
                        <>
                            <NavLink to="/about" className={linkClass}>About Us</NavLink>
                            <NavLink to="/contact" className={linkClass}>Contact Us</NavLink>
                        </>
                    )}
                    {user?.role === "user" && (
                        <>
                            <NavLink to="/bookings" className={linkClass}>My Bookings</NavLink>
                            <NavLink to="/payments" className={linkClass}>Payments</NavLink>
                        </>
                    )}
                    {user?.role === "vendor" && (
                        <>
                            <NavLink to="/vendor" end className={linkClass}>My Futsals</NavLink>
                            <NavLink to="/vendor/bookings" className={linkClass}>Bookings</NavLink>
                        </>
                    )}

                    <div className="md:ml-auto flex flex-col gap-1 md:flex-row md:items-center md:gap-3">
                        {user ? (
                            <>
                                <span className="flex items-center gap-2 text-sm text-gray-700">
                                    <span className="h-8 w-8 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold">
                                        {user.name?.[0]?.toUpperCase()}
                                    </span>
                                    {user.name}
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <NavLink to="/login" className={linkClass}>Login</NavLink>
                                <Link
                                    to="/register"
                                    className="bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-700"
                                >
                                    Sign up
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
