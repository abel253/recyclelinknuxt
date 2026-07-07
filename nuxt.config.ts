// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03', // ወደ ዛሬው ቀን ዝጋው
  devtools: { enabled: true },

  // Tailwind እንዲሰራ ይህንን መስመር መጨመር አስፈላጊ ነው
  css: ['~/assets/css/main.css'],

  modules: ['@nuxtjs/tailwindcss'],

  // Nuxt 4 አወቃቀርን እንዲጠቀም
  future: {
    compatibilityVersion: 4,
  }
})