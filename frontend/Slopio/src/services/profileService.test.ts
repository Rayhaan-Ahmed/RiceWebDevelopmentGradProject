// /// <reference types="vitest/globals" />
// import { describe, it, expect, vi, beforeEach,type  Mock } from "vitest";

// import { fetchProfile } from "./profileService";
// import { getUsers, type User } from "./apiServices";
// import type { AuthState } from "./authService";

// // Mock getUsers
// vi.mock("./apiServices", async (importOriginal) => {
//   const mod = await importOriginal<typeof import("./apiServices")>();
//   return {
//     ...mod,
//     getUsers: vi.fn(),
//   };
// });

// const mockedGetUsers = getUsers as unknown as Mock;

// describe("Validate Profile actions", () => {
//   const mockUsers: User[] = [
//     {
//       id: 1,
//       name: "Leanne Graham",
//       username: "Bret",
//       email: "leanne@example.com",
//       address: { street: "Kulas Light", zipcode: "92998-3874" },
//       company: { catchPhrase: "Multi-layered client-server neural-net" },
//       phone: "1-770-736-8031",
//     },
//   ];

//   beforeEach(() => {
//     vi.clearAllMocks();
//   });

//   it("returns null if no user is logged in", async () => {
//     const authState: AuthState = { currentUser: null, error: null };
//     const result = await fetchProfile(authState);

//     expect(result).toBeNull();
//     expect(mockedGetUsers).not.toHaveBeenCalled();
//   });

//   it("returns the local registered user directly without API call", async () => {
//     const localUser: User = {
//       id: 12,
//       username: "localGuy",
//       email: "local@example.com",
//       address: { street: "Main St", zipcode: "11111" },
//       company: { catchPhrase: "Locally registered legend" },
//       phone: "555-555-5555",
//     };

//     const authState: AuthState = { currentUser: localUser, error: null };
//     const result = await fetchProfile(authState);

//     expect(result).toEqual(localUser);
//     expect(mockedGetUsers).not.toHaveBeenCalled();
//   });

//   it("fetches user profile from API if not locally registered", async () => {
//     mockedGetUsers.mockResolvedValueOnce(mockUsers);

//     const authState: AuthState = {
//       currentUser: { id: 1, username: "Bret", address: { street: "", zipcode: "" }, company: { catchPhrase: "" } },
//       error: null,
//     };

//     const result = await fetchProfile(authState);

//     expect(mockedGetUsers).toHaveBeenCalledTimes(1);
//     expect(result?.username).toBe("Bret");
//     expect(result?.email).toBe("leanne@example.com");
//   });

//   it("returns null if API cannot find the user", async () => {
//     mockedGetUsers.mockResolvedValueOnce([
//       { id: 2, username: "SomeoneElse", address: { street: "", zipcode: "" }, company: { catchPhrase: "" } },
//     ]);

//     const authState: AuthState = {
//       currentUser: { id: 99, username: "MissingUser", address: { street: "", zipcode: "" }, company: { catchPhrase: "" } },
//       error: null,
//     };

//     const result = await fetchProfile(authState);

//     expect(result).toBeNull();
//     expect(mockedGetUsers).toHaveBeenCalledTimes(1);
//   });
// });
