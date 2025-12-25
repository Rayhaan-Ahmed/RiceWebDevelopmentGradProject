import { type User } from "./apiServices";

export interface AuthState {
  currentUser: User | null;
  error: string | null;
}


// export function loginUser(users: User[], username: string, password: string): AuthState {
//   const foundUser = users.find(
//     (u) =>
//       u.username.toLowerCase() === username.toLowerCase() &&
//       u.address.street.toLowerCase() === password.toLowerCase()
//   );

//   if (foundUser) {
//     return { currentUser: foundUser, error: null };
//   }

//   return { currentUser: null, error: "Invalid username or password." };
// }

// export function logoutUser(): AuthState {
//   return { currentUser: null, error: null };
// }