<script setup>
import {
  Eye, Search, MapPin, Package, X, MessageSquare,
  TrendingUp, Plus, ArrowRight, Info, AlertCircle
} from 'lucide-vue-next';

// --- 1. ዳታ ማምጣት ---
const { data: materials, pending: loading, refresh } = await useFetch('/api/listings', { lazy: true });
const router = useRouter();

// --- 2. ስቴቶች (States) ---
const isModalOpen = ref(false);
const selectedItem = ref(null);
const searchQuery = ref('');
const selectedCategory = ref('All');
const categories = ['All', 'Plastic', 'Metal', 'Paper', 'Glass', 'E-Waste'];

// --- 3. ተግባራት (Functions) ---
const openQuickView = (item) => {
  selectedItem.value = item;
  isModalOpen.value = true;
};

const closeQuickView = () => {
  isModalOpen.value = false;
  selectedItem.value = null;
};

const formatCurrency = (val) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'ETB' }).format(val);
};

const contactSeller = (id) => {
  if (process.client) {
    const token = localStorage.getItem('token');
    if (!token) return router.push('/login');
    router.push(`/contact/${id}`);
  }
};

const postListing = () => {
  if (process.client) {
    const token = localStorage.getItem('token');
    if (!token) return router.push('/login');
    router.push('/post');
  }
};

// --- 4. ማጣሪያ (Filtering Logic) ---
const filteredMaterials = computed(() => {
  if (!materials.value) return [];
  return materials.value.filter(item => {
    const isActive = item.status === 'ACTIVE';
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesCategory = selectedCategory.value === 'All' || item.category === selectedCategory.value;
    return isActive && matchesSearch && matchesCategory;
  });
});
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] pb-20 font-sans">
    
    <!-- HEADER: GLOBAL TRADE BANNER -->
    <section class="pt-32 px-[5vw] mb-10">
      <div class="relative overflow-hidden bg-[#0F172A] rounded-[50px] p-10 md:p-16 shadow-2xl">
        <!-- Decoration -->
        <div class="absolute -right-20 -top-20 w-96 h-96 bg-emerald-500 rounded-full blur-[120px] opacity-20"></div>
        
        <div class="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-12">
          <div class="text-center lg:text-left max-w-2xl">
            <h1 class="text-6xl md:text-8xl font-black tracking-tighter text-white uppercase leading-[0.85]">
              Global<span class="text-emerald-500 italic">Trade</span>
            </h1>
            <p class="text-slate-400 font-medium mt-6 text-lg italic uppercase tracking-widest">Premium Marketplace for Sustainable Sourcing</p>
            
            <!-- SEARCH BAR -->
            <div class="mt-10 relative max-w-md mx-auto lg:mx-0 group">
              <Search class="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-500 transition-colors" :size="20" />
              <input v-model="searchQuery" type="text" placeholder="Search materials (e.g. Plastic)..." 
                class="w-full pl-16 pr-6 py-6 bg-white/5 border border-white/10 rounded-[30px] text-white outline-none focus:bg-white/10 focus:ring-2 focus:ring-emerald-500/20 transition-all" />
            </div>
          </div>

          <!-- POST BUTTON -->
          <button @click="postListing" class="group relative bg-emerald-600 text-white p-12 rounded-[60px] hover:bg-emerald-500 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-emerald-900/20">
            <div class="flex flex-col items-center gap-3">
              <Plus :size="40" class="group-hover:rotate-90 transition-transform duration-500" />
              <span class="text-sm font-black uppercase tracking-widest">List Material</span>
            </div>
          </button>
        </div>
      </div>
    </section>

    <!-- CATEGORY FILTERS -->
    <section class="px-[5vw] mb-12">
      <div class="flex items-center gap-3 overflow-x-auto bg-white p-4 rounded-[30px] border border-slate-100 shadow-sm no-scrollbar">
        <button v-for="cat in categories" :key="cat" @click="selectedCategory = cat"
          :class="['px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all whitespace-nowrap', 
          selectedCategory === cat ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' : 'bg-slate-50 text-slate-500 hover:bg-slate-100']">
          {{ cat }}
        </button>
      </div>
    </section>

    <!-- MAIN GRID -->
    <main class="px-[5vw]">
      <!-- Loading State -->
      <div v-if="loading" class="flex flex-col items-center justify-center py-32 gap-4">
        <div class="w-12 h-12 border-4 border-slate-200 border-t-emerald-600 rounded-full animate-spin"></div>
        <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Loading Marketplace...</p>
      </div>
      
      <!-- Empty State -->
      <div v-else-if="filteredMaterials.length === 0" class="text-center py-32 bg-white rounded-[50px] border border-dashed border-slate-200">
        <Package :size="64" class="mx-auto text-slate-200 mb-4" />
        <h3 class="text-xl font-black text-slate-900 uppercase">No Materials Found</h3>
        <p class="text-slate-400 text-xs font-bold mt-2 uppercase tracking-widest">Try adjusting your filters or search query</p>
      </div>

      <!-- Materials List -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <div v-for="item in filteredMaterials" :key="item.id" 
          class="group bg-white rounded-[50px] border border-slate-100 p-6 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col h-full">
          
          <!-- IMAGE SECTION (ምስሉ እዚህ ይታያል) -->
          <div class="relative h-64 bg-slate-50 rounded-[40px] overflow-hidden flex items-center justify-center mb-6">
            <!-- አዲስ የተጨመረ - ከዳታቤዝ የመጣ ምስል ካለ ያሳያል -->
            <img v-if="item.imageUrl" :src="item.imageUrl" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Material" />
            <div v-else class="flex flex-col items-center opacity-20">
                <Package :size="48" />
                <span class="text-[8px] font-black uppercase mt-2">No Image</span>
            </div>
            
            <!-- Badges -->
            <div class="absolute top-6 left-6">
                <span class="px-4 py-2 rounded-full text-[9px] font-black uppercase bg-emerald-600 text-white shadow-lg">For Sale</span>
            </div>
          </div>

          <!-- CONTENT -->
          <div class="flex-1 flex flex-col px-2">
            <div class="flex justify-between items-start mb-3">
                <h3 class="text-xl font-black text-slate-900 uppercase tracking-tight line-clamp-1">{{ item.title }}</h3>
                <span class="text-[8px] font-black px-2 py-1 bg-slate-100 rounded-md uppercase text-slate-400">{{ item.category }}</span>
            </div>
            
            <div class="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase mb-8">
              <MapPin :size="14" class="text-emerald-500" /> {{ item.location }}
            </div>

            <!-- Footer -->
            <div class="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
              <div>
                <p class="text-[8px] font-black text-slate-300 uppercase tracking-widest mb-1">Price</p>
                <p class="text-2xl font-black text-slate-900 tracking-tighter">{{ formatCurrency(item.price) }}</p>
              </div>
              <div class="flex gap-2">
                <button @click="openQuickView(item)" class="p-4 bg-slate-50 text-slate-400 rounded-2xl hover:text-emerald-600 hover:bg-emerald-50 transition-all">
                  <Eye :size="20" />
                </button>
                <button @click="contactSeller(item.id)" class="bg-slate-900 text-white px-6 py-4 rounded-2xl font-black uppercase text-[11px] hover:bg-emerald-600 transition-all shadow-lg">Contact</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- QUICK VIEW MODAL (ዝርዝር መረጃ ማሳያ) -->
    <Transition name="modal">
      <div v-if="isModalOpen && selectedItem" class="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-12">
        <!-- Overlay -->
        <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-md" @click="closeQuickView"></div>
        
        <!-- Content -->
        <div class="relative bg-white w-full max-w-5xl rounded-[60px] overflow-hidden shadow-2xl flex flex-col md:flex-row animate-slide-up">
          
          <!-- Image Column -->
          <div class="w-full md:w-[45%] bg-slate-50 p-8 flex items-center justify-center relative">
            <img v-if="selectedItem.imageUrl" :src="selectedItem.imageUrl" class="w-full h-full object-cover rounded-[40px] shadow-lg" />
            <Package v-else :size="100" class="text-slate-200" />
            
            <button @click="closeQuickView" class="absolute top-8 left-8 p-4 bg-white/80 backdrop-blur rounded-full text-slate-600 hover:text-red-500 md:hidden transition-colors">
              <X :size="24" />
            </button>
          </div>

          <!-- Info Column -->
          <div class="w-full md:w-[55%] p-10 md:p-16 flex flex-col">
            <div class="flex justify-between items-center mb-8">
                <div class="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                  <Info :size="14" /> Technical Specifications
                </div>
                <button @click="closeQuickView" class="p-3 bg-slate-50 rounded-full text-slate-400 hover:rotate-90 transition-all duration-300">
                    <X :size="24" />
                </button>
            </div>
            
            <h2 class="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-6">
              {{ selectedItem.title }}
            </h2>

            <div class="grid grid-cols-2 gap-8 mb-10">
                <div class="space-y-1">
                    <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest">Category</p>
                    <p class="font-black text-blue-900 uppercase text-sm">{{ selectedItem.category }}</p>
                </div>
                <div class="space-y-1">
                    <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest">Weight / Quantity</p>
                    <p class="font-black text-blue-900 uppercase text-sm">{{ selectedItem.weight || 'Contact for info' }}</p>
                </div>
                <div class="space-y-1">
                    <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest">Location</p>
                    <p class="font-black text-blue-900 uppercase text-sm flex items-center gap-1.5"><MapPin :size="14" class="text-emerald-500" /> {{ selectedItem.location }}</p>
                </div>
                <div class="space-y-1">
                    <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest">Verified Status</p>
                    <p class="font-black text-emerald-600 uppercase text-sm">✓ Quality Assured</p>
                </div>
            </div>

            <!-- Description -->
            <div class="flex-1 mb-10 bg-slate-50 p-6 rounded-[30px] border border-slate-100">
              <h4 class="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4">Supplier's Description</h4>
              <p class="text-slate-600 leading-relaxed font-medium italic text-lg">
                "{{ selectedItem.description || 'The supplier has not provided a detailed description for this listing.' }}"
              </p>
            </div>

            <!-- Modal Footer -->
            <div class="pt-8 border-t border-slate-100 flex items-center justify-between gap-8">
              <div class="shrink-0">
                <p class="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Buy Price</p>
                <p class="text-4xl font-black text-slate-900 tracking-tighter">{{ formatCurrency(selectedItem.price) }}</p>
              </div>
              <button @click="contactSeller(selectedItem.id)" class="flex-1 bg-emerald-600 text-white py-6 rounded-[30px] font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 hover:bg-slate-900 transition-all shadow-2xl shadow-emerald-100">
                <MessageSquare :size="20" /> Negotiate With Seller
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>

  </div>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

/* Modal Transitions */
.modal-enter-active, .modal-leave-active { transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
.modal-enter-from { opacity: 0; }
.modal-enter-from .animate-slide-up { transform: translateY(60px); opacity: 0; }
.modal-leave-to { opacity: 0; }

@keyframes slide-up {
  from { transform: translateY(40px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
.animate-slide-up { animation: slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
</style>