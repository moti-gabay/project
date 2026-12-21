


export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      <aside className="flex flex-col justify-between bg-indigo-600 p-6 text-white lg:w-1/2 lg:p-12">
        <div className="flex items-center gap-2 font-bold">
          <span className="grid size-8 place-items-center rounded-lg bg-white text-indigo-600">✓</span>
          משימות
        </div>
        <div className="hidden lg:block">
          <h2 className="text-4xl font-bold leading-tight">כל מה שצריך לעשות,<br />במקום אחד</h2>
          <p className="mt-4 max-w-sm text-indigo-100">רשימת משימות אישית: מוסיפים, מסמנים שבוצע, ועורכים. רק אתם רואים את המשימות שלכם.</p>
        </div>
      </aside>
      <main className="flex flex-1 items-center justify-center bg-gray-50 p-6">
        <div className="w-full max-w-sm">
          {children}
        </div>
      </main>
    </div>
  )
}
