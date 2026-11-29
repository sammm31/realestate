
import { Outlet, Link } from "react-router-dom";

function Home() {
    return (
        <div className="min-h-screen bg-slate-100 flex flex-col items-center px-6 py-16">

            <h1 className="text-4xl font-bold text-slate-800 mb-3 tracking-wide">
                HOME PAGE
            </h1>

            <p className="text-slate-500 text-base mb-12">
                Welcome! Choose an option to continue.
            </p>

            {/* Navigation Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 w-full max-w-2xl">

                <Link to="enquery"
                    className="bg-white p-10 rounded-xl shadow-md border border-slate-200 text-center hover:bg-blue-600 hover:text-white hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                >
                    <h2 className="text-xl font-semibold mb-3">
                        ENQUIRY
                    </h2>
                    <p className="text-sm text-slate-500 group-hover:text-white">
                        Manage enquiries
                    </p>
                </Link>

                <Link to="profile"
                    className="bg-white p-10 rounded-xl shadow-md border border-slate-200 text-center hover:bg-blue-600 hover:text-white hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                >
                    <h2 className="text-xl font-semibold mb-3">
                        PROFILE
                    </h2>
                    <p className="text-sm text-slate-500">
                        View your profile
                    </p>
                </Link>

                <Link to="propertydetails"
                    className="bg-white p-10 rounded-xl shadow-md border border-slate-200 text-center hover:bg-blue-600 hover:text-white hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                >
                    <h2 className="text-xl font-semibold mb-3">
                        PROPERTY DETAILS
                    </h2>
                    <p className="text-sm text-slate-500">
                        View property details
                    </p>
                </Link>

                <Link to="propertylist"
                    className="bg-white p-10 rounded-xl shadow-md border border-slate-200 text-center hover:bg-blue-600 hover:text-white hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                >
                    <h2 className="text-xl font-semibold mb-3">
                        PROPERTY LIST
                    </h2>
                    <p className="text-sm text-slate-500">
                        Explore properties
                    </p>
                </Link>

            </div>

            
            <Outlet />

        </div>
    );
}

export default Home;
