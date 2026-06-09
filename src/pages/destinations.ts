import { storage } from '../store/storage';
import { showToast } from '../components/toast';

export async function renderDestinations(): Promise<string> {
  // Fetch data
  const response = await fetch('/src/data/destinations.json');
  const destinations = await response.json();
  
  // Create UI
  return `
    <div class="max-w-6xl mx-auto animate-fade-in">
      <h2 class="text-3xl font-bold mb-6">Destinations</h2>
      
      <div class="flex flex-col md:flex-row gap-4 mb-8">
        <input type="search" placeholder="Search destinations..." class="flex-1 p-3 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary outline-none">
        <select class="p-3 bg-surface border border-border rounded-lg outline-none">
          <option value="all">All Categories</option>
          <option value="Beaches">Beaches</option>
          <option value="Mountains">Mountains</option>
          <option value="Historical">Historical</option>
          <option value="Temples">Temples</option>
          <option value="Adventure">Adventure</option>
        </select>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${destinations.map((d: any) => `
          <div class="glass-card overflow-hidden group">
            <div class="h-48 w-full bg-gradient-${d.category.toLowerCase()}"></div>
            <div class="p-5">
              <div class="flex justify-between items-start mb-2">
                <div>
                  <h3 class="font-bold text-lg">${d.name}</h3>
                  <p class="text-sm text-text-secondary">${d.country}</p>
                </div>
                <button class="text-text-secondary hover:text-danger favorite-btn" data-id="${d.id}">🤍</button>
              </div>
              <div class="flex items-center gap-2 mb-3">
                <span class="px-2 py-1 bg-surface-alt rounded text-xs font-medium">${d.category}</span>
                <span class="text-sm font-medium text-accent">★ ${d.rating}</span>
              </div>
              <p class="text-sm text-text-secondary mb-4 line-clamp-2">${d.description}</p>
              <button class="w-full py-2 bg-surface border border-border rounded-lg hover:bg-surface-alt font-medium text-sm transition-colors">View Details</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
