export function renderSidebar() {
  const links = [
    { href: '#dashboard', label: 'Dashboard', icon: '📊' },
    { href: '#planner', label: 'Route Planner', icon: '🗺️' },
    { href: '#destinations', label: 'Destinations', icon: '📍' },
    { href: '#favorites', label: 'Favorites', icon: '❤️' },
    { href: '#budget', label: 'Budget Planner', icon: '💰' },
    { href: '#checklist', label: 'Checklist', icon: '✅' },
    { href: '#journal', label: 'Travel Journal', icon: '📓' },
    { href: '#calendar', label: 'Calendar', icon: '📅' },
    { href: '#analytics', label: 'Analytics', icon: '📈' }
  ];

  return `
    <ul class="space-y-1 mt-4">
      ${links.map(link => `
        <li>
          <a href="${link.href}" class="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-glass hover:text-primary text-text-secondary transition-colors ${window.location.hash === link.href ? 'bg-glass text-primary font-medium' : ''}">
            <span>${link.icon}</span>
            <span>${link.label}</span>
          </a>
        </li>
      `).join('')}
    </ul>
  `;
}
