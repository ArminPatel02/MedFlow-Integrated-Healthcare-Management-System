
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 md:pr-12">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-healthcare-primary">
              Digital Healthcare Platform for Everyone
            </h1>
            <p className="mt-6 text-lg text-gray-600 max-w-lg">
              A complete, paperless digital healthcare solution connecting patients with doctors, laboratories, and pharmacies in one secure platform.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link to="/register">
                <Button size="lg" className="bg-healthcare-primary hover:bg-healthcare-dark">
                  Create Account
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="mt-12 md:mt-0 md:w-1/2">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-healthcare-light rounded-full filter blur-3xl opacity-50"></div>
              <div className="relative bg-white p-4 rounded-lg shadow-lg">
                <div className="aspect-video bg-healthcare-light rounded-md flex items-center justify-center">
                  <div className="text-healthcare-primary text-xl font-semibold">Healthcare Dashboard Preview</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
