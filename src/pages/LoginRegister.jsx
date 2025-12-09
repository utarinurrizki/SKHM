import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authAPI } from "../services/api";
import { saveAuthData } from "../utils/auth";

export default function LoginRegister() {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "user",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError(""); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isRegister) {
        // Register
        const response = await authAPI.register({
          username: form.username,
          email: form.email,
          password: form.password,
          role: form.role,
        });

        alert("Registrasi berhasil! Silakan login.");
        setIsRegister(false);
        setForm({ ...form, password: "" });
      } else {
        // Login
        const response = await authAPI.login({
          email: form.email,
          password: form.password,
        });

        // Save auth data
        saveAuthData({
          token: response.data.token,
          user: response.data.user,
          role: response.data.user.role,
        });

        // Navigate based on role
        if (response.data.user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/user");
        }
      }
    } catch (err) {
      console.error("Auth error:", err);
      setError(err.response?.data?.message || "Login/Register gagal. Periksa kredensial Anda.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl w-full max-w-md p-8 border border-white/20">
        <h1 className="text-3xl font-bold text-white text-center mb-2">
          Sistem SKHM
        </h1>
        <p className="text-white/80 text-center mb-6 text-sm">
          Surat Keterangan Hak Milik
        </p>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => {
              setIsRegister(false);
              setError("");
            }}
            className={`flex-1 py-2 rounded-lg font-medium transition ${!isRegister
                ? "bg-white text-purple-600 shadow-lg"
                : "bg-white/20 text-white hover:bg-white/30"
              }`}
          >
            Login
          </button>
          <button
            onClick={() => {
              setIsRegister(true);
              setError("");
            }}
            className={`flex-1 py-2 rounded-lg font-medium transition ${isRegister
                ? "bg-white text-purple-600 shadow-lg"
                : "bg-white/20 text-white hover:bg-white/30"
              }`}
          >
            Register
          </button>
        </div>

        <h2 className="text-2xl font-semibold text-white mb-6 text-center">
          {isRegister ? "Buat Akun Baru" : "Masuk ke Akun"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="p-3 rounded-lg bg-red-500/20 border border-red-500/50 text-white text-sm">
              {error}
            </div>
          )}

          {!isRegister && (
            <div>
              <label className="text-white text-sm font-medium block mb-1">
                Pilih Role
              </label>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/20 text-white border border-white/30 focus:ring-2 focus:ring-indigo-300 focus:outline-none"
              >
                <option value="user" className="text-black">User</option>
                <option value="admin" className="text-black">Admin</option>
              </select>
            </div>
          )}

          {isRegister && (
            <div>
              <label className="text-white text-sm font-medium block mb-1">
                Username
              </label>
              <input
                type="text"
                name="username"
                placeholder="Masukkan username"
                value={form.username}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-200 border border-white/30 focus:ring-2 focus:ring-indigo-300 focus:outline-none"
                required
              />
            </div>
          )}

          <div>
            <label className="text-white text-sm font-medium block mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Masukkan email"
              value={form.email}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-200 border border-white/30 focus:ring-2 focus:ring-indigo-300 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="text-white text-sm font-medium block mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Masukkan password"
              value={form.password}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-200 border border-white/30 focus:ring-2 focus:ring-indigo-300 focus:outline-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-semibold shadow-lg hover:opacity-90 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Memproses..." : (isRegister ? "Daftar Sekarang" : "Masuk")}
          </button>
        </form>

        <p className="text-white/60 text-center mt-6 text-sm">
          {isRegister ? "Sudah punya akun? " : "Belum punya akun? "}
          <button
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
            }}
            className="text-white font-semibold hover:underline"
          >
            {isRegister ? "Login di sini" : "Daftar di sini"}
          </button>
        </p>
      </div>
    </div>
  );
}
