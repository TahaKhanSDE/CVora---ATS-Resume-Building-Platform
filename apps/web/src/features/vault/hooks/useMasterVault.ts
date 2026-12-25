"use client";

import type { Resume } from "@truthprint/resume-schema";
import { useCallback, useEffect, useRef, useState } from "react";

import { ApiClientError, getProfile, putProfile } from "@/lib/api-client";

const emptyResume: Resume = {
  schema_version: "1.0.0",
  basics: {
    name: ""
  }
};

function errorMessage(error: unknown): string {
  if (error instanceof ApiClientError) {
    return error.problem.detail ?? error.problem.title;
  }

  return "The Master Vault could not be reached. Your unsaved changes are still in this tab.";
}

export function useMasterVault() {
  const [data, setData] = useState<Resume>(emptyResume);
  const [error, setError] = useState<string | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<string | undefined>();
  const [version, setVersion] = useState<number | undefined>();
  const etagRef = useRef<string | undefined>(undefined);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(undefined);

    try {
      const response = await getProfile();
      etagRef.current = response.etag;
      setData(response.snapshot.data);
      setUpdatedAt(response.snapshot.updated_at);
      setVersion(response.snapshot.version);
    } catch (loadError) {
      if (loadError instanceof ApiClientError && loadError.problem.status === 404) {
        etagRef.current = undefined;
        setData(emptyResume);
        setUpdatedAt(undefined);
        setVersion(undefined);
      } else {
        setError(errorMessage(loadError));
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const persist = useCallback(async (nextData: Resume): Promise<boolean> => {
    setData(nextData);
    setIsSaving(true);
    setError(undefined);

    try {
      const response = await putProfile({ data: nextData, etag: etagRef.current });
      etagRef.current = response.etag;
      setData(response.snapshot.data);
      setUpdatedAt(response.snapshot.updated_at);
      setVersion(response.snapshot.version);
      return true;
    } catch (saveError) {
      setError(errorMessage(saveError));
      return false;
    } finally {
      setIsSaving(false);
    }
  }, []);

  return {
    data,
    error,
    isLoading,
    isSaving,
    persist,
    setData,
    updatedAt,
    version
  };
}
