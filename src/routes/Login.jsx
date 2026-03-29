import { Link, useNavigate } from 'react-router-dom';
import AuthCard from '../components/AuthCard';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import Loader from '../components/Loader';
import { toast } from 'react-toastify';
import { loginUser } from '../features/auth/authSlice';

export default function Login() {

  const { user, isLoading, isError, message } = useSelector(state => state.auth)


  const [formData, setFormData] = useState({

    email: '',
    password: '',

  })

  const { email, password } = formData


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }


  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(formData))
  };


  useEffect(() => {

    if (user) {
      navigate("/profile")
    }

    if (isError && message) {
      toast.error(message, { position: "top-center" })
    }


  }, [user, isError, message])


  if (isLoading) {
    return (
      <Loader loadingMessage={"Authenticating..."} color={'text-green-200'} />
    )
  }

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Login to continue your learning journey"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name='email'
            value={email}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            placeholder="your@email.com"
            required
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <input
            type="password"
            id="password"
            name='password'
            value={password}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            placeholder="Enter your password"
            required
          />
        </div>


        <button
          type="submit"
          className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 hover:shadow-lg transition"
        >
          Login
        </button>

        <p className="text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 hover:text-blue-700 font-medium transition">
            Sign up
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
