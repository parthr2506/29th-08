import { useState } from "react";
import axios from "axios"
import { useNavigate } from "react-router-dom";

const Signup = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        console.log("submit clicked")
        console.log("Form data before sending:", form);
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/signup", form, {
                headers: {
                    "Content-Type": "application/json"
                }
            });
            alert("SignUp Success");
            console.log(res.data)

            navigate("/login")


        } catch (err) {
            console.log(err);
            alert("Error: ", err);
        };

    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>SignUp</h2>
            <input name="name" placeholder="name" onChange={handleChange} />
            <input name="email" placeholder="email" onChange={handleChange} />
            <input type="password" name="password" placeholder="password" onChange={handleChange} />
            <button type="submit">Signup</button>
        </form>
    )

}
export default Signup

