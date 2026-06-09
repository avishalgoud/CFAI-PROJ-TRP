import { renderRegister, setupRegisterEvents } from './pages/register';
import { renderChecklist } from './pages/checklist';
import { renderFavorites } from './pages/favorites';
import { renderJournal } from './pages/journal';
import { renderCalendar } from './pages/calendar';
import { renderProfile } from './pages/profile';
import { renderAnalytics, initCharts } from './pages/analytics';
import { renderDestinations } from './pages/destinations';
import { renderPlanner } from './pages/planner';
import { renderBudget } from './pages/budget';
import { storage } from './store/storage';
import { updateNavigation } from './app';

const routes: Record<string, () => Promise<string>> = {
  '#home': async () => {
    return `
      <div class="max-w-5xl mx-auto py-12 md:py-24 text-center animate-fade-in">
        <h1 class="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-success bg-clip-text text-transparent leading-tight">
          Discover Your Perfect Journey
        </h1>
        <p class="text-xl text-text-secondary mb-10 max-w-2xl mx-auto">
          Plan, track, and organize your next adventure with our premium tools. Designed for travelers who demand perfection.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#register" class="px-8 py-4 bg-primary text-white rounded-xl font-medium text-lg hover:bg-primary-dark shadow-lg shadow-primary/20 transition-all hover:-translate-y-1">Start Planning</a>
          <a href="#login" class="px-8 py-4 bg-surface border border-border text-text-primary rounded-xl font-medium text-lg hover:bg-surface-alt transition-all">Explore Routes</a>
        </div>
        
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-12 border-t border-border">
          <div>
            <div class="text-4xl font-bold text-primary mb-2">10,000+</div>
            <div class="text-sm text-text-secondary uppercase tracking-wider">Routes Planned</div>
          </div>
          <div>
            <div class="text-4xl font-bold text-secondary mb-2">500+</div>
            <div class="text-sm text-text-secondary uppercase tracking-wider">Destinations</div>
          </div>
          <div>
            <div class="text-4xl font-bold text-accent mb-2">50,000+</div>
            <div class="text-sm text-text-secondary uppercase tracking-wider">Travelers</div>
          </div>
          <div>
            <div class="text-4xl font-bold text-success mb-2">4.9★</div>
            <div class="text-sm text-text-secondary uppercase tracking-wider">Rating</div>
          </div>
        </div>
      </div>
    `;
  },
  '#login': async () => {
    return `
      <div class="max-w-md mx-auto mt-12 p-8 glass-card animate-fade-in">
        <h2 class="text-2xl font-bold mb-2">Welcome Back</h2>
        <p class="text-text-secondary mb-6">Sign in to continue planning your journey.</p>
        <form id="login-form">
          <div class="mb-4">
            <label class="block text-sm font-medium mb-1">Email</label>
            <input type="email" required class="w-full p-3 border border-border rounded-lg bg-surface focus:ring-2 focus:ring-primary outline-none transition-shadow" placeholder="you@example.com" />
          </div>
          <div class="mb-6">
            <label class="block text-sm font-medium mb-1">Password</label>
            <input type="password" required class="w-full p-3 border border-border rounded-lg bg-surface focus:ring-2 focus:ring-primary outline-none transition-shadow" placeholder="••••••••" />
          </div>
          <button type="submit" class="w-full py-3 bg-primary text-white rounded-lg hover:bg-primary-dark font-medium transition-colors">Sign In</button>
          <div class="mt-4 text-center text-sm text-text-secondary">
            Don't have an account? <a href="#register" class="text-primary hover:underline">Register</a>
          </div>
        </form>
      </div>
    `;
  },
  '#dashboard': async () => {
    return `
      <div class="max-w-6xl mx-auto animate-fade-in">
        <h2 class="text-3xl font-bold mb-6">Dashboard</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div class="glass-card p-6">
            <h3 class="text-text-secondary text-sm font-medium mb-2">Routes Planned</h3>
            <p class="text-3xl font-bold text-primary">0</p>
          </div>
          <div class="glass-card p-6">
            <h3 class="text-text-secondary text-sm font-medium mb-2">Destinations</h3>
            <p class="text-3xl font-bold text-secondary">0</p>
          </div>
          <div class="glass-card p-6">
            <h3 class="text-text-secondary text-sm font-medium mb-2">Favorites Saved</h3>
            <p class="text-3xl font-bold text-accent">0</p>
          </div>
          <div class="glass-card p-6">
            <h3 class="text-text-secondary text-sm font-medium mb-2">Days until next trip</h3>
            <p class="text-3xl font-bold text-success">--</p>
          </div>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div class="lg:col-span-2 glass-card p-6">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-xl font-semibold">Recent Routes</h3>
              <a href="#planner" class="text-sm text-primary hover:underline">Plan New</a>
            </div>
            <div class="text-center py-8 text-text-secondary">
              No routes planned yet.
            </div>
          </div>
          <div class="glass-card p-6">
             <h3 class="text-xl font-semibold mb-4">Weather</h3>
             <div class="bg-surface rounded-lg p-4 text-center border border-border">
                <div class="text-4xl mb-2">☀️</div>
                <div class="text-lg font-bold">22°C</div>
                <div class="text-sm text-text-secondary">Sunny in London</div>
             </div>
          </div>
        </div>
      </div>
    `;
  },
  '#register': renderRegister,
  '#destinations': renderDestinations,
  '#planner': renderPlanner,
  '#budget': renderBudget,
  '#checklist': renderChecklist,
  '#favorites': renderFavorites,
  '#journal': renderJournal,
  '#calendar': renderCalendar,
  '#profile': renderProfile,
  '#analytics': renderAnalytics,
};

export function initRouter() {
  const mainContent = document.getElementById("main-content");
  
  const navigate = async () => {
    if (!mainContent) return;
    
    let hash = window.location.hash || "#home";
    
    // Auth guard
    const isLoggedIn = !!storage.get("trp_current_user", true);
    const publicRoutes = ['#home', '#login', '#register'];
    
    if (!isLoggedIn && !publicRoutes.includes(hash)) {
      window.location.hash = "#login";
      return;
    }
    
    if (isLoggedIn && (hash === '#login' || hash === '#register' || hash === '#home')) {
       window.location.hash = "#dashboard";
       return;
    }

    updateNavigation();
    
    // Render
    const renderFn = routes[hash] || (async () => `<div class="text-center py-20 animate-fade-in"><h2 class="text-2xl font-bold mb-4">Under Construction</h2><p>Page ${hash} is not built yet.</p></div>`);
    
    mainContent.innerHTML = '<div class="flex justify-center py-20"><div class="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>';
    
    setTimeout(async () => {
      mainContent.innerHTML = await renderFn();
      attachEventHandlers(hash);
    }, 150); // slight delay for loading effect
  };

  window.addEventListener("hashchange", navigate);
  navigate();
}

function attachEventHandlers(hash: string) {
  if (hash === '#login') {
    const form = document.getElementById('login-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        storage.set("trp_current_user", { email: 'user@example.com', name: 'Traveler' }, true);
        window.location.hash = '#dashboard';
      });
    }
  } else if (hash === '#register') {
    setupRegisterEvents();
  } else if (hash === '#analytics') {
    initCharts();
  }
}
