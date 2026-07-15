<script setup>
import { 
  Trash2, Edit, X, Save, Loader2, Package, Wallet, MessageCircle, 
  Bell, BarChart3, User, LogOut, ChevronRight, MapPin, Plus, Search, 
  ArrowUpRight, BarChart, Settings, LayoutDashboard
} from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()

// --- ስቴቶች (States) ---
const myListings = ref([]) 
const loading = ref(true)
const isEditModalOpen = ref(false)
const isUpdating = ref(false)
const editForm = ref({
  id: null, title: '', category: '', price: 0, location: '', description: ''
})

const user = ref({
  fullName: 'Loading...',
  userId: null,
  balance: 0,
  impact: '0.00 Tons',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'
})

// --- ዳታ ማምጣት (Data Fetching) ---
const fetchMyListings = async () => {
  if (import.meta.client) {
    const userId = localStorage.getItem('userId')
    const token = localStorage.getItem('token')
    
    if (!token || !userId) return router.push('/login')
    
    user.value.userId = userId
    user.value.fullName = localStorage.getItem('fullName') || 'User'

    try {
      const data = await $fetch(`/api/listings/user/${userId}`)
      myListings.value = data
      
      user.value.impact = `${(data.length * 0.15).toFixed(2)} Tons`
      const total = data.reduce((sum, item) => sum + parseFloat(item.price || 0), 0)
      user.value.balance = total
    } catch (err) {
      console.error("ዳታ መጫን አልተቻለም:", err)
    } finally {
      loading.value = false
    }
  }
}

// --- ተግባራት (Actions) ---
const deleteListing = async (id) => {
  if (confirm("ይህንን ዕቃ ማጥፋት ትፈልጋለህ?")) {
    try {
      await $fetch(`/api/listings/${id}`, { method: 'DELETE' })
      myListings.value = myListings.value.filter(item => item.id !== id)
    } catch (err) {
      alert("ማጥፋት አልተቻለም!")
    }
  }
}

const startEdit = (item) => {
  editForm.value = { ...item }
  isEditModalOpen.value = true
}

const updateListing = async () => {
  isUpdating.value = true
  try {
    await $fetch(`/api/listings/${editForm.value.id}`, {
      method: 'PATCH',
      body: editForm.value
    })
    const index = myListings.value.findIndex(l => l.id === editForm.value.id)
    if (index !== -1) myListings.value[index] = { ...editForm.value }
    isEditModalOpen.value = false
  } finally {
    isUpdating.value = false
  }
}

const handleLogout = () => {
  if (import.meta.client) {
    localStorage.clear()
    router.push('/login')
  }
}

const formatCurrency = (val) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'ETB' }).format(val)
}

onMounted(() => { fetchMyListings() })
</script>

<template>
  <div class="flex h-screen bg-[#F8FAFC] font-sans text-slate-900 overflow-hidden">
    
    <!-- 1. SIDE NAVIGATION (FULL HEIGHT) -->
     <aside class="hidden lg:flex flex-col w-[300px] bg-white border-r border-slate-100 p-8 h-full flex-shrink-0">
      <div class="flex items-center gap-3 mb-16">
        <div class="bg-emerald-600 p-2 rounded-xl text-white shadow-lg">
           <LayoutDashboard :size="20" />
        </div>
        <span class="text-xl font-black uppercase tracking-tighter text-blue-900">Dashboard</span>
      </div>

       <nav class="flex-1 space-y-2 overflow-y-auto custom-scrollbar">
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
        :class="route.path === link.p ? 'bg-blue-900 text-white shadow-xl shadow-blue-900/10' : 'text-slate-400 hover:bg-slate-50 hover:text-blue-900'">
          <component :is="link.i" :size="18" class="group-hover:scale-110 transition-transform"/> {{ link.n }}
        </NuxtLink>
      </nav>

      <div class="mt-auto pt-8 border-t border-slate-50">
        <button @click="handleLogout" class="w-full flex items-center gap-4 p-4 text-red-500 bg-red-50/50 hover:bg-red-50 rounded-2xl transition-all">
          <LogOut :size="18" /> <span class="text-[11px] font-black uppercase tracking-widest">Logout</span>
        </button>
      </div>
    </aside>

    <!-- 2. MAIN CONTENT AREA -->
    <div class="flex-1 h-full overflow-y-auto custom-scrollbar">
      <main class="max-w-[1600px] mx-auto px-6 md:px-12 py-10">
        
        <!-- Welcome Section -->
        <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-12">
          <div>
            <h1 class="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none text-slate-900">
              Welcome, <span class="text-emerald-600">{{ user.fullName.split(' ')[0] }}</span>
            </h1>
            <p class="mt-4 text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em]">RecycleLink Partner Dashboard</p>
          </div>
          
          <!-- Quick Stats Cards -->
          <div class="flex gap-4 w-full lg:w-auto">
            <div class="bg-white p-6 rounded-[32px] border border-slate-100 flex-1 min-w-[200px] shadow-sm flex items-center gap-4">
              <div class="bg-emerald-50 w-12 h-12 rounded-2xl flex items-center justify-center text-emerald-600"><BarChart3 :size="24"/></div>
              <div>
                <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Sustainability</p>
                <p class="text-xl font-black">{{ user.impact }}</p>
              </div>
            </div>
            <div class="bg-blue-950 p-6 rounded-[32px] text-white flex-1 min-w-[200px] shadow-2xl shadow-blue-900/20 flex items-center gap-4">
              <div class="bg-white/10 w-12 h-12 rounded-2xl flex items-center justify-center text-emerald-400"><Wallet :size="24"/></div>
              <div>
                <p class="text-[9px] font-black text-blue-300/50 uppercase tracking-widest">Revenue</p>
                <p class="text-xl font-black">{{ formatCurrency(user.balance) }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Content Grid -->
        <div class="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          <!-- ACTIVE LISTINGS TABLE (Main Focus) -->
          <div class="xl:col-span-2">
            <section class="bg-white rounded-[40px] border border-slate-100 p-8 md:p-10 shadow-sm min-h-[600px]">
              <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                  <h2 class="text-2xl font-black uppercase tracking-tighter">My Active Materials</h2>
                  <p class="text-[10px] font-black text-slate-400 mt-2 uppercase tracking-[0.2em]">Live on Marketplace: {{ myListings.length }} Items</p>
                </div>
                <NuxtLink to="/post" class="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center gap-2 transition-all shadow-xl shadow-emerald-600/20 active:scale-95">
                  <Plus :size="18"/> Post Material
                </NuxtLink>
              </div>

              <!-- Content Area -->
              <div v-if="loading" class="flex flex-col items-center justify-center py-32 gap-4">
                <div class="w-12 h-12 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin"></div>
                <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Fetching Data...</p>
              </div>

              <div v-else-if="myListings.length === 0" class="text-center py-32 bg-slate-50 rounded-[40px] border border-dashed border-slate-200">
                <Package :size="64" class="mx-auto text-slate-200 mb-6" />
                <h3 class="text-xl font-black text-slate-900 uppercase">Inventory Empty</h3>
                <p class="text-slate-400 text-xs font-bold mt-2 uppercase tracking-widest">Start your circular journey today</p>
              </div>

              <div v-else class="space-y-4">
                <div v-for="item in myListings" :key="item.id" class="group flex items-center justify-between p-6 bg-slate-50 hover:bg-white rounded-[32px] border border-transparent hover:border-emerald-100 hover:shadow-xl transition-all duration-300">
                  <div class="flex items-center gap-6">
                    <div class="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm text-2xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      {{ item.category === 'Plastic' ? '♻️' : '📦' }}
                    </div>
                    <div>
                      <h4 class="font-black text-slate-900 uppercase tracking-tight text-lg">{{ item.title }}</h4>
                      <div class="flex items-center gap-4 mt-2">
                        <span class="text-[9px] font-black uppercase tracking-widest px-3 py-1 bg-white border border-slate-100 text-emerald-600 rounded-full shadow-sm">{{ item.category }}</span>
                        <span class="text-[10px] font-bold text-slate-400 flex items-center gap-1.5 uppercase tracking-widest"><MapPin :size="12" class="text-emerald-500"/> {{ item.location }}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div class="flex items-center gap-8">
                    <div class="text-right hidden md:block">
                      <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Estimated Value</p>
                      <p class="text-xl font-black text-slate-900">{{ formatCurrency(item.price) }}</p>
                    </div>
                    <div class="flex gap-2">
                      <button @click="startEdit(item)" class="w-12 h-12 flex items-center justify-center bg-white text-slate-400 rounded-xl hover:bg-emerald-600 hover:text-white shadow-sm transition-all"><Edit :size="18" /></button>
                      <button @click="deleteListing(item.id)" class="w-12 h-12 flex items-center justify-center bg-white text-slate-400 rounded-xl hover:bg-red-500 hover:text-white shadow-sm transition-all"><Trash2 :size="18" /></button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <!-- RIGHT SIDEBAR (Secondary Info) -->
          <div class="space-y-8">
            <!-- Impact Progress Card -->
            <div class="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
              <h3 class="text-xs font-black uppercase tracking-[0.2em] text-slate-900 mb-8 flex items-center gap-2">
                <BarChart :size="16" class="text-emerald-500" /> Weekly Activity
              </h3>
              <div class="space-y-6">
                <div v-for="i in 3" :key="i" class="space-y-2">
                  <div class="flex justify-between items-end">
                    <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Paper Recycled</span>
                    <span class="text-xs font-black text-slate-900">85%</span>
                  </div>
                  <div class="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div class="h-full bg-emerald-500 rounded-full" :style="{ width: '85%' }"></div>
                  </div>
                </div>
              </div>
              <button class="w-full mt-10 py-4 border-2 border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:border-emerald-500 hover:text-emerald-600 transition-all">
                Download Reports
              </button>
            </div>

            <!-- Promotion Card -->
            <div class="bg-gradient-to-br from-emerald-600 to-emerald-400 p-8 rounded-[40px] text-white shadow-xl shadow-emerald-200 relative overflow-hidden">
              <div class="absolute -right-4 -bottom-4 opacity-10"><Package :size="120" /></div>
              <h3 class="text-xl font-black uppercase tracking-tight leading-tight">Professional <br/> Marketplace</h3>
              <p class="text-[10px] font-bold text-emerald-50 uppercase tracking-widest mt-4 leading-relaxed opacity-80">Access premium industrial buyers and secure top market rates.</p>
            <button @click="router.push('/marketplace')" class="mt-8 bg-white text-emerald-600 px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center gap-2 transition-all shadow-xl shadow-emerald-600/20 active:scale-95">
                <ArrowUpRight :size="16" /> Go to Marketplace
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>

    <!-- --- EDIT MODAL (Global) --- -->
    <Transition name="modal">
      <div v-if="isEditModalOpen" class="fixed inset-0 z-[1000] flex items-center justify-center p-6">
        <div class="absolute inset-0 bg-blue-950/40 backdrop-blur-md" @click="isEditModalOpen = false"></div>
        <div class="relative bg-white w-full max-w-xl rounded-[45px] p-12 shadow-2xl overflow-hidden">
          <div class="absolute top-0 right-0 p-8">
            <button @click="isEditModalOpen = false" class="w-12 h-12 flex items-center justify-center bg-slate-50 text-slate-400 rounded-full hover:rotate-90 transition-transform"><X :size="24"/></button>
          </div>
          
          <h2 class="text-3xl font-black uppercase tracking-tighter mb-10">Modify Listing</h2>

          <div class="space-y-6">
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Material Title</label>
              <input v-model="editForm.title" class="w-full bg-slate-50 border-none rounded-3xl px-8 py-5 font-bold text-sm outline-none focus:ring-2 focus:ring-emerald-500/20" />
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Price (ETB)</label>
                <input v-model="editForm.price" type="number" class="w-full bg-slate-50 border-none rounded-3xl px-8 py-5 font-bold text-sm outline-none" />
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Pickup City</label>
                <input v-model="editForm.location" class="w-full bg-slate-50 border-none rounded-3xl px-8 py-5 font-bold text-sm outline-none" />
              </div>
            </div>
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Detailed Info</label>
              <textarea v-model="editForm.description" rows="4" class="w-full bg-slate-50 border-none rounded-3xl px-8 py-5 font-bold text-sm outline-none resize-none"></textarea>
            </div>
            
            <button @click="updateListing" :disabled="isUpdating" class="w-full bg-slate-900 text-white py-6 rounded-3xl font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 hover:bg-emerald-600 transition-all shadow-xl shadow-slate-200">
              <Loader2 v-if="isUpdating" class="animate-spin" :size="20" />
              {{ isUpdating ? 'Updating...' : 'Publish Changes' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>

  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #E2E8F0; border-radius: 10px; }
.custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #CBD5E1; }

.modal-enter-active, .modal-leave-active { transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
.modal-enter-from { opacity: 0; transform: scale(0.9) translateY(20px); }
.modal-leave-to { opacity: 0; transform: scale(0.95); }

.router-link-active {
  @apply bg-blue-900 text-white shadow-xl shadow-blue-900/10;
}
</style>