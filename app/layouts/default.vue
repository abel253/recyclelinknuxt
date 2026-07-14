<script setup>
import { ref, onMounted, onUnmounted, computed, watchEffect } from 'vue';
import { Leaf, Menu, X, ChevronRight, User as UserIcon } from 'lucide-vue-next';

const isScrolled = ref(false);
const isMenuOpen = ref(false);
const route = useRoute();
const router = useRouter();

// --- ግሎባል ስቴት (Global State) ---
const user = useState('user', () => null); 
const isLoggedIn = computed(() => !!user.value);

// አድሚን መሆኑን ቼክ ማድረጊያ
const isAdmin = computed(() => {
  if (!user.value || !user.value.role) return false;
  return user.value.role.toString().trim().toLowerCase() === 'admin';
});

// ገጹ ሲታደስ ዳታውን ከ localStorage መልሶ መጫኛ (Hydration)
onMounted(() => {
  if (import.meta.client) {
    const fullName = localStorage.getItem('fullName');
    const role = localStorage.getItem('role');
    if (fullName && role && !user.value) {
      user.value = { fullName, role };
    }
  }
});

// ናቭባሩ ሁልጊዜ ነጭ እንዲሆን የሚፈለግባቸው ገጾች
const whitePages = ['/about', '/dashboard', '/admin', '/profile', '/marketplace', '/contact-us', '/login', '/post'];

// ናቭባሩ ነጭ መሆን እንዳለበት የሚወስን ሎጂክ
const isNavbarWhite = computed(() => {
  return isScrolled.value || whitePages.includes(route.path) || isMenuOpen.value;
});

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'about', path: '/about' },
  { name: 'contact Us', path: '/contact-us' },
  { name: 'Marketplace', path: '/marketplace' },
  { name: 'User Dashboard', path: '/dashboard', private: true }, 
  { name: 'Admin Dashboard', path: '/admin', adminOnly: true }
];

// ሚናን (Role) መሰረት ያደረገ የሊንክ ማጣሪያ
const filteredNavLinks = computed(() => {
  if (!isLoggedIn.value) return navLinks.filter(link => !link.private && !link.adminOnly);
  return navLinks.filter(link => {
    if (link.adminOnly && !isAdmin.value) return false;
    return true;
  });
});

// ስክሮል ሲደረግ ክላስ ለመቀየር
const handleScroll = () => { isScrolled.value = window.scrollY > 10; };
onMounted(() => { window.addEventListener('scroll', handleScroll); });
onUnmounted(() => { window.removeEventListener('scroll', handleScroll); });

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
  if (import.meta.client) {
    document.body.style.overflow = isMenuOpen.value ? 'hidden' : 'auto';
  }
};

const logout = () => {
  if (import.meta.client) { localStorage.clear(); }
  user.value = null; 
  router.push('/');
  isMenuOpen.value = false;
  document.body.style.overflow = 'auto';
};

// Security: ተራ ተጠቃሚ ወደ አድሚን ገጽ እንዳይገባ መከላከል
watchEffect(() => {
  if (isLoggedIn.value && route.path.startsWith('/admin') && !isAdmin.value) {
    router.push('/dashboard');
  }
});
</script>

<template>
  <div class="relative min-h-screen w-full font-sans overflow-x-hidden">
    <!-- Navbar -->
    <nav :class="[
      'fixed top-0 left-0 w-full z-[100] transition-all duration-500 px-6 md:px-12',
      isNavbarWhite ? 'bg-white shadow-sm border-b border-slate-100 py-4' : 'bg-transparent py-8'
    ]">
      <div class="max-w-[1920px] mx-auto flex justify-between items-center">
        
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2 group z-[110]">
          <div class="bg-emerald-600 p-2 rounded-xl text-white shadow-lg"><Leaf :size="24" fill="currentColor" /></div>
          <span :class="['text-2xl font-black uppercase tracking-tighter transition-colors', isNavbarWhite ? 'text-blue-900' : 'text-white']">
            Recycle<span class="text-emerald-600">Link</span>
          </span>
        </NuxtLink>

        <!-- Desktop Menu -->
        <div class="hidden lg:flex items-center gap-10 text-[11px] font-black uppercase tracking-[0.2em]">
          <NuxtLink 
            v-for="link in filteredNavLinks" :key="link.name" :to="link.path" 
            :class="[
              'transition-all duration-300 hover:text-emerald-500 font-black',
              isNavbarWhite ? 'text-blue-900' : 'text-white/90',
              link.adminOnly ? 'bg-blue-600 text-white px-5 py-2.5 rounded-full shadow-lg' : ''
            ]"
          >
            {{ link.name }}
          </NuxtLink>
        </div>

        <!-- Right Side Section (Profile/Login) -->
        <div class="flex items-center gap-4 z-[110]">
          <div v-if="!isLoggedIn" class="flex items-center gap-4">
             <NuxtLink to="/login" :class="['text-[11px] font-black uppercase tracking-widest', isNavbarWhite ? 'text-blue-900' : 'text-white']">Login</NuxtLink>
          </div>

          <div v-else class="hidden lg:flex items-center gap-3">
            <NuxtLink to="/profile" class="flex items-center gap-2 bg-slate-100 py-2 px-4 rounded-full border border-slate-200 group hover:border-emerald-200 transition-colors">
               <div class="bg-emerald-100 p-1.5 rounded-full text-emerald-600"><UserIcon :size="16" /></div>
               <span class="text-[10px] font-black uppercase text-blue-900 tracking-wider">
                 {{ user?.fullName }} <span class="ml-1 opacity-50">({{ user?.role }})</span>
               </span>
            </NuxtLink>
            <button @click="logout" class="text-[10px] font-black uppercase text-red-500 hover:text-red-600 transition-colors">Sign Out</button>
          </div>

          <!-- Mobile Toggle -->
          <button @click="toggleMenu" :class="[
            'p-3 rounded-2xl transition-all lg:hidden z-[130]',
            isNavbarWhite ? 'bg-blue-50 text-blue-900' : 'bg-white/10 text-white backdrop-blur-md'
          ]">
            <Menu v-if="!isMenuOpen" :size="24" />
            <X v-else :size="24" />
          </button>
        </div>
      </div>
    </nav>

    <!-- Mobile Sidebar -->
    <transition name="slide">
      <div v-if="isMenuOpen" class="fixed inset-0 z-[120] lg:hidden">
        <div @click="toggleMenu" class="absolute inset-0 bg-blue-950/40 backdrop-blur-sm transition-opacity"></div>
        <div class="absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white p-10 flex flex-col shadow-2xl overflow-y-auto">
          <div class="flex flex-col gap-8 mt-24">
            <NuxtLink 
              v-for="link in filteredNavLinks" :key="link.name" :to="link.path" 
              @click="toggleMenu"
              class="text-3xl font-black text-blue-900 uppercase tracking-tighter flex items-center justify-between group hover:text-emerald-600 transition-colors"
            >
              {{ link.name }} 
              <ChevronRight :size="24" class="text-blue-100 group-hover:text-emerald-500 transition-transform group-hover:translate-x-2" />
            </NuxtLink>
          </div>

          <div class="mt-auto space-y-4">
             <div v-if="isLoggedIn" class="space-y-4 pt-8 border-t border-slate-100">
                <div class="flex items-center gap-4 bg-slate-50 p-4 rounded-3xl">
                   <div class="bg-emerald-100 p-3 rounded-2xl text-emerald-600"><UserIcon :size="24" /></div>
                   <div>
                      <p class="text-[10px] font-bold uppercase text-slate-400">Account</p>
                      <p class="text-blue-900 font-black uppercase text-sm leading-none mt-1">{{ user?.fullName }}</p>
                   </div>
                </div>
                <button @click="logout" class="w-full bg-red-50 text-red-600 py-5 rounded-[24px] font-black uppercase text-xs tracking-widest active:scale-95 transition-all">
                  Sign Out
                </button>
             </div>
             <NuxtLink v-else to="/login" @click="toggleMenu" class="block w-full text-center bg-blue-900 text-white py-5 rounded-[24px] font-black uppercase text-xs tracking-widest shadow-xl">
               Login / Sign In
             </NuxtLink>
          </div>
        </div>
      </div>
    </transition>

    <!-- Page Content -->
    <main class="w-full min-h-screen">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.slide-enter-active, .slide-leave-active { transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
.slide-enter-from, .slide-leave-to { transform: translateX(100%); }
.router-link-active:not(.z-[110]) { color: #10b981 !important; }
</style>