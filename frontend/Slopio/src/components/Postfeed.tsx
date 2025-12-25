import React, { useEffect, useRef } from "react";
import PostCard from "./PostCard";
import { filterPostsByKeyword } from "../services/postService";

interface PostFeedProps {
  articles: any[];
  searchQuery: string;
  currUser: string;
  onLoadMore: () => void;     // NEW
  hasMore: boolean;           // NEW
}

const PostFeed: React.FC<PostFeedProps> = ({
  articles,
  searchQuery,
  currUser,
  onLoadMore,
  hasMore,
}) => {
  const loaderRef = useRef<HTMLDivElement | null>(null);

  // Filter + sort stays exactly the same
  const filtered = filterPostsByKeyword(articles, searchQuery);

  const sorted = [...filtered].sort((a, b) => {
    const tA = Date.parse(a.timestamp || a.date) || 0;
    const tB = Date.parse(b.timestamp || b.date) || 0;
    return tB - tA;
  });

  // Set up infinite scroll observer
  useEffect(() => {
    if (!hasMore) return;
    
    const target = loaderRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          onLoadMore();
        }
      },
      { threshold: 1.0 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [hasMore, onLoadMore]);

  return (
    <div className="postFeed">
      {sorted.map((a) => (
        <PostCard key={a.pid} article={a} currUser={currUser} />
      ))}

      {/* Trigger for infinite scroll */}
      {hasMore && <div ref={loaderRef} className="loading-trigger">Loading...</div>}
    </div>
  );
};

export default PostFeed;
