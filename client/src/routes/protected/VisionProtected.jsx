import { useSelector } from "react-redux";
import { Outlet, Navigate } from "react-router";

const VisionProtected = () => {
  const { isAuthenticated, isProfileComplete, isAuthChecking } = useSelector(
    (state) => state.auth,
  );

  if (isAuthChecking) {
    return (
      <div className="min-h-screen w-full bg-canvas-bg desk-grid flex items-center justify-center p-4">
        <div className="px-4 py-2 bg-surface-container-lowest border-2 border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] font-mono text-xs font-black uppercase tracking-widest text-on-surface">
          VERIFYING ACCESS...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isProfileComplete) {
    return <Navigate to="/complete-profile" replace />;
  }

  return <Outlet />;
};

export default VisionProtected;
