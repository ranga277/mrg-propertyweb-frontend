<template>
  <div class="video-uploader">
    <div class="upload-section">
      <input
        type="file"
        multiple
        accept="video/*"
        @change="handleFileChange"
        ref="fileInputVideo"
        class="file-input"
      />
    </div>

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
      <div
        class="video-container"
        v-for="(item, index) in videos"
        :key="item.sortIndex"
      >
      
        <video :src="item.url" controls class="video-preview"></video>
        <div class="video-details pa-2">
          <span>Video: {{ index + 1 }}</span>
          <v-icon color="white" @click="removeVideo(index)">mdi-close</v-icon>
        </div>
      </div>
    </VueDraggable>
    <div v-else class="upload-area-select">
      <v-icon size="60"> mdi-upload </v-icon>
      <p>Select videos here</p>
      <v-btn
        class="mt-2"
        variant="outlined"
        :color="btnColor"
        width="200px"
        style="background-color: white; font-weight: bold"
        @click="triggerFileInput"
        >Browse</v-btn
      >
    </div>
  </div>
</template>

<script>
import { VueDraggable } from "vue-draggable-plus";
import CommonFunctions from "@/commons/CommonFunctions";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import EventBus from "@/commons/EventBus";

export default {
  data() {
    return {
      videos: [],
      btnColor: ColorVariables.mainBtnColor,
    };
  },
  components: {
    VueDraggable,
  },
  watch: {
    videos: {
      handler: function (val) {
        this.$emit("video-items-emitted", val);
      },
      deep: true,
    },
  },
  mounted() {
    EventBus.on("add-more-video-btn-clicked", this.addMoreBtnClicked);
  },
  beforeUnmount() {
    EventBus.off("add-more-video-btn-clicked", this.addMoreBtnClicked);
  },
  methods: {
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
    addMoreBtnClicked() {
      this.triggerFileInput();
    },
    triggerFileInput() {
      this.$refs.fileInputVideo.click();
    },
    handleFileChange(event) {
      const selectedFiles = Array.from(event.target.files);
      var files = [];
      files = [...files, ...selectedFiles];
      var unsupportedFormatExist = false;
      for (let index = 0; index < files.length; index++) {
        const element = files[index];
        if (
          CommonFunctions.isAllowedMediaType(element, "VIDEO_DOCUMENT") == false
        ) {
          unsupportedFormatExist = true;
          break;
        }
      }
      if (unsupportedFormatExist)
        this.Alert.error(
          "Only support for video formats (e.g., mp4, avi, mkv, webm, ogg)",
          true
        );
      else {
        for (let index = 0; index < files.length; index++) {
          const element = files[index];
          const reader = new FileReader();
          reader.onload = () => {
            const sortIndex = index;
            this.videos.push({
              sortIndex: sortIndex,
              url: URL.createObjectURL(element),
              file: element,
              name: element.name,
            });
          };
          
          reader.readAsDataURL(element);
          this.$refs.fileInputVideo.value = null;
        }
      }
    },
    removeVideo(index) {
      this.videos.splice(index, 1);
      this.$refs.fileInputVideo.value = null;
    },
    getMediaType(file) {
      return CommonFunctions.getMediaType(file);
    },
  },
};
</script>

<style scoped>
.upload-area-select {
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 4px dashed black;
  border-radius: 10px;
  background-color: white;
  flex: 1 0 auto;
  align-items: center;
  justify-content: center;
}
.video-uploader {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1 0 auto;
}

.upload-section {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.file-input {
  display: none;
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
  justify-content: space-between;
  align-items: center;
  background-color: #fff;
}

.video-preview {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.video-details {
  display: flex;
  justify-content: space-between;
  width: 100%;
  position: absolute;
  top: 0;
  background-color: #0000005e;
  color: white;
}

.dragClass {
  cursor: pointer !important;
}
</style>
