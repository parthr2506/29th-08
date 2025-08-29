import { useState, useEffect, use } from "react";
import axios from "axios"


const home = () => {
    const [user, setUser] = useState(null);
    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) {
            return
        }
        axios.get("http://localhost:3000/api/", { headers: { Authorization: `BEARER ${token}` } }).then(res => setUser(res.data)).catch(error => console.log(error))
    }, []);

    return (
        <div>
            <div>
                <h2>Dashboard</h2>
                {user ? <p>Welcome, {user.name}</p> : <p>Please login</p>}</div>
        </div>
    )
}

export default home
