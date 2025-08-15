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
        Image Change Order
      </div>
    </v-row>
    <v-row
      class="rowContainerWrapper"
      style="display: flex; flex-direction: column; flex: 1 0 auto"
    >
      <v-col style="display: flex; flex-direction: column; flex: 1 0 auto">
        <ImageSortComponent
          :key="refreshKey"
          @images-items-after-sorting-emitted="imagesEmitted"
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
import ImageSortComponent from "@/components/ImageSortComponent.vue";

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
    };
  },
  components: {
    ImageSortComponent,
  },
  methods: {
    ...mapActions(["setProcessing"]),
    imagesEmitted(items) {
      console.log(items);
      this.images = items;
      
      EventBus.emit("images-items-after-sorting-emitted", items);
    },
    async saveSortingOrder() {
      if (this.images.length > 0) {
        this.setProcessing(true);
        this.successComplete(this.images);
      } else {
        this.Alert.error("No images found!", true);
      }
    },
    closeNaviationdrawer() {
      this.resetData();
      this.refreshKey = Math.random();
    },
    openDrawer(detailObj) {
      this.detailObj = JSON.parse(JSON.stringify(detailObj));
      EventBus.emit("attachedPhotos-emitted", this.detailObj.attachedPhotos);
      this.drawer = true;
    },
    resetData() {
      this.drawer = false;
      this.documentName = "";
      this.description = "";
      this.file = null;
      this.url = "";
      this.detailObj = {};
      this.images = [];
    },
    successComplete(items) {
      if (this.detailObj.propertyClass == PropertyTypeEnums.APARTMENT) {
        this.detailObj.attachedPhotos = items;
        this.updateApartment(this.detailObj);
      } else if (this.detailObj.propertyClass == PropertyTypeEnums.HOUSE) {
        this.detailObj.attachedPhotos = items;
        this.updateHouse(this.detailObj);
      } else if (this.detailObj.propertyClass == PropertyTypeEnums.LAND) {
        this.detailObj.attachedPhotos = items;
        this.updateLand(this.detailObj);
      }

      //here need to add update requests for types as well
    },
    updateApartment(requestObj) {
      const options = {
        data: requestObj,
      };

      Service.updateApartment(
        options,
        (res) => {
          if (res.data) {
            this.Alert.success("Images order successfully changed!", false);
            EventBus.emit(
              "image-upload-data-emitted",
              this.detailObj.attachedPhotos
            );
            this.setProcessing(false);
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
            this.Alert.success("Images order successfully changed!", false);
            EventBus.emit(
              "image-upload-data-emitted",
              this.detailObj.attachedPhotos
            );
            this.setProcessing(false);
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
            this.Alert.success("Images order successfully changed!", false);
            EventBus.emit(
              "image-upload-data-emitted",
              this.detailObj.attachedPhotos
            );
            this.setProcessing(false);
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
    EventBus.on("open-drawer-change-image-order", this.openDrawer);
  },
  beforeUnmount() {
    EventBus.off("open-drawer-change-image-order", this.openDrawer);
  },
};
</script>

<style></style>
