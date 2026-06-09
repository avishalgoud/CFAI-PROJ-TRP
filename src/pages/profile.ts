export async function renderProfile(): Promise<string> {
  return `
    <div class="max-w-4xl mx-auto animate-fade-in">
      <h2 class="text-3xl font-bold mb-6">Profile Settings</h2>
      
      <div class="glass-card p-8 mb-8">
        <div class="flex flex-col md:flex-row gap-8 items-start">
          <div class="flex flex-col items-center gap-4">
            <div class="w-32 h-32 rounded-full bg-gradient-to-tr from-primary to-secondary text-white flex items-center justify-center font-bold text-4xl shadow-lg">
              US
            </div>
            <button class="text-sm text-primary font-medium hover:underline">Change Photo</button>
          </div>
          
          <div class="flex-1 w-full space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium mb-1">Full Name</label>
                <input type="text" value="Test User" class="w-full p-2 bg-surface border border-border rounded-md focus:ring-2 focus:ring-primary outline-none">
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">Email</label>
                <input type="email" value="user@example.com" disabled class="w-full p-2 bg-surface-alt border border-border rounded-md text-text-secondary">
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">Phone</label>
                <input type="tel" class="w-full p-2 bg-surface border border-border rounded-md focus:ring-2 focus:ring-primary outline-none">
              </div>
            </div>
            
            <hr class="border-border my-6">
            
            <h3 class="font-bold text-lg mb-4">Travel Preferences</h3>
            <div>
              <label class="block text-sm font-medium mb-2">Preferred Transport</label>
              <div class="flex flex-wrap gap-2">
                <label class="flex items-center gap-2 p-2 border border-border rounded-lg cursor-pointer hover:bg-surface-alt">
                  <input type="checkbox" checked class="text-primary focus:ring-primary"> Driving
                </label>
                <label class="flex items-center gap-2 p-2 border border-border rounded-lg cursor-pointer hover:bg-surface-alt">
                  <input type="checkbox" checked class="text-primary focus:ring-primary"> Flight
                </label>
                <label class="flex items-center gap-2 p-2 border border-border rounded-lg cursor-pointer hover:bg-surface-alt">
                  <input type="checkbox" class="text-primary focus:ring-primary"> Train
                </label>
              </div>
            </div>
            
            <div class="mt-6 flex justify-end">
              <button class="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark font-medium transition-colors">Save Changes</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
