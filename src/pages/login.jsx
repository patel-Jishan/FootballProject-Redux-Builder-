import { useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { loginUser } from "../redux/action";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const redirect = location.state?.from?.pathname || "/";

  const login = async () => {
    setError("");

    if (!email || !pass) {
      setError("All fields are required!");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        "https://football-8d44d-default-rtdb.firebaseio.com/users.json"
      );
      const data = await res.json();

      if (!data) {
        setError("No users found! Please signup first.");
        setLoading(false);
        return;
      }

      const users = Object.values(data);

      const user = users.find(
        (u) =>
          u.email?.trim().toLowerCase() === email.trim().toLowerCase() &&
          u.pass === pass
      );

      if (!user) {
        setError("Invalid email or password!");
        setLoading(false);
        return;
      }

      dispatch(loginUser(email));
      navigate(redirect);

    } catch (err) {
      setError("Login failed. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-8">
          
          <h2 className="text-center text-3xl font-bold text-gray-800 mb-6">
            Welcome Back
          </h2>

          {error && (
            <p className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="space-y-4">
            <input
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              type="password"
              placeholder="Enter your password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && login()}
            />

            <button
              className={`w-full ${
                loading
                  ? "bg-purple-400 cursor-not-allowed"
                  : "bg-purple-600 hover:bg-purple-700"
              } text-white py-3 rounded-lg`}
              disabled={loading}
              onClick={login}
            >
              {loading ? "Logging In..." : "Login"}
            </button>
          </div>

          <p className="mt-6 text-center text-gray-600">
            Don’t have an account?{" "}
            <span
              className="text-purple-600 cursor-pointer hover:text-purple-700 font-medium"
              onClick={() => navigate("/signup")}
            >
              Sign up
            </span>
          </p>

        </div>
      </div>
    </div>
  );
}
