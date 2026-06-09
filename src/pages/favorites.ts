export async function renderFavorites(): Promise<string> {
  return `
    <div class="max-w-6xl mx-auto animate-fade-in">
      <h2 class="text-3xl font-bold mb-6">Favorites</h2>
      
      <div class="border-b border-border mb-6">
        <nav class="flex gap-6">
          <button class="pb-3 border-b-2 border-primary text-primary font-medium">Destinations</button>
          <button class="pb-3 border-b-2 border-transparent text-text-secondary hover:text-text-primary">Routes</button>
        </nav>
      </div>
      
      <div class="glass-card p-12 text-center text-text-secondary">
        <div class="text-4xl mb-4">🤍</div>
        <h3 class="text-xl font-medium mb-2 text-text-primary">No favorites yet</h3>
        <p>Start exploring destinations and planning routes to save them here.</p>
        <div class="mt-6 flex justify-center gap-4">
          <a href="#destinations" class="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark font-medium transition-colors">Explore Destinations</a>
          <a href="#planner" class="px-6 py-2 bg-surface border border-border text-text-primary rounded-lg hover:bg-surface-alt font-medium transition-colors">Plan Route</a>
        </div>
      </div>
    </div>
  `;
}
