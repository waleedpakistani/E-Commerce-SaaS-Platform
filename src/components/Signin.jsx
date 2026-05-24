import { useState } from "react";
import { GetUser } from "../hook/GetUser";
import { AccountCategory } from "./AccountCategory";
import { InputField } from "./InputField";
import { InputPassword } from "./InputPassword";
import "./page.css";
import { useNavigate } from "react-router-dom";

export const Signin = ({
  email,
  setEmail,
  emailError,
  setEmailError,
  password,
  setPassword,
  passwordError,
  setPasswordError,
  accountType,
  setAccountType,
  accountTypeError,
  setAccountTypeError,
}) => {
  const { data: users, error, isLoading } = GetUser();
  const navigate = useNavigate();

  const [signinLoading, setSigninLoading] = useState(false);

  const getUserAccount = () => {
    let isValid = true;

    if (!email) {
      setEmailError("Please enter your email address");
      isValid = false;
    } else setEmailError("");

    if (!password) {
      setPasswordError("Please enter your password");
      isValid = false;
    } else setPasswordError("");

    if (!accountType) {
      setAccountTypeError("Please choose your account type");
      isValid = false;
    } else setAccountTypeError("");

    if (!isValid) return;

    setSigninLoading(true);

    setTimeout(() => {
      if (!users) {
        setSigninLoading(false);
        return;
      }

      const filterUser = users.find(
        (item) =>
          item.email === email &&
          item.password === password &&
          item.accountType === accountType
      );

      if (!filterUser) {
        setSigninLoading(false);
        alert("Invalid email, password or account type");
        return;
      }

      localStorage.setItem("userId", filterUser.id);

      setEmail("");
      setPassword("");
      setAccountType("");

      setSigninLoading(false);
      navigate("/");
    }, 1200);
  };

  if (error) {
    return <p>Error loading users</p>;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="font-inherit">
      <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gray-50 touch-manipulation">
        <div className="w-full max-w-md bg-white border border-[#dcdcdc] p-5 rounded-lg shadow-md relative z-10">
          <h1 className="text-2xl font-bold">Sign In</h1>

          <p className="text-sm text-gray-700 mt-2">
            Enter your credentials to access your account
          </p>

          <label className="text-sm font-medium mt-3 block">Email</label>

          <div className="relative w-full mt-3">
            <i className="fa-solid fa-envelope absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"></i>

            <InputField
              type="text"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg text-sm py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-200"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={emailError}
            />
          </div>

          <label className="text-sm font-medium mt-3 block">Password</label>

          <div className="relative w-full mt-3">
            <i className="fa-solid fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"></i>

            <InputPassword
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg text-sm py-2 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-purple-200"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={passwordError}
            />
          </div>

          {/* ACCOUNT TYPE */}
          <label className="text-sm font-medium mt-4 block">Login as</label>

          <div className="relative w-full mt-2">
            <i className="fa-solid fa-store absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"></i>

            <AccountCategory
              className="w-full pl-10 pr-4 py-2 border border-[#dcdcdc] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200"
              value={accountType}
              onChange={(e) => setAccountType(e.target.value)}
              error={accountTypeError}
            />
          </div>

          {/* BUTTON */}
          <button
            className="mt-5 bg-purple-600 text-white font-bold text-sm rounded-lg w-full py-2 hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={getUserAccount}
            disabled={signinLoading}
          >
            {signinLoading ? (
              <>
                <i className="fa-solid fa-spinner fa-spin pr-2"></i>
                Signing In...
              </>
            ) : (
              <>
                Sign In
                <i className="fa fa-arrow-right pl-2"></i>
              </>
            )}
          </button>

          <p className="mt-3 text-sm text-center">
            By signing in, you agree to our{" "}
            <span className="text-purple-600">Terms of Service</span> and{" "}
            <span className="text-purple-600">Privacy Policy</span>.
          </p>

          <p className="mt-2 text-sm text-center">
            Don't have an account?{" "}
            <a href="/signup">
              <span className="text-purple-600 cursor-pointer">Sign up</span>
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
