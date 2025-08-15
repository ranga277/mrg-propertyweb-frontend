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
        Video Change Order
      </div>
    </v-row>
    <v-row
      class="rowContainerWrapper"
      style="display: flex; flex-direction: column; flex: 1 0 auto"
    >
      <v-col style="display: flex; flex-direction: column; flex: 1 0 auto">
        <VideoSortComponent
          :key="refreshKey"
          @videos-items-after-sorting-emitted="videosEmitted"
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
          variant="outlined"
          :color="btnColor"
          width="200px"
          style="background-color: white; font-weight: bold"
          @click="saveSortingOrder"
          >Save Sorting Order</v-btn
        >
      </div>
    </div>
  </v-navigation-drawer>
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import { PropertyTypeEnums } from "@/commons/enums";
import EventBus from "@/commons/EventBus";
import Service from "@/services/api.service";
import { mapActions } from "vuex";
import VideoSortComponent from "@/components/VideoSortComponent.vue";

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
    };
  },
  components: {
    VideoSortComponent,
  },
  methods: {
    ...mapActions(["setProcessing"]),
    videosEmitted(items) {
      console.log("items",items);
      this.videos = items;
      //  this.refreshKey = Math.random();
  
      EventBus.emit("videos-items-after-sorting-emitted", items);
    },
    async saveSortingOrder() {
      if (this.videos.length > 0) {
        this.setProcessing(true);
        this.successComplete(this.videos);
       
      } else {
        this.Alert.error("No videos found!", true);
      }
    },
    closeNaviationdrawer() {
      this.resetData();
      this.refreshKey = Math.random();
    },
    openDrawer(detailObj) {
      this.detailObj = JSON.parse(JSON.stringify(detailObj));
      EventBus.emit("attachedVideos-emitted", this.detailObj.attachedVideos);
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
    },
    successComplete(items) {
      if (this.detailObj.propertyClass == PropertyTypeEnums.APARTMENT) {
        this.detailObj.attachedVideos = items;
        
        this.updateApartment(this.detailObj);
      } else if (this.detailObj.propertyClass == PropertyTypeEnums.HOUSE) {
        this.detailObj.attachedVideos = items;
         this.refreshKey = Math.random();
        this.updateHouse(this.detailObj);
      } else if (this.detailObj.propertyClass == PropertyTypeEnums.LAND) {
        this.detailObj.attachedVideos = items;
        this.updateLand(this.detailObj);
      }
    },
    updateApartment(requestObj) {
      const options = {
        data: requestObj,
      };

      Service.updateApartment(
        options,
        (res) => {
          if (res.data) {
            this.Alert.success("Videos order successfully changed!", false);
            EventBus.emit(
              "video-upload-data-emitted",
              this.detailObj.attachedVideos
            );
            this.setProcessing(false);
             this.refreshKey = Math.random();
            this.closeNaviationdrawer();
          }
        },
        (err) => {
          console.log(err);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.setProcessing(false);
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
          if (res.data) {
            this.Alert.success("Videos order successfully changed!", false);
            EventBus.emit(
              "video-upload-data-emitted",
              this.detailObj.attachedVideos
            );
            this.setProcessing(false);
             this.refreshKey = Math.random();
            this.closeNaviationdrawer();
          }
        },
        (err) => {
          console.log(err);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.setProcessing(false);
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
          if (res.data) {
            this.Alert.success("Videos order successfully changed!", false);
            EventBus.emit(
              "video-upload-data-emitted",
              this.detailObj.attachedVideos
            );
            this.setProcessing(false);
             this.refreshKey = Math.random();
            this.closeNaviationdrawer();
          }
        },
        (err) => {
          console.log(err);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.setProcessing(false);
        }
      );
    },
  },
  mounted() {
    EventBus.on("open-drawer-change-video-order", this.openDrawer);
  },
  beforeUnmount() {
    EventBus.off("open-drawer-change-video-order", this.openDrawer);
  },
};
</script>

<style>
</style>
