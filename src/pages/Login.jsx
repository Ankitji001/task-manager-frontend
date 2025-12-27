import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { register, handleSubmit } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    console.log("Login form submitted:", data);

    try {
      const res = await loginUser(data);
      console.log("Login response:", res.data);

      login(res.token);

      navigate("/");
    } catch (error) {
      console.error("Login error:", error);
      alert("Invalid credentials or server error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-6 max-w-md mx-auto mt-10 border rounded"
    >
      <h2 className="text-2xl mb-4 text-center">Login</h2>

      <input
        {...register("email", { required: true })}
        placeholder="Email"
        className="border p-2 w-full mb-3"
      />

      <input
        {...register("password", { required: true })}
        type="password"
        placeholder="Password"
        className="border p-2 w-full mb-4"
      />

      <button
        type="submit"
        className="bg-indigo-600 text-white px-4 py-2 w-full"
      >
        Login
      </button>
    </form>
  );
};

export default Login;
