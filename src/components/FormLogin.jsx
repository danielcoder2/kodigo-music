import { useForm } from "react-hook-form";

export default function FormLogin() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = data => {
    alert(`Bienvenido ${data.email}`);
  };

  return (
    <form 
      onSubmit={handleSubmit(onSubmit)} 
      className="flex flex-col gap-4 w-80 mx-auto mt-20 p-6 border rounded-lg shadow-lg bg-gray-800 text-white"
    >
      <h2 className="text-2xl font-bold text-center mb-4">Login</h2>

      <input
        type="email"
        placeholder="Email"
        {...register("email", { required: "Email obligatorio" })}
        className="p-2 rounded border border-gray-400 text-black"
      />
      {errors.email && <span className="text-red-500">{errors.email.message}</span>}

      <input
        type="password"
        placeholder="Contraseña"
        {...register("password", { required: "Contraseña obligatoria", minLength: { value: 6, message: "Mínimo 6 caracteres" } })}
        className="p-2 rounded border border-gray-400 text-black"
      />
      {errors.password && <span className="text-red-500">{errors.password.message}</span>}

      <button 
        type="submit" 
        className="bg-blue-600 hover:bg-blue-700 transition-colors p-2 rounded text-white font-bold"
      >
        Ingresar
      </button>
    </form>
  );
}
