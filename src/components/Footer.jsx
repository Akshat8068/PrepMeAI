import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 bg-gradient-to-r from-blue-200 to-cyan-200 py-8 md:py-12">
      <div className="max-w-screen-xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Eskills</h3>
            <p className="text-sm text-gray-600">
              Modern learning platform for the next generation of developers.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-sm text-gray-600 hover:text-gray-900 transition">
                Home
              </Link>
              <Link to="/profile" className="text-sm text-gray-600 hover:text-gray-900 transition">
                Profile
              </Link>
              <Link to="/questions" className="text-sm text-gray-600 hover:text-gray-900 transition">
                Questions
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Legal</h4>
            <div className="flex flex-col gap-2">
              <a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition">
                Terms of Service
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-500">
            2025 Eskills. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
