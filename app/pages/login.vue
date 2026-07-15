<script setup>
const router = useRouter();
const formData = ref({ email: '', password: '' });
const loading = ref(false);
const message = ref({ type: '', text: '' });

// ግሎባል ስቴቱን ጥራው
const user = useState('user'); 

const handleLogin = async () => {
  loading.value = true;
  message.value = { type: '', text: '' };

  try {
    const response = await $fetch('/api/users/login', {
      method: 'POST',
      body: formData.value
    });

    if (import.meta.client) {
      // ባክኤንድ የላከውን ዳታ በሙሉ በብሮውዘሩ ውስጥ እናስቀምጣለን
      localStorage.setItem('token', response.token);
      localStorage.setItem('fullName', response.fullName);
      localStorage.setItem('role', response.role); // Prisma ውስጥ ያለው 'admin' እዚህ ይመጣል
      localStorage.setItem('userId', response.userId);
    }

    // ናቭባሩ ወዲያውኑ እንዲቀየር ስቴቱን እናድሳለን
    user.value = { 
      fullName: response.fullName, 
      role: response.role 
    }; 

    message.value = { type: 'success', text: 'Login Successful!' };

    // ሚናውን አይቶ ወደሚገባው ገጽ መላክ (admin ከሆነ ወደ /admin)
    const isAdmin = response.role?.toString().toLowerCase().trim() === 'admin';
    const targetPath = isAdmin ? '/admin' : '/dashboard';
    
    setTimeout(() => router.push(targetPath), 1000);

  } catch (error) {
    message.value = { 
      type: 'error', 
      text: error.data?.statusMessage || 'Login failed' 
    };
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-[#fcfcfc] p-6">
    <div class="max-w-md w-full bg-white p-10 border border-slate-100 rounded-[35px] shadow-2xl">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-black uppercase text-slate-900">Account <span class="text-emerald-600">Login</span></h1>
      </div>

      <div v-if="message.text" :class="['p-4 mb-6 rounded-2xl text-center text-xs font-black uppercase border', message.type === 'success' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200']">
        {{ message.text }}
      </div>

      <form @submit.prevent="handleLogin" class="space-y-5">
        <input v-model="formData.email" type="email" placeholder="Email Address" required class="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
        <input v-model="formData.password" type="password" placeholder="Password" required class="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
        
        <button type="submit" :disabled="loading" class="w-full py-5 text-white rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl bg-slate-900 hover:bg-emerald-600 active:scale-95 disabled:bg-slate-300">
          {{ loading ? 'Verifying...' : 'Sign In' }}
        </button>
        <div class="mt-10 text-center border-t border-slate-50 pt-8">
        <p class="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
         you have not an account? 
          <NuxtLink to="/register" class="text-blue-600 font-black hover:underline ml-1">reigster Here</NuxtLink>
        </p>
      </div>
      </form>
    </div>
  </div>
</template>