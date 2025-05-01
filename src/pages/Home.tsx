
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import HeroSection from "@/components/landing/HeroSection";
import FeatureSection from "@/components/landing/FeatureSection";
import RoleSection from "@/components/landing/RoleSection";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center p-4">
          <div className="text-2xl font-bold text-healthcare-primary">MedFlowSecure</div>
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-600 hover:text-healthcare-primary transition-colors">Home</Link>
            <Link to="/about" className="text-gray-600 hover:text-healthcare-primary transition-colors">About</Link>
            <Link to="/features" className="text-gray-600 hover:text-healthcare-primary transition-colors">Features</Link>
            <Link to="/contact" className="text-gray-600 hover:text-healthcare-primary transition-colors">Contact</Link>
          </nav>
          <div className="flex items-center space-x-4">
            <Link to="/login">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link to="/register" className="hidden md:block">
              <Button>Register</Button>
            </Link>
          </div>
        </div>
      </header>
      
      <main>
        <HeroSection />
        <FeatureSection />
        <RoleSection />
        
        {/* CTA Section */}
        <section className="py-16 bg-healthcare-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to transform your healthcare experience?</h2>
            <p className="max-w-2xl mx-auto mb-8">
              Join thousands of patients and healthcare providers on our platform for a seamless, paperless healthcare journey.
            </p>
            <Link to="/register">
              <Button size="lg" variant="secondary" className="bg-white text-healthcare-primary hover:bg-gray-100">
                Get Started Today
              </Button>
            </Link>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">MedFlowSecure</h3>
              <p className="text-gray-300">
                A comprehensive digital healthcare platform connecting patients, doctors, laboratories, and pharmacies.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-300 hover:text-white">Home</Link></li>
                <li><Link to="/about" className="text-gray-300 hover:text-white">About Us</Link></li>
                <li><Link to="/features" className="text-gray-300 hover:text-white">Features</Link></li>
                <li><Link to="/contact" className="text-gray-300 hover:text-white">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">For Users</h3>
              <ul className="space-y-2">
                <li><Link to="/register" className="text-gray-300 hover:text-white">Register</Link></li>
                <li><Link to="/login" className="text-gray-300 hover:text-white">Login</Link></li>
                <li><Link to="/support" className="text-gray-300 hover:text-white">Support</Link></li>
                <li><Link to="/faq" className="text-gray-300 hover:text-white">FAQs</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><Link to="/privacy" className="text-gray-300 hover:text-white">Privacy Policy</Link></li>
                <li><Link to="/terms" className="text-gray-300 hover:text-white">Terms of Service</Link></li>
                <li><Link to="/compliance" className="text-gray-300 hover:text-white">Compliance</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 mt-8 border-t border-gray-700 text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} MedFlowSecure. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
