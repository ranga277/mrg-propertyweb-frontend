<template>
  <div style="flex: 1 0 auto; overflow-y: auto; height: 200px">
    <!-- <CustomMapWithAdvancedMarkers /> -->
    <ImageSliderComponent :galleryHeight="200" :thumbnailHeight="100" />
    <ImageUploadComponent />
    <v-btn @click="showPdfDialogClicked">view pdf</v-btn>
    <PdfViewerDialog
      :title="'View PDF'"
      :showDialog="showPdfDialog"
      @close-dialog="closePdfDialog"
    />
  </div>
</template>

<script>
// import CustomMapWithAdvancedMarkers from "@/components/googleMap/CustomMapWithAdvancedMarkers.vue";
import ImageSliderComponent from "@/components/ImageSliderComponent.vue";
import ImageUploadComponent from "@/components/ImageUploadComponent.vue";
import PdfViewerDialog from "@/components/mediaViewers/PdfViewerDialog.vue";
export default {
  components: {
    // CustomMapWithAdvancedMarkers,
    ImageSliderComponent,
    ImageUploadComponent,
    PdfViewerDialog,
  },
  data() {
    return {
      showPdfDialog: false,
    };
  },
  methods: {
    showPdfDialogClicked() {
      this.showPdfDialog = true;
    },
    closePdfDialog() {
      this.showPdfDialog = false;
    },
  },
};
</script>

<style>
</style>