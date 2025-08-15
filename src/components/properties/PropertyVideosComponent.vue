<template>
  <div
    v-if="activeTab === tabType.VIDEOS"
    style="display: flex; flex-direction: column; flex: 1 0 auto"
  >
    <div
      style="display: flex; justify-content: flex-end; align-items: center"
      v-if="!showOnlySubTabs && hasEditPropertyAccess(propertyDetailObj)"
    >
      <v-btn
        v-if="items.length > 0"
        variant="outlined"
        :color="btnColor"
        class="px-4"
        style="background-color: white; font-weight: bold"
        @click="changeVideoOrder"
        ><v-icon class="mr-3">mdi-pencil</v-icon>Change Video Order</v-btn
      >
      <v-btn
        variant="outlined"
        :color="btnColor"
        class="px-4 ml-3"
        style="background-color: white; font-weight: bold"
        @click="addMoreVideos"
        ><v-icon class="mr-3">mdi-plus-box</v-icon
        >{{
          items
            ? items.length > 0
              ? "Add More Videos"
              : "Add Videos"
            : "Add Videos"
        }}</v-btn
      >
    </div>
    <div
      v-if="items.length > 0"
      style="border-radius: 10px; display: flex; flex-direction: column"
      :style="{
        height: isBuyerRequirementMode ? 'none' : '100px',
        flex: isBuyerRequirementMode ? 'none' : '1 0 auto',
        'overflow-y': isBuyerRequirementMode ? 'none' : 'auto',
      }"
      class="main-v-card-border-color-class list-wrapper-background-color mt-3"
    >
      <VideoSliderComponent
        :galleryHeight="200"
        :thumbnailHeight="120"
        :galleryWidth="'100%'"
        :videos="items"
      />
    </div>
    <div
      v-else
      style="
        flex: 1 0 auto;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 10px;
        font-size: 20px;
        font-weight: bold;
      "
      class="main-v-card-border-color-class list-wrapper-background-color mt-3"
    >
      Videos not found
    </div>
  </div>
</template>
  
  <script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import { mapActions } from "vuex";
import VideoSliderComponent from "@/components/VideoSliderComponent.vue";
import EventBus from "@/commons/EventBus";
import Service from "@/services/api.service";
import { mapGetters } from "vuex";
import { UserRoleEnums } from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";

export default {
  data() {
    return {
      btnColor: ColorVariables.mainBtnColor,
      loading: false,
      items: [],
      detailObj: {},
    };
  },
  props: {
    activeTab: String,
    tabType: Object,
    propertyDetailObj: Object,
    showOnlySubTabs: Boolean,
    isBuyerRequirementMode: Boolean,
  },
  components: {
    VideoSliderComponent,
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  watch: {
    propertyDetailObj: function (val) {
      if (Object.keys(val).length > 0) {
        this.detailObj = val;
        this.getDocumentItems(val.attachedVideos);
      } else this.detailObj = {};
    },
  },
  methods: {
    ...mapActions(["setProcessing"]),
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    hasEditPropertyAccess(propertyDetailObj) {
      if (
        Object.keys(propertyDetailObj).length > 0 &&
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        if (this.getUserDetails.transactionType == "RENT") {
          return propertyDetailObj.rentAgentId == this.getUser.id;
        } else if (this.getUserDetails.transactionType == "SELL") {
          return propertyDetailObj.sellAgentId == this.getUser.id;
        }
      } else {
        return Object.keys(propertyDetailObj).length > 0;
      }
    },
    statusChanged(status) {
      this.detailObj.status = status;
    },
    videoUploadEmit(items) {
      if (items.length > 0) {
        for (let index = 0; index < items.length; index++) {
          var element = items[index];
          const options = {
            isThumb: true,
            id: element.documentId,
          };
          const optionsOriginal = {
            isThumb: false,
            id: element.documentId,
          };
          element.documentUrl = element.received
            ? Service.getMedia(options) + "&random=" + Math.random()
            : "";
          element.documentUrlOriginal = element.received
            ? Service.getMedia(optionsOriginal) + "&random=" + Math.random()
            : "";
          // element.documentUrlOriginal = this.getVideoData(
          //   optionsOriginal,
          //   element
          // );
          if (this.items.length > 0) {
            var findIndex = this.items.findIndex(
              (x) => x.documentId == element.documentId
            );
            if (findIndex != -1) {
              this.items[findIndex] = element;
            } else {
              this.items.push(element);
            }
          } else {
            this.items.push(element);
          }
        }
        this.getDocumentItems(this.items);
        EventBus.emit(
          "transfer-videos-updation-details-to-other-property-detail-component",
          this.items
        );
      }
    },
    closeNavigationDrawer() {
      this.items = [];
      this.detailObj = {};
    },
    changeVideoOrder() {
      var obj = JSON.parse(JSON.stringify(this.detailObj));
      obj.attachedVideos = this.items;
      EventBus.emit("open-drawer-change-video-order", obj);
    },
    addMoreVideos() {
      var obj = JSON.parse(JSON.stringify(this.detailObj));
      obj.attachedVideos = this.items;
      var defaultVideoUploaderOpen = false;
      EventBus.emit("open-drawer-new-video-upload", {
        data: obj,
        defaultVideoUploaderOpen: defaultVideoUploaderOpen,
      });
    },
    async getDocumentItems(items) {
      this.loading = true;
      var tempArr = [];
      if (items && items.length > 0) {
        tempArr = items;
        for (const element of tempArr) {
          const options = {
            responseType: "blob",
            isThumb: true,
            id: element.documentId,
          };
          const optionsOriginal = {
            responseType: "blob",
            isThumb: false,
            id: element.documentId,
          };

          element.documentUrl = element.received
            ? Service.getMedia(options) + "&random=" + Math.random()
            : "";
          element.documentUrlOriginal = element.received
            ? Service.getMedia(optionsOriginal) + "&random=" + Math.random()
            : "";

          // Ensure you await the response for the original video URL
          // element.documentUrlOriginal = await this.getVideoData(
          //   optionsOriginal,
          //   element
          // );
          console.log(
            "element.documentUrlOriginal: ",
            element.documentUrlOriginal
          );
        }

        // Sort the items after all async operations are completed
        tempArr.sort(function (a, b) {
          return a.sortIndex - b.sortIndex;
        });
      }
      console.log("this.items: ", this.items);
      this.items = tempArr;
      this.loading = false;
    },
    convertBlobToBase64(blob) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob); // Convert to Base64
      });
    },
    async getVideoData(options, document) {
      return Service.getVideoData(
        options,
        async (res) => {
          if (res) {
            const blob = new Blob([res.data], {
              type: "video/mp4, video/mpeg, video/webm, video/ogg, video/x-msvideo, video/x-matroska",
            });
            // const base64Data = await this.convertBlobToBase64(blob);
            const base64Data = URL.createObjectURL(blob);
            var returnURL = "";
            if (options.isThumb) {
              if (document.received) {
                returnURL = base64Data;
              } else {
                returnURL = "";
              }
            } else {
              if (document.received) {
                returnURL = base64Data;
              } else {
                returnURL = "";
              }
            }
            console.log("returnURL: ", returnURL);
          }
        },
        (err) => {
          console.log(err);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong!",
            true
          );
        }
      );
    },
    updationDone(items) {
      if (items.length > 0 && this.detailObj.documents.length > 0) {
        for (let index = 0; index < items.length; index++) {
          const element = items[index];
          var findIndex = this.detailObj.documents.findIndex(
            (x) => x.documentId == element.documentId
          );
          if (findIndex != -1) this.detailObj.documents[findIndex] = element;
          else this.detailObj.documents.push(element);
        }
      } else {
        for (let index = 0; index < items.length; index++) {
          const element = items[index];
          this.detailObj.documents.push(element);
        }
      }
    },
     videoEmitted(items) {
      this.items = items;
    },
  },
  mounted() {
    EventBus.on("property-status-change-emitted", this.statusChanged);
    EventBus.on(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.on("video-upload-data-emitted", this.videoUploadEmit);
    EventBus.on(
      "transfer-document-updation-details-to-other-property-detail-component",
      this.updationDone
    );
     EventBus.on("videos-items-after-sorting-emitted", this.videoEmitted);
  },
 
  beforeUnmount() {
    EventBus.off("property-status-change-emitted", this.statusChanged);
    EventBus.off(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.off("video-upload-data-emitted", this.videoUploadEmit);
    EventBus.off(
      "transfer-document-updation-details-to-other-property-detail-component",
      this.updationDone
    );
     EventBus.off("images-items-after-sorting-emitted", this.videoEmitted);
  },
};
</script>
  
  <style>
</style>
  