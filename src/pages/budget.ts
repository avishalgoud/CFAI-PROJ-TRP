export async function renderBudget(): Promise<string> {
  return `
    <div class="max-w-4xl mx-auto animate-fade-in">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-3xl font-bold">Budget Planner</h2>
        <button class="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark font-medium transition-colors">Save Budget</button>
      </div>

      <div class="glass-card p-8 mb-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="md:col-span-1 border-r border-border pr-8">
            <label class="block text-sm font-medium mb-2 text-text-secondary">Total Budget</label>
            <div class="relative">
              <span class="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-text-secondary">$</span>
              <input type="number" value="5000" class="w-full pl-8 p-3 text-2xl font-bold bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary outline-none" />
            </div>
            
            <div class="mt-8 space-y-4">
              <div>
                <div class="flex justify-between text-sm mb-1">
                  <span class="text-text-secondary">Spent</span>
                  <span class="font-bold">$0</span>
                </div>
                <div class="flex justify-between text-sm mb-1">
                  <span class="text-text-secondary">Remaining</span>
                  <span class="font-bold text-success">$5,000</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="md:col-span-2">
            <h3 class="font-semibold text-lg mb-4">Expenses</h3>
            <div class="space-y-4">
              <!-- Transport -->
              <div class="flex items-center gap-4">
                <div class="w-8 h-8 rounded bg-primary/20 flex items-center justify-center text-primary">✈️</div>
                <div class="flex-1">
                  <label class="text-sm font-medium">Transport</label>
                  <div class="h-2 bg-surface-alt rounded-full overflow-hidden mt-1">
                    <div class="h-full bg-primary w-[0%]"></div>
                  </div>
                </div>
                <div class="w-24 relative">
                  <span class="absolute left-2 top-1/2 -translate-y-1/2 text-sm text-text-secondary">$</span>
                  <input type="number" placeholder="0" class="w-full pl-6 p-1 bg-surface border border-border rounded text-right outline-none">
                </div>
              </div>
              
              <!-- Accommodation -->
              <div class="flex items-center gap-4">
                <div class="w-8 h-8 rounded bg-secondary/20 flex items-center justify-center text-secondary">🏨</div>
                <div class="flex-1">
                  <label class="text-sm font-medium">Accommodation</label>
                  <div class="h-2 bg-surface-alt rounded-full overflow-hidden mt-1">
                    <div class="h-full bg-secondary w-[0%]"></div>
                  </div>
                </div>
                <div class="w-24 relative">
                  <span class="absolute left-2 top-1/2 -translate-y-1/2 text-sm text-text-secondary">$</span>
                  <input type="number" placeholder="0" class="w-full pl-6 p-1 bg-surface border border-border rounded text-right outline-none">
                </div>
              </div>

              <!-- Food -->
              <div class="flex items-center gap-4">
                <div class="w-8 h-8 rounded bg-accent/20 flex items-center justify-center text-accent">🍔</div>
                <div class="flex-1">
                  <label class="text-sm font-medium">Food & Dining</label>
                  <div class="h-2 bg-surface-alt rounded-full overflow-hidden mt-1">
                    <div class="h-full bg-accent w-[0%]"></div>
                  </div>
                </div>
                <div class="w-24 relative">
                  <span class="absolute left-2 top-1/2 -translate-y-1/2 text-sm text-text-secondary">$</span>
                  <input type="number" placeholder="0" class="w-full pl-6 p-1 bg-surface border border-border rounded text-right outline-none">
                </div>
              </div>

              <!-- Activities -->
              <div class="flex items-center gap-4">
                <div class="w-8 h-8 rounded bg-success/20 flex items-center justify-center text-success">🎫</div>
                <div class="flex-1">
                  <label class="text-sm font-medium">Activities</label>
                  <div class="h-2 bg-surface-alt rounded-full overflow-hidden mt-1">
                    <div class="h-full bg-success w-[0%]"></div>
                  </div>
                </div>
                <div class="w-24 relative">
                  <span class="absolute left-2 top-1/2 -translate-y-1/2 text-sm text-text-secondary">$</span>
                  <input type="number" placeholder="0" class="w-full pl-6 p-1 bg-surface border border-border rounded text-right outline-none">
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
