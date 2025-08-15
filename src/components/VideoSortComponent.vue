<template>
  <div class="video-uploader">
    <VueDraggable
      v-if="videos.length > 0"
      chosenClass="dragClass"
      :bubbleScroll="true"
      :scrollSensitivity="3000"
      :animation="150"
      v-model="videos"
      item-key="id"
      class="draggable-list"
      @start="onStart"
      @end="onEnd"
    >
      <div class="video-container" v-for="item in videos" :key="item.sortIndex">
          <v-btn
          icon
          size="small"
          class="position-absolute top-0 right-0"
          @click="deleteVideo(item)"
          style="z-index: 1; width: 25px; height: 25px"
        >
          <v-icon>mdi-close</v-icon> </v-btn
        >
        <video
          :src="item.documentUrlOriginal"
          alt="Uploaded video"
          class="video-preview"
          controls
        />
      </div>
    </VueDraggable>
  </div>
</template>
  
<script>
import { VueDraggable } from "vue-draggable-plus";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import EventBus from "@/commons/EventBus";

export default {
  data() {
    return {
      videos: [],
      btnColor: ColorVariables.mainBtnColor,
    };
  },
  created() {},
  components: {
    VueDraggable,
  },
  watch: {
    videos: {
      handler: function (val) {
        this.$emit("videos-items-after-sorting-emitted", val);
         console.log("video images", val);
      },
      deep: true,
    },
  },
  methods: {
    attachedVideosEmitted(items) {
      this.videos = items;
    },
    onStart(event) {
      event;
    },

    onEnd(event) {
      if (event && this.videos.length > 0) {
        this.videos.forEach((element, index) => {
          element.sortIndex = index;
        });
      }
    },

    handleFileUpload(event) {
      const files = event.target.files;
      if (files) {
        Array.from(files).forEach((file) => {
          const videoUrl = URL.createObjectURL(file);
          this.videos.push({
            documentUrl: videoUrl,
            id: Date.now(),
            sortIndex: this.videos.length,
          });
        });
      }
    },
    deleteVideo(item){
      this.videos = this.videos.filter( video => video.documentId !== item.documentId);

    }
  },
  mounted() {
    EventBus.on("attachedVideos-emitted", this.attachedVideosEmitted);
  },
  beforeUnmount() {
    EventBus.off("attachedVideos-emitted", this.attachedVideosEmitted);
  },
};
</script>
  
<style scoped>
.video-uploader {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1 0 auto;
}

.draggable-list {
  padding: 10px;
  border: 4px dashed black;
  border-radius: 10px;
  background-color: white;
  grid-auto-rows: max-content;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 3%;
  height: 100px;
  overflow-y: auto;
  flex: 1 0 auto;
}

.video-container {
  cursor: pointer;
  position: relative;
  width: 100%;
  height: 200px;
  border: 1px solid black;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #fff;
}

.video-preview {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.dragClass {
  cursor: pointer !important;
}
</style>