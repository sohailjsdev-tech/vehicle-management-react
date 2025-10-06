import React, { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const Loginpage = () => {
    const [username, setUsername] = useState()
    const [password, setPassword] = useState()

    const navgate = useNavigate()
    const token = localStorage.getItem("user")
    console.log(token);

    function userlogin(e) {
        e.preventDefault()
        const userdata = { username, password }
        console.log(userdata);

        // localStorage.setItem("user", JSON.stringify(userdata));
        // alert("User data saved in localStorage ");
        // navgate("/")

        fetch('https://vehicle-view-backend.vercel.app/api/auth/login', {
            method: 'POST',
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(userdata)
        })
            .then((res) => res.json())

            .then((data) => {
                console.log(data);
                localStorage.setItem("token", JSON.stringify(data));
                alert("User data saved in localStorage ");
                navgate("/")
            })
    }

    if (token) {
        return <Navigate to={"/"} />
    }

    return (
        <div>
            <div className="flex items-center justify-center h-[100vh] bg-gray-100">
                <div className="w-[400px] bg-white rounded-2xl shadow-md p-6">
                    <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
                        Login in to
                    </h2>
                    <form action="" className='flex flex-col' onSubmit={userlogin}>
                        <label className='font-bold mt-2' htmlFor="username">Username</label>
                        <input type="email" id='username' name='username' required value={username} onChange={(e) => setUsername(e.target.value)} />

                        <label className='font-bold mt-2' htmlFor="password">Password</label>
                        <input type="password" id='password' name='password' required value={password} onChange={(e) => setPassword(e.target.value)} />

                        <button className='w-full bg-green-700 mt-4 rounded-md p-2 text-white font-bold'>Sign in</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Loginpage
