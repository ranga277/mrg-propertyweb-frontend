<template>
  <v-row class="rowContainerWrapper">
    <v-card
      class="pa-2"
      style="display: flex; flex-direction: column; flex: 1 0 auto"
      flat
      color="transparent"
    >
      <div class="d-flex align-center justify-center">
        <div>
          <v-tabs
            style="
              background-color: rgba(228, 238, 255, 1);
              border: solid 1px rgba(170, 191, 255, 1);
              border-radius: 10px;
            "
            v-model="activeTab"
            :items="tabs"
            selectedClass="selectedTab"
          >
            <template v-slot:tab="{ item }">
              <v-tab
                :value="item.value"
                @click="changeTab(item.value)"
                style="
                  background-color: rgba(228, 238, 255, 1);
                  border: solid 1px rgba(228, 238, 255, 1);
                  border-radius: 10px;
                "
                selectedClass="selectedTab"
              >
                <div class="d-flex flex-column">
                  <span>{{ item.name }}</span>
                </div>
              </v-tab>
            </template>
          </v-tabs>
        </div>
      </div>
      <div class="d-flex align-center justify-center">
        <div>
          <v-tabs
            v-if="activeTab != tabType.COMMUNICATION_TRAIL"
            style="
              background-color: rgba(228, 238, 255, 1);
              border: solid 1px rgba(170, 191, 255, 1);
              border-radius: 10px;
            "
            v-model="activeSubTab"
            :items="subTabs"
            selectedClass="selectedTab"
          >
            <template v-slot:tab="{ item }">
              <v-tab
                :value="item.value"
                @click="changeSubTab(item.value)"
                style="
                  background-color: rgba(228, 238, 255, 1);
                  border: solid 1px rgba(228, 238, 255, 1);
                  border-radius: 10px;
                "
                selectedClass="selectedTab"
              >
                <div class="d-flex flex-column">
                  <span>{{ item.name }}</span>
                </div>
              </v-tab>
            </template>
          </v-tabs>
        </div>
      </div>

      <v-row class="rowContainerWrapper mt-2" style="background-color: #f9fafc; flex: 0;">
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
      <v-row class="rowContainerWrapper mb-2" style="background-color: #f9fafc; flex: 0;">
        <v-col class="pt-0">
          <span class="font-weight-black pr-2"> Property Type </span>
          <span> House </span>
        </v-col>
        <v-col class="pt-0">
          <span class="font-weight-black pr-2"> Transaction Type </span>
          <span> Rent </span>
        </v-col>
        <v-col class="pt-0">
          <span class="font-weight-black pr-2"> Price </span>
          <span> 100k/month </span>
        </v-col>
      </v-row>

      <PropertyDocsPredefinedComponent
        :activeTab="activeSubTab"
        :tabType="tabType"
      />
      <PropertyInfoComponent :activeTab="activeSubTab" :tabType="tabType" />
      <CommunicationTrailComponent :activeTab="activeTab" :tabType="tabType" />
      <PropertyImagesComponent :activeTab="activeSubTab" :tabType="tabType" />
      <PropertyDocsAdditonalComponent
        :activeTab="activeSubTab"
        :tabType="tabType"
      />
    </v-card>
  </v-row>
</template>
    
    <script>
import PropertyInfoComponent from "./PropertyInfoComponent.vue";
import PropertyDocsPredefinedComponent from "./PropertyDocsPredefinedComponent.vue";
import CommunicationTrailComponent from "./CommunicationTrailComponent.vue";
import PropertyImagesComponent from "./PropertyImagesComponent.vue";
import PropertyDocsAdditonalComponent from "./PropertyDocsAdditonalComponent.vue";

export default {
  data() {
    return {
      activeTab: "COMMUNICATION_TRAIL",
      tabType: {
        PROPERTY_DOCS: "PROPERTY_DOCS",
        PROPERTY_INFO: "PROPERTY_INFO",
        COMMUNICATION_TRAIL: "COMMUNICATION_TRAIL",
        PREDEFINED: "PREDEFINED",
        ADDITIONAL: "ADDITIONAL",
        INFO: "INFO",
        IMAGES: "IMAGES",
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
          name: "Communication Trail",
          value: "COMMUNICATION_TRAIL",
        },
      ],
      activeSubTab: "",
      subTabs: [],
    };
  },

  components: {
    PropertyInfoComponent,
    PropertyDocsPredefinedComponent,
    CommunicationTrailComponent,
    PropertyImagesComponent,
    PropertyDocsAdditonalComponent,
  },

  methods: {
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
          break;

        case "COMMUNICATION_TRAIL":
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
</style>
    