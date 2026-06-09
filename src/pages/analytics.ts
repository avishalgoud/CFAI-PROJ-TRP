import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

export async function renderAnalytics(): Promise<string> {
  return `
    <div class="max-w-6xl mx-auto animate-fade-in">
      <h2 class="text-3xl font-bold mb-6">Analytics Dashboard</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="glass-card p-6 border-l-4 border-l-primary">
          <h3 class="text-text-secondary text-sm font-medium mb-1">Total Routes</h3>
          <p class="text-3xl font-bold text-text-primary">12</p>
        </div>
        <div class="glass-card p-6 border-l-4 border-l-secondary">
          <h3 class="text-text-secondary text-sm font-medium mb-1">Destinations Explored</h3>
          <p class="text-3xl font-bold text-text-primary">24</p>
        </div>
        <div class="glass-card p-6 border-l-4 border-l-accent">
          <h3 class="text-text-secondary text-sm font-medium mb-1">Favorite Places</h3>
          <p class="text-3xl font-bold text-text-primary">8</p>
        </div>
        <div class="glass-card p-6 border-l-4 border-l-success">
          <h3 class="text-text-secondary text-sm font-medium mb-1">Total Budget Spent</h3>
          <p class="text-3xl font-bold text-text-primary">$4,250</p>
        </div>
      </div>
      
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div class="glass-card p-6">
          <h3 class="font-bold text-lg mb-4">Routes Planned (Last 6 Months)</h3>
          <canvas id="routes-chart"></canvas>
        </div>
        <div class="glass-card p-6">
          <h3 class="font-bold text-lg mb-4">Destinations by Category</h3>
          <div class="w-full max-w-[300px] mx-auto">
            <canvas id="category-chart"></canvas>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initCharts() {
  setTimeout(() => {
    const isDark = document.documentElement.classList.contains('dark');
    const textColor = isDark ? '#94a3b8' : '#64748b';
    const gridColor = isDark ? '#334155' : '#e2e8f0';

    const routesCtx = document.getElementById('routes-chart') as HTMLCanvasElement;
    if (routesCtx) {
      new Chart(routesCtx, {
        type: 'bar',
        data: {
          labels: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
          datasets: [{
            label: 'Routes',
            data: [2, 1, 4, 2, 0, 3],
            backgroundColor: '#6366f1',
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, ticks: { color: textColor }, grid: { color: gridColor } },
            x: { ticks: { color: textColor }, grid: { display: false } }
          }
        }
      });
    }

    const catCtx = document.getElementById('category-chart') as HTMLCanvasElement;
    if (catCtx) {
      new Chart(catCtx, {
        type: 'doughnut',
        data: {
          labels: ['Beaches', 'Mountains', 'Historical', 'Adventure', 'Temples'],
          datasets: [{
            data: [30, 20, 25, 15, 10],
            backgroundColor: ['#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#f97316'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          cutout: '70%',
          plugins: {
            legend: { position: 'bottom', labels: { color: textColor, padding: 20 } }
          }
        }
      });
    }
  }, 100);
}
