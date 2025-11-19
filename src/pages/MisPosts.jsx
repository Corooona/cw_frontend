import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { PostCard } from "../components/PostCard";

export const MisPosts = () => {
  const { token } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    if (!token) return;

    const fetchPosts = async () => {
      const res = await fetch("http://localhost/cw_posts/mis_posts.php", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setPosts(data);
    };

    fetchPosts();
  }, [token]);

  return (
    <div className="max-w-2xl mx-auto p-5">
      <h1 className="text-2xl font-bold mb-4">Mis Posts</h1>

      {posts.length === 0 ? (
        <p>No tienes posts creados aún.</p>
      ) : (
        posts.map((p) => <PostCard key={p.id} post={p} />)
      )}
    </div>
  );
};
