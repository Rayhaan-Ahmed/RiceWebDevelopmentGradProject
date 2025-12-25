export interface Post {
  id: number;
  userId: number;
  author: string;
  title: string;
  body: string;
  image?: string;
  timestamp: string;
}
import axios from "axios";
axios.defaults.withCredentials = true;

const API = "https://ignilserver-4605159ac428.herokuapp.com";

export const fetchArticles = async (page = 1, limit = 10) => {
  const res = await axios.get(`${API}/articles?page=${page}&limit=${limit}`, {
    withCredentials: true,
  });
  return res.data;
};

export async function createArticle(text: string) {
  const res = await fetch(`${API}/article`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  return (await res.json()).articles;
}

export async function updateArticle(pid: number, text: string) {
  const res = await fetch(`${API}/articles/${pid}`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  return (await res.json()).articles;
}



// export async function fetchPostsForUsers(userIds: number[]): Promise<Post[]> {
//   try {
//     const [postsRes, usersRes] = await Promise.all([
//       fetch("https://jsonplaceholder.typicode.com/posts"),
//       fetch("https://jsonplaceholder.typicode.com/users"),
//     ]);

//     const [postsData, usersData] = await Promise.all([postsRes.json(), usersRes.json()]);

//     // Map userId to username
//     const userMap = new Map<number, string>(
//       usersData.map((u: any) => [u.id, u.username])
//     );

//     // Using a fixed date to randomize posts for testing
//     const initialDate = new Date("2025-11-01T00:00:00Z").getTime();

//     return postsData
//       .filter((p: any) => userIds.includes(p.userId))
//       .map((p: any, index: number) => {

//         const daysAgo = index % 10;
//         const hoursAgo = (index * 3 + p.id * 7) % 24;

//         const timestamp = initialDate - (daysAgo * 24 + hoursAgo) * 60 * 60 * 1000;

//         return {
//           id: p.id,
//           userId: p.userId,
//           author: userMap.get(p.userId) || "Unknown",
//           title: p.title,
//           body: p.body,
//           image: `https://picsum.photos/seed/${p.id}/600/400`,
//           timestamp: new Date(timestamp).toISOString(),
//         } as Post;
//       });
//   } catch (err) {
//     console.error("Failed to fetch posts:", err);
//     return [];
//   }
// }


export function filterPostsByKeyword(posts: any[], keyword: string) {
  if (!keyword || keyword.trim() === "") return posts;

  const lower = keyword.toLowerCase();

  return posts.filter((p) => {
    const text = p.text ?? "";
    const author = p.author ?? "";
    return (
      text.toLowerCase().includes(lower) ||
      author.toLowerCase().includes(lower)
    );
  });
}

