import { storage } from '../store/storage';
import { showToast } from '../components/toast';

export async function renderRegister(): Promise<string> {
  return `
    <div class="max-w-md mx-auto mt-12 p-8 glass-card animate-fade-in">
      <h2 class="text-2xl font-bold mb-2">Create Account</h2>
      <p class="text-text-secondary mb-6">Join us to start planning your perfect journey.</p>
      <form id="register-form">
        <div class="mb-4">
          <label class="block text-sm font-medium mb-1">Full Name</label>
          <input type="text" id="reg-name" required class="w-full p-3 border border-border rounded-lg bg-surface focus:ring-2 focus:ring-primary outline-none transition-shadow" placeholder="Jane Doe" />
        </div>
        <div class="mb-4">
          <label class="block text-sm font-medium mb-1">Email</label>
          <input type="email" id="reg-email" required class="w-full p-3 border border-border rounded-lg bg-surface focus:ring-2 focus:ring-primary outline-none transition-shadow" placeholder="you@example.com" />
        </div>
        <div class="mb-4">
          <label class="block text-sm font-medium mb-1">Phone</label>
          <input type="tel" id="reg-phone" required class="w-full p-3 border border-border rounded-lg bg-surface focus:ring-2 focus:ring-primary outline-none transition-shadow" placeholder="+1 (555) 000-0000" />
        </div>
        <div class="mb-4">
          <label class="block text-sm font-medium mb-1">Password</label>
          <input type="password" id="reg-password" required class="w-full p-3 border border-border rounded-lg bg-surface focus:ring-2 focus:ring-primary outline-none transition-shadow" placeholder="••••••••" />
          <div class="mt-2 h-1 w-full bg-surface-alt rounded-full overflow-hidden">
            <div id="pwd-strength" class="h-full bg-danger w-0 transition-all duration-300"></div>
          </div>
          <p id="pwd-strength-text" class="text-xs mt-1 text-text-secondary">Password strength</p>
        </div>
        <div class="mb-6">
          <label class="block text-sm font-medium mb-1">Confirm Password</label>
          <input type="password" id="reg-confirm" required class="w-full p-3 border border-border rounded-lg bg-surface focus:ring-2 focus:ring-primary outline-none transition-shadow" placeholder="••••••••" />
        </div>
        <button type="submit" class="w-full py-3 bg-primary text-white rounded-lg hover:bg-primary-dark font-medium transition-colors">Register</button>
        <div class="mt-4 text-center text-sm text-text-secondary">
          Already have an account? <a href="#login" class="text-primary hover:underline">Log in</a>
        </div>
      </form>
    </div>
  `;
}

export function setupRegisterEvents() {
  const pwdInput = document.getElementById('reg-password') as HTMLInputElement;
  const strengthBar = document.getElementById('pwd-strength');
  const strengthText = document.getElementById('pwd-strength-text');
  
  if (pwdInput && strengthBar && strengthText) {
    pwdInput.addEventListener('input', (e) => {
      const val = (e.target as HTMLInputElement).value;
      let strength = 0;
      if (val.length > 5) strength += 25;
      if (val.length > 8) strength += 25;
      if (/[A-Z]/.test(val)) strength += 25;
      if (/[0-9]/.test(val)) strength += 25;
      
      strengthBar.style.width = `${strength}%`;
      
      if (strength <= 25) {
        strengthBar.className = 'h-full w-1/4 transition-all duration-300 bg-danger';
        strengthText.textContent = 'Weak';
        strengthText.className = 'text-xs mt-1 text-danger';
      } else if (strength <= 50) {
        strengthBar.className = 'h-full w-2/4 transition-all duration-300 bg-warning';
        strengthText.textContent = 'Fair';
        strengthText.className = 'text-xs mt-1 text-warning';
      } else if (strength <= 75) {
        strengthBar.className = 'h-full w-3/4 transition-all duration-300 bg-info';
        strengthText.textContent = 'Good';
        strengthText.className = 'text-xs mt-1 text-info';
      } else {
        strengthBar.className = 'h-full w-full transition-all duration-300 bg-success';
        strengthText.textContent = 'Strong';
        strengthText.className = 'text-xs mt-1 text-success';
      }
    });
  }

  const form = document.getElementById('register-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const pwd = (document.getElementById('reg-password') as HTMLInputElement).value;
      const confirm = (document.getElementById('reg-confirm') as HTMLInputElement).value;
      const email = (document.getElementById('reg-email') as HTMLInputElement).value;
      const name = (document.getElementById('reg-name') as HTMLInputElement).value;
      
      if (pwd !== confirm) {
        showToast('Passwords do not match', 'error');
        return;
      }
      
      const users = storage.get<any[]>('trp_users') || [];
      if (users.find(u => u.email === email)) {
        showToast('Email already in use', 'error');
        return;
      }
      
      users.push({ email, name, password: pwd });
      storage.set('trp_users', users);
      showToast('Account created successfully!', 'success');
      
      setTimeout(() => {
        window.location.hash = '#login';
      }, 1500);
    });
  }
}
