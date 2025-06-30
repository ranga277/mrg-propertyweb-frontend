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
              @click="goToBackPage"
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
                $route.params.id != "x" ? "Update Property" : "Add New Property"
              }}
            </div>
          </div>
        </v-row>
        <div class="d-flex align-center justify-center pb-3">
          <v-tabs
            v-model="activeTab"
            :items="tabs"
            :color="primaryColor"
            style="background-color: white; border-radius: 10px"
          >
            <template v-slot:tab="{ item }">
              <v-tab
                :value="item.value"
                :disabled="item.disabled"
                @click="changeTab(item.value)"
                :readonly="$route.params.id != 'x'"
              >
                <div class="d-flex flex-column" style="font-weight: bold">
                  <span>{{ item.name }}</span>
                </div>
              </v-tab>
            </template>
          </v-tabs>
        </div>

        <AppartmentProperty
          v-if="activeTab == PropertyTypeEnums.APARTMENT"
          :type="activeTab"
          :id="$route.params.id"
        />
        <CommercialProperty
          v-if="activeTab == PropertyTypeEnums.COMMERCIAL_PROPERTY"
          :type="activeTab"
          :id="$route.params.id"
        />
        <HouseProperty
          v-if="activeTab == PropertyTypeEnums.HOUSE"
          :type="activeTab"
          :id="$route.params.id"
        />
        <LandProperty
          v-if="activeTab == PropertyTypeEnums.LAND"
          :type="activeTab"
          :id="$route.params.id"
        /> </v-col
    ></v-row>
    <v-row
      class="rowContainerWrapper d-flex align-center justify-center py-3 list-wrapper-background-color"
      style="flex: 0"
    >
      <v-btn
        @click="actionButtonClicked"
        :color="primaryColor"
        :disabled="processing"
        variant="outlined"
        style="font-weight: bold"
        >{{
          $route.params.id != "x" ? "Update Property" : "Create Property"
        }}</v-btn
      >
    </v-row>
  </div>
</template>

<script>
import AppartmentProperty from "@/components/propertyComponents/AppartmentProperty.vue";
import CommercialProperty from "@/components/propertyComponents/CommercialProperty.vue";
import HouseProperty from "@/components/propertyComponents/HouseProperty.vue";
import LandProperty from "@/components/propertyComponents/LandProperty.vue";
import { PropertyTypeEnums, UserRoleEnums } from "@/commons/enums";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";
import EventBus from "@/commons/EventBus";

export default {
  data() {
    return {
      UserRoleEnums,
      primaryColor: ColorVariables.mainTxtColor,
      PropertyTypeEnums,
      activeTab: PropertyTypeEnums.APARTMENT,
      sellerName: "",
      tabs: [
        {
          name: "Land",
          value: PropertyTypeEnums.LAND,
          disabled: true,
        },
        {
          name: "Commercial Property",
          value: PropertyTypeEnums.COMMERCIAL_PROPERTY,
          disabled: true,
        },
        {
          name: "House",
          value: PropertyTypeEnums.HOUSE,
          disabled: true,
        },
        {
          name: "Apartment",
          value: PropertyTypeEnums.APARTMENT,
          disabled: true,
        },
      ],
      processing: false,
    };
  },
  components: {
    AppartmentProperty,
    CommercialProperty,
    HouseProperty,
    LandProperty,
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  mounted() {
    EventBus.on(
      "property-create-valid-action-clicked",
      this.disableActionBtn
    );
  },
  beforeUnmount() {
    EventBus.off(
      "property-create-valid-action-clicked",
      this.disableActionBtn
    );
  },
  created() {
    if (this.$route.query.type) {
      // this.activeTab = this.$route.query.type;
      this.activeTab = this.checkUserPermissions([
        UserRoleEnums.BDE,
        UserRoleEnums.FRANCHISEE,
      ])
        ? this.getUserDetails.propertyClass
        : this.$route.query.type;
      this.tabs = [
        {
          name: "Land",
          value: PropertyTypeEnums.LAND,
          disabled: this.checkUserPermissions([
            UserRoleEnums.BDE,
            UserRoleEnums.FRANCHISEE,
          ])
            ? this.getUserDetails.propertyClass == PropertyTypeEnums.LAND
              ? false
              : true
            : false,
        },
        {
          name: "Commercial Property",
          value: PropertyTypeEnums.COMMERCIAL_PROPERTY,
          disabled: this.checkUserPermissions([
            UserRoleEnums.BDE,
            UserRoleEnums.FRANCHISEE,
          ])
            ? this.getUserDetails.propertyClass ==
              PropertyTypeEnums.COMMERCIAL_PROPERTY
              ? false
              : true
            : false,
        },
        {
          name: "House",
          value: PropertyTypeEnums.HOUSE,
          disabled: this.checkUserPermissions([
            UserRoleEnums.BDE,
            UserRoleEnums.FRANCHISEE,
          ])
            ? this.getUserDetails.propertyClass == PropertyTypeEnums.HOUSE
              ? false
              : true
            : false,
        },
        {
          name: "Apartment",
          value: PropertyTypeEnums.APARTMENT,
          disabled: this.checkUserPermissions([
            UserRoleEnums.BDE,
            UserRoleEnums.FRANCHISEE,
          ])
            ? this.getUserDetails.propertyClass == PropertyTypeEnums.APARTMENT
              ? false
              : true
            : false,
        },
      ];
    }
  },
  methods: {
    disableActionBtn(){
      this.processing = true;
    },
    actionButtonClicked() {
      EventBus.emit(
        "property-create-update-action-btn-clicked",
        this.$route.query.type
      );
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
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
    goToBackPage() {
      if (this.$route.params.id == "x") {
        if (this.$route.query.last == "s_d") {
          this.$router.push("/sellers/" + this.$route.query.id);
        } else {
          this.$router.push({
            path: "/properties",
            query: { type: this.$route.query.type },
          });
        }
      } else {
        // this.$router.push(
        //   "/properties/" + this.$route.params.id + "/" + this.$route.query.type
        // );
        switch (this.$route.query.last) {
          case "p_d":
          case "d_l":
            this.$router.push({
              path:
                "/properties/" +
                this.$route.params.id +
                "/" +
                this.$route.query.type,
              query: {
                last: this.$route.query.last,
                searchStr: this.$route.query.searchStr,
                filteredStatus: this.$route.query.filteredStatus,
                cAStatus: this.$route.query.cAStatus,
                inspectionStatus: this.$route.query.inspectionStatus,
                page: this.$route.query.page,
                itemsPerPage: this.$route.query.itemsPerPage,
                isAccordionOpen: this.$route.query.isAccordionOpen,
                filters: this.$route.query.filters,
                rentOrSell: this.$route.query.rentOrSell,
              },
            });
            break;
          case "s_d":
          case "sf_d":
          case "a_d":
          case "b_d":
            this.$router.push({
              path:
                "/properties/" +
                this.$route.params.id +
                "/" +
                this.$route.query.type,
              query: { id: this.$route.query.id, last: this.$route.query.last },
            });
            break;

          default:
            break;
        }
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
.Header {
  font-size: 24px;
  font-weight: bold;
}
</style>
