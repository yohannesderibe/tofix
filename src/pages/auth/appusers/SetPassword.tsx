import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import PasswordField from '../../../components/PasswordField';
import SmallArifLogo from '../../../assets/Arif logo.svg';
import authApi from '../../../api/auth';
import "../../../pages/auth/auth.css"


const SetPassword = () => {
  const [password, setAppUserPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const handleSubmit = async () => {
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    try {
      setIsLoading(true);
      await authApi.setAppUserPassword(token!, password);
      setSuccess(true); // ✅ show success
      setTimeout(() => navigate('/signin'), 1500); // ✅ redirect after 1.5s
    } catch (err) {
      setError(err.message || 'Failed to set password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        {success ? (
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4 text-green-600">Success!</h2>
            <p className="mb-6 text-gray-700">Your password has been set. Redirecting to login...</p>
            <div className="flex justify-center mt-4">
              <img src={SmallArifLogo} alt="Arif Small Logo" className="w-[60px] h-[20px] opacity-100" />
            </div>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-semibold mb-6 text-center text-gray-700">Set appuser's Password</h2>
            <div className="h-px bg-gray-200 my-3" />
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
              className="space-y-4"
            >
              <PasswordField
                label="Password"
                value={password}
                onChange={(e) => {
                  setAppUserPassword(e.target.value);
                  setError(null);
                }}
                placeholder="Enter your new password"
                errorText={
                  error?.includes('match') || error?.includes('least') ? error : undefined
                }
              />

              <PasswordField
                label="Confirm Password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setError(null);
                }}
                placeholder="Re-enter your new password"
                errorText={error?.includes('match') ? error : undefined}
              />

              <button
              
                type="submit"
                disabled={isLoading}
                className={`w-full button1 text-white font-semibold rounded-lg px-4 py-3 transition  duration-300 ${
                  isLoading ? 'opacity-70 cursor-not-allowed' : ''
                }`}
                // style={{
                //   backgroundColor: "rgba(60, 163, 43, 1)",
                // }}
              >
                {isLoading ? 'Processing...' : 'Continue'}
              </button>

              {error && !error.includes('match') && !error.includes('least') && (
                <p className="text-sm text-red-600 text-center mt-2">{error}</p>
              )}

              <div className="flex justify-center mt-6">
                <img src={SmallArifLogo} alt="Arif Small Logo" className="w-[60px] h-[20px] opacity-100 mb-0" />
              </div>
              <div className="h-px bg-gray-200 my-3" />
              <footer className="text-xs text-center text-gray-500">
                © Arif Financial Technologies — Built by Arif for Arif Financial Technologies.
              </footer>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default SetPassword;
