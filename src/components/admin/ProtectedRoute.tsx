
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();

  // Wait until Supabase finishes checking the session.
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[var(--color-paper)]">
        <p className="font-ui text-xs uppercase tracking-[0.2em] text-black/50">
          Verifying author session...
        </p>
      </main>
    );
  }

  // Redirect unauthenticated visitors to login.
  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  // Allow authenticated users to access the nested admin route.
  return <Outlet />;
}
