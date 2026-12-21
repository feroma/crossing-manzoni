<template>
  <div class="ratings  row  justify-content-center flex-wrap" :class="item.class">

    <div class="rating-item text-center col"
         v-for="(rate,count)  in item.items"
         :key="'item-'+count">

      <div class="rate-title text-serif h3 mb-1 font-weight-light">
        {{ rate.title }}
      </div>
      <p class="rate-body mb-2" v-html="rate.body"/>
      <!-- voto disegnato in HTML (prima era uno svg per ogni voto): basta cambiare score/dots nel JSON -->
      <div class="rate-badge mb-1" :class="{ 'rate-badge--dots': rate.dots }"
           role="img"
           :aria-label="stripHtml(rate.image ? rate.image.description : rate.title + ' ' + rate.body)"
           :title="stripHtml(rate.image ? rate.image.description : rate.title + ' ' + rate.body)">
        <span v-if="rate.dots" class="rate-dots">
          <span v-for="n in (rate.dots_max || 5)" :key="'dot-'+n"
                class="rate-dot" :class="{ full: n <= rate.dots }"/>
        </span>
        <span v-else class="rate-score text-serif">{{ rate.score }}</span>
      </div>


    </div>

  </div>
</template>

<script>

export default {
  name: "LayoutRatings",
  data () {
    return {
      show: false
    }
  },
  components: {},
  computed: {},
  created () {
  },
  mounted () {
  },
  methods: {

  },
  props: {
    item: {
      type: Object,
      required: true
    }
  }

}
</script>
<style scoped>
.rate-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 56px;
  height: 56px;
  padding: 0 6px;
  border: 2px solid #B1AD95;
  color: #B1AD95;
}
.rate-score {
  font-size: 24px;
  line-height: 1;
}
.rate-badge--dots {
  border: 0;
  height: auto;
  padding: 0;
}
.rate-dots {
  display: flex;
  gap: 10px;
}
/* come tripadvisor-rating.svg: anello da 18px, pallino pieno al centro */
.rate-dot {
  position: relative;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid #B1AD95;
}
.rate-dot.full::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 8px;
  height: 8px;
  margin: -4px 0 0 -4px;
  border-radius: 50%;
  background: #B1AD95;
}
</style>
