<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper">
      <v-col cols="12" class="colContainerWrapper px-3 pb-0">
        <v-row
          class="rowContainerWrapper"
          style="
            display: flex;
            flex: 0;
            justify-content: space-between;
            align-items: center;
          "
        >
          <div style="display: flex; align-items: center">
            <v-icon
              class="mr-3 pa-4 main-txt-color-class main-border-color-class"
              @click="goToProjectsPage"
              size="30"
              style="border-radius: 8px"
            >
              mdi-chevron-left
            </v-icon>
            <div
              style="font-size: 23px; font-weight: bold"
              class="main-txt-color-class"
            >
              {{
                $route.params.id != "x" ? "Update Project" : "Add New Project"
              }}
            </div>
          </div>
        </v-row>
        <div class="d-flex align-center justify-center pb-3">
          <v-tabs
            v-model="tabValue"
            :items="tabs"
            :color="primaryColor"
            style="background-color: white; border-radius: 10px"
          >
            <template v-slot:tab="{ item }">
              <v-tab
                :value="item.value"
                @click="tabValueChanged(item.value)"
                :readonly="$route.params.id != 'x'"
              >
                <div class="d-flex flex-column" style="font-weight: bold">
                  <span>{{ item.name }}</span>
                </div>
              </v-tab>
            </template>
          </v-tabs>
        </div>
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
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      PropertyTypeEnums,
      tabValue: PropertyTypeEnums.APARTMENT,
      tabs: [
        // { name: "Land", value: PropertyTypeEnums.LAND },
        // {
        //   name: "Commercial Property",
        //   value: PropertyTypeEnums.COMMERCIAL_PROPERTY,
        // },
        // { name: "House", value: PropertyTypeEnums.HOUSE },
        { name: "Apartment", value: PropertyTypeEnums.APARTMENT },
      ],
    };
  },
  components: {
    ApartmentProject,
  },
  methods: {
    goToProjectsPage() {
      if (this.$route.params.id == "x") {
        this.$router.push(
          "/properties/projects/"
        );

      } else {
        this.$router.push(
          "/properties/projects/" +
            this.$route.params.id +
            "/" +
            this.$route.query.type
        );
      }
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
  background-color: white !important;
  /* border: 1px solid #0b2f74 !important; */
  border-radius: 10px !important;
  color: #15acb1;
  font-weight: bold;
}

.Header {
  font-size: 24px;
  font-weight: bold;
}
</style>
