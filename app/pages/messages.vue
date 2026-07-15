<script setup>
// አስፈላጊ የሆኑ አይኮኖችና ነገሮችን እናምጣ
import { MessageSquare, ArrowRight, Package, Clock, Loader2 } from 'lucide-vue-next'
import { ref, onMounted } from 'vue'
definePageMeta({
  layout: 'dashboard'
})
const myId = ref(null)
const inbox = ref([])
const loading = ref(true)

// ከባክኤንድ የተላኩሉትን ቻቶች (Threads) ማምጣት
const fetchInbox = async () => {
  if (!myId.value) return
  try {
    const data = await $fetch('/api/messages/inbox', {
      query: { userId: myId.value }
    })
    inbox.value = data
  } catch (err) {
    console.error("Inbox fetching error:", err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  if (import.meta.client) {
    const storedId = localStorage.getItem('userId')
    if (storedId) {
      myId.value = storedId
      fetchInbox()
    } else {
      // Login ካላደረገ ወደ login ገጽ ይሂድ
      useRouter().push('/login')
    }
  }
})

// ሰዓቱን ለማስተካከል (Helper function)
const formatTime = (date) => {
  return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] pt-32 px-6 pb-20">
    <div class="max-w-5xl mx-auto">
      
      <!-- ገላጭ ርዕስ -->
      <div class="flex items-center justify-between mb-12">
        <div>
          <h1 class="text-5xl font-black uppercase tracking-tighter text-slate-900">Messages</h1>
          <p class="text-slate-400 font-medium mt-2">Manage your conversations with buyers and sellers.</p>
        </div>
        <div class="bg-emerald-50 px-6 py-3 rounded-2xl border border-emerald-100">
           <span class="text-emerald-600 font-black text-xs uppercase tracking-widest">
             {{ inbox.length }} Active Chats
           </span>
        </div>
      </div>

      <!-- Loading መጫኛ አኒሜሽን -->
      <div v-if="loading" class="flex flex-col items-center justify-center py-32 gap-4">
         <Loader2 class="animate-spin text-emerald-600" :size="40" />
         <p class="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Syncing your inbox...</p>
      </div>

      <!-- መልዕክት ከሌለ የሚታይ (Empty State) -->
      <div v-else-if="inbox.length === 0" class="bg-white p-24 rounded-[50px] text-center border border-slate-100 shadow-sm">
        <div class="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-200">
          <MessageSquare :size="48" />
        </div>
        <h3 class="text-2xl font-black uppercase text-slate-900">Your inbox is empty</h3>
        <p class="text-slate-400 mt-2 font-medium">When you contact a seller or a buyer contacts you, it will appear here.</p>
      </div>

      <!-- የቻት ዝርዝር (List) -->
      <div v-else class="grid gap-4">
        <NuxtLink 
          v-for="chat in inbox" 
          :key="chat.id"
          :to="`/contact/${chat.listingId}?otherId=${chat.otherUserId}`"
          class="group flex items-center justify-between p-8 bg-white rounded-[40px] border border-transparent hover:border-emerald-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          <div class="flex items-center gap-8">
            <!-- Profile Placeholder -->
            <div class="relative">
              <div class="w-20 h-20 bg-slate-900 text-white rounded-3xl flex items-center justify-center text-2xl font-black uppercase shadow-lg group-hover:bg-emerald-600 transition-colors">
                {{ chat.otherUserName.charAt(0) }}
              </div>
              <div class="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 border-4 border-white rounded-full"></div>
            </div>

            <div class="max-w-md">
              <div class="flex items-center gap-3 mb-1">
                <h3 class="font-black text-xl text-slate-900 uppercase tracking-tight">{{ chat.otherUserName }}</h3>
                <span class="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg text-[9px] font-black uppercase tracking-widest">
                  {{ chat.listingTitle }}
                </span>
              </div>
              <p class="text-slate-400 font-medium text-sm line-clamp-1 italic">
                "{{ chat.lastMessage }}"
              </p>
            </div>
          </div>
          
          <div class="flex flex-col items-end gap-4">
             <div class="flex items-center gap-2 text-slate-300">
                <Clock :size="12" />
                <span class="text-[10px] font-black uppercase tracking-widest">{{ formatTime(chat.time) }}</span>
             </div>
             <div class="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                <ArrowRight :size="20" />
             </div>
          </div>
        </NuxtLink>
      </div>

    </div>
  </div>
</template>

<style scoped>
/* ማንኛውም ስክሪፕት እዚህ መሆን የለበትም */
</style>