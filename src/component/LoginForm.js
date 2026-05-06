import React, { useState } from "react";
import drivers from "../data/drivers";
import "./LoginForm.css";

function LoginForm(){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    
    const handleLogin = (e) => {
        e.preventDefault();

        const user = drivers.find((driver) =>
            driver.username === username &&
            driver.password === password
        );

        if(user){
            alert("Login Successfully....");
        }else{
            alert("Not Valid User......");
        }
    }

    return(
    <div>
        <h2>Driver Login</h2>
        <form onSubmit={handleLogin}>
            <input
            type="text"
            placeholder="Enter User Name"
            value={username}
            onChange={(e) => setUsername(e.target.value)} />
             <br /><br />

            <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)} />
             <br /><br />

            <button type="submit">Login</button>
        </form>
    </div>
    );
}

export default LoginForm;