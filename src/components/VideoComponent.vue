<template>
  <video
    v-if="isThumbnail"
    class="carousel__item"
    :style="{ 'min-height': thumbnailHeight + 'px' }"
    :src="video.documentUrlOriginal"
    @click="slideTo(idx)"
  ></video>
  <video
    v-else
    :src="url ? url : ''"
    :key="refreshKey"
    preload="auto"
    controls
    height="460"
    class="carousel__item"
    :style="{ 'min-height': galleryHeight + 'px' }"
  ></video>
</template>

<script>
import axios from "axios";
export default {
  data() {
    return {
      refreshKey: Math.random(),
      refreshKeyThumb: Math.random(),
      url: "",
    };
  },
  props: {
    video: Object,
    galleryHeight: Number,
    isThumbnail: Boolean,
    slideTo: Function,
  },
  created() {
    // this.fetchVideo(this.video.documentUrlOriginal);
    this.url = this.video.documentUrlOriginal;
  },
  methods: {
    async fetchVideo(documentUrl) {
      try {
        const response = await axios.get(documentUrl, {
          responseType: "blob", // Ensures the response is treated as a binary Blob
        });

        // Log response headers for debugging
        console.log("Response Headers:", response.headers);

        // Check content-type to ensure it's a video
        if (response.headers["content-type"].startsWith("video/")) {
          // Create a Blob URL to use in the video tag
          const blob = new Blob([response.data], {
            type: response.headers["content-type"],
          });
          const videoUrl = URL.createObjectURL(blob);

          // Assign the Blob URL to your video tag's `src` property
          console.log("vido: ", videoUrl);
          this.url = videoUrl;
          if (this.isThumbnail) this.refreshKeyThumb = Math.random();
          else this.refreshKey = Math.random();
        } else {
          console.error(
            "Invalid content-type:",
            response.headers["content-type"]
          );
        }
      } catch (error) {
        console.error("Error fetching video:", error);
      }
    },
  },
};
</script>

<style>
</style>