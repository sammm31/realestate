
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Login() {
    const navigate = useNavigate();

    const [logindata, setLogindata] = useState({
        email: "",
        password: ""
    });

    const formsubmit = async (e) => {
        e.preventDefault();

        console.log("login data", logindata);

        try {
            const response = await API.post(
                "/api/users/login",
                logindata
            );

            if (response.data.success === true) {
                alert("Login successful");
                navigate("/dashboard");
            }

        } catch (error) {
            console.log(error.response?.data );
            alert("Invalid email or password");
        }
    };

    return (
        <div className="min-h-screen flex justify-center items-center bg-gray">

            <form
                onSubmit={formsubmit}
                className="bg-yellow-100 w-96 p-8 rounded-lg shadow-lg space-y-5"
            >

                <div className="text-blue-500 text-center text-2xl font-bold">
                    ESTATE CRM
                </div>

                <h1 className="text-gray-800 text-center text-xl font-semibold">
                    WELCOME BACK!
                </h1>

                <input
                    type="email"
                    id="Email"
                    required
                    placeholder="Enter your email"
                    value={logindata.email}
                    onChange={(e) => setLogindata({
                        ...logindata,
                        email: e.target.value
                    })}
                    className="w-full p-3 border-2 border-black rounded-md"
                />

                <input
                    type="password"
                    id="password"
                    required
                    placeholder="Enter your password"
                    value={logindata.password}
                    onChange={(e) => setLogindata({
                        ...logindata,
                        password: e.target.value
                    })}
                    className="w-full p-3 border-2 border-black rounded-md"
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white p-3 rounded-md font-semibold hover:bg-blue-700"
                >
                    Submit
                </button>

            </form>
        </div>
    );
}

export default Login;
