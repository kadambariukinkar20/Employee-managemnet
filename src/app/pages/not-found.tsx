import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-blue-600">404</h1>
          <div className="h-1 w-32 bg-gradient-to-r from-blue-600 to-emerald-600 mx-auto mt-4 rounded-full"></div>
        </div>
        
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved. Please check the URL or
          return to the dashboard.
        </p>

        <div className="flex gap-4 justify-center">
          <Link to="/">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back
            </Button>
          </Link>
          <Link to="/dashboard">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Home className="w-4 h-4 mr-2" />
              Go to Dashboard
            </Button>
          </Link>
        </div>

        <div className="mt-12 text-gray-400">
          <svg
            className="w-64 h-64 mx-auto opacity-50"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="2" />
            <path
              d="M60 80 Q70 90 60 100"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M140 80 Q130 90 140 100"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M70 130 Q100 110 130 130"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
