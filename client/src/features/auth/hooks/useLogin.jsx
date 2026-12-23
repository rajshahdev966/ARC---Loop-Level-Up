import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useSearchParams } from "react-router";
import { toast } from "react-toastify";
import { loginUser, normalizeApiError } from "../api/authApi";
import { setSession } from "../state/authSlice";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HANDLE_REGEX = /^@[a-zA-Z0-9_]+$/;

const useLogin = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const [mode, setMode] = useState("handle");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [rememberTerminal, setRememberTerminal] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  // useEffect(() => {
  //   if (searchParams.get("error") === "google") {
  //     setFormError("Google sign-in failed or was cancelled. Please try again.");
  //     const nextParams = new URLSearchParams(searchParams);
  //     nextParams.delete("error");
  //     setSearchParams(nextParams, { replace: true });
  //   }
  // }, [searchParams, setSearchParams]);

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    setFormError("");
    setFieldErrors({});
  };

  const validate = () => {
    const nextErrors = {};
    const trimmed = identifier.trim();

    if (!trimmed) {
      nextErrors.identifier =
        mode === "email" ? "Email address is required." : "@Handle is required.";
    } else if (mode === "email" && !EMAIL_REGEX.test(trimmed)) {
      nextErrors.identifier = "Enter a valid email address.";
    } else if (mode === "handle") {
      const normalized = trimmed.startsWith("@") ? trimmed : `@${trimmed}`;
      if (!HANDLE_REGEX.test(normalized)) {
        nextErrors.identifier =
          "Handle may only contain letters, numbers, and underscores.";
      }
    }

    if (!password) {
      nextErrors.password = "Password is required.";
    }

    return nextErrors;
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setFormError("");
    setFieldErrors({});

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setFormError(Object.values(validationErrors)[0]);
      return;
    }

    try {
      setIsSubmitting(true);
      const data = await loginUser({
        mode,
        identifier: identifier.trim(),
        password,
        remember: rememberTerminal,
      });

      dispatch(setSession(data));
      toast.success(`Welcome back, ${data.user.handle}`);
      navigate("/main");
    } catch (err) {
      const parsed = normalizeApiError(err);
      setFormError(parsed.message);
      setFieldErrors(parsed.fieldErrors);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    mode,
    setMode: handleModeChange,
    identifier,
    setIdentifier,
    password,
    setPassword,
    rememberTerminal,
    setRememberTerminal,
    isSubmitting,
    formError,
    fieldErrors,
    handleSubmit,
  };
};

export default useLogin;
