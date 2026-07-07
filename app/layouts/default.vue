<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { Leaf, Menu, Bell } from '@lucide/vue';

const isScrolled = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
  <div>
    <!-- Navbar -->
    <nav :class="[
      'fixed top-0 w-full z-[150] transition-all duration-300',
      isScrolled ? 'bg-white/95 backdrop-blur-md py-3 shadow-md border-b border-slate-100' : 'bg-transparent py-5'
    ]">
      <div class="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2 group">
          <div class="bg-emerald-600 p-2 rounded-xl text-white shadow-lg group-hover:scale-110 transition-transform">
             <Leaf :size="22" fill="currentColor" />
          </div>
          <span :class="['text-2xl font-black tracking-tighter uppercase', isScrolled ? 'text-slate-900' : 'text-white']">
            Recycle<span class="text-emerald-600">Link</span>
          </span>
        </NuxtLink>
        
        <!-- Navigation Links -->
        <div :class="['hidden lg:flex items-center gap-10 text-[13px] font-bold uppercase tracking-widest', isScrolled ? 'text-slate-500' : 'text-white/80']">
          <NuxtLink to="/about" class="hover:text-emerald-400 transition-colors">About</NuxtLink>
          <NuxtLink to="/contact" class="hover:text-emerald-400 transition-colors">Contact</NuxtLink>
          <NuxtLink to="/marketplace" class="hover:text-emerald-400 transition-colors">Marketplace</NuxtLink>
          <NuxtLink to="/dashboard" class="hover:text-emerald-400 transition-colors">Dashboard</NuxtLink>
        </div>

        <!-- Right Side Actions -->
        <div class="flex items-center gap-4">
          <NuxtLink to="/login" :class="['hidden md:block text-[13px] font-bold uppercase tracking-widest', isScrolled ? 'text-slate-900' : 'text-white']">
            Login
          </NuxtLink>

          <NuxtLink to="/register" class="bg-emerald-600 text-white px-8 py-3 rounded-full text-[12px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all shadow-xl shadow-emerald-500/20">
            Join Platform
          </NuxtLink>

          <button :class="['lg:hidden p-2', isScrolled ? 'text-slate-900' : 'text-white']">
            <Menu :size="24" />
          </button>
        </div>
      </div>
    </nav>

    <!-- ገጾቹ (Pages) እዚህ ውስጥ ነው የሚታዩት -->
    <slot />
  </div>
</template>

<style scoped>
/* NuxtLink active class styling */
.router-link-active {
  color: #10b981; /* emerald-500 */
}
</style>