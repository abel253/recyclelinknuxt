export default defineNuxtConfig({
  compatibilityDate: '2024-04-03', 
  devtools: { enabled: true },

  // Tailwind እንዲሰራ ይህንን መስመር መጨመር አስፈላጊ ነው
  css: ['~/assets/css/main.css'],

  modules: ['@nuxtjs/tailwindcss', '@nuxt/icon'],

  // Nuxt 4 አወቃቀርን እንዲጠቀም
  future: {
    compatibilityVersion: 4,
  }, // <--- እዚህ ጋር ኮማ መኖር አለበት


  runtimeConfig: {
    pusherAppId: process.env.PUSHER_APP_ID,
    pusherSecret: process.env.PUSHER_SECRET,
    public: {
      pusherKey: process.env.PUSHER_KEY,
      pusherCluster: process.env.PUSHER_CLUSTER,
    }
  }
})