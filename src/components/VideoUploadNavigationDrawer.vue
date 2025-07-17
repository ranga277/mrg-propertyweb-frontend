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
      <v-icon @click="closeNavigationDrawer"> mdi-close </v-icon>
      <div class="main-txt-color-class" style="font-size: 18px">
        Video Uploader
      </div>
    </v-row>
    <v-row
      class="rowContainerWrapper"
      style="display: flex; flex-direction: column; flex: 1 0 auto"
    >
      <v-col style="display: flex; flex-direction: column; flex: 1 0 auto">
        <VideoUploadComponent
          :key="refreshKey"
          @video-items-emitted="videosEmitted"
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
          v-if="videos.length > 0"
          variant="outlined"
          :color="btnColor"
          width="200px"
          style="background-color: white; font-weight: bold"
          @click="addMoreBtnClicked"
          ><v-icon class="mr-3">mdi-plus-box</v-icon>Add More Videos</v-btn
        >
        <v-btn
          variant="outlined"
          :color="btnColor"
          width="200px"
          style="background-color: white; font-weight: bold"
          @click="saveVideos"
          >Save Videos</v-btn
        >
      </div>
    </div>
  </v-navigation-drawer>
  <LoadingComponent
    :loadingText="'Please Wait...'"
    :loading="circularLoading"
  />
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import CommonFunctions from "@/commons/CommonFunctions";
import { PropertyTypeEnums } from "@/commons/enums";
import EventBus from "@/commons/EventBus";
import Service from "@/services/api.service";
import { mapActions } from "vuex";
import VideoUploadComponent from "@/components/VideoUploadComponent.vue";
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
      videos: [],
      step: -1,
      defaultVideoUploaderOpen: false,
      circularLoading: false,
    };
  },
  components: {
    VideoUploadComponent,
    LoadingComponent,
  },
  methods: {
    ...mapActions(["setProcessing"]),
    addMoreBtnClicked() {
      EventBus.emit("add-more-video-btn-clicked");
    },
    videosEmitted(items) {
      this.videos = items;
    },
    saveVideos() {
      if (this.videos.length > 0) {
        this.setProcessing(true);
        for (let index = 0; index < this.videos.length; index++) {
          const element = this.videos[index];
          this.createDocument(
            element.file,
            element.sortIndex,
            element.name,
            this.videos.length,
            index
          );
        }
      } else {
        this.Alert.error("No videos found!", true);
      }
    },
    closeNavigationDrawer() {
      this.resetData();
      this.refreshKey = Math.random();
    },
    openDrawer(obj) {
      this.detailObj = JSON.parse(JSON.stringify(obj.data));
      this.defaultVideoUploaderOpen = obj.defaultVideoUploaderOpen;
      this.drawer = true;
    },
    resetData() {
      this.drawer = false;
      this.documentName = "";
      this.description = "";
      this.file = null;
      this.url = "";
      this.detailObj = {};
      this.videos = [];
      this.step = -1;
    },
    createDocument(file, sortIndex, name, videosLength, index) {
      this.circularLoading = true;
      const startIndex = this.detailObj.attachedVideos.length;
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
              videosLength,
              this.step
            );
            this.detailObj.attachedVideos.push(response.data);
            this.step = this.step + 1;
            if (videosLength - 1 == this.step) this.successComplete();
            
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
      this.Alert.success("Videos uploaded successfully!", false);
      if (this.detailObj.propertyClass == PropertyTypeEnums.APARTMENT) {
        EventBus.emit(
          "video-upload-data-emitted",
          this.detailObj.attachedVideos
        );
        this.updateApartment(this.detailObj);
      } else if (this.detailObj.propertyClass == PropertyTypeEnums.HOUSE) {
        EventBus.emit(
          "video-upload-data-emitted",
          this.detailObj.attachedVideos
        );
        this.updateHouse(this.detailObj);
      } else if (this.detailObj.propertyClass == PropertyTypeEnums.LAND) {
        EventBus.emit(
          "video-upload-data-emitted",
          this.detailObj.attachedVideos
        );
        this.updateLand(this.detailObj);
      }
      this.setProcessing(false);
      this.closeNavigationDrawer();
    },
    updateApartment(requestObj) {
      const options = {
        data: requestObj,
      };

      Service.updateApartment(
        options,
        (res) => {
          if (res && this.defaultVideoUploaderOpen) {
            EventBus.emit("refresh-data-after-defaultVideoUploaderOpen");
            this.defaultVideoUploaderOpen = false;
          }
          this.circularLoading = false;
        },
        (err) => {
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
          if (res && this.defaultVideoUploaderOpen) {
            EventBus.emit("refresh-data-after-defaultVideoUploaderOpen");
            this.defaultVideoUploaderOpen = false;
          }
          this.circularLoading = false;
        },
        (err) => {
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
          if (res && this.defaultVideoUploaderOpen) {
            EventBus.emit("refresh-data-after-defaultVideoUploaderOpen");
            this.defaultVideoUploaderOpen = false;
          }
          this.circularLoading = false;
        },
        (err) => {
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
    getMediaType(file) {
      return CommonFunctions.getMediaType(file);
    },
    getDocumentType(detailObj) {
      return CommonFunctions.getDocumentType(detailObj);
    },
  },
  mounted() {
    EventBus.on("open-drawer-new-video-upload", this.openDrawer);
  },
  beforeUnmount() {
    EventBus.off("open-drawer-new-video-upload", this.openDrawer);
  },
};
</script>

<style></style>
