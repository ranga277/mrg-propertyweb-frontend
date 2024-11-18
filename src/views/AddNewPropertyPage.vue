<template>
  <div class="content-wrap">
    <div class="d-flex align-center justify-center py-3">
      <v-tabs
        style="
          background-color: #2CE1E620;
          border: solid 1px #2CE1E6;
          border-radius: 10px;
          color: #15ACB1;
          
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
              background-color: #2CE1E620;
              border: solid 1px #D0D0D0;
              /* border-radius: 10px; */
              font-weight: bold;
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
    
    <AddNewAppartment v-if="activeTab == PropertyTypeEnums.APPARTMENT" :type="activeTab" :id="$route.params.id" />
    <AddNewCommercialProperty v-if="activeTab == PropertyTypeEnums.COMMERCIAL_PROPERTY" :type="activeTab" />
    <AddNewHouse v-if="activeTab == PropertyTypeEnums.HOUSE" :type="activeTab" />
    <AddNewLand v-if="activeTab == PropertyTypeEnums.LAND" :type="activeTab" />
  </div>
</template>

<script>
import AddNewAppartment from '@/components/addPropertyComponents/AddNewAppartment.vue';
import AddNewCommercialProperty from '@/components/addPropertyComponents/AddNewCommercialProperty.vue';
import AddNewHouse from '@/components/addPropertyComponents/AddNewHouse.vue';
import AddNewLand from '@/components/addPropertyComponents/AddNewLand.vue';
import { PropertyTypeEnums } from "@/commons/enums";
export default {
  data() {
    return {
      PropertyTypeEnums,
      activeTab: PropertyTypeEnums.APPARTMENT,
      sellerName: "",
      tabs: [
        {
          name: "Land",
          value: PropertyTypeEnums.LAND,
        },
        {
          name: "Commercial Property",
          value: PropertyTypeEnums.COMMERCIAL_PROPERTY,
        },
        {
          name: "House",
          value: PropertyTypeEnums.HOUSE,
        },
        {
          name: "Apartment",
          value: PropertyTypeEnums.APPARTMENT,
        },
      ],
    };
  },
  components: {
    AddNewAppartment,
    AddNewCommercialProperty,
    AddNewHouse,
    AddNewLand,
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
  color: #15ACB1;
  font-weight: bold;
}
</style>