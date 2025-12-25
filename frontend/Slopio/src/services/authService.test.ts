// // src/services/authService.test.ts
// import { describe, it, expect } from "vitest";
// import type { User } from "./apiServices";
// import { loginUser, logoutUser} from "./authService";

// const mockUsers: User[] = [
//   { id: 1, username: "Bret", address: {street: "Kulas Light", zipcode: "92998-3874"}, company: {catchPhrase:'Multi-layered client-server neural-net'}},
//     { id: 2, username: "Antonette", address: {street: "Victor Plains", zipcode: "90566-7771"}, company: {catchPhrase:'Proactive didactic contingency'}}
// ];

// describe("Validate Authentication", () => {
//   it("should log in a previously registered user (not new users, login state should be set)", () => {
//     const result = loginUser(mockUsers, "Bret", "Kulas Light");

//     expect(result.currentUser).not.toBeNull();
//     expect(result.currentUser?.username).toBe("Bret");
//     expect(result.error).toBeNull();
//   });

//   it("should not log in an invalid user (error state should be set)", () => {
//     const result = loginUser(mockUsers, "Bret", "FAILPLEASEE");

//     expect(result.currentUser).toBeNull();
//     expect(result.error).toBe("Invalid username or password.");
//   });

//   it("should log out a user (login state should be cleared)", () => {
//     const result = logoutUser();

//     expect(result.currentUser).toBeNull();
//     expect(result.error).toBeNull();
//   });
// });
