<script setup>
import {  Download,Printer,Wallet, CheckCircle2, ArrowDownRight, Package, Loader2, TrendingUp } from 'lucide-vue-next'
definePageMeta({
  layout: 'dashboard'
})
const router = useRouter()
const transactions = ref([])
const myId = ref(null)
const totalEarned = ref(0)
const loading = ref(true)

const printPage = () => {
  window.print()
}

const downloadReport = () => {
  if (transactions.value.length === 0) {
    alert("ምንም የሚወርድ የግብይት ታሪክ የለም!")
    return
  }

  // 1. የሪፖርቱ አርዕስት (Headers)
  const headers = ["Date", "Item", "Category", "Role", "Amount (ETB)", "Status"]
  
  // 2. ዳታውን ወደ CSV ፎርማት መቀየር
  const rows = transactions.value.map(t => [
    new Date(t.createdAt).toLocaleDateString(),
    t.listing.title,
    t.listing.category,
    t.sellerId == myId.value ? "Seller" : "Buyer",
    t.amount,
    t.status
  ])

  // 3. አርዕስቱን እና ዳታውን ማቀላቀል
  const csvContent = [headers, ...rows]
    .map(e => e.join(","))
    .join("\n")

  // 4. ፋይሉን መፍጠር እና ማውረድ (Download)
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.setAttribute("href", url)
  link.setAttribute("download", `RecycleLink_Report_${new Date().toLocaleDateString()}.csv`)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
const fetchWalletData = async () => {
  if (import.meta.client) {
    myId.value = localStorage.getItem('userId')
    try {
      // 1. የግብይት ታሪክ ማምጣት
      const data = await $fetch('/api/user/transactions', { query: { userId: myId.value } })
      transactions.value = data
      
      // 2. ጠቅላላ የተገኘውን ብር ማስላት (እኔ ሻጭ የሆንኩባቸውን ብቻ)
      totalEarned.value = data
        .filter(t => t.sellerId == myId.value)
        .reduce((sum, t) => sum + t.amount, 0)

    } catch (err) {
      console.error("Wallet error")
    } finally {
      loading.value = false
    }
  }
}

onMounted(() => fetchWalletData())


</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] pt-32 px-6 pb-20 font-sans text-slate-900 overflow-hidden">
    <div class="max-w-5xl mx-auto">
      
      <!-- የገጹ ርዕስ -->
      <div class="mb-12">
        <h1 class="text-5xl font-black uppercase tracking-tighter text-slate-900 leading-none">Your Wealth</h1>
        <p class="text-slate-400 font-bold mt-3 uppercase text-[10px] tracking-[0.3em]">Tracking your recycling success</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        <!-- የግራ በኩል ካርድ (Summary) -->
        <div class="lg:col-span-4 space-y-6">
          <div class="bg-slate-900 rounded-[50px] p-10 text-white shadow-2xl relative overflow-hidden">
            <div class="absolute -right-10 -bottom-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl"></div>
            <TrendingUp class="text-emerald-400 mb-6" :size="32" />
            <p class="text-[10px] font-black uppercase tracking-[0.3em] opacity-50 mb-2">Total Wealth Earned</p>
            <h2 class="text-5xl font-black tracking-tighter">
              ETB {{ totalEarned.toLocaleString() }}
            </h2>
          </div>

          <div class="bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm">
            <h4 class="font-black text-[10px] uppercase tracking-widest text-slate-400 mb-6">Completed Deals</h4>
            <div class="flex items-end gap-3">
              <span class="text-5xl font-black text-slate-900">{{ transactions.length }}</span>
              <span class="text-emerald-500 font-bold text-sm mb-2 uppercase">Trades</span>
            </div>
          </div>
        </div>
<!-- Transaction History Header ክፍል ውስጥ እንዲህ ተካው -->
<div class="flex items-center justify-between mb-10">
  <h3 class="text-xs font-black uppercase tracking-[0.3em] text-slate-400">
    Transaction History
  </h3>
  
  <!-- ማውረጃ ቁልፍ -->
  <button 
    @click="downloadReport" 
    class="flex items-center gap-2 px-5 py-2.5 bg-emerald-50 text-emerald-600 rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
  >
    <Download :size="14" />
    Download Report
  </button>
  <button 
      @click="printPage" 
      class="flex items-center gap-2 px-5 py-2.5 bg-slate-100 text-slate-600 rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-200 transition-all shadow-sm"
    >
      <Printer :size="14" />
      Print PDF
    </button>
</div>

        <!-- የቀኝ በኩል ዝርዝር (Transaction History) -->
        <div class="lg:col-span-8">
          <div class="bg-white rounded-[50px] p-10 border border-slate-100 shadow-sm min-h-[500px]">
            <h3 class="text-xs font-black uppercase tracking-[0.3em] text-slate-400 mb-10">Transaction History</h3>

            <div v-if="loading" class="flex justify-center py-20">
               <Loader2 class="animate-spin text-emerald-600" :size="40" />
            </div>

            <!-- ታሪክ ከሌለ -->
            <div v-else-if="transactions.length === 0" class="text-center py-20">
              <div class="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-200">
                <Package :size="32" />
              </div>
              <p class="text-slate-400 font-bold uppercase text-[10px] tracking-widest">No completed transactions yet</p>
            </div>

            <!-- የሽያጭ ዝርዝሮች -->
            <div v-else class="space-y-6">
              <div v-for="t in transactions" :key="t.id" class="flex items-center justify-between group">
                <div class="flex items-center gap-6">
                  <div class="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                    <CheckCircle2 :size="24" />
                  </div>
                  <div>
                    <h4 class="font-black text-slate-800 uppercase tracking-tight text-sm">{{ t.listing.title }}</h4>
                    <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      {{ new Date(t.createdAt).toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric'}) }} • COMPLETED
                    </p>
                  </div>
                </div>
                
                <div class="text-right">
                  <p :class="t.sellerId == myId ? 'text-emerald-600' : 'text-slate-900'" class="font-black text-xl tracking-tighter">
                    {{ t.sellerId == myId ? '+' : '-' }} ETB {{ t.amount.toLocaleString() }}
                  </p>
                  <p class="text-[9px] font-black text-slate-300 uppercase">{{ t.sellerId == myId ? 'Earnings' : 'Payment' }}</p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  </div>
</template>
<style scoped>
@media print {
  /* ከሪፖርቱ ውጭ ያሉ ነገሮችን ደብቅ */
  aside, nav, button {
    display: none !important; 
  }
  
  /* ዋናው ክፍል ሙሉ ስክሪን እንዲሆን */
  main {
    padding: 0 !important;
    margin: 0 !important;
  }

  .max-w-5xl {
    max-width: 100% !important;
  }
}
div{
max-width: 100% !important; 

}
</style>