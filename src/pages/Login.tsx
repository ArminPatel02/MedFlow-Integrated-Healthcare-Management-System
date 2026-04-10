import { Link } from "react-router-dom";
import React, { useState } from "react";

const Login = () => {
  const [input, setInput] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");

  const handleLogin = async (e: any) => {
    e.preventDefault();

    try {
      const apiMap: any = {
        patient: "http://localhost:5000/api/auth/patient-login",
        doctor: "http://localhost:5000/api/auth/doctor-login",
        lab_head: "http://localhost:5000/api/auth/lab-login",
        pharmacy: "http://localhost:5000/api/auth/pharmacy-login",
        hospital: "http://localhost:5000/api/auth/hospital-login",
        admin: "http://localhost:5000/api/auth/admin-login"
      };

      const res = await fetch(apiMap[role], {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(
          role === "patient"
            ? { phone: input.trim(), password }
            : { email: input.trim(), password }
        )
      });

      const data = await res.json();

      console.log("LOGIN RESPONSE:", data); // 🔥 DEBUG

      // ❌ HANDLE BACKEND ERRORS PROPERLY
      if (!res.ok) {
        alert(data.message || "Login failed ❌");
        return;
      }

      // ✅ SAVE TOKEN
      localStorage.setItem("token", data.token);

      // ✅ SAVE USER (IMPORTANT FIX)
      localStorage.setItem(
        "user",
        JSON.stringify({
          role: role,
          isApproved: data.user?.approved ?? true,
          ...data.user
        })
      );

      console.log("USER SAVED:", data.user);

      // 🔥 FORCE REDIRECT (IMPORTANT FIX)
      window.location.href = "/dashboard";

    } catch (err) {
      console.error("LOGIN ERROR:", err);
      alert("Server error ❌");
    }
  };

  return (
    <div className="healthcare-container min-h-screen flex flex-col items-center justify-center py-12">
      <div className="w-full max-w-md">

        <div className="flex flex-col items-center text-center mb-8">
          <h1 className="text-3xl font-bold text-healthcare-primary">Welcome back</h1>
          <p className="text-muted-foreground mt-2">
            Log in to access your healthcare dashboard
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">

          {/* ROLE SELECT */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
            <option value="lab_head">Lab Head</option>
            <option value="pharmacy">Pharmacy</option>
            <option value="hospital">Hospital</option>
            <option value="admin">Admin</option>
          </select>

          {/* INPUT */}
          <input
            type="text"
            placeholder={role === "patient" ? "Enter phone" : "Enter email"}
            className="w-full p-2 border rounded"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            required
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Enter password"
            className="w-full p-2 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          >
            Login
          </button>

        </form>

        <p className="text-center mt-8">
          Don't have an account?{" "}
          <Link to="/register" className="text-healthcare-primary font-medium hover:underline">
            Register
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;