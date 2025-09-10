import React, { useState } from 'react'

import './login.css'
const Login = () => {

    const [isLogin, setIsLogin] = useState(false)
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    const handleSubmit = async () => {
        try {

            if (isLogin) {
                const response = await fetch("http://localhost:9090/user/login", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json", // tells backend you're sending JSON
                    },
                    body: JSON.stringify({
                        email: email,   // replace with state/input values
                        password: password
                    }),
                })
                const data = await response.json();
                if (data.success) {
                    console.log(data.msg);
                }
                else {
                    console.log("problem....")
                }
            }
            else {
                const response = await fetch("http://localhost:9090/user/register", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json", // tells backend you're sending JSON
                    },
                    body: JSON.stringify({
                        name: name,
                        email: email,   // replace with state/input values
                        password: password
                    }),
                })
                const data = await response.json();
                if (data.success) {
                    console.log(data.msg);
                }
                else {
                    console.log("problem....")
                }
            }



        } catch (error) {
            console.log(error.message)

        }
    }
    return (
        <div className='main'>
            <div>
                <h2>{isLogin ? "Login" : "Signup"}</h2>
            </div>
            {isLogin ? <></> : <div className='inputmain'>
                <label htmlFor="">Enter Name</label>
                <input type="text" name="name" id="" placeholder='Enter your name' value={name} onChange={(e) => { setName(e.target.value) }} />
            </div>}
            <div className='inputmain'>
                <label htmlFor="">Enter Email</label>
                <input type="email" name="email" id="" placeholder='Enter your email' value={email} onChange={(e) => { setEmail(e.target.value) }} />
                <label htmlFor="">Enter Password</label>
                <input type="password" name="password" id="" placeholder='Enter your password' value={password} onChange={(e) => { setPassword(e.target.value) }} />
            </div>
            <p onClick={()=>setIsLogin(!isLogin)}>Already have an account</p>
            <div>
                <button onClick={handleSubmit} className='btn'>{isLogin ? "Login" : "Signup"}</button>
            </div>
        </div>
    )
}
export default Login

