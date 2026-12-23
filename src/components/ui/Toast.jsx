import React from 'react';
import { X } from 'lucide-react';
import { useCampus } from '../../store/CampusStore';

export function Toast() {
  const { toast, closeToast } = useCampus();
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-24 z-[60] flex justify-center lg:bottom-8">
      {toast && (
        <div className="pointer-events-auto flex max-w-md items-center gap-2 rounded-2xl bg-ink py-1.5 pl-5 pr-2 text-[15px] text-cream shadow-lifted">
          <span>{toast.text}</span>
          {toast.undo && (
            <button type="button" className="h-11 rounded-xl px-3 font-semibold text-butter hover:underline" onClick={() => { toast.undo(); closeToast(); }}>
              Undo
            </button>
          )}
          <button type="button" aria-label="Close message" className="flex h-11 w-9 items-center justify-center" onClick={closeToast}>
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
