import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    // TEMP: simulate successful registration
    console.log("Registered user:", data);

    // After register, redirect to login
    navigate("/login");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-6 max-w-md mx-auto mt-10 border rounded"
    >
      <h2 className="text-2xl mb-4 text-center">Register</h2>

      <input
        {...register("name")}
        placeholder="Full Name"
        className="border p-2 w-full mb-3"
      />

      <input
        {...register("email")}
        placeholder="Email"
        className="border p-2 w-full mb-3"
      />

      <input
        {...register("password")}
        type="password"
        placeholder="Password"
        className="border p-2 w-full mb-4"
      />

      <button className="bg-green-600 text-white px-4 py-2 w-full">
        Register
      </button>
    </form>
  );
};

export default Register;
