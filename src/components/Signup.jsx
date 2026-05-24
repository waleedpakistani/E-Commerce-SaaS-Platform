import { useState } from "react";
import { CreateUser } from "../hook/CreateUser";
import { AccountCategory } from "./AccountCategory";
import { InputField } from "./InputField";
import { InputPassword } from "./InputPassword";
import "./page.css";
import { useNavigate } from "react-router-dom";

export const Signup = ({
  fullName,
  setFullName,
  fullNameError,
  setFullNameError,
  email,
  setEmail,
  emailError,
  setEmailError,
  password,
  setPassword,
  passwordError,
  setPasswordError,
  confirmPassword,
  setConfirmPassword,
  confirmPasswordError,
  setConfirmPasswordError,
  accountType,
  setAccountType,
  accountTypeError,
  setAccountTypeError,
}) => {
  const navigate = useNavigate();
  const [addUsers] = CreateUser();

  const [loading, setLoading] = useState(false);

  const date = new Date();

  const userCreate = () => {
    let isValid = true;

    if (!fullName) {
      setFullNameError("Please enter your name");
      isValid = false;
    } else {
      setFullNameError("");
    }

    if (!email) {
      setEmailError("Please enter your email address");
      isValid = false;
    } else {
      setEmailError("");
    }

    if (!password) {
      setPasswordError("Please enter your password");
      isValid = false;
    } else {
      setPasswordError("");
    }

    if (!confirmPassword) {
      setConfirmPasswordError("Please confirm your password");
      isValid = false;
    } else if (confirmPassword !== password) {
      setConfirmPasswordError("Password does not match");
      isValid = false;
    } else {
      setConfirmPasswordError("");
    }

    if (!accountType) {
      setAccountTypeError("Please choose one account type");
      isValid = false;
    } else {
      setAccountTypeError("");
    }

    if (!isValid) return;

    setLoading(true);

    addUsers.mutate(
      {
        fullName,
        email,
        password,
        accountType,
        date: date.toLocaleString(),
      },
      {
        onSuccess: (data) => {
          localStorage.setItem("userId", data.id);

          setFullName("");
          setEmail("");
          setPassword("");
          setConfirmPassword("");
          setAccountType("");

          setLoading(false);

          navigate("/");
        },

        onError: () => {
          setLoading(false);
          alert("Something went wrong");
        },
      }
    );
  };

  return (
    <div className="font-inherit">
      <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gray-50">
        <div className="w-full max-w-md bg-white border border-[#dcdcdc] p-5 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold">Create Account</h1>

          <p className="text-sm text-gray-700 mt-2">
            Join StoreForge and start your journey today
          </p>

          <label className="text-sm font-medium top-3 relative">
            Full Name
          </label>

          <div className="relative w-full mt-5">
            <i className="fa-solid fa-user absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"></i>

            <InputField
              type="text"
              placeholder="Enter your full name"
              className="w-full border border-gray-300 rounded-lg text-sm py-2 pl-10 pr-4"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              error={fullNameError}
            />
          </div>

          <label className="text-sm font-medium mt-3 block">Email</label>

          <div className="relative w-full mt-3">
            <i className="fa-solid fa-envelope absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"></i>

            <InputField
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg text-sm py-2 pl-10 pr-4"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={emailError}
            />
          </div>

          <label className="text-sm font-medium mt-3 block">Password</label>

          <div className="relative w-full mt-3">
            <i className="fa-solid fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"></i>

            <InputPassword
              placeholder="Create a password"
              className="w-full border border-gray-300 rounded-lg text-sm py-2 pl-10 pr-10"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={passwordError}
            />

            <i className="fa-solid fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"></i>
          </div>

          <label className="text-sm font-medium mt-3 block">
            Confirm Password
          </label>

          <div className="relative w-full mt-3">
            <i className="fa-solid fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"></i>

            <InputPassword
              placeholder="Confirm your password"
              className="w-full border border-gray-300 rounded-lg text-sm py-2 pl-10 pr-10"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={confirmPasswordError}
            />

            <i className="fa-solid fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"></i>
          </div>

          <label className="text-sm font-medium mt-3 block">
            I want to join as
          </label>

          <div className="relative w-full mt-3">
            <i className="fa-solid fa-store absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"></i>

            <AccountCategory
              className="w-full pl-10 pr-4 py-2 border border-[#dcdcdc] rounded-lg focus:outline-none"
              value={accountType}
              onChange={(e) => setAccountType(e.target.value)}
              error={accountTypeError}
            />
          </div>

          <button
            className="mt-5 bg-purple-600 text-white font-bold text-sm rounded-lg w-full py-2 hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={userCreate}
            disabled={loading}
          >
            {loading ? (
              <>
                <i className="fa-solid fa-spinner fa-spin pr-2"></i>
                Creating Account...
              </>
            ) : (
              <>
                Create Account
                <i className="fa fa-arrow-right pl-2"></i>
              </>
            )}
          </button>

          <p className="mt-3 text-sm text-center">
            I agree to the{" "}
            <span className="text-purple-600 cursor-pointer">
              Terms of Service
            </span>{" "}
            and{" "}
            <span className="text-purple-600 cursor-pointer">
              Privacy Policy
            </span>
          </p>

          <p className="mt-2 text-sm text-center">
            Already have an account?{" "}
            <a href="/signin">
              <span className="text-purple-600 cursor-pointer">Sign in</span>
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
