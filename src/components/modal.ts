export function createModal(id: string, title: string, content: string, footer: string = ''): string {
  return `
    <div id="${id}" class="fixed inset-0 z-50 hidden opacity-0 transition-opacity duration-300">
      <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" onclick="closeModal('${id}')"></div>
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-surface dark:bg-surface-alt border border-border rounded-xl shadow-2xl p-6 transition-transform duration-300 scale-95">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold">${title}</h3>
          <button onclick="closeModal('${id}')" class="text-text-secondary hover:text-text-primary text-xl">&times;</button>
        </div>
        <div class="max-h-[70vh] overflow-y-auto mb-4">
          ${content}
        </div>
        ${footer ? `<div class="flex justify-end gap-3 mt-6">${footer}</div>` : ''}
      </div>
    </div>
  `;
}

export function openModal(id: string) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('hidden');
    // small delay to allow display:block to apply before animating opacity
    setTimeout(() => {
      modal.classList.remove('opacity-0');
      modal.querySelector('.scale-95')?.classList.remove('scale-95');
      modal.querySelector('.scale-95')?.classList.add('scale-100');
    }, 10);
  }
}

export function closeModal(id: string) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('opacity-0');
    modal.querySelector('.scale-100')?.classList.remove('scale-100');
    modal.querySelector('.scale-100')?.classList.add('scale-95');
    setTimeout(() => {
      modal.classList.add('hidden');
    }, 300);
  }
}

// Add these to window so inline onclick works
(window as any).openModal = openModal;
(window as any).closeModal = closeModal;
