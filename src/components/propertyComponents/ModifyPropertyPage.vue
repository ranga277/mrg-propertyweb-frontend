<template>
  <div class="content-wrap">
    <div class="d-flex align-center justify-center py-3">
      <v-tabs
        v-model="activeTab"
        :items="tabs"
        :color="primaryColor"
        style="background-color: white; border-radius: 10px"
      >
        <template v-slot:tab="{ item }">
          <v-tab
            :value="item.value"
            @click="changeTab(item.value)"
            :readonly="$route.params.id != 'x'"
          >
            <div class="d-flex flex-column" style="font-weight: bold">
              <span>{{ item.name }}</span>
            </div>
          </v-tab>
        </template>
      </v-tabs>
      <!-- <v-tabs
        style="
          background-color: #2ce1e620;
          border: solid 1px #2ce1e6;
          border-radius: 10px;
          color: #15acb1;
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
              background-color: #2ce1e620;
              border: solid 1px #d0d0d0;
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
      </v-tabs> -->
    </div>

    <AppartmentProperty
      v-if="activeTab == PropertyTypeEnums.APARTMENT"
      :type="activeTab"
      :id="$route.params.id"
    />
    <CommercialProperty
      v-if="activeTab == PropertyTypeEnums.COMMERCIAL_PROPERTY"
      :type="activeTab"
    />
    <HouseProperty
      v-if="activeTab == PropertyTypeEnums.HOUSE"
      :type="activeTab"
      :id="$route.params.id"
    />
    <LandProperty
      v-if="activeTab == PropertyTypeEnums.LAND"
      :type="activeTab"
    />
  </div>
</template>

<script>
import AppartmentProperty from "@/components/propertyComponents/AppartmentProperty.vue";
import CommercialProperty from "@/components/propertyComponents/CommercialProperty.vue";
import HouseProperty from "@/components/propertyComponents/HouseProperty.vue";
import LandProperty from "@/components/propertyComponents/LandProperty.vue";
import { PropertyTypeEnums } from "@/commons/enums";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";

export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      PropertyTypeEnums,
      activeTab: PropertyTypeEnums.APARTMENT,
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
          value: PropertyTypeEnums.APARTMENT,
        },
      ],
    };
  },
  components: {
    AppartmentProperty,
    CommercialProperty,
    HouseProperty,
    LandProperty,
  },
  created() {
    if (this.$route.query.type) {
      this.activeTab = this.$route.query.type;
    }
  },
  methods: {
    changeTab(type) {
      console.log("type", type);
      this.activeTab = type;
      if (this.$route.params.id == "x") {
        this.$router.replace({
          query: {
            type: type,
            id: this.$route.query.id,
            last: this.$route.query.last,
          },
        });
      }
    },
  },
};
</script>

<style scoped>
.selectedTab {
  background-color: white !important;
  /* border: 1px solid #0b2f74 !important; */
  border-radius: 10px !important;
  color: #15acb1;
  font-weight: bold;
}
</style>