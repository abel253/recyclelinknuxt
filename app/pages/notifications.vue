<script setup>
import { Bell, MessageSquare, Wallet, ShieldCheck, Trash2, Check, ChevronLeft, Loader2 } from 'lucide-vue-next'
definePageMeta({
  layout: 'dashboard'
})
const router = useRouter()
const notifications = ref([])
const loading = ref(true)

const fetchNotifications = async () => {
  if (import.meta.client) {
    const userId = localStorage.getItem('userId')
    try {
      const data = await $fetch('/api/user/notifications', { query: { userId } })
      notifications.value = data
    } finally {
      loading.value = false
    }
  }
}

// ሁሉንም እንደተነበበ ምልክት ማድረግ
const markAllAsRead = () => {
  notifications.value = notifications.value.map(n => ({ ...n, read: true }))
}

onMounted(() => fetchNotifications())
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] pt-32 px-6 pb-20">
    <div class="max-w-4xl mx-auto">
      
      <header class="mb-12 flex items-center justify-between">
        <div>
          <h1 class="text-4xl font-black uppercase tracking-tighter text-slate-900 leading-none">Notifications</h1>
          <p class="text-slate-400 font-bold mt-3 uppercase text-[10px] tracking-[0.3em]">Stay updated with your activity</p>
        </div>
        <div class="flex gap-3">
          <button @click="markAllAsRead" class="hidden md:flex items-center gap-2 px-5 py-2.5 bg-white text-slate-600 rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-50 border border-slate-100 transition-all">
            <Check :size="14" /> Mark all read
          </button>
          <button @click="router.back()" class="p-3 bg-white rounded-full shadow-sm lg:hidden">
            <ChevronLeft :size="24" />
          </button>
        </div>
      </header>

      <div v-if="loading" class="flex justify-center py-20">
        <Loader2 class="animate-spin text-emerald-600" :size="40" />
      </div>

      <div v-else-if="notifications.length === 0" class="bg-white p-20 rounded-[40px] text-center border border-dashed border-slate-200">
        <Bell :size="60" class="mx-auto text-slate-100 mb-4" />
        <p class="text-slate-400 font-bold uppercase text-[10px] tracking-widest">No notifications yet</p>
      </div>

      <div v-else class="space-y-4">
        <div v-for="n in notifications" :key="n.id" 
          class="group relative flex items-start gap-6 p-8 rounded-[40px] border transition-all duration-300"
          :class="n.read ? 'bg-white border-slate-50' : 'bg-emerald-50/30 border-emerald-100 shadow-sm'"
        >
          <!-- የአይኮን ክፍል -->
          <div class="shrink-0">
            <div :class="[
              'w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm',
              n.type === 'message' ? 'bg-blue-50 text-blue-600' : 
              n.type === 'wallet' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-900 text-white'
            ]">
              <MessageSquare v-if="n.type === 'message'" :size="24" />
              <Wallet v-else-if="n.type === 'wallet'" :size="24" />
              <ShieldCheck v-else :size="24" />
            </div>
          </div>

          <!-- የጽሑፍ ክፍል -->
          <div class="flex-1">
            <div class="flex justify-between items-start mb-1">
              <h3 class="font-black text-slate-900 uppercase tracking-tight text-lg">{{ n.title }}</h3>
              <span class="text-[10px] font-bold text-slate-300 uppercase tracking-widest">{{ n.time }}</span>
            </div>
            <p class="text-slate-500 font-medium text-sm leading-relaxed">{{ n.message }}</p>
          </div>

          <!-- ማጥፊያ ቁልፍ -->
          <button class="opacity-0 group-hover:opacity-100 p-2 text-slate-300 hover:text-red-500 transition-all">
            <Trash2 :size="18" />
          </button>
          
          <!-- አዲስ መሆኑን መግለጫ -->
          <div v-if="!n.read" class="absolute top-8 right-8 w-2 h-2 bg-emerald-500 rounded-full"></div>
        </div>
      </div>

    </div>
  </div>
</template>