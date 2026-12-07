import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../redux/postSlice";

import PostCard from "../components/PostCard";

function Home() {

    const dispatch = useDispatch();

    const {posts, loading, error} = useSelector(
        (state) => state.posts
    );

    useEffect(() => {
        dispatch(fetchPosts());
    }, [dispatch])

    if(loading) {
        return <h2 className="status-message">Loading posts...</h2>
    }

    if(error) {
        return <h2 className="status-message">Error : {error}</h2>
    }

    return (
        <div className="home">
            <h1>Social Media App</h1>

            <div className="posts-container">
                {posts.map((post) => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
}

export default Home;