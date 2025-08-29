
import { useState, useEffect } from "react";
import axios from "axios"
import { Link } from "react-router-dom";


const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) {
            return
        }
        // axios.get("http://localhost:5000/api/user", { headers: { Authorization: `BEARER ${token}` } }).then(res => setUser(res.data)).catch(error => console.log(error))

        axios.get("http://localhost:5000/api/post/get")
            .then(res => setPosts(res.data))
            .catch(error => console.log("Error fetching posts:", error));

    }, []);

    return (
        <div>
            <div>
                <h2>Dashboard</h2>
                {user ? <p>Welcome, {user.name}</p> : <p>Please login</p>}
            </div>
            <div>
                <h3>All Posts</h3>
                <Link to="/create-post">
                    <button>Create a New Post</button>
                </Link>
                {posts.length > 0 ? (
                    posts.map(post => (
                        <div key={post.id}>
                            <h4>Title:{post.title}</h4>
                            <p>Content:{post.body}</p>
                        </div>

                    ))
                ) : (
                    <p>No posts found.</p>
                )}
            </div>
        </div>
    )
}

export default Dashboard;
