<template>
  <div id="home">
    <div class="header">
      <h1 class="title">积点实时监控系统</h1>
    </div>
    <div class="content">
      <div class="left">
        <trend />
        <seller />
      </div>
      <div class="middle">
        <maps />
        <rank />
      </div>
      <div class="right">
        <hot />
        <stock />
      </div>
    </div>
  </div>
</template>

<script>
import seller from '@/components/seller.vue'
import trend from '@/components/trend.vue'
import maps from '@/components/maps.vue'
import rank from '@/components/rank.vue'
import hot from '@/components/hot.vue'
import stock from '@/components/stock.vue'
export default {
  data: () => ({}),
  methods: {},
  components: {
    seller,
    trend,
    maps,
    rank,
    hot,
    stock
  }
}
</script>

<style lang="less" scoped>
  #home {
    color: #ffffff;
    background: #161522;

    .header {
      position: relative;
      font-size: 20px;
      height: 9vh;
      line-height: 9vh;
      text-align: center;
    }

    .content {
      padding: 0 0.3%;

      .left,
      .right {
        vertical-align: top;
        display: inline-block;
        width: 28%;
        margin: 0 0.5%;
      }

      .middle {
        vertical-align: top;
        display: inline-block;
        width: 41%;
        margin: 0 0.5%;
      }
    }
  }
</style>
