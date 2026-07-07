import Input from "../components/Input";
import Button from "../components/Button";

function Login() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">

      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md">

        <h1 className="text-4xl font-bold text-center">
          Welcome Back 👋
        </h1>

        <p className="text-center text-gray-500 mt-3 mb-8">
          Login to InterviewIQ
        </p>

        <Input
          label="Email"
          type="email"
          placeholder="Enter your email"
        />

        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
        />

        <Button>
          Login
        </Button>

      </div>

    </div>
  );
}

export default Login;