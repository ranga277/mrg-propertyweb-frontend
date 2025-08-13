<template>
  <div class="audio-player-container">
    <audio
      ref="dialogAudioPlayer"
      controls
      style="width: 100%;"
    >
      Your browser does not support the audio element.
    </audio>

    <LoadingComponent :loadingText="'Please Wait...'" :loading="circularLoading" />
    <!-- <v-progress-circular
      v-if="loadingAudio"
      indeterminate
      color="red"
      size="60"
      class="audio-spinner"
    /> -->
  </div>
</template>

<script>
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";
export default {
  data() {
    return {
      circularLoading:false,
  
    };
  },
  components: {
    LoadingComponent,
  },
  props: {
    audioSrc: String,
  },
  mounted() {
    this.loadAndPlay()
   
  },
  methods: {
    async loadAndPlay() {
      // this.setProcessing(true);
      this.circularLoading = true; // show spinner
      try {
        const url = this.audioSrc;
        

        const file = await this.urlToFile(url, "audio.mp3", "audio/mpeg");
        const blobUrl = URL.createObjectURL(file);

        const audio = this.$refs.dialogAudioPlayer;

        audio.src = blobUrl;
        audio.load(); // Ensures audio is reloaded before playing

        // Optionally auto-play after load:
        // await audio.play();
      } catch (error) {
        console.error("Error loading audio:", error);
      } finally {
        this.circularLoading = false;
        // this.setProcessing(false);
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
<style scoped>
.audio-player-container {
  position: relative;
  width: 100%;
}

.audio-spinner {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
  pointer-events: none;
}
</style>

