<template>


  <a :href="'https://www.crossingcondotti.it/'+currentLang" class="rome-banner">

    <img :src="ImageBaseUrl+'/roma.jpg'" class="img-fluid"
         :alt="imgAlt({ alt: { it: 'Camera di Crossing Condotti a Roma', en: 'Room at Crossing Condotti in Rome' } })">
    <span class="rome-link text-center">
          <span class="_text-small d-block">Visit our property in Rome</span>
          <span class="text-serif h4">Crossing Condotti</span>
        </span>
  </a>

</template>

<script>
export default {
  name: "RomeLink",
  data () {
    return {

      show: false
    }
  },
  computed: {
    currentLang () {

      return this.$store.getters.getCurrentLanguage === 'en'?'':this.$store.getters.getCurrentLanguage

    },
    ImageBaseUrl () {
      // definito in nuxt.config.js (env.imageBaseUrl)
      return process.env.imageBaseUrl
    },
  },
  methods:{
  }
}
</script>

<style scoped>

</style>
