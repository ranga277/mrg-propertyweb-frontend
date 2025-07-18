<template>
  <v-navigation-drawer
    class="customNavigationDrawer navigation-drawer-background-class"
    v-model="drawer"
    location="right"
    width="1000"
    style="display: flex; flex-direction: column"
    app
    temporary
    persistent
  >
    <v-row
      class="rowContainerWrapper pa-2"
      style="
        display: flex;
        gap: 10px;
        flex: 0;
        align-items: center;
        font-weight: bold;
        border-bottom: 1px solid #cbcbcb;
      "
    >
      <v-icon @click="closeNaviationdrawer"> mdi-close </v-icon>
      <div class="main-txt-color-class" style="font-size: 18px">
        Image Uploader
      </div>
    </v-row>
    <v-row
      class="rowContainerWrapper"
      style="display: flex; flex-direction: column; flex: 1 0 auto"
    >
      <v-col style="display: flex; flex-direction: column; flex: 1 0 auto">
        <ImageUploadComponent
          :key="refreshKey"
          @images-items-emitted="imagesEmitted"
        />
      </v-col>
    </v-row>
    <div
      class="pa-3 list-wrapper-background-color"
      style="border-top: 1px solid #cbcbcb"
    >
      <div
        style="
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          gap: 5%;
        "
      >
        <v-btn
          v-if="images.length > 0"
          variant="outlined"
          :color="btnColor"
          width="200px"
          style="background-color: white; font-weight: bold"
          @click="addMoreBtnClicked"
          ><v-icon class="mr-3">mdi-plus-box</v-icon>Add More Images</v-btn
        >
        <v-btn
          variant="outlined"
          :color="btnColor"
          width="200px"
          style="background-color: white; font-weight: bold"
          @click="saveImages"
          >Save Images</v-btn
        >
      </div>
    </div>
  </v-navigation-drawer>
  <LoadingComponent
        :loadingText="'Please Wait...'"
        :loading="circularLoading" />
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import CommonFunctions from "@/commons/CommonFunctions";
import { PropertyTypeEnums } from "@/commons/enums";
import EventBus from "@/commons/EventBus";
import Service from "@/services/api.service";
import { mapActions } from "vuex";
import ImageUploadComponent from "@/components/ImageUploadComponent.vue";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";

export default {
  data() {
    return {
      PropertyTypeEnums,
      drawer: false,
      dragging: false,
      loading: false,
      btnColor: ColorVariables.mainBtnColor,
      documentName: "",
      description: "",
      file: null,
      url: "",
      detailObj: {},
      refreshKey: Math.random(),
      images: [],
      step: -1,
      defaultImageUploaderOpen: false,
      circularLoading: false,
    };
  },
  components: {
    ImageUploadComponent,
    LoadingComponent
  },
  methods: {
    ...mapActions(["setProcessing"]),
    addMoreBtnClicked() {
      EventBus.emit("add-more-btn-clicked");
    },
    imagesEmitted(items) {
      this.images = items;
    },
    saveImages() {
      if (this.images.length > 0) {
        this.circularLoading = true;
        for (let index = 0; index < this.images.length; index++) {
          const element = this.images[index];
          console.log("new: ", element);
          this.createDocument(
            element.file,
            element.sortIndex,
            element.name,
            this.images.length,
            index
          );
        }
      } else {
        this.Alert.error("No images found!", true);
      }
    },
    removeFile() {
      this.file = null;
      this.url = "";
    },
    closeNaviationdrawer() {
      this.resetData();
      this.refreshKey = Math.random();
    },
    openDrawer(obj) {
      console.log("defaultImageUploaderOpen: ", obj.defaultImageUploaderOpen);
      this.detailObj = JSON.parse(JSON.stringify(obj.data));
      this.defaultImageUploaderOpen = obj.defaultImageUploaderOpen;
      this.drawer = true;
    },
    onDragOver() {
      this.dragging = true;
    },
    onDragLeave() {
      this.dragging = false;
    },
    onDrop(e) {
      this.dragging = false;
      this.loading = true;
      const droppedFiles = e.target.files || e.dataTransfer.files;
      if (!droppedFiles.length) return;
      const element = droppedFiles[0];
      const reader = new FileReader();
      reader.onload = () => {
        if (CommonFunctions.isAllowedMediaType(element, "PROPERTY_DOCUMENT")) {
          this.file = element;
          this.url = URL.createObjectURL(element);
        } else {
          this.Alert.error(
            "Only support for ( image/png, image/jpg, image/jpeg, image/webp, application/pdf )",
            true
          );
        }
      };
      reader.readAsDataURL(element);
      this.$refs.fileInputAddDocument.value = null;
    },
    selectFiles() {
      // console.log("Select file");
      this.$refs.fileInputAddDocument.click();
    },
    async onFileChange(e) {
      this.loading = true;
      var files = e.target.files || e.dataTransfer.files;

      if (!files.length) return;
      const element = files[0];
      const reader = new FileReader();
      reader.onload = () => {
        if (CommonFunctions.isAllowedMediaType(element, "PROPERTY_DOCUMENT")) {
          this.file = element;
          this.url = URL.createObjectURL(element);
        } else {
          this.Alert.error(
            "Only support for ( image/png, image/jpg, image/jpeg, image/webp, application/pdf )",
            true
          );
        }

        this.loading = false;
      };
      reader.readAsDataURL(element);
      this.$refs.fileInputAddDocument.value = null;
    },
    getMediaType(file) {
      return CommonFunctions.getMediaType(file);
    },
    resetData() {
      this.drawer = false;
      this.documentName = "";
      this.description = "";
      this.file = null;
      this.url = "";
      this.detailObj = {};
      this.images = [];
      this.step = -1;
    },
    getDocumentType(detailObj) {
      return CommonFunctions.getDocumentType(detailObj);
    },
    createDocument(file, sortIndex, name, imagesLength, index) {
      
      this.circularLoading = true;
      const startIndex = this.detailObj.attachedPhotos.length;
      let formData = new FormData();
      formData.append("referenceId", this.detailObj.pid);
      formData.append("name", name);
      formData.append("description", name);
      if (file) {
        formData.append("file", file);
        formData.append("mediaType", this.getMediaType(file));
      }
      formData.append("type", this.getDocumentType(this.detailObj));
      formData.append("sortIndex", startIndex + sortIndex);

      const options = {
        data: formData,
      };
      Service.createDocument(
        options,
        (response) => {
          if (response.status === 200) {
            console.log(
              "response.data: ",
              response.data,
              index,
              imagesLength,
              this.step
            );
            this.detailObj.attachedPhotos.push(response.data);
            this.step = this.step + 1;
            if (imagesLength - 1 == this.step) this.successComplete();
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
          this.circularLoading = false;
        }
      );
      
    },
    successComplete() {
      console.log("success called");
      this.Alert.success("Images uploaded successfully!", false);
      if (this.detailObj.propertyClass == PropertyTypeEnums.APARTMENT) {
        EventBus.emit(
          "image-upload-data-emitted",
          this.detailObj.attachedPhotos
        );
        this.updateApartment(this.detailObj);
      } else if (this.detailObj.propertyClass == PropertyTypeEnums.HOUSE) {
        EventBus.emit(
          "image-upload-data-emitted",
          this.detailObj.attachedPhotos
        );
        this.updateHouse(this.detailObj);
      } else if (this.detailObj.propertyClass == PropertyTypeEnums.LAND) {
        EventBus.emit(
          "image-upload-data-emitted",
          this.detailObj.attachedPhotos
        );
        this.updateLand(this.detailObj);
      }
      //here need to add update requests for types as well
      this.setProcessing(false);
      this.closeNaviationdrawer();
    },
    updateApartment(requestObj) {
      const options = {
        data: requestObj,
      };

      Service.updateApartment(
        options,
        (res) => {
          if (res && this.defaultImageUploaderOpen) {
            EventBus.emit("refresh-data-after-defaultImageUploaderOpen");
            this.defaultImageUploaderOpen = false;
          }
          this.circularLoading = false;
        },
        (err) => {
          console.log(err);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.circularLoading = false;
        }
      );
    },
    updateHouse(requestObj) {
      const options = {
        data: requestObj,
      };

      Service.updateHouse(
        options,
        (res) => {
          if (res && this.defaultImageUploaderOpen) {
            EventBus.emit("refresh-data-after-defaultImageUploaderOpen");
            this.defaultImageUploaderOpen = false;
          }
          this.circularLoading = false;
        },
        (err) => {
          console.log(err);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.circularLoading = false;
        }
      );
    },
    updateLand(requestObj) {
      const options = {
        data: requestObj,
      };

      Service.updateLand(
        options,
        (res) => {
          if (res && this.defaultImageUploaderOpen) {
            EventBus.emit("refresh-data-after-defaultImageUploaderOpen");
            this.defaultImageUploaderOpen = false;
          }
          this.circularLoading = false;
        },
        (err) => {
          console.log(err);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.circularLoading = false;
        }
      );
    },
  },
  mounted() {
    EventBus.on("open-drawer-new-image-upload", this.openDrawer);
  },
  beforeUnmount() {
    EventBus.off("open-drawer-new-image-upload", this.openDrawer);
  },
};
</script>

<style>
</style>