<template>
  <div style="flex: 1 0 auto">
    <v-carousel
      height="100%"
      :key="refreshKey"
      show-arrows="hover"
    >
      <!-- <template #prev>
        <v-btn :color="primaryColor" variant="outlined" style="background-color: white;"
          class="custom-arrow custom-prev"
          @click="slideTo(currentSlide - 1)"
        >
          <v-icon>mdi-chevron-left</v-icon>
        </v-btn>
      </template>
      <template #next>
        <v-btn :color="primaryColor"
          class="custom-arrow custom-next"
          @click="slideTo(currentSlide + 1)"
        >
        <v-icon>mdi-chevron-right</v-icon>
        </v-btn>
      </template> -->
      <v-carousel-item v-for="(video, index) in videos" :key="index">
        <div
          style="
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
            height: 100%;
            background-color: #000000db;
          "
        >
          <VideoComponent
            :video="video"
            :galleryHeight="galleryHeight"
            :isThumbnail="false"
            :slideTo="slideTo"
          />
          <div
            style="
              margin-top: 10px;
              font-size: 16px;
              color: white;
              text-align: center;
            "
          >
            {{ video.name }}
          </div>
        </div>
      </v-carousel-item>
    </v-carousel>
  </div>
</template>
  
  <script>
import VideoComponent from "@/components/VideoComponent.vue";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";

export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      refreshKey: Math.random(),
      currentSlide: 0,
    };
  },
  components: {
    VideoComponent,
  },
  watch: {
    videos: {
      handler: function (val) {
        if (val) {
          this.refreshKey = Math.random();
        }
      },
      deep: true,
    },
  },
  props: {
    galleryHeight: Number,
    thumbnailHeight: Number,
    galleryWidth: String,
    videos: Array,
  },
  methods: {
    slideTo(nextSlide) {
      this.currentSlide = nextSlide;
    },
  },
};
</script>
  
  <style lang="scss">
@import "@/assets/styles/common-scss-variables.scss";
.v-carousel__item {
  display: flex;
  flex-direction: column;
}
</style>
  