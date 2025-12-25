// import { describe, it, expect, vi, beforeEach } from "vitest";
// import axios from "axios";
// import MockAdapter from "axios-mock-adapter";
// import { getUsers, type User } from "./apiServices.ts";

// describe("apiService", () => {
//   let mock: MockAdapter;

//   beforeEach(() => {
//     // Reset the mock before each test
//     mock = new MockAdapter(axios);
//   });

//   it("fetches and returns user data correctly", async () => {
//     const mockUsers: User[] = [
//       {
//         id: 1,
//         name: "John Doe",
//         username: "johndoe",
//         email: "john@example.com",
//         address: { street: "Main St", zipcode: "12345" },
//         company: { catchPhrase: "Innovation for all" },
//         phone: "123-456-7890",
//       },
//     ];

//     mock
//       .onGet("https://jsonplaceholder.typicode.com/users")
//       .reply(200, mockUsers);


//     const result = await getUsers();

//     expect(result).toEqual(mockUsers);
//     expect(result[0].username).toBe("johndoe");
//   });

//   it("throws an error if API call fails", async () => {
//     mock
//       .onGet("https://jsonplaceholder.typicode.com/users")
//       .reply(500);

//     await expect(getUsers()).rejects.toThrowError();
//   });
// });
