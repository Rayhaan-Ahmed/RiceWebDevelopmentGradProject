import React, { useState, useEffect, useCallback } from "react";
import { useLocation } from "react-router-dom";
import NavBar from "../components/NavBar";
import SideBar from "../components/SideBar";
import NewPost from "../components/NewPost";
import PostFeed from "../components/Postfeed";
import { useAuth } from "../services/authHook";
import "../styles/MainView.scss";
import {
  fetchArticles,
  createArticle,
  updateArticle,
  type Post
} from "../services/postService";

import {
  fetchFollowing
} from "../services/followService";
import LandingView from "./LandingView";

const MainView: React.FC = () => {
  const { user, loading } = useAuth();
  const username = user?.username || "";
  const phrase = user?.headline || "Waiting for something to happen?";
  const [phrase2, setPhrase] = useState(phrase);
  const [articles, setArticles] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [followers, setFollowers] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const initialDate = new Date("2025-11-01T00:00:00Z").getTime();

  // initial fetch for user only
useEffect(() => {
  if (!username) return;

  const load = async () => {
    const data = await fetchArticles(1, 10);
    const normalized = data.articles.map(normalize);

    setArticles(normalized);
    setPage(data.page);
    setTotalPages(data.totalPages);
  };

  load();
}, [username]);

useEffect(() => {
  if (!username) return;

  const reload = async () => {
    const data = await fetchArticles(1, 10);
    const normalized = data.articles.map(normalize);

    setArticles(normalized);
    setPage(data.page);
    setTotalPages(data.totalPages);
  };

  reload();
}, [followers, username]);



const normalize = (a: any) => ({
  id: a.pid,
  pid: a.pid,
  text: a.text,
  image: a.image,
  author: a.author,
  date: new Date(a.date).toISOString(),
  comments: a.comments
});

const loadMore = async () => {
  if (page >= totalPages) return;
  const nextPage = page + 1;
  const data = await fetchArticles(nextPage, 10);

  const normalized = data.articles.map(normalize);

  setArticles((prev) => [...prev, ...normalized]);
  setPage(data.page);
  setTotalPages(data.totalPages);


};
  if (loading) return <div>Loading...</div>;
  if (!user) return <LandingView />;


  return (
    <div className="mainView">
      <NavBar setSearchQuery={setSearchQuery} user={user} />
      <hr />
      <div className="mainContent">
        <SideBar
          username={username}
          phrase={phrase2}
          setPhrase={setPhrase}
          onFollowersChange={setFollowers}
        />

        <div className="feedArea">
                    <PostFeed
            articles={articles}
            searchQuery={searchQuery}
            currUser={username}
            onLoadMore={loadMore}
            hasMore={page < totalPages}
          />
          <NewPost setArticles={setArticles} username={username} />
        </div>
      </div>
    </div>
  );
};

export default MainView;
