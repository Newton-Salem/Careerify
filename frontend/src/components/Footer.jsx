import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">

          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 font-bold text-white">
            C
          </span>

          <span className="text-lg font-bold text-slate-900">
            Career<span className="text-indigo-600">ify</span>
          </span>

        </Link>

        {/* Copyright */}
        <p className="text-sm text-slate-400">
          &copy; 2026 Careerify. All rights reserved.
        </p>

        {/* Back to Home */}
        <Link
          to="/"
          className="font-medium text-indigo-600 transition hover:text-indigo-700"
        >
          Back to Home
        </Link>

      </div>

    </footer>
  );
}