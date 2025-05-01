
import { Link } from "react-router-dom";
import LoginForm from "@/components/auth/LoginForm";

const Login = () => {
  return (
    <div className="healthcare-container min-h-screen flex flex-col items-center justify-center py-12">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center text-center mb-8">
          <h1 className="text-3xl font-bold text-healthcare-primary">Welcome back</h1>
          <p className="text-muted-foreground mt-2">
            Log in to access your healthcare dashboard
          </p>
        </div>
        
        <LoginForm />
        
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
