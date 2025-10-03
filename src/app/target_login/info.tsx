"use client";
import { useState, type FormEvent } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();

    const savedUser = localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user") as string)
      : null;

    if (!savedUser) {
      setError("No user found. Please Signup first.");
      return;
    }

    if (savedUser.email === email && savedUser.password === password) {
      localStorage.setItem("isLoggedIn", "true");
      alert(`Welcome back ${savedUser.firstName || "User"}!`);
      window.location.href = "/";
    } else {
      setError("Invalid login info");
    }
    console.log("Saved user from localStorage:", savedUser);

  };

  return (
    <form onSubmit={handleLogin} className="flex flex-col w-sm">
      {error && <p className="text-red-500">{error}</p>}

      <input
        className="border-blue-400 border my-2 p-2 rounded-lg block w-full"
        type="email"
        value={email}
        placeholder="Your Email Address"
        required
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="border-blue-400 border my-2 p-2 rounded-lg block w-full"
        type="password"
        value={password}
        placeholder="Your Password"
        required
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        type="submit"
        className="my-4 px-6 py-2 text-2xl bg-blue-300 text-black hover:bg-gray-600 hover:text-pink-200 hover:cursor-pointer transition-all duration-300 active:scale-95 font-semibold rounded-2xl"
      >
        Login!
      </button>

      <p>
        Don't have an account?{" "}
        <a href="/target_signup" className="text-lime-400 underline">
          Signup
        </a>
      </p>
    </form>
  );
}
