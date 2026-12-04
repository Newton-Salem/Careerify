import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">

      <div className="max-w-lg text-center">

        <h1 className="text-8xl font-extrabold tracking-tight text-indigo-600">
          404
        </h1>

        <h2 className="mt-6 text-3xl font-bold text-slate-900">
          Page Not Found
        </h2>

        <p className="mt-4 text-slate-600 leading-7">
          Sorry, the page you are looking for doesn't exist
          or may have been moved.
        </p>

        <div className="mt-8 flex justify-center gap-3">

          <Button
            variant="primary"
            onClick={() => navigate("/")}
          >
            Back to Home
          </Button>

          <Button
            variant="secondary"
            onClick={() => navigate(-1)}
          >
            Go Back
          </Button>

        </div>

      </div>

    </main>
  );
}

export default NotFound;