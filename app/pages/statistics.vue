<script setup>
import { 
  BarChart3, TrendingUp, Leaf, Package, 
  DollarSign, Zap, Target, ChevronLeft 
} from 'lucide-vue-next'
import { ref, onMounted } from 'vue'
definePageMeta({
  layout: 'dashboard'
})
const stats = ref(null)
const loading = ref(true)
const router = useRouter()

const fetchStats = async () => {
  if (import.meta.client) {
    const userId = localStorage.getItem('userId')
    if (!userId) return router.push('/login')
    
    try {
      const data = await $fetch(`/api/user/stats/${userId}`)
      stats.value = data
    } catch (err) {
      console.error("Stats fetch error:", err)
    } finally {
      loading.value = false
    }
  }
}

onMounted(() => fetchStats())
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] pt-32 px-6 pb-20">
    <div class="max-w-6xl mx-auto">
      
      <header class="mb-12 flex items-center justify-between">
        <div>
          <h1 class="text-4xl font-black uppercase tracking-tighter text-slate-900">Your Impact Statistics</h1>
          <p class="text-slate-400 font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">Data-driven recycling insights</p>
        </div>
        <button @click="router.back()" class="p-3 bg-white rounded-full shadow-sm hover:bg-slate-50 lg:hidden">
          <ChevronLeft :size="24" />
        </button>
      </header>

      <!-- 1. Loading State -->
      <div v-if="loading" class="flex flex-col items-center justify-center py-32 gap-4">
         <div class="animate-spin w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full"></div>
         <p class="text-[10px] font-black text-slate-300 uppercase tracking-widest">Calculating your impact...</p>
      </div>

      <!-- 2. Main Content -->
      <div v-else-if="stats">
        
        <!-- Summary Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div class="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
             <div class="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <DollarSign :size="24" />
             </div>
             <p class="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Total Earnings</p>
             <h2 class="text-3xl font-black text-slate-900">ETB {{ stats.totalEarnings?.toLocaleString() }}</h2>
          </div>

          <div class="bg-slate-900 p-8 rounded-[40px] text-white shadow-xl">
             <div class="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center mb-6">
                <Leaf :size="24" />
             </div>
             <p class="text-[10px] font-black uppercase text-emerald-400/60 tracking-widest mb-1">Waste Diverted</p>
             <h2 class="text-3xl font-black">{{ stats.totalTons }} Tons</h2>
          </div>

          <div class="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
             <div class="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Zap :size="24" />
             </div>
             <p class="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Success Deals</p>
             <h2 class="text-3xl font-black text-slate-900">{{ stats.completedDeals }}</h2>
          </div>

          <div class="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
             <div class="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
                <Package :size="24" />
             </div>
             <p class="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Total Posts</p>
             <h2 class="text-3xl font-black text-slate-900">{{ stats.totalListings }}</h2>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <!-- Material Breakdown -->
          <div class="lg:col-span-8 bg-white rounded-[50px] p-10 border border-slate-100 shadow-sm">
            <div class="flex items-center justify-between mb-10">
              <h3 class="text-xl font-black uppercase tracking-tighter text-slate-900">Material Breakdown</h3>
              <Target class="text-slate-200" :size="24" />
            </div>

            <div class="space-y-8">
               <div v-for="cat in stats.categories" :key="cat.category">
                  <div class="flex justify-between mb-3">
                     <span class="text-xs font-black uppercase text-slate-600 tracking-widest">{{ cat.category }}</span>
                     <span class="text-xs font-bold text-emerald-600">{{ cat._count.id }} Items</span>
                  </div>
                  <div class="w-full h-3 bg-slate-50 rounded-full overflow-hidden">
                     <div 
                      class="h-full bg-emerald-500 rounded-full transition-all duration-1000"
                      :style="{ width: stats.totalListings > 0 ? (cat._count.id / stats.totalListings * 100) + '%' : '0%' }"
                     ></div>
                  </div>
               </div>
            </div>
          </div>

          <!-- Environmental Achievement -->
          <div class="lg:col-span-4 bg-emerald-600 rounded-[50px] p-10 text-white relative overflow-hidden flex flex-col">
             <div class="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
             
             <TrendingUp class="mb-6 opacity-60" :size="40" />
             <h3 class="text-2xl font-black uppercase tracking-tighter mb-4 leading-tight">Environmental Achievement</h3>
             <p class="text-emerald-100 text-xs font-medium leading-relaxed mb-8">
               Your recycling effort has potentially saved approx <span class="font-black text-white">{{ (stats.totalTons * 12).toFixed(0) }}</span> trees.
             </p>

             <div class="mt-auto p-6 bg-white/10 rounded-3xl border border-white/10">
                <p class="text-[10px] font-black uppercase tracking-widest mb-1 opacity-60">Global Rank</p>
                <p class="text-xl font-black italic">Active Contributor</p>
             </div>
          </div>
        </div>
      </div>

      <!-- 3. Empty State -->
      <div v-else class="text-center py-20 bg-white rounded-[40px] border border-dashed">
         <p class="text-slate-400 font-bold uppercase text-xs">No statistics available yet.</p>
      </div>

    </div>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>