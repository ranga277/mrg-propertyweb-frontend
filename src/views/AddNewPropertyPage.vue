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
    <v-row class="rowContainerWrapper d-flex align-center px-2" style="flex: 0;width: 50%;">
        <div class="mr-2">
          Seller Name:
        </div>
        <v-text-field hide-details density="compact" variant="outlined" v-model="sellerName">
        </v-text-field>
    </v-row>
    <AddNewAppartment v-if="activeTab == 'Apartment'" :type="activeTab" :sellerName="sellerName" />
    <AddNewCommercialProperty v-if="activeTab == 'Commercial Property'" :type="activeTab" />
    <AddNewHouse v-if="activeTab == 'House'" :type="activeTab" />
    <AddNewLand v-if="activeTab == 'Land'" :type="activeTab" />
  </div>
</template>

<script>
import AddNewAppartment from '@/components/addPropertyComponents/AddNewAppartment.vue';
import AddNewCommercialProperty from '@/components/addPropertyComponents/AddNewCommercialProperty.vue';
import AddNewHouse from '@/components/addPropertyComponents/AddNewHouse.vue';
import AddNewLand from '@/components/addPropertyComponents/AddNewLand.vue';
export default {
  data() {
    return {
      activeTab: "Apartment",
      sellerName: "",
      tabs: [
        {
          name: "Land",
          value: "Land",
        },
        {
          name: "Commercial Property",
          value: "Commercial Property",
        },
        {
          name: "House",
          value: "House",
        },
        {
          name: "Apartment",
          value: "Apartment",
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