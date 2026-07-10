<script setup>
import { 
 Package, Wallet, BarChart3, Plus, 
 Settings, LogOut, Search,
 Bell, MapPin, ArrowUpRight,
 MessageCircle, User, BarChart
} from 'lucide-vue-next';
// Nuxt 4 auto-imports (ref, onMounted, useRouter, $fetch)
const router = useRouter();
const myListings = ref([]);
const loading = ref(true);
const user = ref({
  fullName: 'Guest',
  userId: null,
  balance: 2450.50,
  impact: '1.2 Tons',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'
});

// Authentication & Data Fetching
onMounted(async () => {
  if (import.meta.client) {
    const token = localStorage.getItem('token');
    const storedId = localStorage.getItem('userId');

    if (!token) {
      router.push('/login');
      return;
    }

    user.value.userId = storedId;
    user.value.fullName = localStorage.getItem('fullName') || 'User';

    // userId መኖሩን አረጋግጠህ ጥራው
    if (user.value.userId) {
      await fetchMyListings();
    }
  }
});

const fetchMyListings = async () => {
  try {
    // Nuxt 4 አውቶማቲክ APIውን ያውቀዋል
    const data = await $fetch(`/api/listings/user/${user.value.userId}`);
    myListings.value = data;
    
    // በሊስቲንጉ ብዛት ላይ ተመስርቶ Impact ማስላት (ምሳሌ)
    user.value.impact = `${(data.length * 0.5).toFixed(1)} Tons`;
    
    // Total Balance ማስላት
    const total = data.reduce((sum, item) => sum + parseFloat(item.price), 0);
    user.value.balance = total;

  } catch (err) {
    console.error("Error fetching listings:", err);
  } finally {
    loading.value = false;
  }
};

const handleLogout = () => {
  if (import.meta.client) {
    localStorage.clear();
    router.push('/login');
  }
};

const formatCurrency = (val) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'ETB' }).format(val);
};
</script>

<template>
  <div class="min-h-screen bg-[#f8fafc] font-sans text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
    
    <!-- 1. Navigation -->
    <nav class="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-6 py-4">
      <div class="max-w-7xl mx-auto flex justify-between items-center">
        <div class="flex items-center gap-3">
          <div class="bg-emerald-600 p-2.5 rounded-2xl text-white shadow-lg shadow-emerald-200">
            <Package :size="22" />
          </div>
          <span class="text-xl font-black tracking-tighter uppercase">Recycle<span class="text-emerald-600">Link</span></span>
        </div>

        <div class="hidden md:flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
          <NuxtLink to="/marketplace" class="hover:text-emerald-600 transition-colors">Marketplace</NuxtLink>
          <NuxtLink to="/dashboard" class="text-emerald-600 border-b-2 border-emerald-600 pb-1">Dashboard</NuxtLink>
          <NuxtLink to="/impact" class="hover:text-emerald-600 transition-colors">Impact</NuxtLink>
        </div>

        <div class="flex items-center gap-4">
          <button class="p-2.5 text-slate-400 hover:bg-slate-50 rounded-xl transition-colors">
            <Bell :size="20" />
          </button>
          <div class="h-8 w-[1px] bg-slate-100 mx-2"></div>
          <div class="flex items-center gap-3 bg-slate-50 p-1.5 pr-4 rounded-2xl border border-slate-100 hover:shadow-sm transition-all cursor-pointer">
            <img :src="user.avatar" class="w-8 h-8 rounded-xl object-cover bg-emerald-100" />
            <span class="text-[10px] font-black uppercase tracking-widest text-slate-600">{{ user.fullName.split(' ')[0] }}</span>
          </div>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto px-6 py-10">
      
      <!-- 2. Hero Header -->
      <header class="relative mb-12 overflow-hidden rounded-[40px] bg-white border border-slate-100 p-8 md:p-12 shadow-sm">
        <div class="absolute -right-20 -top-20 w-80 h-80 bg-emerald-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        
        <div class="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div class="text-center md:text-left">
            <div class="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
              <span class="relative flex h-2 w-2">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Account Active
            </div>
            <h1 class="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none text-slate-900">
              Hello, <span class="text-emerald-600 underline decoration-8 underline-offset-8 decoration-emerald-100">{{ user.fullName.split(' ')[0] }}</span>
            </h1>
            <p class="mt-6 text-slate-400 font-medium italic max-w-md">Manage your eco-friendly business and track your recycling impact in real-time.</p>
          </div>

          <div class="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div class="bg-slate-50 p-6 rounded-[30px] border border-slate-100 flex-1 min-w-[180px]">
              <div class="bg-white w-10 h-10 rounded-xl flex items-center justify-center text-blue-600 shadow-sm mb-4"><BarChart3 :size="20"/></div>
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Impact</p>
              <p class="text-2xl font-black text-slate-900">{{ user.impact }}</p>
            </div>
            <div class="bg-slate-900 p-6 rounded-[30px] text-white flex-1 min-w-[180px] shadow-xl shadow-slate-200">
              <div class="bg-white/10 w-10 h-10 rounded-xl flex items-center justify-center text-emerald-400 mb-4"><Wallet :size="20"/></div>
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Wallet Balance</p>
              <p class="text-2xl font-black">{{ formatCurrency(user.balance) }}</p>
            </div>
          </div>
        </div>
      </header>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <!-- 3. Active Listings Section -->
        <div class="lg:col-span-8">
          <section class="bg-white rounded-[40px] border border-slate-100 p-8 shadow-sm h-full">
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
              <div>
                <h2 class="text-2xl font-black uppercase tracking-tighter">Active Listings</h2>
                <p class="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">Managing {{ myListings.length }} Items</p>
              </div>
              <div class="relative w-full sm:w-64">
                <Search class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" :size="16" />
                <input type="text" placeholder="Search listings..." class="w-full pl-11 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-xs font-bold focus:ring-2 focus:ring-emerald-500/20 transition-all outline-none" />
              </div>
            </div>

            <!-- Loading State -->
            <div v-if="loading" class="flex flex-col items-center justify-center py-20 gap-4">
              <div class="w-12 h-12 border-4 border-slate-100 border-t-emerald-600 rounded-full animate-spin"></div>
              <p class="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Synchronizing data...</p>
            </div>

            <!-- Empty State -->
            <div v-else-if="myListings.length === 0" class="flex flex-col items-center justify-center py-20 text-center">
              <div class="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-slate-200 mb-6">
                <Package :size="48" />
              </div>
              <h3 class="text-xl font-black uppercase tracking-tighter">No active posts</h3>
              <p class="text-slate-400 text-sm mt-2 max-w-xs mx-auto">You haven't posted any materials yet. Start selling to earn rewards!</p>
            </div>

            <!-- Listings List -->
            <div v-else class="space-y-4">
              <div v-for="item in myListings" :key="item.id" class="group flex items-center justify-between p-5 bg-slate-50 hover:bg-white rounded-[28px] border border-transparent hover:border-emerald-100 hover:shadow-md transition-all cursor-pointer">
                <div class="flex items-center gap-5">
                  <div class="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-2xl group-hover:scale-110 transition-transform">
                    📦
                  </div>
                  <div>
                    <h4 class="font-bold text-slate-800">{{ item.title }}</h4>
                    <div class="flex items-center gap-3 mt-1">
                      <span class="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-md">Active</span>
                      <span class="text-[10px] font-medium text-slate-400 flex items-center gap-1"><MapPin :size="10"/> {{ item.location }}</span>
                    </div>
                  </div>
                </div>
                <div class="text-right">
                  <p class="text-lg font-black text-slate-900">{{ formatCurrency(item.price) }}</p>
                  <ArrowUpRight :size="18" class="inline-block text-slate-300 group-hover:text-emerald-500 transition-colors" />
                </div>
              </div>
            </div>
          </section>
        </div>

        <!-- 4. Sidebar Actions -->
        <div class="lg:col-span-4 space-y-6">
          <!-- Quick Post Card -->
          <div class="bg-emerald-600 rounded-[40px] p-8 text-white shadow-xl shadow-emerald-100 relative overflow-hidden group">
            <div class="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
            
            <h3 class="text-2xl font-black tracking-tight leading-tight mb-4">Ready to sell<br/>your materials?</h3>
            <p class="text-emerald-100/80 text-xs font-medium leading-relaxed mb-8">List your recyclables and connect with local buyers instantly.</p>
            
            <NuxtLink 

to="/post"

class="flex items-center justify-center gap-3 bg-white text-emerald-600 py-4 px-6 rounded-2xl"

>

<Plus :size="18"/>

Post New Material

</NuxtLink>
          </div>

          <!-- Dashboard Menu -->

<div class="bg-white rounded-[40px] border border-slate-100 p-8 shadow-sm">
<h3 class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6">

Dashboard Menu

</h3>



<div class="space-y-3">


<NuxtLink
to="/dashboard/listings"
class="menu-item"
>

<Package :size="18"/>

My Listings

</NuxtLink>



<NuxtLink
to="/wallet"
class="menu-item"
>

<Wallet :size="18"/>

Wallet

</NuxtLink>




<NuxtLink
to="/messages"
class="menu-item"
>

<MessageCircle :size="18"/>

Messages

</NuxtLink>




<NuxtLink
to="/notifications"
class="menu-item"
>

<Bell :size="18"/>

Notifications

</NuxtLink>




<NuxtLink
to="/statistics"
class="menu-item"
>

<BarChart :size="18"/>

Statistics

</NuxtLink>





<NuxtLink
to="/profile"
class="menu-item"
>

<User :size="18"/>

Profile

</NuxtLink>





<button

@click="handleLogout"

class="menu-item text-red-500 hover:bg-red-50"

>

<LogOut :size="18"/>

Logout

</button>



</div>



            <h3 class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6">Quick Settings</h3>
            <div class="space-y-3">
              <button class="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all group">
                <span class="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-slate-600">
                  <Settings :size="16" class="text-slate-400 group-hover:rotate-45 transition-transform" /> Account Profile
                </span>
                <ArrowUpRight :size="14" class="text-slate-300" />
              </button>
              
              <button @click="handleLogout" class="w-full flex items-center gap-3 p-4 text-red-500 bg-red-50/50 hover:bg-red-50 rounded-2xl transition-all group">
                <LogOut :size="16" />
                <span class="text-xs font-black uppercase tracking-widest">Sign Out Dashboard</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </main>
  </div>
</template>
<style scoped>


.menu-item{

display:flex;

align-items:center;

gap:12px;

width:100%;

padding:16px;

background:#f8fafc;

border-radius:18px;

font-size:12px;

font-weight:900;

text-transform:uppercase;

letter-spacing:.1em;

color:#475569;

transition:.3s;

}


.menu-item:hover{

background:#ecfdf5;

color:#059669;

transform:translateX(5px);

}


</style>