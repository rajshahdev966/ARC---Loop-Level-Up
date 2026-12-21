import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const AuthProtected = () => {
  const { isAuthenticated, isProfileComplete, isAuthChecking } = useSelector(
    (state) => state.auth,
  );

  if (isAuthChecking) {
    return (
      <div className="min-h-screen w-full bg-canvas-bg desk-grid flex items-center justify-center p-4">
        <div className="px-4 py-2 bg-surface-container-lowest border-2 border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] font-mono text-xs font-black uppercase tracking-widest text-on-surface">
          SYNCING SESSION...
        </div>
      </div>
    );
  }

  if (isAuthenticated && !isProfileComplete) {
    return <Navigate to="/complete-profile" replace />;
  }

  if (isAuthenticated && isProfileComplete) {
    return <Navigate to="/main" replace />;
  }

  return <Outlet />;
};

export default AuthProtected;
