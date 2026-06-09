export async function renderChecklist(): Promise<string> {
  return `
    <div class="max-w-4xl mx-auto animate-fade-in">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-3xl font-bold">Travel Checklist</h2>
        <span class="text-sm font-medium px-3 py-1 bg-primary/10 text-primary rounded-full">0/15 Packed</span>
      </div>
      
      <div class="glass-card p-6 mb-8">
        <form class="flex gap-4">
          <input type="text" placeholder="Add custom item..." class="flex-1 p-3 bg-surface border border-border rounded-lg outline-none focus:ring-2 focus:ring-primary">
          <button type="submit" class="px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark">Add Item</button>
        </form>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Categories -->
        <div class="glass-card p-6">
          <h3 class="font-bold text-lg mb-4 flex justify-between items-center">
            <span>Documents</span>
            <span class="text-sm font-normal text-text-secondary">0/3</span>
          </h3>
          <ul class="space-y-3">
            <li class="flex items-center gap-3">
              <input type="checkbox" class="w-5 h-5 rounded border-border text-primary focus:ring-primary">
              <span class="text-text-primary">Passport / ID</span>
            </li>
            <li class="flex items-center gap-3">
              <input type="checkbox" class="w-5 h-5 rounded border-border text-primary focus:ring-primary">
              <span class="text-text-primary">Travel Insurance</span>
            </li>
            <li class="flex items-center gap-3">
              <input type="checkbox" class="w-5 h-5 rounded border-border text-primary focus:ring-primary">
              <span class="text-text-primary">Flight Tickets</span>
            </li>
          </ul>
        </div>
        
        <div class="glass-card p-6">
          <h3 class="font-bold text-lg mb-4 flex justify-between items-center">
            <span>Electronics</span>
            <span class="text-sm font-normal text-text-secondary">0/4</span>
          </h3>
          <ul class="space-y-3">
            <li class="flex items-center gap-3">
              <input type="checkbox" class="w-5 h-5 rounded border-border text-primary focus:ring-primary">
              <span class="text-text-primary">Phone Charger</span>
            </li>
            <li class="flex items-center gap-3">
              <input type="checkbox" class="w-5 h-5 rounded border-border text-primary focus:ring-primary">
              <span class="text-text-primary">Power Bank</span>
            </li>
            <li class="flex items-center gap-3">
              <input type="checkbox" class="w-5 h-5 rounded border-border text-primary focus:ring-primary">
              <span class="text-text-primary">Universal Adapter</span>
            </li>
            <li class="flex items-center gap-3">
              <input type="checkbox" class="w-5 h-5 rounded border-border text-primary focus:ring-primary">
              <span class="text-text-primary">Headphones</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  `;
}
