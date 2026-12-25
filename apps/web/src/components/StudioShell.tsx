"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

import { Navbar } from "./Navbar";
import { PreviewDrawer } from "./PreviewDrawer";
import { SoundEffectsProvider } from "./SoundEffects";

const StudioPreviewContext = createContext<(() => void) | null>(null);

export function useOpenStudioPreview() {
  const openPreview = useContext(StudioPreviewContext);
  if (openPreview === null) {
    throw new Error("useOpenStudioPreview must be used within StudioShell.");
  }
  return openPreview;
}

export function StudioShell({ children }: Readonly<{ children: ReactNode }>) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const openPreview = useCallback(() => setIsPreviewOpen(true), []);
  const closePreview = useCallback(() => setIsPreviewOpen(false), []);

  return (
    <SoundEffectsProvider>
      <StudioPreviewContext.Provider value={openPreview}>
        <Navbar onLaunchStudio={openPreview} />
        {children}
        <PreviewDrawer isOpen={isPreviewOpen} onClose={closePreview} />
      </StudioPreviewContext.Provider>
    </SoundEffectsProvider>
  );
}
