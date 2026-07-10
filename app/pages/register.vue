<script setup>
const router = useRouter();

// ስቴት ማኔጅመንት
const formData = ref({
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: ''
});

const loading = ref(false);
const message = ref({ type: '', text: '' });

const handleSubmit = async () => {
  message.value = { type: '', text: '' };

  // Validation
  if (!formData.value.fullName || !formData.value.email || !formData.value.phone || !formData.value.password) {
    message.value = { type: 'error', text: 'እባክዎ ሁሉንም ሳጥኖች ይሙሉ!' };
    return;
  }

  if (formData.value.password !== formData.value.confirmPassword) {
    message.value = { type: 'error', text: 'የገቡት ፓስወርዶች አይመሳሰሉም!' };
    return;
  }

  loading.value = true;
  try {
    // ወደሰራነው API ዳታ መላክ
    const response = await $fetch('/api/auth/register', {
      method: 'POST',
      body: {
        name: formData.value.fullName,
        email: formData.value.email,
        phone: formData.value.phone,
        password: formData.value.password
      }
    });

    message.value = { type: 'success', text: 'ምዝገባው ተሳክቷል! ወደ መግቢያ ገጽ...' };
    setTimeout(() => router.push('/login'), 2000);

  } catch (error) {
    message.value = { 
      type: 'error', 
      text: error.data?.statusMessage || 'ስህተት ተፈጥሯል። እባክዎ ደግመው ይሞክሩ።' 
    };
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <!-- ውጫዊው ክፍል፡ ይዘቱን መሃል ላይ (Center) ያደርጋል -->
  <div class="min-h-screen bg-slate-50 flex items-center justify-center p-4 md:p-10 font-sans">
    
    <!-- ዋናው ካርድ (Max-width የተገደበ) -->
    <div class="w-full max-w-[480px] bg-white rounded-[40px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] p-8 md:p-12 border border-white relative overflow-hidden">
      
      <!-- Top Badge -->
      <div class="flex justify-center mb-6">
        <div class="bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full border border-blue-100 shadow-sm">
          <span class="text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2">
            ✨ Join RecycleLink
          </span>
        </div>
      </div>

      <!-- Header -->
      <div class="text-center mb-10">
        <h1 class="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-tight">
          Account <span class="text-blue-600">Register</span>
        </h1>
        <p class="text-slate-400 text-[12px] mt-2 font-medium italic">Create your profile to get started.</p>
      </div>

      <!-- Alert Section -->
      <div v-if="message.text" :class="[
        'mb-6 p-4 rounded-2xl text-[11px] font-bold text-center border',
        message.type === 'success' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-600 border-red-100'
      ]">
        {{ message.text }}
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-5">
        
        <!-- Full Name -->
        <div class="space-y-1.5">
          <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
          <input 
            v-model="formData.fullName"
            type="text" placeholder="Daniel Zigabe"
            class="w-full bg-[#EBF2FF] border-none rounded-2xl py-4 px-6 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-400/20 transition-all placeholder:text-slate-300 placeholder:font-normal"
          />
        </div>

        <!-- Email & Phone -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-1.5">
            <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Email</label>
            <input 
              v-model="formData.email"
              type="email" placeholder="mail@xyz.com"
              class="w-full bg-[#EBF2FF] border-none rounded-2xl py-4 px-5 text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-400/20 transition-all"
            />
          </div>
          <div class="space-y-1.5">
            <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Phone</label>
            <input 
              v-model="formData.phone"
              type="tel" placeholder="0911..."
              class="w-full bg-[#EBF2FF] border-none rounded-2xl py-4 px-5 text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-400/20 transition-all"
            />
          </div>
        </div>

        <!-- Passwords -->
        <div class="space-y-5">
          <div class="space-y-1.5">
            <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Password</label>
            <input 
              v-model="formData.password"
              type="password" placeholder="••••••"
              class="w-full bg-[#EBF2FF] border-none rounded-2xl py-4 px-6 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-400/20 transition-all"
            />
          </div>

          <div class="space-y-1.5">
            <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Confirm Password</label>
            <input 
              v-model="formData.confirmPassword"
              type="password" placeholder="••••••"
              class="w-full bg-[#EBF2FF] border-none rounded-2xl py-4 px-6 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-400/20 transition-all"
            />
          </div>
        </div>

        <!-- Submit Button (GOLTO የሚታይ ሰማያዊ በተን) -->
        <button 
          type="submit" :disabled="loading"
          class="w-full bg-blue-600 hover:bg-slate-900 text-white rounded-2xl py-5 font-black text-[12px] uppercase tracking-[0.2em] transition-all active:scale-95 shadow-lg shadow-blue-200 mt-6 flex items-center justify-center gap-3 disabled:bg-slate-300"
        >
          <span v-if="loading" class="animate-spin text-lg">⏳</span>
          <span v-else class="flex items-center gap-2">SIGN UP NOW <span class="text-xl">→</span></span>
        </button>
      </form>

      <!-- Bottom Link -->
      <div class="mt-10 text-center border-t border-slate-50 pt-8">
        <p class="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
          Already have an account? 
          <NuxtLink to="/login" class="text-blue-600 font-black hover:underline ml-1">Login Here</NuxtLink>
        </p>
      </div>

    </div>
  </div>
</template>

<style scoped>
/* ለአንዳንድ ተጨማሪ ውበት (Custom focus/hover) */
input:focus {
  background-color: white !important;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.05);
}
</style>