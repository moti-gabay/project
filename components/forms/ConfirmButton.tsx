"use client";

import { useRef, type ReactNode } from "react";

type Props = {
    children: ReactNode;          // the button text, e.g. "Delete"
    title: string;                // "Delete this task?"
    message: string;              // what exactly will happen
    confirmLabel?: string;
    onConfirm: () => void;
    disabled?: boolean;
    className?: string;
};

// A button that asks first. Uses the browser's own <dialog>:
// showModal() blocks the page, Esc closes it, and focus stays inside. No library needed.
export default function ConfirmButton({ children, title, message, confirmLabel = "Delete", onConfirm, disabled, className }: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    function open() {
        const dialog = dialogRef.current;
        if (!dialog) return;
        // Start clean, so onClose reads only THIS time's answer
        // (Chrome resets it on Esc anyway; one line saves us from depending on that)
        dialog.returnValue = "";
        dialog.showModal();
    }

    return (
        <>
            <button type="button" onClick={open} disabled={disabled} className={className}>
                {children}
            </button>

            {/* closes with the value of the button that was clicked; Esc closes with "" */}
            <dialog
                ref={dialogRef}
                onClose={(e) => { if (e.currentTarget.returnValue === "confirm") onConfirm(); }}
                className="m-auto w-full max-w-sm rounded-xl p-6 shadow-xl backdrop:bg-black/40"
            >
                <form method="dialog" className="space-y-4">
                    <h2 className="text-lg font-semibold">{title}</h2>
                    <p className="text-gray-600">{message}</p>
                    <div className="flex justify-end gap-2">
                        {/* autoFocus on the safe choice: Enter does not delete by accident */}
                        <button value="cancel" autoFocus className="rounded-lg border px-4 py-2">Cancel</button>
                        <button value="confirm" className="rounded-lg bg-red-600 px-4 py-2 text-white">{confirmLabel}</button>
                    </div>
                </form>
            </dialog>
        </>
    );
}
