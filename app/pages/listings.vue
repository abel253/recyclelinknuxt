<script setup>
import { 
  Trash2, Edit, Plus, Package, MapPin, 
  Search, Loader2, ArrowLeft, Eye
} from 'lucide-vue-next'

const router = useRouter()

// --- ስቴቶች (States) ---
const myListings = ref([]) 
const loading = ref(true)
const searchQuery = ref('')

definePageMeta({
  layout: 'dashboard'
})
// --- ዳታ ማምጣት (Data Fetching) ---
const fetchMyListings = async () => {
  if (process.client) {
    const userId = localStorage.getItem('userId')
    const token = localStorage.getItem('token')
    
    if (!token || !userId) return router.push('/login')

    try {
      // ተጠቃሚው የራሱን እቃዎች ብቻ እንዲያመጣ ከዚህ በፊት በሰራነው API መሰረት
      const data = await $fetch(`/api/listings/user/${userId}`)
      myListings.value = data
    } catch (err) {
      console.error("ዳታ መጫን አልተቻለም:", err)
    } finally {
      loading.value = false
    }
  }
}

// --- እቃን ማጥፋት (Delete Logic) ---
const deleteItem = async (id) => {
  if (confirm("ይህንን እቃ ለዘላቂው ለማጥፋት እርግጠኛ ነዎት?")) {
    try {
      await $fetch(`/api/listings/${id}`, { method: 'DELETE' })
      myListings.value = myListings.value.filter(item => item.id !== id)
      alert("እቃው በተሳካ ሁኔታ ተሰርዟል!")
    } catch (err) {
      alert("ማጥፋት አልተቻለም!")
    }
  }
}

// --- ፍለጋ (Search Logic) ---
const filteredListings = computed(() => {
  return myListings.value.filter(item => 
    item.title.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const formatCurrency = (val) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'ETB' }).format(val)
}

onMounted(() => {
  fetchMyListings()
})
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] pb-20">
    <!-- Header -->
    <header class="pt-32 px-[5vw] mb-10">
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <NuxtLink to="/dashboard" class="flex items-center gap-2 text-slate-400 hover:text-emerald-600 transition-colors mb-4 group">
            <ArrowLeft :size="16" class="group-hover:-translate-x-1 transition-transform" />
            <span class="text-[10px] font-black uppercase tracking-widest">Back to Dashboard</span>
          </NuxtLink>
          <h1 class="text-4xl md:text-5xl font-black uppercase tracking-tighter text-slate-900">
            My <span class="text-emerald-600">Listings</span>
          </h1>
          <p class="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em] mt-2">
            You have {{ myListings.length }} items live on the market
          </p>
        </div>

        <NuxtLink to="/post" class="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center gap-3 transition-all shadow-xl shadow-emerald-600/20 active:scale-95">
          <Plus :size="18"/> Post New Material
        </NuxtLink>
      </div>
    </header>

    <!-- Search & Filter Bar -->
    <section class="px-[5vw] mb-8">
      <div class="bg-white p-4 rounded-[30px] border border-slate-100 shadow-sm flex items-center px-8 group focus-within:ring-2 focus-within:ring-emerald-500/10 transition-all">
        <Search class="text-slate-300 mr-4" :size="20" />
        <input v-model="searchQuery" type="text" placeholder="SEARCH YOUR INVENTORY..." class="w-full bg-transparent border-none outline-none font-black text-xs uppercase tracking-widest placeholder:text-slate-200" />
      </div>
    </section>

    <!-- Listings Grid -->
    <main class="px-[5vw]">
      <div v-if="loading" class="flex flex-col items-center justify-center py-32 gap-4">
        <Loader2 class="animate-spin text-emerald-600" :size="40" />
        <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Updating Inventory...</p>
      </div>

      <div v-else-if="filteredListings.length === 0" class="text-center py-32 bg-white rounded-[50px] border border-dashed border-slate-200">
        <Package :size="64" class="mx-auto text-slate-100 mb-6" />
        <h3 class="text-xl font-black text-slate-900 uppercase">No materials found</h3>
        <p class="text-slate-400 text-xs font-bold mt-2 uppercase tracking-widest">You haven't listed any items for sale yet</p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <div v-for="item in filteredListings" :key="item.id" class="group bg-white rounded-[45px] border border-slate-100 p-5 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
          
          <!-- Image Area -->
          <div class="relative h-56 bg-slate-50 rounded-[35px] overflow-hidden flex items-center justify-center mb-6">
            <img v-if="item.imageUrl" :src="item.imageUrl" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Material" />
            <Package v-else :size="48" class="text-slate-200" />
            
            <div class="absolute top-5 left-5">
              <span class="px-4 py-1.5 rounded-full text-[8px] font-black uppercase bg-emerald-600 text-white shadow-lg">
                {{ item.status || 'ACTIVE' }}
              </span>
            </div>
          </div>

          <!-- Info Area -->
          <div class="px-2">
            <div class="flex justify-between items-start mb-4">
              <h3 class="text-lg font-black text-slate-900 uppercase tracking-tight line-clamp-1">{{ item.title }}</h3>
              <span class="text-[8px] font-black px-2 py-1 bg-slate-100 rounded-md text-slate-400 uppercase">{{ item.category }}</span>
            </div>

            <div class="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase mb-6">
              <MapPin :size="14" class="text-emerald-500" /> {{ item.location }}
            </div>

            <!-- Action Buttons -->
            <div class="pt-5 border-t border-slate-50 flex items-center justify-between">
              <div>
                <p class="text-[8px] font-black text-slate-300 uppercase tracking-widest mb-1">Your Price</p>
                <p class="text-xl font-black text-slate-900 tracking-tighter">{{ formatCurrency(item.price) }}</p>
              </div>
              
              <div class="flex gap-2">
                <!-- Edit Button -->
                <button @click="router.push(`/dashboard/edit/${item.id}`)" class="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                  <Edit :size="16" />
                </button>
                <!-- Delete Button -->
                <button @click="deleteItem(item.id)" class="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm">
                  <Trash2 :size="16" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;  
  overflow: hidden;
}
</style>