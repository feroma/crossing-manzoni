import Vue from 'vue'
// Testi alternativi (alt) delle immagini, per lingua: { filename: { it, en } }
import imageAlts from '~/data/alt.json'
import gsap from "gsap"
import ScrollToPlugin from "gsap/ScrollToPlugin"
import ScrollTrigger from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)
gsap.registerPlugin(ScrollToPlugin)
ScrollTrigger.config({
  //limitCallbacks: true,
  ignoreMobileResize: true
})


Vue.mixin({

  methods: {
    openBooking () {
      this.$store.commit('SET_BOOKING', true)
    },
    stripHtml (str) {
      str = str.replace("<br>", " ")
      return str.replace(/(<([^>]+)>)/gi, "")
    },
    ctaHref(cta){
      if (cta.href.substring(0, 4) !== 'http'
        && !cta.link
      ) {
        return this.ImageBaseUrl+cta.href
      }else{
        return cta.href
      }
    },
    clearDesc (desc) {
      if(desc){
        return desc.replace("<br>", " ")
      }else{
        return ''
      }
      //return desc;

    },
    // Testo semplice da una description HTML: <br> -> ", ", niente tag, entità comuni decodificate
    htmlToAlt (str) {
      if (!str) {
        return ''
      }
      return str
        .replace(/\s*<br\s*\/?>\s*/gi, ', ')
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&ndash;/g, '–')
        .replace(/&nbsp;/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
    },
    /**
     * Alt SEO di un'immagine, nella lingua corrente.
     * Ordine: campo `alt` dell'item (stringa o { it, en }), poi data/alt.json
     * cercato per filename, poi il fallback (di solito la description).
     */
    imgAlt (item, fallback = '') {
      if (!item) {
        return fallback
      }
      const lang = this.currentLang || 'en'
      const pick = alt => typeof alt === 'string' ? alt : (alt[lang] || alt.en || '')
      if (item.alt) {
        return pick(item.alt) || fallback
      }
      const filename = item.filename || ''
      const entry = imageAlts[filename] || imageAlts[filename.replace(/^\/+/, '')]
      return entry ? pick(entry) || fallback : fallback
    },
    clearSlug(fullPath){
      let check = fullPath.slice(-1);
      if(check ==='/' && fullPath.length >1 ){
        fullPath = fullPath.slice(0, -1);
      }
      return fullPath
    }
  },
  computed: {
    gridDebug () {
      return this.$store.getters.gridDebug
    },
    currentLang () {
      return this.$store.getters.getCurrentLanguage
    },
    currentSlug () {
      return this.$store.getters.getCurrentSlug
    },
    currentNavItem () {
      return this.$store.getters.getMenuItemBySlug(this.$store.getters.getCurrentSlug)
    },
    currentPage () {
      return this.$store.getters.getCurrentPage
    },
    pageTranslationId () {
      let currentItem = this.currentNavItem
      return currentItem.tid || false
    },
    fullNav () {
      return this.$store.getters.getFullNavigation.tree ? this.$store.getters.getFullNavigation : false
    },
    rooms () {
      return this.$store.getters.getMenuItemsByLang(this.currentLang, 'rooms')
    },
    infoModal () {
      return this.$store.getters.getInfoModal
    },
    loadingStatus () {
      return this.$store.getters.getLoadingStatus
    },
    siteOptions () {
      return this.$store.state.siteOptions
    },
    contacts () {
      return this.$store.getters.getContacts
    },
    ImageBaseUrl () {
      // definito in nuxt.config.js (env.imageBaseUrl)
      return process.env.imageBaseUrl
    },
    mediaModal(){
      return this.$store.getters.getMediaModal
    }

  }
})
