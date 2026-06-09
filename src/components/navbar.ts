export function renderNavbar(isLoggedIn: boolean) {
  const isDark = document.documentElement.classList.contains('dark');
  return `
    <div class="font-bold text-xl text-primary flex items-center gap-2">
      <a href="#home">Tourist Route Planner</a>
    </div>
    <div class="flex items-center gap-4">
      <button id="theme-toggle" class="p-2 rounded-full hover:bg-glass text-text-secondary hover:text-primary transition-colors">
        ${isDark ? '☀️' : '🌙'}
      </button>
      ${isLoggedIn ? `
        <a href="#profile" class="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary text-white flex items-center justify-center font-semibold text-sm">US</a>
        <button id="logout-btn" class="px-4 py-2 text-sm font-medium hover:text-danger transition-colors">Logout</button>
      ` : `
        <a href="#login" class="px-4 py-2 text-sm font-medium hover:text-primary transition-colors">Login</a>
        <a href="#register" class="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors shadow-sm">Register</a>
      `}
    </div>
  `;
}
