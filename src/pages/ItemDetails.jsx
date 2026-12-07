import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../redux/postSlice";

const ItemDetails = () => {

    const dispatch = useDispatch();

    const { id } = useParams();

    const { posts, loading, error } = useSelector(
    (state) => state.posts
    );

    useEffect(() => {
    if (posts.length === 0 && !loading) {
        dispatch(fetchPosts());
    }
    }, [dispatch, posts.length, loading]);

    const post = posts.find((item) => item.id === Number(id));

    // Handle loading
    if (loading || (posts.length === 0 && !error)) {
        return <h2 className="status-message">Loading post...</h2>;
    }

    // Handle errors
    if (error) {
        return <h2 className="status-message">Error: {error}</h2>;
    }

    if(!post) {
        return (
            <div className="status-message">
                <h2>Post not Found...</h2>
                <Link to="/" >Go Back Home</Link>
            </div>
        )
    }

    return (
        <div className="details-page">
            <h2 className="details-heading">
                Details Page For Post With ID {post.id}
            </h2>

            <div className="details-content">
                
                <img src={`https://picsum.photos/200?random=${post.id}`} alt="Post" className="details-image" />

                <p className="details-user"> User ID : {post.userId}</p>

                <p className="details-title">Title : {post.title}</p>

                <p className="details body">Body : {post.body} </p>

                <Link to="/" className="back-home">Back to Home</Link>
            </div>
        </div>
    )
}

export default ItemDetails
