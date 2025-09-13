import { ReactNode, useEffect } from "react";
import { cn } from "@/lib/utils";

interface CustomModalProps {
  open: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  children: ReactNode;
  className?: string;
  onClose: () => void;
}

export default function CustomModal({
  open,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  children,
  className,
  onClose,
}: CustomModalProps) {
  useEffect(() => {
    if (!closeOnEscape || !open) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [closeOnEscape, open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div
        className={cn(
          "bg-[#1A1D2E] border border-[#323232] text-white rounded-lg shadow-lg w-full max-w-md sm:max-w-lg md:max-w-3xl p-6 mx-4 overflow-y-auto max-h-[90vh]",
          className,
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
      {closeOnOverlayClick && (
        <div className="absolute inset-0" onClick={onClose} />
      )}
    </div>
  );
}
