"use client";
import { useState, type FormEvent, type FormEventHandler } from "react";
import {
  FieldValue,
  FieldValues,
  SubmitHandler,
  useForm,
} from "react-hook-form";
interface age {
  age: number;
}
export default function Info() {
  const [FirstName, setFirstName] = useState<string>("");
  const [LastName, setLastName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState("")
  const [age, setAge] = useState<number>();

  const handleValidation = (e: FormEvent) => {
    e.preventDefault();

    if (!/^[a-zA-Z]{3,}$/.test(FirstName)) {
      alert("First name must have at least 3 letters (only A–Z allowed).");
      return;
    }

    if (!/[a-zA-Z]{3,}\s+[a-zA-Z]{3,100}/.test(LastName)) {
      alert("Last name must have at least 3 letters (only A–Z allowed).");
      return;
    }

    setLastName("");
    setFirstName("");
    if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,}$/.test(email)) {
      alert("Hey ,Enter a valid email address");
      return;
    }
    if (age !== undefined && (age < 18 || age > 60)) {
      alert("Illegal age! Age must be between 18 and 60");
      return;
    }

    alert ("Welcome")
    window.location.href = "/target_login";
    
    localStorage.setItem(
      "user",
      JSON.stringify({
        FirstName,
        LastName,
        email,
        password,
        age,
      })
    );
  };
  return (
    <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start mx-auto">
      <form onSubmit={handleValidation} className="flex flex-col w-sm">
        <input
          className="border-blue-400 border my-2 p-2 rounded-lg block w-full"
          type="text"
          value={FirstName}
          name="Firstname"
          placeholder="First Name"
          required
          onChange={(e) => setFirstName(e.target.value)}
        />
        <input
          className="border-blue-400 border my-2 p-2 rounded-lg block w-full"
          type="text"
          value={LastName}
          name="Lastname"
          placeholder="Last Name"
          required
          onChange={(e) => setLastName(e.target.value)}
        />
        <input
          className="border-blue-400 border my-2 p-2 rounded-lg block w-full"
          type="password"
          value={password}
          name=""
          placeholder="Your Password"
          required
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          className="border-blue-400 border my-2 p-2 rounded-lg block w-full"
          type="email"
          value={email}
          name=""
          placeholder="Email Address"
          required
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="border-blue-400 border my-2 p-2 rounded-lg block w-full"
          type="number"
          value={age}
          name=""
          placeholder="Your Age"
          required
          onChange={(e) => setAge(parseInt(e.target.value))}
        />
        <button
          type="submit"
          className="my-4 px-6 py-2 text-2xl bg-blue-300 text-black hover:bg-gray-600 hover:text-pink-200 hover:cursor-pointer transition-all duration-300 active:scale-95 font-semibold rounded-2xl"
        >
          Participate!
        </button>
        <p>
          Have an account? <a href="/target_login">Login</a>
        </p>
      </form>
    </main>
  );
}
