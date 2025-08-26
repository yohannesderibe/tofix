import React, { useState } from 'react';
import { AuthLayout } from '../../components/LeftBox/Authlayout';
import { Link, useNavigate } from 'react-router-dom';
import EmailField from '../../components/EmailField';
import PasswordField from '../../components/PasswordField';
import authApi from '../../api/auth'; // ✅ Correct default import
import { useAuth } from '../../context/AuthContext';
import "./auth.css"

const SignIn: React.FC = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }

    try {
      setLoading(true);
      setError('');
     const response = await authApi.login(email, password);

       localStorage.setItem("token", response.token);
    localStorage.setItem("auth", JSON.stringify(response.user));

    console.log("✅ Auth saved to localStorage:", response.user);
      // saveUserToContext(response.user, response.token); 

if (login) {
      await login(response.user.email || email, password);
    }
    await login(email, password);

//  await login(email, password); // This stores both user + token properly

const roleRaw = response.user.role;
const role = (roleRaw || '').toLowerCase();
// if (role === 'merchant') {
//   navigate('/merchant-dash');
// } else if (role === "superadmin") {
//    navigate('/admin-dash');
// } else if (role === 'admin') {
//   setError('Admin role is not supported yet');
// } else if( role === response.user.role) {
//    navigate('/admin-merchant');
// }else {
//   setError('Unknown user role');
// }
if (role === 'merchant') {
  navigate('/merchant-dash');
} else if (role === "superadmin") {
   navigate('/admin-dash');
} else if (role === 'admin') {
  setError('Admin role is not supported yet');
} else {
   navigate('/admin-merchant');
}
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-normal text-gray-600 hidden md:block">Hey there 👋</h2>
        <div className="h-px bg-gray-200 my-6" />
        <p className="text-sm text-gray-500 mt-2">
          Please Login to manage Merchants, their menus and prices. Thank you
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        {error && <div className="text-sm text-red-600 text-center">{error}</div>}

        <EmailField
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          errorText={error && !email.trim() ? 'Email is required.' : undefined}
        />

        <PasswordField
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          errorText={error && !password.trim() ? 'Password is required.' : undefined}
        />

        <div className="text-right text-sm">
          <Link
            to="/forgot-password"
            className="text-gray-500 font-medium custom-hover-green"
          >
            Forgot Password?
        </Link>
        </div>

        <button
          type="submit"
          className="w-full button1 hover:bg-green-700 text-white font-semibold rounded-lg px-4 py-3 transition duration-300 "
          // style={{ backgroundColor: 'rgba(60, 163, 43, 1)' }}
          disabled={loading}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </AuthLayout>
  );
};

export default SignIn;
  