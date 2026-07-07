<script setup>
import { Mail, Phone, MapPin, Send, MessageSquare } from '@lucide/vue';
</script>

<template>
  <div class="w-full min-h-screen bg-[#fcfcfc] pt-40 px-[5vw] pb-20">
    <div class="grid lg:grid-cols-2 gap-24 items-start">
      <div class="space-y-12">
        <h1 class="text-8xl font-black uppercase tracking-tighter leading-none">GET IN <span class="text-emerald-600">TOUCH.</span></h1>
        <div class="space-y-6">
          <div class="flex items-center gap-6"><Mail class="text-emerald-600"/> <b>hello@recyclelink.com</b></div>
          <div class="flex items-center gap-6"><Phone class="text-emerald-600"/> <b>+251 911 00 00 00</b></div>
        </div>
      </div>

      <div class="bg-white rounded-[60px] p-12 shadow-2xl border border-slate-50">
        <h3 class="text-3xl font-black uppercase mb-8 flex items-center gap-3"><MessageSquare /> Send Message</h3>
        <form class="space-y-6">
          <input type="text" placeholder="Full Name" class="w-full p-5 bg-slate-50 rounded-2xl outline-none focus:ring-2 ring-emerald-500" />
          <input type="email" placeholder="Email Address" class="w-full p-5 bg-slate-50 rounded-2xl outline-none" />
          <textarea rows="4" placeholder="Your Message" class="w-full p-5 bg-slate-50 rounded-2xl outline-none"></textarea>
          <button class="w-full py-6 bg-black text-white rounded-[24px] font-black uppercase tracking-widest hover:bg-emerald-600 transition-all">
            <Send :size="18" class="inline mr-2" /> Send Message Now
          </button>
        </form>
      </div>
    </div>
  </div>
</template>