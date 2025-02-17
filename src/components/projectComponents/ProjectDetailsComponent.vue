<template>
  <v-row
    class="rowContainerWrapper"
    style="display: flex; flex: 1 0 auto"
  >
    <v-card
      style="display: flex; flex-direction: column; flex: 1 0 auto"
      flat
      color="transparent"
    >
      <!-- <v-row
        class="rowContainerWrapper mt-2"
        style="background-color: #f9fafc; flex: 0"
      >
        <v-col class="pb-2">
          <span class="font-weight-black pr-2"> City/State </span>
          <span> Kandy </span>
        </v-col>
        <v-col class="pb-2">
          <span class="font-weight-black pr-2"> Location/map </span>
          <span> Link </span>
        </v-col>
        <v-col class="pb-2">
          <span class="font-weight-black pr-2"> State </span>
          <span> Register </span>
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper mb-2"
        style="background-color: #f9fafc; flex: 0"
      >
        <v-col class="pt-0">
          <span class="font-weight-black pr-2"> Property Type </span>
          <span> House </span>
        </v-col>
        <v-col class="pt-0">
          <span class="font-weight-black pr-2"> Sales Division </span>
          <span> Rent </span>
        </v-col>
        <v-col class="pt-0">
          <span class="font-weight-black pr-2"> Price </span>
          <span> 100k/month </span>
        </v-col>
      </v-row> -->

      <!-- {{ selectedProperty }} -->
      <div
        class="main-v-card-border-color-class pa-3"
        style="
          border-radius: 10px;
          background-color: white;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          flex: 1 0 auto;
        "
      >
        <!-- <div
          v-if="!showOnlySubTabs"
          style="display: flex; justify-content: center; align-items: center"
        >
          <div>
            <v-tabs v-model="activeTab" :items="tabs" :color="primaryColor">
              <template v-slot:tab="{ item }">
                <v-tab :value="item.value" @click="changeTab(item.value)">
                  <div class="d-flex flex-column">
                    <span>{{ item.name }}</span>
                  </div>
                </v-tab>
              </template>
            </v-tabs>
          </div>
        </div>
        <div
          style="display: flex; justify-content: center; align-items: center"
          v-if="
            
            activeTab != tabType.PROMOTIONS
          "
        >
          <div>
            <v-tabs
              :color="primaryColor"
              v-model="activeSubTab"
              :items="subTabs"
            >
              <template v-slot:tab="{ item }">
                <v-tab :value="item.value" @click="changeSubTab(item.value)">
                  <div class="d-flex flex-column">
                    <span>{{ item.name }}</span>
                  </div>
                </v-tab>
              </template>
            </v-tabs>
          </div>
        </div> -->

        <!-- <PropertyDocsPredefinedComponent
          :activeTab="activeSubTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
        /> -->
        <div
          style="display: flex; flex: 1 0 auto;"
          v-if="
            propertyProjectDetailObj &&
            Object.keys(propertyProjectDetailObj).length > 0
          "
        >
          <ApartmentProjectInfo :projectRequestObj="propertyProjectDetailObj" />
        </div>

        <!-- <ProjectInfoComponent
          :activeTab="activeSubTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
          :propertyProjectDetailObj="propertyProjectDetailObj"
        /> -->
        <!-- <CommunicationTrailComponent
          :activeTab="activeTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
        />
        <PropertyImagesComponent
          :activeTab="activeSubTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
          :showOnlySubTabs="showOnlySubTabs"
        /> -->
        <!-- <PropertyDocsAdditonalComponent
          :activeTab="activeSubTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
        /> -->
        <!-- <PropertyStateChangeComponent
          :activeTab="activeTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
        /> -->
      </div>
    </v-card>
  </v-row>
</template>
    
    <script>
// import ProjectInfoComponent from "./ProjectInfoComponent.vue";
import ApartmentProjectInfo from "../properties/ProjectInfo/ApartmentProjectInfo.vue";
// import PropertyDocsPredefinedComponent from "./PropertyDocsPredefinedComponent.vue";
// import CommunicationTrailComponent from "./CommunicationTrailComponent.vue";
// import PropertyImagesComponent from "./PropertyImagesComponent.vue";
// import PropertyDocsAdditonalComponent from "./PropertyDocsAdditonalComponent.vue";
// import PropertyStateChangeComponent from "./PropertyStateChangeComponent.vue";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import EventBus from "@/commons/EventBus";
import { mapActions } from "vuex";
import Service from "@/services/api.service";
import { PropertyTypeEnums } from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";

export default {
  data() {
    return {
      propertyDetailObj: {},
      propertyProjectDetailObj: {},
      showDetails: true,
      activeTab: "PROPERTY_INFO",
      tabType: {
        PROPERTY_DOCS: "PROPERTY_DOCS",
        PROPERTY_INFO: "PROPERTY_INFO",
        PREDEFINED: "PREDEFINED",
        ADDITIONAL: "ADDITIONAL",
        INFO: "INFO",
        IMAGES: "IMAGES",
        PROMOTIONS: "PROMOTIONS",
      },
      tabs: [
        {
          name: "Property Docs",
          value: "PROPERTY_DOCS",
        },
        {
          name: "Property Info",
          value: "PROPERTY_INFO",
        },
        {
          name: "Promotions",
          value: "PROMOTIONS",
        },
      ],
      activeSubTab: "",
      subTabs: [],
      primaryColor: ColorVariables.mainTxtColor,
    };
  },

  components: {
    // ProjectInfoComponent,
    ApartmentProjectInfo,
    // PropertyDocsPredefinedComponent,
    // CommunicationTrailComponent,
    // PropertyImagesComponent,
    // PropertyDocsAdditonalComponent,
    // PropertyStateChangeComponent,
  },
  props: {
    selectedProperty: Object,
    initSelectedTab: String,
    showOnlySubTabs: Boolean,
    isPublic: Boolean,
  },
  created() {
    this.activeTab = this.initSelectedTab
      ? this.initSelectedTab
      : "COMMUNICATION_TRAIL";
    if (this.activeTab) {
      this.changeTab(this.activeTab);
    }
    this.propertyDetailObj = {};
    this.propertyProjectDetailObj = {};
    if (Object.keys(this.selectedProperty).length > 0) {
      // switch (this.selectedProperty.propertyClass) {
      //   case PropertyTypeEnums.APARTMENT:
      //     this.getApartment(this.selectedProperty.pid);
      //     break;
      //   case PropertyTypeEnums.HOUSE:
      //     this.getHouse(this.selectedProperty.pid);
      //     break;
      //   case PropertyTypeEnums.COMMERCIAL_PROPERTY:
      //     break;
      //   case PropertyTypeEnums.LAND:
      //     break;

      //   default:
      //     break;
      // }
      if (this.isPublic) {
        this.getPublicApartmentProject(this.selectedProperty.pid);
      } else {
        this.getApartmentProject(this.selectedProperty.pid);
      }
    }
  },
  mounted() {
    EventBus.on(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
  },
  beforeUnmount() {
    EventBus.off(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
  },
  watch: {
    selectedProperty: function (val) {
      this.propertyDetailObj = {};
      this.propertyProjectDetailObj = {};
      if (Object.keys(val).length > 0) {
        // switch (val.propertyClass) {
        //   case PropertyTypeEnums.APARTMENT:
        //     this.getApartment(val.pid);
        //     break;
        //   case PropertyTypeEnums.HOUSE:
        //     this.getHouse(val.pid);
        //     break;
        //   case PropertyTypeEnums.COMMERCIAL_PROPERTY:
        //     break;
        //   case PropertyTypeEnums.LAND:
        //     break;

        //   default:
        //     break;
        // }
        if (this.isPublic) {
          this.getPublicApartmentProject(val.pid);
        } else {
          this.getApartmentProject(val.pid);
        }
      }
    },
  },
  methods: {
    ...mapActions(["setProcessing"]),
    closeNavigationDrawer() {
      this.activeTab = "PROPERTY_DOCS";
      this.activeSubTab = "";
      this.subTabs = [];
      this.propertyDetailObj = {};
      this.propertyProjectDetailObj = {};
      this.showDetails = true;
    },
    getPublicPropertyDetails(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getPublicPropertyDetails(
        options,
        (response) => {
          this.propertyDetailObj = response.data;
          if (
            this.propertyDetailObj.projectId &&
            this.propertyDetailObj.propertyClass == PropertyTypeEnums.APARTMENT
          )
            this.getPublicApartmentProject(this.propertyDetailObj.projectId);
          this.setProcessing(false);
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.setProcessing(false);
        }
      );
    },
    getProperty(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getProperty(
        options,
        (response) => {
          this.propertyDetailObj = response.data;
          if (
            this.propertyDetailObj.projectId &&
            this.propertyDetailObj.propertyClass == PropertyTypeEnums.APARTMENT
          )
            this.getApartmentProject(this.propertyDetailObj.projectId);
          this.setProcessing(false);
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.setProcessing(false);
        }
      );
    },
    getApartment(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getApartment(
        options,
        (response) => {
          this.propertyDetailObj = response.data;
          if (this.propertyDetailObj.projectId)
            this.getApartmentProject(this.propertyDetailObj.projectId);
          this.setProcessing(false);
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.setProcessing(false);
        }
      );
    },
    getHouse(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getHouse(
        options,
        (response) => {
          this.propertyDetailObj = response.data;
          this.setProcessing(false);
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.setProcessing(false);
        }
      );
    },
    getPublicApartmentProject(id) {
      // this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getPublicApartmentProject(
        options,
        (response) => {
          this.propertyProjectDetailObj = response.data;
          // this.setProcessing(false);
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          // this.setProcessing(false);
        }
      );
    },
    getApartmentProject(id) {
      // this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getApartmentProject(
        options,
        (response) => {
          this.propertyProjectDetailObj = response.data;
          // this.setProcessing(false);
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          // this.setProcessing(false);
        }
      );
    },
    toggleDetails() {
      this.showDetails = !this.showDetails;
    },
    changeTab(type) {
      // console.log("type", type);
      this.activeTab = type;
      switch (type) {
        case "PROPERTY_DOCS":
          this.subTabs = [
            {
              name: "Predifined",
              value: "PREDEFINED",
            },
            {
              name: "Additional",
              value: "ADDITIONAL",
            },
          ];
          this.activeSubTab = "PREDEFINED";
          break;

        case "PROPERTY_INFO":
          this.subTabs = [
            {
              name: "Info",
              value: "INFO",
            },
            {
              name: "Images",
              value: "IMAGES",
            },
          ];
          this.activeSubTab = "INFO";
          console.log("heere");
          break;

        case "PROMOTIONS":
          this.subTabs = [];
          this.activeSubTab = "";
          break;

        default:
          break;
      }
    },
    changeSubTab(type) {
      // console.log("subType", type);
      this.activeSubTab = type;
    },
    getWithCommas(data) {
      return CommonFunctions.numberWithCommas(data);
    },
  },
};
</script>
    
    <style scoped>
.selectedTab {
  background-color: white !important;
  /* border: 1px solid #0b2f74 !important; */
  border-radius: 10px !important;
  color: black;
}
.selectedNewEntryUserType {
  background-color: #008b8b;
  color: white;
}
.Header {
  font-size: 24px;
  font-weight: bold;
}

.info-header {
  font-size: 14px;
  font-weight: bold;
}

.info-text {
  font-size: 14px;
}

.advertisement-note {
  background-color: rgb(252, 200, 69);
  padding: 5px;
}
</style>
    