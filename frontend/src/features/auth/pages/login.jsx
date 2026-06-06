import { useState } from 'react';
import "../auth.form.scss";
import {useNavigate,Link} from "react-router-dom";
import {useAuth} from "../hooks/useAuth.js";


const Login = () => {   

    const navigate = useNavigate();
    const {loading, handleLogin} = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const response = await handleLogin({
            email,
            password,
        });

        console.log("LOGIN RESPONSE:", response);

        navigate("/");
    } catch (error) {
        console.error("Login failed:", error);
    }
};
    if(loading) {
    return (<main><h1>Loading...</h1></main>)
}
    return (
       <main>
        <div className="form-container">
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input  onChange={(e) => setEmail(e.target.value)} type="email" id="email" name="email" required  placeholder="Enter your email"    />
                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input onChange={(e) => setPassword(e.target.value)} type="password" id="password" name="password" required  placeholder="Enter your password"    />
                </div>
                <button className="button primary-button" type="submit">Login</button>
            </form>
             <p>Don't have an account? <Link to="/register">Register here</Link></p>
        </div>

       </main>
    )
}

export default Login