import React, { useState } from "react";

interface NewPostProps {
  setArticles: React.Dispatch<React.SetStateAction<any[]>>;
  username: string;
}

const NewPost: React.FC<NewPostProps> = ({ setArticles, username }) => {
  const [text, setText] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isVisible, setIsVisible] = useState(false);

const handlePost = async () => {
  if (!text) return;

  const formData = new FormData();
  formData.append("text", text);

  if (imageFile) {
    formData.append("image", imageFile);
  }

  const res = await fetch(
    "https://ignilserver-4605159ac428.herokuapp.com/article",
    {
      method: "POST",
      credentials: "include",
      body: formData
    }
  );

  const data = await res.json();
  setArticles((prev) => [data.articles[0], ...prev]);

  setText("");
  setImage(null);
  setImageFile(null);
  setIsVisible(false);
};



  return (
    <div className="newPostContainer">
      <button
        className={`toggleNewPost ${isVisible ? "active" : ""}`}
        onClick={() => setIsVisible((prev) => !prev)}
      >
        {isVisible ? "Hide Post Creator ▲" : "Create a New Post ▼"}
      </button>

      <div className={`newPost ${isVisible ? "visible" : "hidden"}`}>
        <textarea
          placeholder="What's on your mind?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />


        <div className="newPostActions">
            {image && <img src={image} alt="preview" className="previewImg" />}
            <div className="actionButtons">
            <button className="postBtn" onClick={handlePost}>
              Post
            </button>
            <input
            id="imageUpload"
            className="ImageUpload"
            type="file"
            accept="image/*"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                setImage(URL.createObjectURL(e.target.files[0]));
                setImageFile(e.target.files[0]);
              }
            }}
          />
        <label htmlFor="imageUpload" className="uploadLabel">
        🗁
        </label>
            <button
              className="cancelBtn"
              onClick={() => {
                setText("");
                setImage(null);
                setIsVisible(false);
              }}
            >
              Cancel
            </button>
          </div>
      </div>
    </div>
    </div>
  );
};

export default NewPost;
