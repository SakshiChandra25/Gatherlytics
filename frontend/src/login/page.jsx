import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // ✅ Hardcoded credentials
    const hardcodedEmail = "sakshi1234@gmail.com";
    const hardcodedPassword = "1234password";

    if (email === hardcodedEmail && password === hardcodedPassword) {
      setError("");
      // ✅ Save user info to localStorage
      const userData = {
        name: "Sakshi",
        email: hardcodedEmail,
        phone: "Contact",
        preferences: ["Weddings", "Corporate Events"],
        joinedAt: new Date().toISOString()
      };
      localStorage.setItem("gatherlytics_user", JSON.stringify(userData));
      
      alert("Login successful! 🎉");
      navigate("/guest");
    } else {
      setError("Invalid email or password");
    }
  };

  const inputStyle = "p-3 rounded-md w-full outline-none";

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-700 via-pink-600 to-red-500 p-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl max-w-md w-full grid gap-4"
      >
        <h1 className="text-3xl font-bold text-white text-center mb-4">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`${inputStyle} bg-white/20 text-white placeholder-white/70`}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={`${inputStyle} bg-white/20 text-white placeholder-white/70`}
          required
        />

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <button
          type="submit"
          className="py-3 rounded-md bg-pink-500 hover:bg-pink-600 text-white font-semibold transition"
        >
          Login
        </button>
      </form>
    </main>
  );
}
