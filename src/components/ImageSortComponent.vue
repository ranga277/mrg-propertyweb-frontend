<template>
  <div class="image-uploader">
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
        class="position-relative"
        v-for="item in images"
        :key="item.sortIndex"
      >
      <v-btn
          icon
          size="small"
          class="position-absolute top-1 right-0"
          @click="deleteImage(item)"
          style="z-index: 1; width: 25px; height: 25px"
        >
          <v-icon>mdi-close</v-icon> </v-btn
        >
      <div class="image-container  mr-2 mt-2">
        
        <v-img
          :src="item.documentUrl"
          alt="Uploaded image"
          class="image-preview"
          lazy-src="@/assets/placeholder.png"
        />
      </div>
      </div>
    </VueDraggable>

    <!-- {{ images }} -->
  </div>
</template>

<script>
import { VueDraggable } from "vue-draggable-plus";
// import Service from "@/services/api.service";
// import CommonFunctions from "@/commons/CommonFunctions";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import EventBus from "@/commons/EventBus";

export default {
  data() {
    return {
      images: [],
      btnColor: ColorVariables.mainBtnColor,
    };
  },
  props: {},
  created() {},
  components: {
    VueDraggable,
  },
  watch: {
    images: {
      handler: function (val) {
        this.$emit("images-items-after-sorting-emitted", val);
        console.log("Sorted images", val);
      },
      deep: true,
    },
  },
  methods: {
    attachedPhotosEmitted(items) {
      this.images = items;
    },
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
    deleteImage(item) {
      this.images = this.images.filter(
        (attachment) => attachment.documentId !== item.documentId
      );
    }
  },
  mounted() {
    EventBus.on("attachedPhotos-emitted", this.attachedPhotosEmitted);
  },
  beforeUnmount() {
    EventBus.off("attachedPhotos-emitted", this.attachedPhotosEmitted);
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
