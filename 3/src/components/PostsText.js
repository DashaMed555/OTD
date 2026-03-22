import React from "react";
import { apiService } from "../services/apiService";

function PostsText() {
    const [posts, setPosts] = React.useState([]);
    const [postsCount, setPostsCount] = React.useState(0);
    const displayedPosts = React.useMemo(() => {
        return posts.slice(0, postsCount);
    }, [posts, postsCount]);

    React.useEffect(() => {
        async function fetchData() {
            try {
                const response = await apiService.getPosts();
                setPosts(() => response.data);
            } catch (error) {
                alert("Ошибка HTTP: " + error.message);
            }
        }
        fetchData();
    }, [])

    return (
        <div className="posts">
            <div>
                <h2>
                    Посты
                </h2>

                <div className="slider">
                    <input
                        type="range"
                        min="0"
                        max="100"
                        step="1"
                        value={postsCount}
                        onChange={(event) => setPostsCount(() => event.target.valueAsNumber)}
                    />
                    <span>{postsCount}</span>
                </div>
            </div>

            <div>
                {displayedPosts.map((post) => (
                    <div key={post.id}>
                        <h3>
                            {post.id}. {post.title}
                        </h3>
                        <p>
                            {post.body}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default PostsText;
