// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import API from "../services/Api";

// function Login() {

//     const navigate = useNavigate();

//     const [login, setLogin] = useState({
//         email: "",
//         password: ""
//     });

//     const handleChange = (e) => {

//         setLogin({
//             ...login,
//             [e.target.name]: e.target.value
//         });

//     };

//     const loginUser = async () => {

//         try {

//             const response = await API.post("/auth/login", login);

//             localStorage.setItem(
//                 "user",
//                 JSON.stringify(response.data)
//             );

//             navigate("/dashboard");

//         } catch (error) {

//             alert("Login Failed");

//             console.log(error);

//         }

//     };

//     return (

//         <div className="container mt-5">

//             <h2>Login</h2>

//             <input
//                 className="form-control mb-3"
//                 placeholder="Email"
//                 name="email"
//                 onChange={handleChange}
//             />

//             <input
//                 type="password"
//                 className="form-control mb-3"
//                 placeholder="Password"
//                 name="password"
//                 onChange={handleChange}
//             />

//             <button
//                 className="btn btn-primary"
//                 onClick={loginUser}
//             >
//                 Login
//             </button>

//             <br /><br />

//             <Link to="/register">
//                 Create New Account
//             </Link>

//         </div>

//     );

// }

// export default Login;

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/Api";

function Login() {
    const navigate = useNavigate();

    const [login, setLogin] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setLogin({
            ...login,
            [e.target.name]: e.target.value,
        });
    };

    const loginUser = async (e) => {
        e.preventDefault();

        if (!login.email || !login.password) {
            alert("Please enter email and password.");
            return;
        }

        console.log("Login Data:", login);

        try {
            const response = await API.post("/auth/login", login);

            console.log("Response:", response.data);

            localStorage.setItem("user", JSON.stringify(response.data));

            alert("Login Successful!");

            navigate("/dashboard");
        } catch (error) {
            console.error("Login Error:", error);

            if (error.response) {
                alert(error.response.data.message || error.response.data || "Invalid email or password.");
                console.log("Status:", error.response.status);
                console.log("Data:", error.response.data);
            } else {
                alert("Unable to connect to the server.");
            }
        }
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "400px" }}>
            <h2 className="text-center mb-4">Login</h2>

            <form onSubmit={loginUser}>
                <div className="mb-3">
                    <input
                        type="email"
                        className="form-control"
                        name="email"
                        placeholder="Enter Email"
                        value={login.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <input
                        type="password"
                        className="form-control"
                        name="password"
                        placeholder="Enter Password"
                        value={login.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary w-100">
                    Login
                </button>
            </form>

            <div className="text-center mt-3">
                <p>
                    Don't have an account?{" "}
                    <Link to="/register">Register</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;