<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper">
      <v-col cols="12" class="colContainerWrapper px-3 pb-0">
        <v-row
          class="rowContainerWrapper px-2 pb-2"
          style="
            display: flex;
            flex: 0;
            justify-content: space-between;
            align-items: center;
          "
        >
          <div class="Header main-txt-color-class">
            <v-btn
              class="mr-2 main-border-color-class"
              icon
              style="border-radius: 15px; background-color: transparent"
              @click="goToProjectsPage"
            >
              <v-icon style="color: #001d5a; font-weight: bold">
                mdi-chevron-left
              </v-icon>
            </v-btn>
            {{ $route.params.id != "x" ? "Update Project" : "Add New Project" }}
          </div>
        </v-row>
        <v-row class="rowContainerWrapper mb-5" style="flex: 0">
          <v-spacer></v-spacer>
          <v-tabs
            style="
              background-color: rgba(228, 238, 255, 1);
              border: solid 1px rgba(170, 191, 255, 1);
              border-radius: 10px;
            "
            v-model="tabValue"
            :items="tabs"
            selectedClass="selectedTab"
          >
            <template v-slot:tab="{ item }">
              <v-tab
                :value="item.value"
                @click="tabValueChanged(item.value)"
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
          <v-spacer></v-spacer>
        </v-row>
        <ApartmentProject
          v-if="tabValue == PropertyTypeEnums.APARTMENT"
          :type="tabValue"
          :id="$route.params.id"
        />
      </v-col>
    </v-row>
  </div>
</template>

<script>
import ApartmentProject from "@/components/projectComponents/ApartmentProject.vue";
import { PropertyTypeEnums } from "@/commons/enums";
export default {
  data() {
    return {
      PropertyTypeEnums,
      tabValue: PropertyTypeEnums.APARTMENT,
      tabs: [
        { name: "Land", value: PropertyTypeEnums.LAND },
        {
          name: "Commercial Property",
          value: PropertyTypeEnums.COMMERCIAL_PROPERTY,
        },
        { name: "House", value: PropertyTypeEnums.HOUSE },
        { name: "Apartment", value: PropertyTypeEnums.APARTMENT },
      ],
    };
  },
  components: {
    ApartmentProject,
  },
  methods: {
    goToProjectsPage() {
      this.$router.push("/properties/projects");
    },
    tabValueChanged(value) {
      this.tabValue = value;
    },
  },
};
</script>

<style lang="scss" scoped>
@import "@/assets/styles/common-scss-variables.scss";
.selectedTab {
  background-color: $main-txt-color !important;
  /* border: 1px solid #0b2f74 !important; */
  border-radius: 10px !important;
  color: white;
}

.Header {
  font-size: 24px;
  font-weight: bold;
}
</style>
