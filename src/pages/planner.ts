export async function renderPlanner(): Promise<string> {
  return `
    <div class="max-w-5xl mx-auto animate-fade-in">
      <h2 class="text-3xl font-bold mb-6">Route Planner</h2>
      
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-1">
          <div class="glass-card p-6 sticky top-20">
            <h3 class="font-semibold text-lg mb-4">Plan Your Route</h3>
            
            <form id="planner-form" class="space-y-4">
              <div>
                <label class="block text-sm font-medium mb-1">Origin</label>
                <input type="text" required class="w-full p-2 bg-surface border border-border rounded-md focus:ring-2 focus:ring-primary outline-none" placeholder="Enter starting point">
              </div>
              
              <div id="stops-container" class="space-y-2">
                <!-- Stops added dynamically -->
              </div>
              
              <button type="button" id="add-stop-btn" class="text-sm text-primary font-medium hover:underline flex items-center gap-1">
                + Add Stop
              </button>
              
              <div>
                <label class="block text-sm font-medium mb-1 mt-4">Destination</label>
                <input type="text" required class="w-full p-2 bg-surface border border-border rounded-md focus:ring-2 focus:ring-primary outline-none" placeholder="Enter destination">
              </div>
              
              <div>
                <label class="block text-sm font-medium mb-1 mt-4">Transport Mode</label>
                <select class="w-full p-2 bg-surface border border-border rounded-md outline-none">
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="cycling">Cycling</option>
                  <option value="transit">Public Transport</option>
                </select>
              </div>
              
              <button type="submit" class="w-full py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark mt-6 transition-colors">
                Calculate Route
              </button>
            </form>
          </div>
        </div>
        
        <div class="lg:col-span-2">
          <div class="glass-card p-6 h-full min-h-[400px] flex items-center justify-center text-text-secondary bg-surface-alt/30">
            <div class="text-center">
              <div class="text-4xl mb-4">🗺️</div>
              <p>Enter an origin and destination to see your route</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
