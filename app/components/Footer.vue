<script setup>
import { 
  Leaf, Instagram, Twitter, Linkedin, Facebook, 
  Mail, MapPin, Send, ArrowUpRight, ShieldCheck, Globe
} from 'lucide-vue-next'

const currentYear = new Date().getFullYear()

const majorLinks = {
  marketplace: [
    { name: 'Browse Materials', path: '/marketplace' },
    { name: 'Industrial Plastics', path: '#' },
    { name: 'Metal & Paper Scraps', path: '#' },
    { name: 'Request Pickup', path: '#', highlight: true }
  ],
  platform: [
    { name: 'How it Works', path: '/about' },
    { name: 'Impact Stories', path: '#' },
    { name: 'Pricing Guide', path: '#' },
    { name: 'Help & Support', path: '/contact-us' }
  ]
}
</script>

<template>
  <!-- ፉተሩ ሙሉ ስክሪን እና ጥልቅ ቀለም (Premium Dark) እንዲሆን ተደርጓል -->
  <footer class="bg-[#0B0F19] pt-20 pb-10 overflow-hidden font-sans relative">
    
    <!-- የጀርባ ማስጌጫ (Subtle Glow) -->
    <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none"></div>
    <div class="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>

    <div class="max-w-[1800px] mx-auto px-6 md:px-16 lg:px-24 relative z-10">
      
      <!-- 1. MODERN & GLOSSY NEWSLETTER -->
      <div class="relative bg-white/5 border border-white/10 backdrop-blur-md rounded-[40px] p-8 md:p-12 mb-20 overflow-hidden group">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div class="space-y-4">
            <div class="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20">
               <span class="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
               <span class="text-[9px] font-black text-emerald-400 uppercase tracking-[0.3em]">Stay Updated</span>
            </div>
            <h2 class="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none">
              Revolutionizing <span class="text-emerald-400 italic">Waste.</span>
            </h2>
            <p class="text-slate-400 font-medium text-xs max-w-md leading-relaxed uppercase tracking-widest">
              Join Ethiopia's premier digital circular economy network.
            </p>
          </div>
          
          <div class="relative max-w-md lg:ml-auto w-full">
            <div class="flex p-2 bg-[#161B26] border border-white/5 rounded-[24px] focus-within:border-emerald-500/50 transition-all">
              <input 
                type="email" 
                placeholder="YOUR CORPORATE EMAIL" 
                class="flex-1 bg-transparent py-4 px-6 text-white text-[10px] font-black placeholder:text-slate-500 focus:outline-none uppercase tracking-widest"
              />
              <button class="bg-emerald-500 hover:bg-emerald-400 text-blue-950 px-8 py-4 rounded-[18px] font-black uppercase text-[10px] tracking-widest transition-all active:scale-95 flex items-center gap-2 group/btn shadow-xl shadow-emerald-500/10">
                Join <Send :size="14" class="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. FULLSCREEN CONTENT GRID -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
        
        <!-- Brand identity -->
        <div class="space-y-8">
          <NuxtLink to="/" class="flex items-center gap-3">
            <div class="bg-emerald-500 p-2.5 rounded-2xl text-blue-950 shadow-xl shadow-emerald-500/20">
               <Leaf :size="24" fill="currentColor" />
            </div>
            <span class="text-2xl font-black tracking-tighter uppercase text-white">
              Recycle<span class="text-emerald-400">Link</span>
            </span>
          </NuxtLink>
          <p class="text-slate-400 font-bold text-[11px] leading-relaxed uppercase tracking-widest max-w-[280px]">
            The intelligent bridge between waste and industrial wealth. Leading Ethiopia towards a cleaner tomorrow.
          </p>
          <div class="flex gap-3">
            <a href="#" class="social-btn"><Instagram :size="18" /></a>
            <a href="#" class="social-btn"><Twitter :size="18" /></a>
            <a href="#" class="social-btn"><Linkedin :size="18" /></a>
            <a href="#" class="social-btn"><Facebook :size="18" /></a>
          </div>
        </div>

        <!-- Marketplace -->
        <div>
          <h4 class="major-title">Trade Hub</h4>
          <ul class="space-y-4">
            <li v-for="link in majorLinks.marketplace" :key="link.name">
              <NuxtLink :to="link.path" :class="[link.highlight ? 'text-emerald-400' : 'text-slate-400', 'footer-link group']">
                {{ link.name }}
                <ArrowUpRight :size="14" class="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-emerald-400" />
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Platform -->
        <div>
          <h4 class="major-title">Ecosystem</h4>
          <ul class="space-y-4">
            <li v-for="link in majorLinks.platform" :key="link.name">
              <NuxtLink :to="link.path" class="footer-link group text-slate-400">
                {{ link.name }}
                <ArrowUpRight :size="14" class="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-emerald-400" />
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Contact Section (Styled) -->
        <div class="bg-white/5 border border-white/5 p-8 rounded-[35px] space-y-6">
          <h4 class="major-title !mb-0">HQ Presence</h4>
          <div class="space-y-5">
            <div class="flex items-start gap-4 group/item">
              <div class="w-10 h-10 rounded-xl bg-[#161B26] flex items-center justify-center text-emerald-500 border border-white/5 group-hover/item:border-emerald-500/30 transition-all shadow-lg">
                <MapPin :size="18" />
              </div>
              <p class="text-[10px] font-black uppercase tracking-widest text-slate-300 leading-tight">
                Addis Ababa, Ethiopia<br/>
                <span class="text-slate-500 font-bold">Merkato, Tekle Haymanot</span>
              </p>
            </div>
            <div class="flex items-center gap-4 group/item">
              <div class="w-10 h-10 rounded-xl bg-[#161B26] flex items-center justify-center text-emerald-500 border border-white/5 group-hover/item:border-emerald-500/30 transition-all shadow-lg">
                <Mail :size="18" />
              </div>
              <p class="text-[10px] font-black uppercase tracking-widest text-slate-300">hello@recyclelink.et</p>
            </div>
          </div>
        </div>

      </div>

      <!-- 3. PREMIUM BOTTOM BAR -->
      <div class="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
        <div class="flex items-center gap-4">
           <ShieldCheck class="text-emerald-500" :size="20" />
           <p class="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
             © {{ currentYear }} RECYCLELINK ETHIOPIA. <span class="text-slate-600">SECURE CLOUD PLATFORM.</span>
           </p>
        </div>
        
        <div class="flex items-center gap-10">
           <div class="flex items-center gap-2 text-slate-500">
             <Globe :size="14" />
             <span class="text-[9px] font-black uppercase tracking-widest">Global Standards</span>
           </div>
           <p class="text-[9px] font-black text-emerald-500 uppercase tracking-[0.4em] bg-emerald-500/10 px-4 py-1 rounded-full border border-emerald-500/20">V2.4 STABLE</p>
        </div>
      </div>

    </div>
  </footer>
</template>

<style scoped>
/* የርዕስ ስታይል */
.major-title {
  @apply text-white font-black uppercase text-[12px] tracking-[0.4em] mb-10 relative inline-block;
}

/* ከርዕሱ ስር ያለች አጭር መስመር */
.major-title::after {
  content: '';
  @apply absolute -bottom-3 left-0 w-8 h-[2px] bg-emerald-500;
}

/* የሊንኮች ስታይል */
.footer-link {
  @apply text-[11px] font-black uppercase tracking-[0.2em] hover:text-white transition-all flex items-center gap-2;
}

/* የማህበራዊ ሚዲያ በተኖች */
.social-btn {
  @apply w-11 h-11 rounded-[14px] bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:bg-emerald-500 hover:text-blue-950 hover:scale-110 transition-all shadow-lg;
}

/* Fullscreen smooth background */
footer {
  background: radial-gradient(circle at top right, rgba(16, 185, 129, 0.03) 0%, transparent 40%),
              radial-gradient(circle at bottom left, rgba(59, 130, 246, 0.03) 0%, transparent 40%),
              #0B0F19;
}
</style>