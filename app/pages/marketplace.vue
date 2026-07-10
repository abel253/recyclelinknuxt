<script setup>
import { 
  Eye, Search, MapPin, Package, 
  TrendingUp, Plus, ArrowRight 
} from 'lucide-vue-next';
const { data: materials, pending: loading, error } = await useFetch('/api/listings',{
  lazy:true
})


const viewDetails = (id)=>{

 router.push(`/material/${id}`)

}


const formatCurrency = (val)=>{

return new Intl.NumberFormat(
'en-US',
{
style:'currency',
currency:'ETB'
}
).format(val)

}

const router = useRouter();


const contactSeller = (id) => {

  const token = localStorage.getItem('token');

  if(!token){

    router.push('/login');

  }else{

    router.push(`/contact/${id}`);

  }

};


const postListing = () => {

  const token = localStorage.getItem('token');

  if(!token){

    router.push('/login');

  }else{

    router.push('/dashboard');

  }

};

</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] pb-20 selection:bg-emerald-100 selection:text-emerald-900">
    
    <!-- 1. ዘመናዊ Header Section -->
    <section class="pt-32 px-[5vw] mb-12">
      <div class="relative overflow-hidden bg-white rounded-[50px] p-10 md:p-16 border border-slate-100 shadow-sm">
        <!-- የጌጥ Background Blur -->
        <div class="absolute -right-20 -top-20 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-60"></div>
        
        <div class="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-10">
          <div class="text-center lg:text-left max-w-2xl">
            <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-[0.2em] mb-6">
              <TrendingUp :size="14" /> The Future of Recycling
            </div>
            <h1 class="text-6xl md:text-7xl font-black tracking-tighter text-slate-900 uppercase leading-[0.9]">
              Market<span class="text-emerald-600">place</span>
            </h1>
            <p class="text-slate-400 font-medium mt-6 text-lg md:text-xl italic leading-relaxed">
              Discover and trade premium recyclable materials with our verified community of sustainable partners.
            </p>
            
            <!-- የፍለጋ ሳጥን (Search Bar) -->
            <div class="mt-10 relative max-w-md mx-auto lg:mx-0">
              <Search class="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" :size="20" />
              <input 
                type="text" 
                placeholder="Search materials (Plastic, Metal...)" 
                class="w-full pl-14 pr-6 py-5 bg-slate-50 border-none rounded-[25px] font-bold text-sm focus:ring-2 focus:ring-emerald-500/20 transition-all outline-none shadow-inner"
              />
            </div>
          </div>
          
         <button
@click="postListing"
class="group flex flex-col items-center gap-4 bg-slate-900 text-white p-10 rounded-[50px] transition-all hover:bg-emerald-600 shadow-2xl"
>

<div class="bg-white/10 p-4 rounded-3xl">
<Plus :size="32"/>
</div>


<div class="text-center">

<span class="block text-[10px] font-black uppercase tracking-[0.3em]">
Got Materials?
</span>

<span class="text-lg font-black uppercase">
Post New Listing
</span>

</div>

</button>
            
        </div>
      </div>
    </section>

    <!-- 2. Listings Grid -->
    <main class="px-[5vw]">
      
      <!-- Loading State -->
      <div v-if="loading" class="flex flex-col items-center justify-center py-32">
        <div class="w-16 h-16 border-4 border-slate-100 border-t-emerald-600 rounded-full animate-spin mb-6"></div>
        <p class="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Fetching Marketplace Data...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="text-center py-20 bg-red-50 rounded-[40px] border border-red-100">
        <p class="text-red-500 font-bold">Error loading marketplace. Please check your connection.</p>
      </div>

      <!-- Materials Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <div 
          v-for="item in materials" 
          :key="item.id" 
          class="group bg-white rounded-[50px] border border-slate-100 p-6 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 relative flex flex-col h-full"
        >
          <!-- Image Container -->
          <div class="relative h-64 bg-slate-50 rounded-[40px] overflow-hidden flex items-center justify-center mb-6 group-hover:bg-emerald-50/30 transition-colors">
            <img 
              :src="item.imageUrl || 'https://cdn-icons-png.flaticon.com/512/679/679821.png'" 
              :alt="item.title" 
              class="w-36 group-hover:scale-110 transition-transform duration-700" 
            />
            
            <!-- Role Badge -->
            <div 
              :class="[
                'absolute top-6 left-6 px-5 py-2 rounded-2xl text-[9px] font-black uppercase tracking-widest shadow-sm',
                item.role === 'buyer' ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'
              ]"
            >
              {{ item.role === 'buyer' ? 'Factory / Buyer' : 'Collector / Seller' }}
            </div>

            <div class="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-black text-slate-900 shadow-sm flex items-center gap-2">
              <Package :size="14" class="text-emerald-600" /> {{ item.weight || '0 kg' }}
            </div>
          </div>

          <!-- Content -->
          <div class="px-2 flex-1 flex flex-col">
            <div class="flex justify-between items-start mb-3">
              <h3 class="text-xl font-black text-slate-800 uppercase tracking-tighter leading-tight group-hover:text-emerald-600 transition-colors">
                {{ item.title }}
              </h3>
              <TrendingUp v-if="item.isFeatured" class="text-amber-500 shrink-0" :size="20" />
            </div>
            
            <div class="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-[0.1em] mb-8">
              <MapPin :size="14" class="text-emerald-500" /> {{ item.location }}
            </div>

            <div class="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
              <div>
                <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">Market Value</p>
                <p class="text-2xl font-black text-slate-900">
                  {{ formatCurrency(item.price) }}
                </p>
              </div>
              
              <div class="flex gap-2">
                <button 
                  @click="viewDetails(item.id)" 
                  class="p-4 bg-slate-50 text-slate-400 rounded-2xl hover:text-emerald-600 hover:bg-emerald-50 transition-all active:scale-90"
                  title="View Details"
                >
                  <Eye :size="20" />
                </button>
                <button 
@click="contactSeller(item.id)"
class="group/btn relative overflow-hidden bg-slate-900 text-white px-6 py-4 rounded-2xl"
>

<span class="flex items-center gap-2">

Contact 
<ArrowRight :size="14" />

</span>

</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="!loading && materials?.length === 0" class="text-center py-32">
        <Package :size="80" class="mx-auto text-slate-100 mb-6" />
        <h2 class="text-3xl font-black uppercase tracking-tighter text-slate-300">No Materials Found</h2>
        <p class="text-slate-400 mt-2 font-medium">Be the first one to post a material in this marketplace!</p>
      </div>
    </main>
  </div>
</template>

<style scoped>
/* ለስላሳ ሽግግር (Transitions) */
.group:hover {
  border-color: rgba(16, 185, 129, 0.2);
}
</style>