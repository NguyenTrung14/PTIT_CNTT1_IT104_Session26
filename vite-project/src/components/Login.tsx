import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const user = [
    {
      email: "nva@gmail.com",
      password: "123123123",
      role: "admin",
    },
    {
      email: "nvb@gmail.com",
      password: "11111111",
      role: "user",
    },
  ];
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "",
  });
  const navigate = useNavigate();
  localStorage.setItem("user", JSON.stringify(user));
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const usersStr = localStorage.getItem("user");
    if (usersStr) {
      const users = JSON.parse(usersStr);

      const found = users.find(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (u: any) =>
          u.email === formData.email &&
          u.password === formData.password &&
          u.role === formData.role
      );

      if (found) {
        alert("Dang nhap thanh cong!");
        navigate("/account");
      } else {
        alert("Thong tin dang nhap khong chinh xac!");
      }
    }
  };

  return (
    <div className="flex justify-center mt-[100px]">
      <form
        className="flex flex-col gap-2 items-center"
        onSubmit={handleSubmit}
      >
        <h1 className="text-5xl">Dang nhap</h1>
        <br />
        <input
          type="email"
          className="border border-[#a9b5cb] w-[400px]"
          name="email"
          placeholder="Nhap email"
          onChange={handleChange}
        />
        <input
          type="password"
          className="border border-[#a9b5cb] w-[400px]"
          name="password"
          placeholder="Nhap mat khau"
          onChange={handleChange}
        />
        <select
          className="border border-[#a9b5cb] w-[400px]"
          name="role"
          id="role"
          onChange={handleChange}
        >
          <option value="">-- Chon quyen --</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>
        <button type="submit" className="border border-[#a9b5cb] w-[400px]">
          Dang nhap
        </button>
      </form>
    </div>
  );
}
