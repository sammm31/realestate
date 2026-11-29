
import { Link, Outlet } from "react-router-dom";

function Agent() {
    return (
        <div className="min-h-screen bg-slate-100 flex flex-col items-center px-6 py-16">

            <h1 className="text-4xl font-bold text-slate-800 mb-3 tracking-wide">
                AGENT
            </h1>

            <p className="text-slate-500 mb-12">
                Welcome! Select an option to continue.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 w-full max-w-2xl">

                <Link
                    to="adashboard"
                    className="group bg-white p-10 rounded-xl shadow-md border border-slate-200 text-center hover:bg-blue-600 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                >
                    <h2 className="text-xl font-semibold mb-3 text-slate-800 group-hover:text-white">
                        DASHBOARD
                    </h2>
                    <p className="text-sm text-slate-500 group-hover:text-blue-100">
                        View your dashboard
                    </p>
                </Link>

                <Link
                    to="lead"
                    className="group bg-white p-10 rounded-xl shadow-md border border-slate-200 text-center hover:bg-blue-600 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                >
                    <h2 className="text-xl font-semibold mb-3 text-slate-800 group-hover:text-white">
                        LEAD
                    </h2>
                    <p className="text-sm text-slate-500 group-hover:text-blue-100">
                        Manage your leads
                    </p>
                </Link>

                <Link
                    to="leaddetails"
                    className="group bg-white p-10 rounded-xl shadow-md border border-slate-200 text-center hover:bg-blue-600 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                >
                    <h2 className="text-xl font-semibold mb-3 text-slate-800 group-hover:text-white">
                        LEAD DETAILS
                    </h2>
                    <p className="text-sm text-slate-500 group-hover:text-blue-100">
                        View lead information
                    </p>
                </Link>

                <Link
                    to="property"
                    className="group bg-white p-10 rounded-xl shadow-md border border-slate-200 text-center hover:bg-blue-600 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                >
                    <h2 className="text-xl font-semibold mb-3 text-slate-800 group-hover:text-white">
                        PROPERTY
                    </h2>
                    <p className="text-sm text-slate-500 group-hover:text-blue-100">
                        Explore properties
                    </p>
                </Link>

            </div>

            <Outlet />

        </div>
    );
}

export default Agent;
