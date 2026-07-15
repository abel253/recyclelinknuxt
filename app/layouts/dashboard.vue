<!-- layouts/dashboard.vue -->
<template>
  <div class="flex h-screen bg-[#F8FAFC] font-sans text-slate-900 overflow-hidden">
    
    <!-- ሳይድባሩ ሁልጊዜ እዚህ ይኖራል (Fixed) -->
    <aside class="hidden lg:flex flex-col w-[300px] bg-white border-r border-slate-100 p-8 h-full flex-shrink-0">
      <div class="flex items-center gap-3 mb-16">
        <div class="bg-emerald-600 p-2 rounded-xl text-white shadow-lg">
           <LayoutDashboard :size="20" />
        </div>
        <span class="text-xl font-black uppercase tracking-tighter text-blue-900">RecycleLink</span>
      </div>

      <nav class="flex-1 space-y-2 overflow-y-auto">
        <NuxtLink v-for="link in [
          {n:'Overview', i:LayoutDashboard, p:'/dashboard'},
          {n:'My Listings', i:Package, p:'/listings'},
          {n:'Wallet', i:Wallet, p:'/wallet'},
          {n:'Messages', i:MessageCircle, p:'/messages'},
          {n:'Notifications', i:Bell, p:'/notifications'},
          {n:'Statistics', i:BarChart, p:'/statistics'},
          {n:'Profile Settings', i:Settings, p:'/profile'}
        ]" :key="link.p" :to="link.p" 
        class="flex items-center gap-4 p-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.15em] transition-all group"
        active-class="bg-blue-900 text-white shadow-xl shadow-blue-900/10">
          <component :is="link.i" :size="18" /> {{ link.n }}
        </NuxtLink>
      </nav>

      <div class="mt-auto">
        <button class="w-full flex items-center gap-4 p-4 text-red-500 bg-red-50/50 rounded-2xl">
          <LogOut :size="18" /> <span class="text-[11px] font-black">Logout</span>
        </button>
      </div>
    </aside>

    <!-- በቀኝ በኩል ያለው የሚቀያየረው ክፍል -->
    <div class="flex-1 h-full overflow-y-auto">
      <!-- እዚህ ጋር ነው ገጾቹ (Listings, Wallet...) የሚገቡት -->
      <slot /> 
    </div>
  </div>
</template>

<script setup>
import { LayoutDashboard, Package, Wallet, MessageCircle, Bell, BarChart, Settings, LogOut } from 'lucide-vue-next'
</script>