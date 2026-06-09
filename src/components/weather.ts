export async function renderWeatherWidget(): Promise<string> {
  // Using a fallback for demo purposes. Real app would use fetch
  const weatherIcons: Record<string, string> = {
    Clear: '☀️',
    Clouds: '⛅',
    Rain: '🌧',
    Snow: '❄️',
    Drizzle: '🌦',
    Thunderstorm: '⛈'
  };
  
  return `
    <div class="glass-card p-6 relative overflow-hidden group">
       <h3 class="text-xl font-semibold mb-4 z-10 relative">Weather</h3>
       <div id="weather-content" class="bg-surface rounded-lg p-4 text-center border border-border z-10 relative">
          <div class="text-4xl mb-2">${weatherIcons['Clear']}</div>
          <div class="text-lg font-bold">22°C</div>
          <div class="text-sm text-text-secondary">Sunny in London</div>
       </div>
       <div class="mt-4 z-10 relative">
          <input type="text" id="weather-city" placeholder="Change city..." class="w-full p-2 text-sm bg-surface border border-border rounded-md outline-none focus:border-primary">
       </div>
    </div>
  `;
}

export function initWeather() {
  const input = document.getElementById('weather-city') as HTMLInputElement;
  if (input) {
    input.addEventListener('change', async (e) => {
      const city = (e.target as HTMLInputElement).value;
      if (!city) return;
      
      const content = document.getElementById('weather-content');
      if (content) {
        content.innerHTML = '<div class="animate-pulse h-20 bg-surface-alt rounded"></div>';
        
        // Mock API call
        setTimeout(() => {
          content.innerHTML = `
            <div class="text-4xl mb-2">⛅</div>
            <div class="text-lg font-bold">${Math.floor(Math.random() * 15 + 10)}°C</div>
            <div class="text-sm text-text-secondary">Partly cloudy in ${city}</div>
          `;
        }, 800);
      }
    });
  }
}
