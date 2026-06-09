import { storage } from './store/storage';
import { renderNavbar } from './components/navbar';
import { renderSidebar } from './components/sidebar';

export function initApp() {
  const appElement = document.getElementById("app");
  if (!appElement) return;
  
  // Theme init
  const savedTheme = storage.get<string>("trp_theme");
  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark');
  } else if (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.classList.add('dark');
  }

  appElement.innerHTML = `
    <div id="shell" class="min-h-[100dvh] bg-bg-primary text-text-primary transition-colors duration-300 flex flex-col">
      <nav id="navbar" class="h-16 border-b border-border flex items-center px-6 justify-between bg-surface/80 backdrop-blur-md sticky top-0 z-50"></nav>
      <div class="flex flex-1 overflow-hidden">
        <aside id="sidebar" class="hidden lg:block w-64 border-r border-border p-4 bg-surface-alt/50 overflow-y-auto"></aside>
        <main id="main-content" class="flex-1 p-4 md:p-8 overflow-y-auto relative"></main>
      </div>
    </div>
    <div id="toast-container" class="fixed bottom-4 right-4 z-50 flex flex-col gap-2"></div>
  `;
  
  updateNavigation();

  // Handle theme toggle
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    if (target.closest('#theme-toggle')) {
      document.documentElement.classList.toggle('dark');
      const isDark = document.documentElement.classList.contains('dark');
      storage.set("trp_theme", isDark ? 'dark' : 'light');
      updateNavigation(); // Re-render navbar for icon change
    }

    if (target.closest('#logout-btn')) {
      storage.remove("trp_current_user", true);
      window.location.hash = "#home";
      updateNavigation();
    }
  });

  // Init router
  import("./router").then(({ initRouter }) => {
    initRouter();
  });
}

export function updateNavigation() {
  const isLoggedIn = !!storage.get("trp_current_user", true);
  
  const navbar = document.getElementById("navbar");
  if (navbar) navbar.innerHTML = renderNavbar(isLoggedIn);
  
  const sidebar = document.getElementById("sidebar");
  if (sidebar) {
    sidebar.innerHTML = isLoggedIn ? renderSidebar() : '';
    sidebar.style.display = isLoggedIn ? '' : 'none';
  }
}
