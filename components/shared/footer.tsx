export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white py-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="text-lg font-bold">
              Sarhad College
            </div>
            <span className="text-slate-400">Recruiter Management System</span>
          </div>
          
          <div className="text-sm text-slate-400 text-center">
            <p>&copy; {currentYear} Sarhad College. All rights reserved.</p>
          </div>

          <div className="text-sm font-medium text-slate-300">
            AK 0121
          </div>
        </div>

        <div className="border-t border-slate-700 mt-6 pt-4">
          <p className="text-xs text-slate-500 text-center">
            Sarhad College Recruiter Management System
          </p>
        </div>
      </div>
    </footer>
  );
}
