import { X } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "./Button";

type ModalProps = {
  title: string;
  children: ReactNode;
  open: boolean;
  onClose: () => void;
};

export function Modal({ title, children, open, onClose }: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="animate-enter w-full max-w-xl rounded-lg bg-white shadow-soft dark:bg-slate-950">
        <div className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-slate-800">
          <h2 className="text-base font-semibold">{title}</h2>
          <Button variant="ghost" onClick={onClose} aria-label="Close modal" className="h-9 w-9 px-0">
            <X size={18} />
          </Button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

