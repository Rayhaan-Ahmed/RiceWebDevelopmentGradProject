import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser,logoutUser,registerUser, type User } from "../services/apiServices";
import "../styles/landingView.scss";
import Logo from "../assets/Ignil.png";

export default function LandingView() {
  const [users, setUsers] = useState<User[]>([]);
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    passwordConfirm:"",
    zipcode: "",
    phone: "",
    id: "",
    dob: ""
  });
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const navigate = useNavigate();


  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: "" }));
  }

  // Validate registration inputs
  function validateRegistration() {
    const { name, username, email, password, zipcode, phone,passwordConfirm, dob } = formData;
    const newErrors: Record<string, string> = {};

    if (!name.trim()) newErrors.name = "Full name is required.";
    else if (!/^[A-Za-z]+\s[A-Za-z]+$/.test(name))
      newErrors.name = "Enter both first and last name.";

    if (!username.trim()) newErrors.username = "Username is required.";
    if (!email.trim()) newErrors.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(email)) {
    newErrors.email= "email format is wrong (##@##.##).";
    }
    if (!zipcode.trim()) newErrors.zipcode = "Zipcode is required.";
    else if (!/^[0-9]{5}$/.test(zipcode))
      newErrors.zipcode = "Zipcode must be 5 digits.";
    if (!phone.trim()) newErrors.phone = "Phone Number is required.";
    else if (!/^[0-9]{3}-[0-9]{3}-[0-9]{4}$/.test(phone))
      newErrors.phone = "Phone number should be ###-###-####."
    if (!password)
      newErrors.password = "Password is required.";
    else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{6,}$/.test(password))
      newErrors.password =
        "Password must be 6+ chars, include upper, lower, and number.";
    if (!passwordConfirm)
      newErrors.passwordConfirm = "Please confirm password.";
    else if (!(password===passwordConfirm))
      newErrors.passwordConfirm =
        "Passwords do not match";
    if (!dob.trim()) newErrors.dob = "Date of Birth is required.";
    else {
      const dobDate = new Date(dob);
      const today = new Date();
      const age = today.getFullYear() - dobDate.getFullYear();
      if (isNaN(dobDate.getTime())) newErrors.dob = "Invalid date format.";
      else if (age < 13) newErrors.dob = "You must be at least 13 years old.";
    }

    setFieldErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return false;
    return true;
  }
async function handleLogin(e: React.FormEvent) {
  e.preventDefault();
  setError("");

  const result = await loginUser(formData.username, formData.password);

  if (result.error) {
    setError(result.error);
    return;
  }

  navigate("/main", { state: { user: { username: result.username } } });
}
async function handleRegister(e: React.FormEvent) {
  e.preventDefault();
  setError("");

  if (!validateRegistration()) return;

  const body = {
    username: formData.username,
    password: formData.password,
    email: formData.email,
    dob: formData.dob,
    phone: formData.phone,
    zipcode: formData.zipcode,
    display: formData.name,
    avatar: ""
  };

  const result = await registerUser(body);

  if (result.error) {
    setError(result.error);
    return;
  }

  navigate("/main", { state: { user: { username: result.username } } });
}


  return (
    <div className="landing">
        <img src={Logo} alt="Ignil Logo" className="landingLogo" />
      <h1 className="landingTitle">Welcome to Ignil!</h1>

      <form
        className="landingForm"
        onSubmit={isRegistering ? handleRegister : handleLogin}
        noValidate
      >
        {isRegistering && (
          <>
            <div className="landingField">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className={`landingInput ${fieldErrors.name ? "invalid" : ""}`}
              />
              {fieldErrors.name && (
                <p className="fieldError">{fieldErrors.name}</p>
              )}
            </div>
            <div className="landingField">
              <input
                type="date"
                name="dob"
                placeholder="Date of Birth"
                value={formData.dob}
                onChange={handleChange}
                className={`landingInput ${fieldErrors.dob ? "invalid" : ""}`}
              />
              {fieldErrors.dob && (
                <p className="fieldError">{fieldErrors.dob}</p>
              )}
            </div>
            <div className="landingField">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className={`landingInput ${fieldErrors.email ? "invalid" : ""}`}
              />
              {fieldErrors.email && (
                <p className="fieldError">{fieldErrors.email}</p>
              )}
            </div>

            <div className="landingField">
              <input
                type="text"
                name="zipcode"
                placeholder="Zip Code"
                value={formData.zipcode}
                onChange={handleChange}
                className={`landingInput ${fieldErrors.zipcode ? "invalid" : ""}`}
              />
              {fieldErrors.zipcode && (
                <p className="fieldError">{fieldErrors.zipcode}</p>
              )}
            </div>
            <div className="landingField">
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className={`landingInput ${fieldErrors.phone ? "invalid" : ""}`}
              />
              {fieldErrors.phone && (
                <p className="fieldError">{fieldErrors.phone}</p>
              )}
            </div>
          </>
        )}

        <div className="landingField">
          <input
            type="text"
            name="username"
            placeholder="Account Name"
            value={formData.username}
            onChange={handleChange}
            className={`landingInput ${fieldErrors.username ? "invalid" : ""}`}
          />
          {fieldErrors.username && (
            <p className="fieldError">{fieldErrors.username}</p>
          )}
        </div>

        <div className="landingField">
          <input
            type="password"
            name="password"
            placeholder={
              isRegistering ? "Password" : "Password"
            }
            value={formData.password}
            onChange={handleChange}
            className={`landingInput ${fieldErrors.password ? "invalid" : ""}`}
          />
          {fieldErrors.password && (
            <p className="fieldError">{fieldErrors.password}</p>
          )}
        </div>
{isRegistering && (
          <>
          <div className="landingField">
          <input
            type="password"
            name="passwordConfirm"
            placeholder={
             "Confirm Password"
            }
            value={formData.passwordConfirm}
            onChange={handleChange}
            className={`landingInput ${fieldErrors.passwordConfirm ? "invalid" : ""}`}
          />
          {fieldErrors.password && (
            <p className="fieldError">{fieldErrors.passwordConfirm}</p>
          )}
        </div>
          </>
        )}
        {error && <p className="landingError">{error}</p>}

        <div className="landingButtons">
          <button
            type="submit"
            className={`landingButton ${isRegistering ? "register" : "login"}`}
          >
            {isRegistering ? "Register" : "Log In"}
          </button>

          <button
            type="button"
            className="landingButton toggle"
            onClick={() => {
              setIsRegistering((prev) => !prev);
              setError("");
              setFieldErrors({});
            }}
          >
            {isRegistering ? "Back to Login" : "New User? Register"}
          </button>
        </div>
        <button
        type="button"
        className="landingButtonGoogle"
        onClick={() => {
          window.location.href = "https://ignilserver-4605159ac428.herokuapp.com/auth/google";
        }}
      >
        Login with Google
      </button>
      </form>
    </div>
  );
}
