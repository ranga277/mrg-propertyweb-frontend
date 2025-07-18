<template>
  <video
    v-if="isThumbnail"
    class="carousel__item"
    :style="{ 'min-height': thumbnailHeight + 'px' }"
    ref="dialogVideoPlayer"
   
    @click="slideTo(idx)"
  ></video>
  <video
    v-else
    
    ref="dialogVideoPlayer"
    :key="refreshKey"
    preload="auto"
    
    controls
    height="460"
    class="carousel__item"
    :style="{ 'min-height': galleryHeight + 'px' }"
  ></video>
<!-- <video
  v-else
  ref="dialogVideoPlayer"
  width="320"
  height="240"
  controls
>
</video> -->
 
<LoadingComponent
        :loadingText="'Please Wait...'"
        :loading="loadingVideo" />


</template>

<script>
import axios from "axios";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";
export default {
  data() {
    return {
      refreshKey: Math.random(),
      refreshKeyThumb: Math.random(),
      url: "",
      loadingVideo:false,
    };
  },
  props: {
    video: Object,
    galleryHeight: Number,
    isThumbnail: Boolean,
    slideTo: Function,
  },
  components:{
    LoadingComponent

  },
  created() {
    // this.fetchVideo(this.video.documentUrlOriginal);
    // this.url = this.video.documentUrlOriginal;
    this.loadAndPlayVideo();
    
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

async loadAndPlayVideo() {
  // this.url = this.video.documentUrlOriginal;
  this.loadingVideo = true; // show spinner
  try {
    const url =  this.video.documentUrlOriginal;// ensure this is defined in your component

    const file = await this.urlToFile(url, "video.mp4", "video/mp4");
    const blobUrl = URL.createObjectURL(file);

    // console.log(blobUrl);
    // this.url=blobUrl ;


    const video = this.$refs.dialogVideoPlayer;

    video.src = blobUrl;
    video.load(); // Ensures video is reloaded before playing

    // Optionally auto-play after load:
    // await video.play();
  } catch (error) {
    console.error("Error loading video:", error);
  } finally {
    this.loadingVideo = false;
  }

},
async urlToFile(url, filename, mimeType) {
  const response = await fetch(url);
  const blob = await response.blob();
  return new File([blob], filename, { type: mimeType });
}




  },
};
</script>

<style>
</style>