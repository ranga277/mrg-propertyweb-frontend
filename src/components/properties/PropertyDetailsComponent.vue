<template>
    
      <v-card class="pa-2" style="flex: 1" flat color="transparent">
        <div class="d-flex align-center justify-space-between">
          <div>
            <span class="font-weight-black"> City/State </span>
            <span> Kandy </span>
          </div>
          <div>
            <span class="font-weight-black"> Location/map </span>
            <span> Link </span>
          </div>
          <div>
            <span class="font-weight-black"> State </span>
            <span> Register </span>
          </div>
        </div>
    
        <div class="d-flex align-center justify-center mt-3">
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
    
        <div style="border: gainsboro solid 1px" class="mt-3 pa-3">
          <div class="d-flex align-center justify-space-between">
            <span class="font-weight-black"> Property Type </span>
            <span> House </span>
            <span class="font-weight-black"> Transaction Type </span>
            <span> Rent </span>
            <span class="font-weight-black"> Price </span>
            <span> 100k/month </span>
            <span class="font-weight-black"> Primary Agent </span>
            <span> Yes </span>
            <span></span><span></span><span></span>
          </div>
    
          <PropertyDocsComponent :activeTab="activeTab" :tabType="tabType" />
          <PropertyInfoComponent :activeTab="activeTab" :tabType="tabType" />
          <CommunicationTrailComponent :activeTab="activeTab" :tabType="tabType"  />
        </div>
      </v-card>
    </template>
    
    <script>
    
    import PropertyInfoComponent from "./PropertyInfoComponent.vue";
    import PropertyDocsComponent from "./PropertyDocsComponent.vue";
    import CommunicationTrailComponent from "./CommunicationTrailComponent.vue";
    
    export default {
      data() {
        return {
          activeTab: "COMMUNICATION_TRAIL",
          tabType: {
            PROPERTY_DOCS: "PROPERTY_DOCS",
            PROPERTY_INFO: "PROPERTY_INFO",
            COMMUNICATION_TRAIL: "COMMUNICATION_TRAIL",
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
        };
      },
    
      
      components:{
        PropertyInfoComponent,
        PropertyDocsComponent,
        CommunicationTrailComponent,
      },
    
      methods: {
        changeTab(type) {
          console.log("type", type);
          this.activeTab = type;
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
    