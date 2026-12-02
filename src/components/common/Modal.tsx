
import React, { useEffect } from 'react';
import { X } from 'lucide-react';

// Defines the props (inputs) accepted by the reusable Modal component.
interface ModalProps {
  isOpen: boolean;              // Controls whether the modal is visible.
  onClose: () => void;          // Function called when the modal needs to close.
  title: string;                // Heading displayed at the top of the modal.
  subtitle?: string;             // Optional subtitle.
  children: React.ReactNode;    // Dynamic content displayed inside the modal.
  maxWidth?: string;             // Optional width customization.
}

// Reusable Modal component that displays content in a popup overlay.
export function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-xl'
}: ModalProps) {

  // useEffect handles keyboard events and prevents background scrolling
  // whenever the modal is open.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Closes the modal when the user presses the Escape key.
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      // Prevents scrolling of the background page.
      document.body.style.overflow = 'hidden';

      // Registers the keyboard event listener.
      window.addEventListener('keydown', handleKeyDown);
    }

    // Cleanup function: restores scrolling and removes the event listener
    // when the modal closes or the component is unmounted.
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // If the modal is closed, nothing is rendered.
  if (!isOpen) return null;

  return (
    // Full-screen overlay with a semi-transparent background.
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">

      {/* Background overlay: clicking outside the modal closes it. */}
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Main modal container with configurable width and styling. */}
      <div
        className={`relative w-full ${maxWidth} bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden transform transition-all z-10`}
      >

        {/* Modal header containing the title, optional subtitle and close button. */}
        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-[#172338] tracking-tight">{title}</h3>
            {subtitle && <p className="text-xs text-[#718096] mt-0.5">{subtitle}</p>}
          </div>

          {/* Close button using the X icon from Lucide React. */}
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-[#172338] p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal body: renders dynamic content passed through children.
            Allows scrolling if the content exceeds the available height. */}
        <div className="px-6 py-5 max-h-[80vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
