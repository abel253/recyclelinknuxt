<script setup>
import { 
  Users, Package, CheckCircle, TrendingUp, 
  Search, ShieldAlert, Trash2, Loader2, 
  Download, Flag, BarChart3, FileText
} from 'lucide-vue-next'

const currentTab = ref('dashboard')

// 1. ዳታዎችን መሳብ
const { data: stats, pending: loadingStats } = await useFetch('/api/admin/stats')
const { data: allUsers, pending: loadingUsers, refresh: refreshUsers, error: userError } = await useFetch('/api/admin/users', { 
  default: () => [] 
})

// 2. የተስተካከለ የሪፖርት ማውረጃ
const downloadReport = () => {
  const statData = stats.value || { userCount: 0, activeListings: 0, soldListings: 0, totalVolume: 0 }
  
  let csv = "--- RECYCLELINK SYSTEM SUMMARY REPORT ---\n"
  csv += `Generated Date: ${new Date().toLocaleString()}\n\n`
  csv += "SYSTEM STATISTICS\n"
  csv += `Total Registered Users, ${statData.userCount}\n`
  csv += `Active Materials, ${statData.activeListings}\n`
  csv += `Verified Sales (Sold), ${statData.soldListings}\n`
  csv += `Total Platform Volume (ETB), ${statData.totalVolume}\n\n`

  if (allUsers.value && allUsers.value.length > 0) {
    csv += "USER DETAILS\nID,Full Name,Email,Role\n"
    allUsers.value.forEach(u => {
      csv += `${u.id},${u.fullName},${u.email},${u.role}\n`
    })
  } else {
    csv += "Note: No individual user records found in database.\n"
  }

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `RecycleLink_Report_${new Date().toISOString().slice(0,10)}.csv`
  a.click()
  window.URL.revokeObjectURL(url)
}

const deleteUser = async (userId) => {
  if(confirm("ይህ ተጠቃሚ ይጥፋ?")) {
    await $fetch(`/api/admin/users/${userId}`, { method: 'DELETE' })
    refreshUsers()
  }
}

const toggleRole = async (user) => {
  const newRole = user.role === 'ADMIN' ? 'USER' : 'ADMIN'
  try {
    await $fetch(`/api/admin/users/${user.id}`, {
      method: 'PUT',
      body: { role: newRole }
    })
    refreshUsers() 
  } catch (e) { alert("Role መቀየር አልተቻለም") }
}
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row font-sans pt-[90px]">
    
    <!-- SIDEBAR -->
    <aside class="w-72 bg-white border-r border-slate-200 p-8 hidden lg:flex flex-col sticky top-[90px] h-[calc(100vh-90px)]">
      <nav class="space-y-3">
        <button @click="currentTab = 'dashboard'" :class="currentTab === 'dashboard' ? 'active-link' : 'inactive-link'">
          <BarChart3 :size="18"/> Dashboard
        </button>
        <button @click="currentTab = 'users'" :class="currentTab === 'users' ? 'active-link' : 'inactive-link'">
          <Users :size="18"/> Users Control
        </button>
        <button @click="currentTab = 'reports'" :class="currentTab === 'reports' ? 'active-link' : 'inactive-link'">
          <Flag :size="18"/> Reports
        </button>
      </nav>
      <div class="mt-auto p-6 bg-slate-50 rounded-[30px] border border-slate-100">
        <div class="flex items-center gap-2 text-emerald-500 font-bold text-[10px] uppercase">
          <span class="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span> Server Live
        </div>
      </div>
    </aside>

    <!-- MAIN CONTENT -->
    <main class="flex-1 p-8 md:p-12 overflow-y-auto">
      <header class="flex justify-between items-end mb-12">
        <div>
          <h1 class="text-4xl font-black uppercase tracking-tighter text-slate-900">{{ currentTab }}</h1>
          <p class="text-slate-400 font-bold mt-2 text-[10px] uppercase tracking-[0.3em]">RecycleLink Ecosystem Control</p>
        </div>
        <button v-if="currentTab === 'reports'" @click="downloadReport" class="download-btn">
          <Download :size="16" /> Download Report
        </button>
      </header>

      <!-- TAB 1: DASHBOARD -->
      <div v-if="currentTab === 'dashboard'" class="space-y-12">
        <div v-if="loadingStats" class="grid grid-cols-1 md:grid-cols-4 gap-6">
           <div v-for="i in 4" class="h-32 bg-white rounded-[40px] animate-pulse border border-slate-100"></div>
        </div>
        
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="stat-card"><Users class="text-blue-500"/><p class="label">Total Users</p><h2>{{ stats?.userCount || 0 }}</h2></div>
          <div class="stat-card"><Package class="text-orange-500"/><p class="label">Active Materials</p><h2>{{ stats?.activeListings || 0 }}</h2></div>
          <div class="stat-card"><CheckCircle class="text-emerald-500"/><p class="label">Verified Sales</p><h2>{{ stats?.soldListings || 0 }}</h2></div>
          <div class="stat-card bg-emerald-600 text-white shadow-xl shadow-emerald-100 border-none">
            <TrendingUp class="text-emerald-100 mb-4"/><p class="label text-emerald-200">Total Volume</p>
            <h2 class="text-white">ETB {{ stats?.totalVolume?.toLocaleString() || 0 }}</h2>
          </div>
        </div>

        <section class="bg-white rounded-[40px] border border-slate-100 shadow-sm p-20 text-center">
            <div class="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
               <TrendingUp class="text-slate-200" />
            </div>
            <p class="text-xs font-black text-slate-400 uppercase tracking-widest">Ecosystem Monitoring Active</p>
        </section>
      </div>

      <!-- USERS CONTROL TAB -->
      <div v-if="currentTab === 'users'">
        <section class="bg-white rounded-[40px] border border-slate-200/60 shadow-sm overflow-hidden min-h-[400px]">
          
          <div v-if="loadingUsers" class="p-40 text-center"><Loader2 class="animate-spin mx-auto text-emerald-500" :size="32" /></div>
          
          <div v-else-if="userError" class="p-40 text-center text-red-500">
             <p class="font-bold">ዳታውን ከDatabase ማምጣት አልተቻለም።</p>
             <button @click="refreshUsers" class="mt-4 text-xs font-bold underline text-blue-500">እንደገና ሞክር</button>
          </div>

          <div v-else-if="allUsers && allUsers.length > 0" class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead class="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <tr>
                  <th class="p-6">User Profile</th>
                  <th class="p-6">Role Management</th>
                  <th class="p-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-50">
                <tr v-for="user in allUsers" :key="user.id" class="hover:bg-slate-50/50 transition-colors">
                  <!-- ተስተካክሏል፡ ስም እና ኢሜይል -->
                  <td class="p-6">
                    <div class="flex items-center gap-4">
                      <div class="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-black text-sm">
                        {{ user.fullName ? user.fullName[0] : 'U' }}
                      </div>
                      <div>
                        <p class="font-black text-slate-800 text-xs uppercase">{{ user.fullName }}</p>
                        <p class="text-[10px] text-slate-400 font-medium lowercase">{{ user.email }}</p>
                      </div>
                    </div>
                  </td>
                  
                  <!-- ተስተካክሏል፡ Role መቀየሪያ -->
                  <td class="p-6">
                    <div class="flex items-center gap-3">
                      <span class="text-[9px] font-black uppercase bg-slate-100 px-3 py-1 rounded-full text-slate-500 border border-slate-200">
                        {{ user.role }}
                      </span>
                      <button @click="toggleRole(user)" class="text-[9px] font-bold text-blue-500 hover:text-blue-700 underline underline-offset-4">
                        {{ user.role === 'ADMIN' ? 'Make User' : 'Make Admin' }}
                      </button>
                    </div>
                  </td>

                  <td class="p-6 text-right">
                    <button @click="deleteUser(user.id)" class="text-red-400 hover:text-red-600 p-2 transition-colors">
                      <Trash2 :size="18"/>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div v-else class="p-40 text-center">
             <Users class="mx-auto text-slate-100 mb-6" :size="64" />
             <h3 class="text-slate-400 font-black uppercase tracking-tighter text-xl">Database is empty</h3>
          </div>
        </section>
      </div>

      <!-- TAB 3: REPORTS -->
      <div v-else-if="currentTab === 'reports'" class="space-y-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div class="stat-card border-red-100 bg-red-50/20"><Flag class="text-red-400"/><p class="label text-red-500">Pending Flags</p><h2>12</h2></div>
           <div class="stat-card border-blue-100 bg-blue-50/20"><CheckCircle class="text-blue-400"/><p class="label text-blue-500">Resolved</p><h2>45</h2></div>
        </div>
        <div class="bg-white rounded-[40px] p-32 text-center border border-slate-100 shadow-sm">
           <FileText class="mx-auto text-slate-100 mb-8" :size="64" />
           <h3 class="font-black uppercase tracking-tighter text-slate-900 text-xl">System Logs Clear</h3>
           <p class="text-xs text-slate-400 mt-3 font-bold uppercase tracking-[0.2em]">Everything is running smoothly</p>
        </div>
      </div>

    </main>
  </div>
</template>

<style scoped>
.active-link { @apply flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 text-emerald-600 font-black text-[11px] uppercase tracking-widest; }
.inactive-link { @apply flex items-center gap-3 p-4 rounded-2xl text-slate-400 hover:bg-slate-50 font-black text-[11px] uppercase tracking-widest transition-all; }
.stat-card { @apply bg-white p-10 rounded-[40px] border border-slate-200/60 shadow-sm transition-all hover:translate-y-[-4px]; }
.stat-card .label { @apply text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1; }
.stat-card h2 { @apply text-4xl font-black text-slate-900 tracking-tighter; }
.download-btn { @apply flex items-center gap-3 bg-emerald-600 text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-900 transition-all shadow-xl shadow-emerald-100; }
</style>