import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthForm from "../components/AuthForm";
import { authService } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../utils/errorMessage";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    setLoading(true);
    try {
      const response = await authService.login(values);
      login(response.data.data);
      toast.success("Welcome back");
      navigate("/dashboard");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md px-8 py-8">
        {/* Title */}
        <h2 className="text-center text-2xl font-bold text-gray-900 mb-5">
          Secure Notes
        </h2>

        {/* Tabs */}
        <div className="flex rounded-lg bg-gray-100 mb-6">
          <span className="flex-1 text-center rounded-l-md py-1.5 bg-blue-500 text-white text-sm font-medium shadow-sm">
            Login
          </span>
          <Link
            to="/register"
            className="flex-1 text-center py-1.5 rounded-md text-gray-500 text-sm font-medium hover:text-gray-700 transition-colors"
          >
            Register
          </Link>
        </div>

        {/* Form */}
        <AuthForm mode="login" onSubmit={onSubmit} loading={loading} />

        {/* Forgot password */}
        <p className="mt-4 text-center text-sm text-blue-500 hover:text-blue-600 cursor-pointer">
          Forgot password?
        </p>
      </div>
    </div>
  );
}
