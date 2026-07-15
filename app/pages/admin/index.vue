<script setup>
import { 
  Users, Package, CheckCircle, TrendingUp, Trash2, Loader2, 
  Download, Flag, BarChart3, FileText, Settings2, Save, Upload, X
} from 'lucide-vue-next'

const currentTab = ref('dashboard')
const isSaving = ref(false)

// 1. ዳታዎችን መሳብ
const { data: stats } = await useFetch('/api/admin/stats')
const { data: allUsers, refresh: refreshUsers } = await useFetch('/api/admin/users')
const { data: companyData } = await useFetch('/api/company')

// 2. የፎርም ስቴት
const companyForm = ref({
  name: '', heroTitle: '', description: '', heroImage: '', stats: [], features: []
})

// ገጹ ሲከፈት የነበረውን ዳታ መጫኛ
watch(companyData, (newVal) => {
  if (newVal) {
    companyForm.value = { 
      ...newVal,
      stats: newVal.stats || [],
      features: newVal.features || []
    }
  }
}, { immediate: true })

// --- ምስልን ወደ Base64 የመቀየሪያ ሎጂክ ---
const handleImageUpload = (e) => {
  const file = e.target.files[0]
  if (file) {
    if (file.size > 2 * 1024 * 1024) {
      alert("ምስሉ ከ 2MB መብለጥ የለበትም!")
      return
    }
    const reader = new FileReader()
    reader.onload = (event) => {
      companyForm.value.heroImage = event.target.result // ምስሉ እዚህ ይቀመጣል
    }
    reader.readAsDataURL(file)
  }
}

// 3. ዳታውን ሴቭ ማድረጊያ
const updateCompany = async () => {
  isSaving.value = true
  try {
    await $fetch('/api/company/update', {
      method: 'PATCH',
      body: companyForm.value
    })
    alert("የፕላትፎርሙ መረጃ ተቀይሯል!")
  } catch (e) {
    alert("ማስተካከል አልተቻለም")
  } finally {
    isSaving.value = false
  }
}

const addStat = () => companyForm.value.stats.push({ number: '', label: '', icon: 'Leaf' })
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
        <button @click="currentTab = 'about'" :class="currentTab === 'about' ? 'active-link' : 'inactive-link'">
          <Settings2 :size="18"/> Company Info
        </button>
        <button @click="currentTab = 'reports'" :class="currentTab === 'reports' ? 'active-link' : 'inactive-link'">
          <Flag :size="18"/> Reports
        </button>
      </nav>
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
<!-- TAB: COMPANY INFO UPDATE -->
<div v-if="currentTab === 'about'" class="max-w-5xl space-y-8 pb-20">
  <section class="bg-white rounded-[40px] p-10 border border-slate-200 shadow-sm">
    <h2 class="text-2xl font-black uppercase tracking-tighter mb-8">Company Profile & About Page</h2>
    
    <div class="space-y-8">
      <!-- Image Upload Area -->
      <div class="space-y-3">
         <label class="input-label">Hero Background Image</label>
         <div class="relative group h-64 w-full bg-slate-50 rounded-[30px] border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden">
            <input type="file" @change="handleImageUpload" class="absolute inset-0 opacity-0 cursor-pointer z-10" accept="image/*" />
            <div v-if="!companyForm.heroImage" class="text-center">
               <Upload class="mx-auto text-slate-300 mb-2" :size="32" />
               <p class="text-[10px] font-black uppercase tracking-widest text-slate-400">Click to upload image</p>
            </div>
            <div v-else class="w-full h-full relative">
               <img :src="companyForm.heroImage" class="w-full h-full object-cover" />
            </div>
         </div>
      </div>

      <!-- Basic Info -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="input-label">Company Name</label>
          <input v-model="companyForm.name" class="admin-input" />
        </div>
        <div>
          <label class="input-label">Hero Title</label>
          <input v-model="companyForm.heroTitle" class="admin-input" />
        </div>
      </div>

      <div>
        <label class="input-label">General Description</label>
        <textarea v-model="companyForm.description" rows="3" class="admin-input"></textarea>
      </div>

      <!-- Mission & Vision -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-100">
        <div>
          <label class="input-label text-blue-600">Our Mission</label>
          <textarea v-model="companyForm.mission" rows="4" class="admin-input bg-blue-50/50"></textarea>
        </div>
        <div>
          <label class="input-label text-emerald-600">Our Vision</label>
          <textarea v-model="companyForm.vision" rows="4" class="admin-input bg-emerald-50/50"></textarea>
        </div>
      </div>

      <!-- Core Values -->
      <div class="pt-8 border-t border-slate-100">
         <div class="flex justify-between items-center mb-6">
            <h3 class="font-black text-xs uppercase tracking-widest text-blue-900">Core Values (DNA)</h3>
            <button @click="companyForm.coreValues = companyForm.coreValues || []; companyForm.coreValues.push({ title: '', description: '', icon: 'Star' })" class="text-[10px] font-black text-emerald-600 uppercase tracking-widest">+ Add Value</button>
         </div>
         <div v-for="(v, i) in companyForm.coreValues" :key="i" class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3 bg-slate-50 p-4 rounded-2xl relative group border border-slate-100">
            <input v-model="v.title" placeholder="Title (e.g. Trust)" class="admin-input bg-white" />
            <input v-model="v.icon" placeholder="Icon (e.g. Shield)" class="admin-input bg-white" />
            <input v-model="v.description" placeholder="Short description..." class="admin-input bg-white" />
            <button @click="companyForm.coreValues.splice(i, 1)" class="absolute -right-2 -top-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"><X :size="14"/></button>
         </div>
      </div>

      <!-- Stats -->
      <div class="pt-8 border-t border-slate-100">
         <div class="flex justify-between items-center mb-6">
            <h3 class="font-black text-xs uppercase tracking-widest text-blue-900">Platform Stats</h3>
            <button @click="companyForm.stats = companyForm.stats || []; companyForm.stats.push({ number: '', label: '', icon: 'Leaf' })" class="text-[10px] font-black text-emerald-600 uppercase tracking-widest">+ Add Stat</button>
         </div>
         <div v-for="(s, i) in companyForm.stats" :key="i" class="grid grid-cols-3 gap-3 mb-3 bg-slate-50 p-4 rounded-2xl relative group border border-slate-100">
            <input v-model="s.number" placeholder="Value (e.g. 10k)" class="admin-input bg-white" />
            <input v-model="s.label" placeholder="Label" class="admin-input bg-white" />
            <input v-model="s.icon" placeholder="Icon" class="admin-input bg-white" />
            <button @click="companyForm.stats.splice(i, 1)" class="absolute -right-2 -top-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100"><X :size="14"/></button>
         </div>
      </div>

      <!-- Services / Features -->
      <div class="pt-8 border-t border-slate-100">
         <div class="flex justify-between items-center mb-6">
            <h3 class="font-black text-xs uppercase tracking-widest text-blue-900">Services / Features</h3>
            <button @click="companyForm.features = companyForm.features || []; companyForm.features.push({ title: '', description: '', icon: 'Check' })" class="text-[10px] font-black text-emerald-600 uppercase tracking-widest">+ Add Service</button>
         </div>
         <div v-for="(f, i) in companyForm.features" :key="i" class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3 bg-slate-50 p-4 rounded-2xl relative group border border-slate-100">
            <input v-model="f.title" placeholder="Service Name" class="admin-input bg-white" />
            <input v-model="f.icon" placeholder="Icon" class="admin-input bg-white" />
            <input v-model="f.description" placeholder="Description" class="admin-input bg-white" />
            <button @click="companyForm.features.splice(i, 1)" class="absolute -right-2 -top-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100"><X :size="14"/></button>
         </div>
      </div>

      <button @click="updateCompany" :disabled="isSaving" class="w-full py-6 bg-blue-950 text-white rounded-3xl font-black uppercase text-sm tracking-widest hover:bg-emerald-600 transition-all shadow-xl flex items-center justify-center gap-3 mt-10">
         <Loader2 v-if="isSaving" class="animate-spin" :size="20" />
         <Save v-else :size="20" />
         {{ isSaving ? 'Saving Changes...' : 'Publish Company Update' }}
      </button>
    </div>
  </section>
</div>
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
.admin-input { @apply w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 font-bold text-sm outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all; }
.input-label { @apply block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-2; }
.active-link { @apply flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 text-emerald-600 font-black text-[11px] uppercase tracking-widest; }
.inactive-link { @apply flex items-center gap-3 p-4 rounded-2xl text-slate-400 hover:bg-slate-50 font-black text-[11px] uppercase tracking-widest transition-all; }
.stat-card { @apply bg-white p-10 rounded-[40px] border border-slate-200/60 shadow-sm transition-all hover:translate-y-[-4px]; }
.stat-card .label { @apply text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1; }
.stat-card h2 { @apply text-4xl font-black text-slate-900 tracking-tighter; }
.download-btn { @apply flex items-center gap-3 bg-emerald-600 text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-900 transition-all shadow-xl shadow-emerald-100; }
</style>