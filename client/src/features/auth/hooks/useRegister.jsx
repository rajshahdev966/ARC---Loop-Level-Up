import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { registerUser, normalizeApiError } from "../api/authApi";
import { setSession } from "../state/authSlice";
import { ARCHETYPES } from "../state/archetypes";
import { evaluatePasswordStrength } from "../ui/components/PasswordField";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HANDLE_REGEX = /^@[a-zA-Z0-9_]+$/;

const useRegister = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [handle, setHandle] = useState("");
  const [password, setPassword] = useState("");
  const [selectedArchetype, setSelectedArchetype] = useState(ARCHETYPES[0].label);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    const trimmedEmail = email.trim().toLowerCase();
    const rawHandle = handle.trim();
    const normalizedHandle = rawHandle
      ? rawHandle.startsWith("@")
        ? rawHandle
        : `@${rawHandle}`
      : "";

    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!normalizedHandle || normalizedHandle.length < 3 || normalizedHandle.length > 30) {
      nextErrors.handle = "Handle must be between 3 and 30 characters (including @).";
    } else if (!HANDLE_REGEX.test(normalizedHandle)) {
      nextErrors.handle =
        "Handle may only contain letters, numbers, and underscores after @.";
    }

    const strength = evaluatePasswordStrength(password);
    if (!strength.isValid) {
      const missing = strength.checks.filter((c) => !c.passed).map((c) => c.label);
      nextErrors.password = `Password requires: ${missing.join(", ")}.`;
    }

    if (!selectedArchetype) {
      nextErrors.archetype = "Select a Dev Archetype badge.";
    }

    return { nextErrors, normalizedHandle, trimmedEmail };
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setFormError("");
    setFieldErrors({});

    const { nextErrors, normalizedHandle, trimmedEmail } = validate();
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setFormError(Object.values(nextErrors)[0]);
      return;
    }

    try {
      setIsSubmitting(true);
      const data = await registerUser({
        email: trimmedEmail,
        handle: normalizedHandle,
        archetype: selectedArchetype,
        password,
      });

      dispatch(setSession(data));
      toast.success(`Handle claimed: ${data.user.handle}`);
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
    ARCHETYPES,
    email,
    setEmail,
    handle,
    setHandle,
    password,
    setPassword,
    selectedArchetype,
    setSelectedArchetype,
    isSubmitting,
    formError,
    fieldErrors,
    handleSubmit,
  };
};

export default useRegister;
