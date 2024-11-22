<template>
  <div v-if="activeTab === tabType.IMAGES" style="display: flex">
    <div style="width: 100px; height: 100%; flex: 1 0 auto">
      <ImageSliderComponent :galleryHeight="200" :thumbnailHeight="130" />
    </div>
  </div>
</template>

<script>
import ImageSliderComponent from "@/components/ImageSliderComponent.vue";
export default {
  props: {
    activeTab: String,
    tabType: Object,
  },
  components: {
    ImageSliderComponent,
  },
};
</script>


<style>
</style>