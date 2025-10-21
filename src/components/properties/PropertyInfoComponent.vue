<template>
  <div v-if="activeTab === tabType.INFO" style="display: flex; flex: 1 0 auto">
    <v-row
      class="rowContainerWrapper mt-2"
      :style="{ 'overflow-y': scrollNotNeeded ? 'none' : 'auto' }"
    >
      <v-col
        class="pa-0"
        style="display: flex; flex-direction: column; gap: 10px; flex: 1 0 auto"
      >
        <!-- <v-row
          v-if="projectRequestObj && Object.keys(projectRequestObj).length > 0"
          class="rowContainerWrapper pa-2 main-v-card-border-color-class"
          style="
            border-radius: 10px;
            background-color: #f5f5f5;
            display: flex;
            justify-content: space-between;
            flex: 0;
            cursor: pointer;
          "
          @click="toggleProjectDetails"
        >
          <div>Project Details</div>
          <v-icon v-if="showProjectDetails" @click.stop="toggleProjectDetails">
            mdi-chevron-up
          </v-icon>
          <v-icon v-else @click.stop="toggleProjectDetails">
            mdi-chevron-down
          </v-icon>
        </v-row> -->
        <!-- <v-row
          v-if="
            showProjectDetails &&
            projectRequestObj &&
            Object.keys(projectRequestObj).length > 0
          "
          class="rowContainerWrapper"
          style="border-radius: 10px; border: 1px solid #d3d3d3; padding: 10px;"
          :style="{ 'overflow-y': scrollNotNeeded ? 'none' : 'auto' }"
        >
          <ApartmentProjectInfo :projectRequestObj="projectRequestObj" :isPublic="isPublic" />
        </v-row> -->
        <!-- <v-row
          class="rowContainerWrapper pa-2 main-v-card-border-color-class"
          style="
            border-radius: 10px;
            background-color: #f5f5f5;
            display: flex;
            justify-content: space-between;
            flex: 0;
            cursor: pointer;
          "
          @click="toggleUnitDetails"
        >
          <div>Unit Details</div>
          <v-icon v-if="showUnitDetails" @click.stop="toggleUnitDetails">
            mdi-chevron-up
          </v-icon>
          <v-icon v-else @click.stop="toggleUnitDetails">
            mdi-chevron-down
          </v-icon>
        </v-row> -->
        <v-row
          v-if="Object.keys(unitRequestObj).length > 0"
          class="rowContainerWrapper"
          style="border-radius: 10px; border: 1px solid #d3d3d3"
          :style="{ 'overflow-y': scrollNotNeeded ? 'none' : 'auto' }"
        >
          <ApartmentInfo
            :isPublic="isPublic"
            :isBuyerRequirementMode="isBuyerRequirementMode"
            :unitRequestObj="unitRequestObj"
            :projectRequestObj="projectRequestObj"
            v-if="unitRequestObj.propertyClass == PropertyTypeEnums.APARTMENT"
            :hideContactInfo="hideContactInfo"
          />
          <HouseInfo
            :isPublic="isPublic"
            :isBuyerRequirementMode="isBuyerRequirementMode"
            :unitRequestObj="unitRequestObj"
            v-if="unitRequestObj.propertyClass == PropertyTypeEnums.HOUSE "
            :hideContactInfo="hideContactInfo"
          />
          <LandInfo
            :isPublic="isPublic"
            :isBuyerRequirementMode="isBuyerRequirementMode"
            :unitRequestObj="unitRequestObj"
            v-if="unitRequestObj.propertyClass == PropertyTypeEnums.LAND"
            :hideContactInfo="hideContactInfo"
          />
        </v-row>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";

import EventBus from "@/commons/EventBus";
// import ApartmentProjectInfo from "@/components/properties/ProjectInfo/ApartmentProjectInfo.vue";
import ApartmentInfo from "@/components/properties/PropertyInfo/ApartmentInfo.vue";
import HouseInfo from "@/components/properties/PropertyInfo/HouseInfo.vue";
import LandInfo from "@/components/properties/PropertyInfo/LandInfo.vue";
import { PropertyTypeEnums } from "@/commons/enums";
import Service from "@/services/api.service";
import { mapActions } from "vuex";

export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      showProjectDetails: false,
      showUnitDetails: true,
      projectRequestObj: {},
      unitRequestObj: {},
      PropertyTypeEnums: PropertyTypeEnums,
    };
  },
  components: {
    // ApartmentProjectInfo,
    ApartmentInfo,
    HouseInfo,
    LandInfo,
  },
  props: {
    activeTab: String,
    tabType: Object,
    propertyDetailObj: Object,
    propertyProjectDetailObj: Object,
    isPublic: Boolean,
    scrollNotNeeded: Boolean,
    isBuyerRequirementMode: Boolean,
    hideContactInfo: Boolean,
  },
  created() {
    if (Object.keys(this.propertyDetailObj).length > 0) {
      console.log("propertyDetailObj info: ", this.propertyDetailObj);
      this.unitRequestObj = this.propertyDetailObj;
    } else {
      this.unitRequestObj = {};
    }
  },
  watch: {
    propertyDetailObj: function (val) {
      if (Object.keys(val).length > 0) {
        // console.log("propertyDetailObj info: ", val);
        this.unitRequestObj = val;
      } else {
        this.unitRequestObj = {};
      }
    },
    propertyProjectDetailObj: function (val) {
      if (Object.keys(val).length > 0) {
        console.log("propertyProjectDetailObj info: ", val);
        this.projectRequestObj = val;
      } else {
        this.projectRequestObj = {};
      }
    },
  },
  mounted() {
    EventBus.on(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.on("property-status-change-emitted", this.statusChanged);
    EventBus.on("property-data-edited", this.getProperty);
    EventBus.on("promotion-status-changed", this.getProperty);
  },
  beforeUnmount() {
    EventBus.off(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.off("property-status-change-emitted", this.statusChanged);
    EventBus.off("property-data-edited", this.getProperty);
    EventBus.off("promotion-status-changed", this.getProperty);
  },

  methods: {
    ...mapActions(["setProcessing"]),
    statusChanged(status) {
      this.unitRequestObj.status = status;
    },
    closeNavigationDrawer() {
      this.showProjectDetails = false;
      this.showUnitDetails = true;
      this.projectRequestObj = {};
      this.unitRequestObj = {};
    },
    toggleProjectDetails() {
      this.showProjectDetails = !this.showProjectDetails;
      this.showUnitDetails = !this.showUnitDetails;
      console.log("hdsh: ", this.showUnitDetails, this.showProjectDetails);
    },
    toggleUnitDetails() {
      this.showUnitDetails = !this.showUnitDetails;
      this.showProjectDetails = !this.showProjectDetails;
    },
    getProperty() {
      console.log("Inside get property");
      if (this.propertyDetailObj.propertyClass == PropertyTypeEnums.APARTMENT) {
        this.getApartmentDetails(this.propertyDetailObj.pid);
      } else if (
        this.propertyDetailObj.propertyClass == PropertyTypeEnums.HOUSE
      ) {
        this.getHouseDetails(this.propertyDetailObj.pid);
      } else if (
        this.propertyDetailObj.propertyClass == PropertyTypeEnums.LAND
      ) {
        this.getLandDetails(this.propertyDetailObj.pid);
      }
    },
    getApartmentDetails(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getApartment(
        options,
        (res) => {
          console.log(res.data);
          this.unitRequestObj = res.data;
        },
        (err) => {
          console.log(err);
        }
      );
    },
    getHouseDetails(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getHouse(
        options,
        (res) => {
          console.log("Got House", res.data);
          this.unitRequestObj = res.data;
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    getLandDetails(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getLand(
        options,
        (res) => {
          console.log(res.data);
          this.unitRequestObj = res.data;
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
  },
};
</script>

<style></style>
