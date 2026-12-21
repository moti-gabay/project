
import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Tasks",
  description: "Our tasks app, on top of our Express server"
}

export default function RootLayout({ children }: LayoutProps<"/">) {

  return (
    <html
      lang="he"
      dir="rtl"
      className={` h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900">
        <Toaster
          position="bottom-right"
          theme="dark"
          richColors
          toastOptions={{
            classNames: {
              toast: "rounded-xl border border-zinc-800 shadow-lg",
              title: "font-semibold text-sm",
              description: "text-xs text-zinc-400",
              actionButton: "bg-blue-600 text-white text-xs px-3 py-1.5 rounded-md",
              cancelButton: "text-zinc-400 hover:text-zinc-200 text-xs",
            },
          }} />
        {children}
      </body>
    </html>
  );
}
