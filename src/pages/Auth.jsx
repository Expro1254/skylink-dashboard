import { useState } from "react";
import { Lock, Mail, Plane, User, UserPlus } from "lucide-react";

const skylinkLogo = "/skylink-logo.jpeg";
const loginAircraft = "/login-aircraft.jpg";

const USERS_KEY = "skylink_users";
const CURRENT_USER_KEY = "skylink_current_user";

function getUsers() {
  const saved = localStorage.getItem(USERS_KEY);

  if (saved) {
    return JSON.parse(saved);
  }

  const defaultUsers = [
    {
      username: "admin",
      email: "admin@skylink.com",
      password: "admin123",
    },
  ];

  localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
  return defaultUsers;
}

export default function Auth({ onAuthSuccess }) {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("admin123");

  const isLogin = mode === "login";

  const handleLogin = () => {
    const users = getUsers();

    const foundUser = users.find(
      (user) =>
        user.username === username.trim() &&
        user.password === password.trim()
    );

    if (!foundUser) {
      alert("Invalid username or password.");
      return;
    }

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(foundUser));
    onAuthSuccess(foundUser);
  };

  const handleSignup = () => {
    if (!username.trim() || !email.trim() || !password.trim()) {
      alert("Please fill all fields.");
      return;
    }

    const users = getUsers();

    const alreadyExists = users.some(
      (user) => user.username === username.trim()
    );

    if (alreadyExists) {
      alert("Username already exists.");
      return;
    }

    const newUser = {
      username: username.trim(),
      email: email.trim(),
      password: password.trim(),
    };

    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));

    onAuthSuccess(newUser);
  };

  return (
    <main
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-8 text-slate-950"
      style={{
        backgroundImage: `linear-gradient(120deg, rgba(4, 10, 20, 0.78), rgba(4, 10, 20, 0.62)), url(${loginAircraft})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:72px_72px]" />

      <section className="relative z-10 grid w-full max-w-6xl grid-cols-12 overflow-hidden rounded-[34px] border border-white/20 bg-white shadow-2xl">
        {/* LEFT LOGO SIDE */}
        <div className="col-span-5 flex min-h-[660px] items-center justify-center bg-[#F7FAFC] p-10">
          <img
            src={skylinkLogo}
            alt="SkyLink logo"
            className="h-80 w-80 object-contain"
          />
        </div>

        {/* RIGHT FORM SIDE */}
        <div className="col-span-7 flex items-center justify-center px-20 py-12">
          <div className="w-full max-w-md">
            <div className="mb-8 flex justify-center gap-2">
              <button
                onClick={() => setMode("login")}
                className={`rounded-full px-5 py-2 text-sm font-black transition ${
                  isLogin
                    ? "bg-slate-950 text-white"
                    : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                }`}
              >
                Login
              </button>

              <button
                onClick={() => setMode("signup")}
                className={`rounded-full px-5 py-2 text-sm font-black transition ${
                  !isLogin
                    ? "bg-slate-950 text-white"
                    : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                }`}
              >
                Sign Up
              </button>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
                <Plane size={26} />
              </div>

              <h2 className="text-3xl font-black">
                {isLogin ? "Welcome to SkyLink" : "Create an account"}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {isLogin
                  ? "Enter your credentials to access the dashboard."
                  : "Create your account to start monitoring aircraft telemetry."}
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <Input
                icon={User}
                label="Username"
                value={username}
                onChange={setUsername}
                placeholder="admin"
              />

              {!isLogin && (
                <Input
                  icon={Mail}
                  label="Email address"
                  value={email}
                  onChange={setEmail}
                  placeholder="you@skylink.com"
                />
              )}

              <Input
                icon={Lock}
                label="Password"
                value={password}
                onChange={setPassword}
                placeholder="admin123"
                type="password"
              />

              <button
                onClick={isLogin ? handleLogin : handleSignup}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-4 font-black text-white transition hover:bg-slate-800"
              >
                {isLogin ? <Lock size={18} /> : <UserPlus size={18} />}
                {isLogin ? "Sign In" : "Create Account"}
              </button>
            </div>

            <div className="mt-6 rounded-2xl border border-cyan-100 bg-cyan-50 p-4 text-sm text-slate-700">
              <p className="font-black text-cyan-700">Demo Login</p>
              <p className="mt-1">Username: admin</p>
              <p>Password: admin123</p>
            </div>

            <p className="mt-8 text-center text-sm text-slate-500">
              {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
              <button
                onClick={() => setMode(isLogin ? "signup" : "login")}
                className="font-black text-slate-950 underline"
              >
                {isLogin ? "Sign up" : "Sign in"}
              </button>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function Input({
  icon: Icon,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-slate-700">
        {label}
      </span>

      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 transition focus-within:border-cyan-400 focus-within:ring-4 focus-within:ring-cyan-100">
        <Icon size={18} className="text-slate-400" />

        <input
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none placeholder:text-slate-400"
        />
      </div>
    </label>
  );
}