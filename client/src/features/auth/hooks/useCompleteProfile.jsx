import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { completeUserProfile, normalizeApiError } from "../api/authApi";
import { setSession } from "../state/authSlice";
import { ARCHETYPES } from "../state/archetypes";

const HANDLE_REGEX = /^@[a-zA-Z0-9_]+$/;

const useCompleteProfile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { email, archetype, handle: existingHandle } = useSelector((state) => state.auth || {});

  const [handle, setHandle] = useState(
    existingHandle ? existingHandle.replace(/^@/, "") : "",
  );
  const [selectedArchetype, setSelectedArchetype] = useState(
    archetype || ARCHETYPES[0].label,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    const rawHandle = handle.trim();
    const normalizedHandle = rawHandle
      ? rawHandle.startsWith("@")
        ? rawHandle
        : `@${rawHandle}`
      : "";

    if (!normalizedHandle || normalizedHandle.length < 3 || normalizedHandle.length > 30) {
      nextErrors.handle = "Handle must be between 3 and 30 characters (including @).";
    } else if (!HANDLE_REGEX.test(normalizedHandle)) {
      nextErrors.handle =
        "Handle may only contain letters, numbers, and underscores after @.";
    }

    if (!selectedArchetype) {
      nextErrors.archetype = "Select a Dev Archetype badge.";
    }

    return { nextErrors, normalizedHandle };
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setFormError("");
    setFieldErrors({});

    const { nextErrors, normalizedHandle } = validate();
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setFormError(Object.values(nextErrors)[0]);
      return;
    }

    try {
      setIsSubmitting(true);
      const data = await completeUserProfile({
        handle: normalizedHandle,
        archetype: selectedArchetype,
      });

      dispatch(setSession(data));
      toast.success(`Profile locked in: ${data.user.handle}`);
      navigate("/main", { replace: true });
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
    handle,
    setHandle,
    selectedArchetype,
    setSelectedArchetype,
    isSubmitting,
    formError,
    fieldErrors,
    handleSubmit,
  };
};

export default useCompleteProfile;
