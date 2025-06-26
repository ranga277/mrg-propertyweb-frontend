<template>
  <div
    v-if="activeTab === tabType.IMAGES"
    style="display: flex; flex-direction: column; flex: 1 0 auto"
  >
    <!-- <div style="width: 100px; height: 100%; flex: 1 0 auto" class="mt-2"> -->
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
        @click="changeImageOrder"
        ><v-icon class="mr-3">mdi-pencil</v-icon>Change Image Order</v-btn
      >
      <v-btn
        variant="outlined"
        :color="btnColor"
        class="px-4 ml-3"
        style="background-color: white; font-weight: bold"
        @click="addMoreImages"
        ><v-icon class="mr-3">mdi-plus-box</v-icon
        >{{
          items
            ? items.length > 0
              ? "Add More Images"
              : "Add Images"
            : "Add Images"
        }}</v-btn
      >
    </div>
    <div
      v-if="items.length > 0"
      style="border-radius: 10px"
      :style="{
        height: isBuyerRequirementMode ? 'none' : '100px',
        flex: isBuyerRequirementMode ? 'none' : '1 0 auto',
        'overflow-y': isBuyerRequirementMode ? 'none' : 'auto',
      }"
      class="main-v-card-border-color-class list-wrapper-background-color mt-3"
    >
      <ImageSliderComponent
        :galleryHeight="200"
        :thumbnailHeight="120"
        :galleryWidth="'35%'"
        :images="items"
        @current-slide-emitted="currentSlideSelected"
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
      Images not found
    </div>

    <!-- </div> -->
  </div>
  <v-dialog v-model="dialogOpen" persistent content-class="carousel-wrapper">
    <v-card>
      <v-toolbar :color="primaryColor" flat density="compact">
        <v-toolbar-title style="color: white">Images List</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-toolbar-items>
          <v-btn color="white" icon @click="closeDialog">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar-items>
      </v-toolbar>
      <v-card-text class="pa-0">
        <v-carousel v-model="selectedIndex" height="80vh">
          <v-carousel-item
            v-for="(item, i) in items"
            :key="i"
            class="carousel-item-container"
          >
            <OriginalImageComponent :item="item" />
            <span 
            style="position: absolute; top: 10px; right: 10px">
              <v-btn
                variant="flat"
                icon
                color="red"
                @click="deleteImage(item);"
              >
                <v-icon>mdi-trash-can</v-icon>
              </v-btn>
            </span>
          </v-carousel-item>
        </v-carousel>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import { mapActions } from "vuex";
import ImageSliderComponent from "@/components/ImageSliderComponent.vue";
import EventBus from "@/commons/EventBus";
import Service from "@/services/api.service";
import { mapGetters } from "vuex";
import { UserRoleEnums } from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";
import OriginalImageComponent from "@/components/OriginalImageComponent.vue";
import { PropertyTypeEnums } from "@/commons/enums";


export default {
  data() {
    return {
      PropertyTypeEnums,
      dialogOpen: false,
      primaryColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      loading: false,
      items: [],
      detailObj: {},
      selectedIndex: 0,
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
    ImageSliderComponent,
    OriginalImageComponent,
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  watch: {
    propertyDetailObj: function (val) {
      if (Object.keys(val).length > 0) {
        // console.log("propertyDetailObj images: ", val);
        this.detailObj = val;
        this.getDocumentItems(val.attachedPhotos);
      } else this.detailObj = {};
    },
  },
  methods: {
    ...mapActions(["setProcessing"]),
    currentSlideSelected(index) {
      this.itemSelect(index);
    },
    itemSelect(index) {
      this.selectedIndex = index;
      this.dialogOpen = true;
    },
    closeDialog() {
      this.dialogOpen = false;
      this.selectedIndex = 0;
    },
    dialogConfirm() {
      this.dialogOpen = false;
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    hasEditPropertyAccess(propertyDetailObj) {
      if (
        Object.keys(propertyDetailObj).length > 0 &&
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        if (this.getUserDetails.transactionType == "RENT") {
          if (propertyDetailObj.rentAgentId == this.getUser.id) {
            return true;
          } else {
            return false;
          }
        } else if (this.getUserDetails.transactionType == "SELL") {
          if (propertyDetailObj.sellAgentId == this.getUser.id) {
            return true;
          } else {
            return false;
          }
        }
      } else {
        if (Object.keys(propertyDetailObj).length > 0) {
          return true;
        } else {
          return false;
        }
      }
    },
    statusChanged(status) {
      this.detailObj.status = status;
    },
    imageUploadEmit(items) {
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
          "transfer-images-updation-details-to-other-property-detail-component",
          this.items
        );
      }
    },
    closeNavigationDrawer() {
      this.items = [];
      this.detailObj = {};
    },
    
    changeImageOrder() {
      var obj = JSON.parse(JSON.stringify(this.detailObj));
      obj.attachedPhotos = this.items;
      EventBus.emit("open-drawer-change-image-order", obj);
    },
    addMoreImages() {
      var obj = JSON.parse(JSON.stringify(this.detailObj));
      obj.attachedPhotos = this.items;
      var defaultImageUploaderOpen = false;
      EventBus.emit("open-drawer-new-image-upload", {
        data: obj,
        defaultImageUploaderOpen: defaultImageUploaderOpen,
      });
    },
    getDocumentItems(items) {
      this.loading = true;
      var tempArr = [];
      if (items && items.length > 0) {
        tempArr = items;
        tempArr.forEach((element) => {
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
        });
        tempArr.sort(function (a, b) {
          return a.sortIndex - b.sortIndex;
        });
      }
      this.items = tempArr;
      this.loading = false;
    },
    updationDone(items) {
      console.log("here 2: ", items);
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
    imagesEmitted(items) {
      this.items = items;
    },

    deleteImage(item) {
      this.items = this.items.filter(
        (attachment) => attachment.documentId !== item.documentId
      );
      this.detailObj.attachedPhotos = this.items;
      if (this.detailObj.propertyClass == PropertyTypeEnums.APARTMENT) {
        this.updateApartment(this.detailObj);
      } else if (this.detailObj.propertyClass == PropertyTypeEnums.HOUSE) {
        this.updateHouse(this.detailObj);
      } else if (this.detailObj.propertyClass == PropertyTypeEnums.LAND) {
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
            this.Alert.success("Image Deleted!", false);
            this.setProcessing(false);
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
            this.Alert.success("Image Deleted!", false);
            this.setProcessing(false);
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
            this.Alert.success("Image Deleted!", false);
            this.setProcessing(false);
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
    EventBus.on("property-status-change-emitted", this.statusChanged);
    EventBus.on(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.on("image-upload-data-emitted", this.imageUploadEmit);
    EventBus.on(
      "transfer-document-updation-details-to-other-property-detail-component",
      this.updationDone
    );
    EventBus.on("images-items-after-sorting-emitted", this.imagesEmitted);
  },
  beforeUnmount() {
    EventBus.off("property-status-change-emitted", this.statusChanged);
    EventBus.off(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.off("image-upload-data-emitted", this.imageUploadEmit);
    EventBus.off(
      "transfer-document-updation-details-to-other-property-detail-component",
      this.updationDone
    );
    EventBus.off("images-items-after-sorting-emitted", this.imagesEmitted);
  },
};
</script>

<style></style>
