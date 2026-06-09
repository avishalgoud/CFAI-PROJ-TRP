export function renderSearch() {
  return `
    <div class="relative w-full max-w-md hidden md:block">
      <input type="search" id="global-search" placeholder="Search routes, destinations..." class="w-full p-2 pl-10 bg-surface-alt border border-border rounded-full focus:ring-2 focus:ring-primary outline-none transition-all duration-300">
      <span class="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">🔍</span>
      
      <div id="search-results" class="absolute top-full left-0 w-full mt-2 bg-surface border border-border rounded-xl shadow-xl hidden z-50 max-h-[400px] overflow-y-auto">
        <!-- Results injected here -->
      </div>
    </div>
  `;
}

export function initSearch() {
  const input = document.getElementById('global-search') as HTMLInputElement;
  const results = document.getElementById('search-results');
  
  if (input && results) {
    input.addEventListener('input', (e) => {
      const query = (e.target as HTMLInputElement).value.toLowerCase();
      if (query.length < 2) {
        results.classList.add('hidden');
        return;
      }
      
      // Mock search logic
      results.classList.remove('hidden');
      results.innerHTML = `
        <div class="p-4">
          <div class="text-xs font-bold text-text-secondary uppercase mb-2">Destinations</div>
          <a href="#destinations" class="block p-2 hover:bg-surface-alt rounded">Santorini (Beaches)</a>
          <a href="#destinations" class="block p-2 hover:bg-surface-alt rounded">Mount Fuji (Mountains)</a>
          
          <div class="text-xs font-bold text-text-secondary uppercase mb-2 mt-4">Routes</div>
          <a href="#planner" class="block p-2 hover:bg-surface-alt rounded">Europe Summer Tour</a>
        </div>
      `;
    });
    
    // Close on click outside
    document.addEventListener('click', (e) => {
      if (!input.contains(e.target as Node) && !results.contains(e.target as Node)) {
        results.classList.add('hidden');
      }
    });
  }
}
