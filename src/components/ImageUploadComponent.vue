<template>
  <div class="image-uploader">
    <div class="upload-section">
      <input
        type="file"
        multiple
        accept="image/*"
        @change="handleFileChange"
        ref="fileInputImage"
        class="file-input"
      />
      <!-- <button @click="triggerFileInput">Upload Images</button> -->
    </div>

    <VueDraggable
      v-if="images.length > 0"
      chosenClass="dragClass"
      :bubbleScroll="true"
      :scrollSensitivity="3000"
      :animation="150"
      v-model="images"
      item-key="id"
      class="draggable-list"
      @start="onStart"
      @end="onEnd"
    >
      <div
        class="image-container"
        v-for="(item, index) in images"
        :key="item.sortIndex"
      >
        <v-img
          :src="item.url"
          alt="Uploaded image"
          class="image-preview"
          lazy-src="@/assets/placeholder.png"
        />
        <div class="image-details pa-2">
          <span>Image: {{ index + 1 }}</span>
          <v-icon color="white" @click="removeImage(index)">mdi-close</v-icon>
        </div>
      </div>
    </VueDraggable>
    <div v-else class="upload-area-select">
      <v-icon size="60"> mdi-upload </v-icon>
      <p>Select files here</p>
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

    <!-- {{ images }} -->
  </div>
</template>
  
<script>
import { VueDraggable } from "vue-draggable-plus";
import Service from "@/services/api.service";
import CommonFunctions from "@/commons/CommonFunctions";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import EventBus from "@/commons/EventBus";

export default {
  data() {
    return {
      images: [],
      btnColor: ColorVariables.mainBtnColor,
    };
  },
  components: {
    VueDraggable,
  },
  watch: {
    images: {
      handler: function (val) {
        this.$emit("images-items-emitted", val);
      },
      deep: true,
    },
  },
  mounted() {
    EventBus.on("add-more-btn-clicked", this.addMoreBtnClicked);
  },
  beforeUnmount() {
    EventBus.off("add-more-btn-clicked", this.addMoreBtnClicked);
  },
  methods: {
    onStart(event) {
      event;
    },

    onEnd(event) {
      if (event && this.images.length > 0) {
        this.images.forEach((element, index) => {
          element.sortIndex = index;
        });
      }
    },
    addMoreBtnClicked() {
      this.triggerFileInput();
    },
    triggerFileInput() {
      this.$refs.fileInputImage.click();
    },
    handleFileChange(event) {
      const selectedFiles = Array.from(event.target.files);
      var files = [];
      files = [...files, ...selectedFiles];
      var unsupporttedFormatExist = false;
      for (let index = 0; index < files.length; index++) {
        const element = files[index];
        if (
          CommonFunctions.isAllowedMediaType(element, "IMAGE_DOCUMENT") == false
        ) {
          unsupporttedFormatExist = true;
          break;
        }
      }
      if (unsupporttedFormatExist)
        this.Alert.error(
          "Only support for ( image/png, image/jpg, image/jpeg )",
          true
        );
      else {
        // this.handleFileUpload(files);
        for (let index = 0; index < files.length; index++) {
          const element = files[index];
          const reader = new FileReader();
          reader.onload = () => {
            const sortIndex = index;
            this.images.push({
              sortIndex: sortIndex,
              url: URL.createObjectURL(element),
              file: element,
              name: element.name,
            });
          };
          reader.readAsDataURL(element);
          this.$refs.fileInputImage.value = null;
        }
      }
    },
    removeImage(index) {
      this.images.splice(index, 1);
      this.$refs.fileInputImage.value = null;
    },
    getMediaType(file) {
      return CommonFunctions.getMediaType(file);
    },
    uploadImage(image) {
      this.setProcessing(true);
      let formData = new FormData();
      formData.append("file", image);
      formData.append("mediaType", this.getMediaType(image));
      const options = {
        data: formData,
        id: this.batchDetails.id,
      };
      Service.createDocument(
        options,
        (response) => {
          if (response.status === 200) {
            this.documents.push(response.data);
            this.setProcessing(false);
          }
        },
        (error) => {
          this.setProcessing(false);
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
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
.image-uploader {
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
  /* display: flex;
  flex-wrap: wrap;
  gap: 1rem; */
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

.image-container {
  cursor: pointer;
  position: relative;
  width: 100%;
  height: 200px;
  border: 1px solid black;
  border-radius: 10px;
  /* overflow: hidden; */
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  /* padding: 5px; */
  background-color: #fff;
}

.image-preview {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.image-details {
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
  