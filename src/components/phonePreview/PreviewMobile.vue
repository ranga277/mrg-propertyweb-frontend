<template>
  <div style="position: relative; height: 400px; width: 400px">
    <!-- <v-overlay
          :model-value="loading"
          persistent
          style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);"
          > -->
          <v-progress-circular
                  color="#001d5a"
                  indeterminate
                  size="64"     
                  v-if="loading"      
                  style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 999;"       
                ></v-progress-circular>
      <!-- </v-overlay> -->
    <img
      :src="require('@/assets/img/phone.png')"
      alt=""
      style="height: 400px; width: 400px"
    />
    <div
      style="
        display: flex;
        justify-content: center;
        width: 100%;
        position: absolute;
        top: 60px;
      "
    >
      <div class="cardItems" style="font-size: 20px; font-weight: 700">
        {{ mask }}
      </div>
    </div>
    <div
      style="
        position: absolute;
        top: 160px;
        padding-left: 10%;
        padding-right: 20%;
        max-width: 100%;
        height: 220px;
        overflow-y: auto;
      "
    >
      <div
        style="
          border: 1px solid #cbcbcb;
          border-radius: 10px;
          background-color: #e4eeff;
          max-width: 100%;
          padding: 10px;
        "
      >
        {{ message }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    mask: String,
    message: String,
    loading: Boolean,
  },
};
</script>

<style>
</style>