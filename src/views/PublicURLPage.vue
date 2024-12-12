<template>
  <!-- <v-dialog v-model="dialog" max-width="1870" height="100vh" persistent> -->
  <div class="content-wrap py-3">
    <v-row
      class="rowContainerWrapper px-3"
      style="
        display: flex;
        gap: 2%;
        align-items: center;
        flex: 0;
        font-weight: bold;
      "
    >
      <div
        style="display: flex; justify-content: center; width: 180px"
        class="flash-container"
      >
        <v-img
          src="@/assets/bimsaraLogo.svg"
          class="image-flash"
          width="180px"
        ></v-img>
        <div class="flash-overlay"></div>
      </div>
      <div style="font-size: 20px; z-index: 0" class="secondary-txt-color">
        <!-- {{
            buyerRequirementObjWithLimitedProperties.name
              ? buyerRequirementObjWithLimitedProperties.name +
                " - Property List"
              : "RQ " + (requirementList.length + 1) + " - Property List"
          }} -->
        Matching Properties for your requirement
      </div>
      <!-- <v-icon @click="closePopup"> mdi-close </v-icon> -->
    </v-row>
    <v-row class="rowContainerWrapper pt-2" style="flex: 1 0 auto">
      <v-col
        cols="12"
        class="rowContainerWrapper py-0"
        style="display: flex; flex-direction: column; flex: 1 0 auto"
      >
        <div
          style="
            display: flex;
            flex-direction: column;
            flex: 1 0 auto;
            width: 100%;
          "
        >
          <v-card
            variant="outlined"
            color="#cbcbcb"
            rounded="lg"
            style="
              background-color: white;
              display: flex;
              flex-direction: column;
              flex: 1 0 auto;
            "
          >
            <div
              style="
                display: flex;
                flex-direction: column;
                flex: 1 0 auto;
                color: #001d5a;
              "
            >
              <!-- {{selected}} -->
              <v-data-table
                style="flex: 1 0 auto; height: 100px; overflow-y: auto"
                v-model="selected"
                v-model:expanded="expanded"
                :headers="headers"
                :loading="loading"
                :items="items"
                :fixed-header="true"
                item-value="propertyId"
                return-object
                :items-per-page="itemsPerPage"
                class="custom-table py-1"
                hide-default-footer
                hide-default-header
                show-expand
                select-strategy="page"
              >
                <!-- <template
                    v-slot:[`header.data-table-select`]="{
                      allSelected,
                      selectAll,
                      someSelected,
                    }"
                  >
                    <v-checkbox-btn
                      :indeterminate="someSelected && !allSelected"
                      :model-value="allSelected"
                      :color="primaryBtnColor"
                      @update:model-value="selectAll(!allSelected)"
                    ></v-checkbox-btn>
                  </template> -->

                <template
                  v-slot:[`item.data-table-select`]="{
                    internalItem,
                    isSelected,
                    toggleSelect,
                  }"
                >
                  <!-- {{ internalItem.value.allDetails.share }} -->
                  <v-checkbox-btn
                    v-if="!internalItem.value.allDetails.share"
                    style="scale: 1.3"
                    :model-value="isSelected(internalItem)"
                    :color="primaryBtnColor"
                    @update:model-value="toggleSelect(internalItem)"
                  ></v-checkbox-btn>
                  <v-checkbox-btn
                    v-else
                    style="scale: 1.3"
                    :model-value="internalItem.value.allDetails.share"
                    :color="secondaryBtnColor"
                    readonly
                  ></v-checkbox-btn>
                </template>
                <template v-slot:[`item.image`]="{ item }">
                  <!-- <img :src="item.image" style="width: 50px; height: 50px" /> -->

                  <TableThumbnailImageComponent :item="item" />
                </template>
                <template v-slot:[`item.propertyItemCol`]="{ item }">
                  <h2 class="mb-0">
                    {{ "City - " + item.propertyItemCol.city }}
                  </h2>
                  <h4 class="mb-0">
                    {{ "Project - " + item.propertyItemCol.project }}
                  </h4>
                  <h4 class="mb-0">{{ item.propertyItemCol.revenue }}</h4>
                </template>
                <template v-slot:[`item.otherDetails`]="{ item }">
                  <h3 class="mb-0">
                    {{
                      item.otherDetails.username +
                      " - " +
                      item.otherDetails.phoneNo
                    }}
                  </h3>
                </template>
                <!-- <template v-slot:[`item.action`]="{ item }"
                    ><v-btn v-if="item" variant="outlined" hide-details>
                      Request Permission
                    </v-btn>
                  </template> -->
                <!-- <template v-slot:[`item.data-table-expand`]="{ item }">
                  <v-btn
                    v-if="item"
                    elevation="2"
                    style="cursor: pointer; padding: 5px"
                  >
                    <v-icon variant="outlined" hide-details>
                      mdi-arrow-down
                    </v-icon>
                  </v-btn>
                </template> -->
                <template v-slot:expanded-row="{ columns, item }">
                  <tr v-if="item">
                    <td
                      :colspan="columns.length"
                      style="padding-left: 0; padding-right: 0"
                    >
                      <PropertyDetailsComponent
                        style="height: 100vh"
                        :selectedProperty="item.allDetails"
                        :initSelectedTab="'PROPERTY_INFO'"
                        :showOnlySubTabs="true"
                        :isPublic="true"
                      />
                    </td>
                  </tr>
                </template>
              </v-data-table>
            </div>
          </v-card>
        </div>
      </v-col>
    </v-row>
    <!-- {{ requestObj }} -->
  </div>
  <!-- </v-dialog> -->
</template>

<script>
import PropertyDetailsComponent from "@/components/properties/PropertyDetailsComponent.vue";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import TableThumbnailImageComponent from "@/components/TableThumbnailImageComponent.vue";
import ApartmentBuyerRequirementCreateJson from "@/components/defaultJsons/apartmentBuyerRequirementCreateJson.json";
import Service from "@/services/api.service";
// import EventBus from "@/commons/EventBus";
import { mapActions } from "vuex";
import { PropertyTypeEnums, ShareInterestStatusEnums } from "@/commons/enums";
import globals from "@/globals";

export default {
  data() {
    return {
      PropertyTypeEnums,
      primaryBtnColor: ColorVariables.mainTxtColor,
      secondaryBtnColor: ColorVariables.greyColor,
      dialog: false,
      selected: [],
      expanded: [],
      requestObj: JSON.parse(
        JSON.stringify(ApartmentBuyerRequirementCreateJson)
      ),
      headers: [
        {
          title: "Image",
          key: "image",
          width: "120px",
        },
        {
          title: "Property Item",
          key: "propertyItemCol",
          minWidth: "200px",
        },
        {
          title: "Other Details",
          key: "otherDetails",
          minWidth: "200px",
        },
        // {
        //   title: "Is Interest",
        //   key: "shareInterestStatus",
        //   minWidth: "200px",
        // },
        {
          title: "",
          key: "data-table-expand",
          // minWidth: "200px",
        },
        {
          title: "Action",
          key: "action",
          minWidth: "200px",
        },
      ],
      loading: false,
      items: [],
      itemsPerPage: -1,
      propertyClasses: [
        { name: "Land", value: PropertyTypeEnums.LAND },
        {
          name: "Commercial Property",
          value: PropertyTypeEnums.COMMERCIAL_PROPERTY,
        },
        { name: "House", value: PropertyTypeEnums.HOUSE },
        { name: "Apartment", value: PropertyTypeEnums.APARTMENT },
      ],
      buyerRequirementId: "",
    };
  },
  components: {
    PropertyDetailsComponent,
    TableThumbnailImageComponent,
  },
  computed: {
    domainUrl() {
      // Combine protocol and host from window.location
      return `${window.location.protocol}//${window.location.host}`;
    },
    alreadyShared() {
      var sharedCount = 0;
      if (this.items.length > 0) {
        var sharedItems = this.items.filter((x) => x.allDetails.shared == true);
        sharedCount = sharedItems.length;
      }
      return sharedCount;
    },
  },

  props: {
    showPropertyListDialog: Boolean,
    buyerId: String,
    requirementList: Array,
    buyerRequirementObjWithLimitedProperties: Object,
    requirementMode: String,
  },

  watch: {},
  created() {
    this.getPublicBuyerRequirementShareList(this.$route.params.id);
  },

  emits: ["close-dialog-property-list"],

  methods: {
    ...mapActions(["setProcessing"]),
    getPublicBuyerRequirementShareList(id) {
      const options = {
        id: id,
        data: {},
      };

      Service.getPublicBuyerRequirementShareList(
        options,
        (response) => {
          if (response.data) {
            this.setProcessing(false);
            this.items = [];
            if (response.data.length > 0) {
              response.data.sort((a, b) => {
                return b.share - a.share;
              });
              response.data.forEach((element) => {
                if (
                  element.shareInterestStatus !=
                  ShareInterestStatusEnums.NOT_INTERESTED
                ) {
                  var obj = {};
                  obj.propertyItemCol = {
                    city: element.locationCity,
                    project: element.projectName
                      ? element.projectName
                      : "-- No Project --",
                    revenue: "200K/month",
                  };
                  obj.otherDetails = {
                    username: "Atif",
                    phoneNo: "0773256787",
                  };
                  obj.allDetails = element;
                  obj.propertyId = element.pid;
                  obj.shareInterestStatus = element.shareInterestStatus;
                  if (element.previewImageUrl)
                    obj.imageUrl = globals.API_URL + element.previewImageUrl;
                  this.items.push(obj);
                }
              });
            }
          }
        },
        (error) => {
          this.setProcessing(false);
          console.log("error", error);
        }
      );
    },
  },
};
</script>

<style scoped></style>
