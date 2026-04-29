import React from "react";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
//import * as Yup from "yup";

type FormValues = {
  email: string;
  password: string;
};

// const validationSchema = Yup.object({
//   email: Yup.string()
//     .email("Invalid email")
//     .required("Email is required"),
//   password: Yup.string()
//     .min(6, "Minimum 6 characters")
//     .required("Password is required"),
// });

const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const formik = useFormik<FormValues>({
    initialValues: {
      email: "",
      password: "",
    },
    //validationSchema,
    validate: (values) => {
      if (!values.email) {
        return { email: "This Email is required." };
      } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(values.email)) {
        return { email: "Email is not valid." };
      }
      if (!values.password) {
        return { password: "This password is required." };
      }
    },
    onSubmit: (values) => {
      login(values.email);
      navigate("/shop");
    },
  });

  return (
    <div className="flex items-center justify-center min-h-screen">
      
      <form
        onSubmit={formik.handleSubmit}
        className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          Login Form
        </h2>

        {/* Email */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">Email</label>
          
          <input
            type="email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            className={`w-full p-2 border rounded-lg outline-none 
              ${formik.touched.email && formik.errors.email 
                ? "border-red-500" 
                : "border-gray-300"}`}
          />

          {formik.touched.email && formik.errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {formik.errors.email}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">Password</label>
          
          <input
            type="password"
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            className={`w-full p-2 border rounded-lg outline-none 
              ${formik.touched.password && formik.errors.password 
                ? "border-red-500" 
                : "border-gray-300"}`}
          />

          {formik.touched.password && formik.errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {formik.errors.password}
            </p>
          )}
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginForm;