// /// <reference types="vitest/globals" />
// import { describe, it, expect, beforeEach, vi } from "vitest";
// import { fetchPostsForUsers, filterPostsByKeyword, type Post } from "./postService";

// describe("Validate Article actions", () => {
//   const mockPosts = [
//     { id: 1, userId: 1, title: "Hello World", body: "Post body 1" },
//     { id: 2, userId: 1, title: "Another Post", body: "Post body 2" },
//     { id: 3, userId: 2, title: "Follower Post", body: "Follower body" },
//   ];

//   const mockUsers = [
//     { id: 1, username: "Alice" },
//     { id: 2, username: "Bob" },
//   ];

//   beforeEach(() => {
//     vi.restoreAllMocks();

//     // Mock global fetch for posts and users
//     vi.stubGlobal("fetch", vi.fn((url: string) => {
//       if (url.includes("posts")) {
//         return Promise.resolve({ json: () => Promise.resolve(mockPosts) });
//       } else if (url.includes("users")) {
//         return Promise.resolve({ json: () => Promise.resolve(mockUsers) });
//       }
//       return Promise.reject("Unknown URL");
//     }));
//   });

//   it("should fetch all articles for current logged in user (posts state is set)", async () => {
//     const posts = await fetchPostsForUsers([1]);
//     expect(posts.length).toBe(2);
//     expect(posts.every((p) => p.userId === 1)).toBe(true);
//     expect(posts[0].author).toBe("Alice");
//     expect(posts[0].image).toContain(`${posts[0].id}`);
//     expect(new Date(posts[0].timestamp).toString()).not.toBe("Invalid Date");
//   });

//   it("should fetch subset of articles for current logged in user given search keyword (posts state is filtered)", async () => {
//     const posts = await fetchPostsForUsers([1]);
//     const filtered = filterPostsByKeyword(posts, "Another");
//     expect(filtered.length).toBe(1);
//     expect(filtered[0].title).toBe("Another Post");
//     expect(filtered[0].author).toBe("Alice");
//   });

//   it("should add articles when adding a follower (posts state is larger)", async () => {
//     const posts = await fetchPostsForUsers([1, 2]);
//     expect(posts.length).toBe(3);
//     const authors = posts.map((p) => p.author);
//     expect(authors).toContain("Alice");
//     expect(authors).toContain("Bob");
//     posts.forEach((p) => {
//       expect(p.image).toContain(`${p.id}`);
//       expect(new Date(p.timestamp).toString()).not.toBe("Invalid Date");
//     });
//   });

//   it("should remove articles when removing a follower (posts state is smaller)", async () => {

//     let posts = await fetchPostsForUsers([1, 2]);
//     expect(posts.length).toBe(3);

//     posts = await fetchPostsForUsers([1]);
//     expect(posts.length).toBe(2);
//     expect(posts.every((p) => p.userId === 1)).toBe(true);
//     posts.forEach((p) => {
//       expect(p.author).toBe("Alice");
//       expect(p.image).toContain(`${p.id}`);
//       expect(new Date(p.timestamp).toString()).not.toBe("Invalid Date");
//     });
//   });
// });
