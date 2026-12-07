import { Link } from "react-router-dom";

function PostCard({ post }) {

  return (
    <div className="post-card">
        <img src={`https://picsum.photos/200?random=${post.id}`} alt="Post" className="post-image" />

        <div className="post-content">
            <p className="user-id">
                User ID : {post.userId}
            </p>

            <p className="post-title">
                Title : {post.title}
            </p>

            <p className="post-body">
                Body : {post.body}
            </p>

            <Link to={`/item/${post.id}`} className="read-more">Read More...</Link>
        </div>
        

    </div>
  );
}

export default PostCard;