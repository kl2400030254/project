// src/components/Navbar.jsx
export default function Navbar({ role, onLogout }) {
  return (
    <nav className="navbar flex justify-between items-center">
      <h1 className="text-xl font-bold text-white">EduLMS - {role}</h1>
      <button
        onClick={onLogout}
        className="bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition"
      >
        Logout
      </button>
    </nav>
  );
}
