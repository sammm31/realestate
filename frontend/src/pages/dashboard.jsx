
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../components/api";

function Dashboard() {

    const location = useLocation();

    const [userdata, setUserdata] = useState(null);
    const [count, setCount] = useState(0);
    const [check, setCheck] = useState(false);

    function displaydata() {
        setUserdata(location.state);
    }

    useEffect(() => {
        console.log(count);
    }, [check]);

    const checkendpoint = async () => {
        try {
            const response = await API.get("/api/get");
            console.log(response.data);
        } catch (error) {
            console.error(error.response?.data || error.message);
        }
    };

    useEffect(() => {
        const getdata = async () => {
            try {
                const response = await API.get("/api/users/getusers");

                if (response.data.success === true) {
                    console.log(response.data.data);
                } else {
                    console.log(response.data.message);
                }

            } catch (error) {
                console.error(error.response?.data || error.message);
            }
        };

        getdata();
    }, []);

    return (
        <>
            {/* <button onClick={() => setCount(count + 1)}>
                button
            </button>

            <button onClick={() => setCheck(true)}>
                button1
            </button> */}

            <div>
                <button onClick={displaydata}>
                    Display Data
                </button>

                <p>Name: {userdata?.name}</p>
                <p>Email: {userdata?.email}</p>
                <p>Age: {userdata?.age}</p>

                <button onClick={checkendpoint}>
                    Check Endpoint
                </button>
            </div>
        </>
    );
}

export default Dashboard;
