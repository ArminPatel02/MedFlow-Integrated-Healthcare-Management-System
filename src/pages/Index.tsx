
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    // Redirect to login page immediately
    navigate("/login");
  }, [navigate]);
  
  // This won't be displayed because we're redirecting,
  // but it's a good fallback
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">MedFlowSecure</h1>
        <p className="text-gray-600">Redirecting to login page...</p>
      </div>
    </div>
  );
};

export default Index;
