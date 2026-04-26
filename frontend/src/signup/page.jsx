import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // ✅ Hardcoded credentials for login
  const hardcodedEmail = "sakshi1234@gmail.com";
  const hardcodedPassword = "1234password";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      // ✅ Login logic
      if (email === hardcodedEmail && password === hardcodedPassword) {
        setError("");
        navigate("/guest"); // Redirect to guest page
      } else {
        setError("Invalid email or password 😢");
      }
    } else {
      // ✅ Sign up logic (mock)
      alert("Sign up successful! Now login.");
      setIsLogin(true);
      setEmail("");
      setPassword("");
      setError("");
    }
  };

  const inputStyle =
    "w-full p-3 rounded-md bg-white/20 placeholder-white/70 outline-none text-white";

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-800 text-white">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">
          {isLogin ? "Login" : "Sign Up"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              className={inputStyle}
              required
            />
          )}
          <input
            type="email"
            placeholder="Email"
            className={inputStyle}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className={inputStyle}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full py-3 rounded-md bg-pink-500 hover:bg-pink-600 transition"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p
          onClick={() => {
            setIsLogin(!isLogin);
            setError("");
            setEmail("");
            setPassword("");
          }}
          className="mt-4 text-center text-sm cursor-pointer hover:underline"
        >
          {isLogin
            ? "Don’t have an account? Sign Up"
            : "Already have an account? Login"}
        </p>
      </div>
    </main>
  );
}
