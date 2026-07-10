<script setup>
const router = useRouter();
const formData = ref({ email: '', password: '' });
const loading = ref(false);
const message = ref({ type: '', text: '' });

const handleLogin = async () => {
  loading.value = true;
  message.value = { type: '', text: '' };

  try {
    const response = await $fetch('/api/users/login', { // Nuxt API ከሆነ
      method: 'POST',
      body: formData.value
    });

    if (import.meta.client) {
      localStorage.setItem('token', response.token);
      localStorage.setItem('fullName', response.fullName);
      localStorage.setItem('userId', response.userId);
    }

    message.value = { type: 'success', text: 'Login Successful! Redirecting...' };
    setTimeout(() => router.push('/dashboard'), 1500);

  } catch (error) {
    // ከPrisma/Nuxt Backend የሚመጣውን ስህተት ለመቀበል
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
        <input v-model="formData.email" type="email" placeholder="Email Address" class="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
        <input v-model="formData.password" type="password" placeholder="Password" class="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
        
        <button type="submit" :disabled="loading" class="w-full py-5 text-white rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl bg-slate-900 hover:bg-emerald-600 active:scale-95 disabled:bg-slate-300">
          {{ loading ? 'Verifying...' : 'Sign In' }}
        </button>
      </form>

      <div class="mt-8 text-center text-xs font-bold text-slate-400">
        Don't have an account? <NuxtLink to="/register" class="text-emerald-600 hover:underline">Register Here</NuxtLink>
      </div>
    </div>
  </div>
</template>