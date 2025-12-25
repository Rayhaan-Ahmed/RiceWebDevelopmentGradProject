import React, { useState, useEffect } from "react";
export const API = "https://ignilserver-4605159ac428.herokuapp.com";
interface Comment {
  commentId: number;
  author: string;
  text: string;
  date: string;
}

interface PostCardProps {
  article: any;
  currUser: string;
}

const PostCard: React.FC<PostCardProps> = ({ article, currUser }) => {
  const [comments, setComments] = useState<Comment[]>(article.comments || []);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [editPost, setEditPost] = useState(false);
  const [editPostText, setEditPostText] = useState(article.text);
 const formattedDate = article.date
  ? new Date(article.date).toLocaleString([], {
      dateStyle: "medium",
      timeStyle: "short",
    })
  : "";
    const beginEditPost = () => {
    setEditPost(true);
    setEditPostText(article.text);
  };

  const submitEditPost = async () => {
    if (!editPostText.trim()) return;

    const res = await fetch(`${API}/articles/${article.pid}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ text: editPostText }),
    });

    const data = await res.json();
    article.text = data.articles[0].text; // update local text
    setEditPost(false);
  };

  const cancelEditPost = () => {
    setEditPost(false);
    setEditPostText(article.text);
  };

  // Add comment
  const handleAddComment = async () => {
    if (!newComment.trim()) return;

    const res = await fetch(`${API}/articles/${article.pid}/comment`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ text: newComment })
    });

    const data = await res.json();
    setComments(data.article.comments);
    setNewComment("");
  };

  // Start editing
  const beginEdit = (c: Comment) => {
    setEditId(c.commentId);
    setEditText(c.text);
  };

  // Submit edit
  const submitEdit = async () => {
    if (!editText.trim()) return;

    const res = await fetch(`${API}/articles/${article.pid}/comments/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ text: editText })
    });

    const data = await res.json();
    setComments(data.article.comments);

    setEditId(null);
    setEditText("");
  };

  // Delete a comment
  const deleteComment = async (commentId: number) => {
    const res = await fetch(`${API}/articles/${article.pid}/comments/${commentId}`, {
      method: "DELETE",
      credentials: "include"
    });

    const data = await res.json();
    setComments(data.article.comments);
  };

  return (
    <div className="postCard">
      <h4>{article.author}</h4>
      {formattedDate && <span className="timestamp">{formattedDate}</span>}
      {article.image && <img src={article.image} alt="" />}
      {/* POST CONTENT */}
      {editPost ? (
        <div>
          <textarea
            value={editPostText}
            onChange={(e) => setEditPostText(e.target.value)}
           
          />
          <div className="postCardEditLinks">
            <a href="#" onClick={(e) => { e.preventDefault(); submitEditPost(); }}>
              Save
            </a>{" "}
            <a href="#" onClick={(e) => { e.preventDefault(); cancelEditPost(); }}>
              Cancel
            </a>
          </div>
        </div>
      ) : (
        <p>{article.text}</p>
      )}

      <div className="postCardButtons">
      {currUser === article.author && !editPost && (
          <button onClick={(e) => { e.preventDefault(); beginEditPost(); }}>
            Edit
          </button>
        )}

        <button onClick={() => setShowComments((prev) => !prev)}>
          {showComments ? "Hide Comments ▲" : "Comment ▼"}
        </button>
      </div>

      {showComments && (
        <div className="commentsSection">
          {/* COMMENT LIST */}
          {comments.map((c) => (
            <div key={c.commentId} className="comment">
              <strong>{c.author}</strong>{" "}
              <span>{new Date(c.date).toLocaleString()}</span>

              {editId === c.commentId ? (
                <div>
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                   <a href="#" onClick={(e) => { e.preventDefault(); submitEdit(); }}>Save</a>
                  <a href="#" onClick={(e) => { e.preventDefault(); setEditId(null); }}>Cancel</a>
                </div>
              ) : (
                <p>{c.text}</p>
              )}

              {c.author === currUser && editId !== c.commentId && (
                <div className="commentActions">

                  <a href="#" onClick={(e) => { e.preventDefault(); beginEdit(c); }}>Edit</a>
                  <a href="#" onClick={(e) => { e.preventDefault(); deleteComment(c.commentId); }}>Delete</a>
                  </div>
              )}
            </div>
          ))}

          {/* ADD COMMENT */}
          <div className="addComment">
            <input
              type="text"
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <button onClick={handleAddComment}>Post</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostCard;
