import { lazy, Suspense, useEffect } from "react";
import { useDispatch } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router";
import LandingPage from "../features/landing/ui/pages/LandingPage";
import LoginPage from "../features/auth/ui/pages/LoginPage";
import RegisterPage from "../features/auth/ui/pages/RegisterPage";
import CompleteProfilePage from "../features/auth/ui/pages/CompleteProfilePage";
import { fetchCurrentUser } from "../features/auth/api/authApi";
import { clearAuthSession, setSession } from "../features/auth/state/authSlice";
import VisionBoard from "../features/vission_board/ui/pages/VisionBoard"
import AuthProtected from "./protected/AuthProtected"
import VisionProtected from "./protected/VisionProtected"
import ProfileCompleteProtected from "./protected/ProfileCompleteProtected"
import StickyWall from "../features/sticky_wall/ui/pages/StickyWall"
import YourWrapped from "../features/your_wrapped/ui/pages/YourWrapped"
import GlowUpCarousel from "../features/glow_up/ui/pages/GlowUpCarousel"
import { StickyNotesContext, StickyNotesContextProvider } from "../config/StickyNoteContext"
import { VisionBoardContextProvider } from "../config/VisionBoardContext"

const Learn = lazy(() => import("../features/learn/ui/pages/Learn"));
const TermsPage = lazy(() => import("../features/legal/ui/pages/TermsPage"));
const PrivacyPage = lazy(() => import("../features/legal/ui/pages/PrivacyPage"));

const router = createBrowserRouter([
    {
        path: '/',
        element: <LandingPage />
    },
    {
        path: '/landing',
        element: <LandingPage />
    },
    {
        path: '/tac',
        element: (
            <Suspense fallback={<p role="status" className="p-8">Loading terms…</p>}>
                <TermsPage />
            </Suspense>
        ),
    },
    {
        path: '/privacy',
        element: (
            <Suspense fallback={<p role="status" className="p-8">Loading privacy policy…</p>}>
                <PrivacyPage />
            </Suspense>
        ),
    },
    {
        path: '/login',
        element: <AuthProtected />,
        children: [
            {
                path: "",
                element: <LoginPage />
            }
        ]
    },
    {
        path: '/register',
        element: <AuthProtected />,
        children: [
            {
                path: "",
                element: <RegisterPage />
            }
        ]
    },
    {
        path: '/complete-profile',
        element: <ProfileCompleteProtected />,
        children: [
            {
                path: "",
                element: <CompleteProfilePage />
            }
        ]
    },
    {
        path: "/main",
        element: <VisionProtected />,
        children: [
            {
                path: '',
                element: <VisionBoardContextProvider>
                    <VisionBoard />
                </VisionBoardContextProvider>
            },
            {
                path: 'sticky',
                element: <StickyNotesContextProvider>
                    <StickyWall />
                </StickyNotesContextProvider>
            },
            {
                path: "wrapped",
                element: <YourWrapped/>

            },
            {
                path: "learn/:lessonId?/:stage?",
                element: (
                    <Suspense fallback={<p role="status" className="p-8">Loading lessons…</p>}>
                        <Learn />
                    </Suspense>
                ),
            },
            {
                path: "glowup",
                element: <GlowUpCarousel/>
            }
            
        ]
    }

])

const AppRoutes = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    let active = true;
    fetchCurrentUser()
      .then((data) => {
        if (active && data?.user) {
          dispatch(setSession(data));
        } else if (active) {
          dispatch(clearAuthSession());
        }
      })
      .catch(() => {
        if (active) {
          dispatch(clearAuthSession());
        }
      });

    return () => {
      active = false;
    };
  }, [dispatch]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;