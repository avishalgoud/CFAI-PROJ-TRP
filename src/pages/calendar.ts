export async function renderCalendar(): Promise<string> {
  return `
    <div class="max-w-6xl mx-auto animate-fade-in">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-3xl font-bold">Travel Calendar</h2>
        <button class="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark font-medium transition-colors">
          Add Trip
        </button>
      </div>
      
      <div class="flex flex-col lg:flex-row gap-8">
        <div class="flex-1 glass-card p-6">
          <div class="flex justify-between items-center mb-6">
            <button class="p-2 hover:bg-surface-alt rounded-lg text-text-secondary hover:text-text-primary">←</button>
            <h3 class="text-xl font-bold">October 2024</h3>
            <button class="p-2 hover:bg-surface-alt rounded-lg text-text-secondary hover:text-text-primary">→</button>
          </div>
          
          <div class="grid grid-cols-7 gap-px bg-border mb-px">
            ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => `
              <div class="bg-surface py-2 text-center text-sm font-medium text-text-secondary">${day}</div>
            `).join('')}
          </div>
          
          <div class="grid grid-cols-7 gap-px bg-border">
            ${Array.from({length: 35}).map((_, i) => {
              const day = i - 2 > 0 && i - 2 <= 31 ? i - 2 : '';
              const isToday = day === 15;
              const hasTrip = day >= 18 && day <= 22;
              return `
                <div class="bg-surface min-h-[100px] p-2 ${!day ? 'bg-surface-alt/50' : ''}">
                  <span class="inline-flex w-6 h-6 items-center justify-center rounded-full text-sm ${isToday ? 'bg-primary text-white font-bold' : ''}">${day}</span>
                  ${hasTrip ? `<div class="mt-1 p-1 text-xs bg-accent/20 text-accent rounded truncate">Paris Trip</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
        
        <div class="w-full lg:w-80">
          <h3 class="font-bold text-lg mb-4">Upcoming Trips</h3>
          <div class="space-y-4">
            <div class="glass-card p-4 border-l-4 border-l-accent">
              <h4 class="font-bold">Paris Getaway</h4>
              <p class="text-sm text-text-secondary mb-2">Oct 18 - Oct 22</p>
              <span class="text-xs px-2 py-1 bg-surface-alt rounded">5 days</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
