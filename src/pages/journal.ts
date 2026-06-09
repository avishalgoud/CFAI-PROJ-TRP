export async function renderJournal(): Promise<string> {
  return `
    <div class="max-w-5xl mx-auto animate-fade-in">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-3xl font-bold">Travel Journal</h2>
        <button class="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark font-medium transition-colors flex items-center gap-2">
          <span>+</span> New Entry
        </button>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Empty state placeholder -->
        <div class="col-span-full glass-card p-12 text-center text-text-secondary">
          <div class="text-4xl mb-4">📓</div>
          <h3 class="text-xl font-medium mb-2 text-text-primary">Your journal is empty</h3>
          <p>Document your travels, save memories, and attach photos to your trips.</p>
          <button class="mt-6 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark font-medium transition-colors">
            Write First Entry
          </button>
        </div>
      </div>
    </div>
  `;
}
