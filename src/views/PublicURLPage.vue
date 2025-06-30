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
        <!-- <v-img
          src="@/assets/bimsaraLogo.svg"
          class="image-flash"
          width="180px"
        ></v-img> -->
        <div class="flash-overlay"></div>
      </div>
      <div style="font-size: 20px; z-index: 0" class="secondary-txt-color">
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
                    {{ "City: " + item.propertyItemCol.city }}
                  </h2>
                  <h3 class="mb-0">
                    {{ "ID: " + item.propertyItemCol.propertyId }}
                  </h3>
                  <h4
                    class="mb-0"
                  >
                    {{ "Project: " + item.propertyItemCol.projectName }}
                  </h4>
                  <!-- <h4 class="mb-0" v-if="item.propertyItemCol.name">
                    {{ "Name: " + item.propertyItemCol.name }}
                  </h4> -->
                  <h4 class="mb-0">{{ item.propertyItemCol.budget }}</h4>
                </template>
                <template v-slot:[`item.otherDetails`]="{ item }">
                  <h3 class="mb-0">
                    {{
                      item.otherDetails.contactPersonContactNo
                        ? item.otherDetails.contactPersonName +
                          " - " +
                          item.otherDetails.contactPersonContactNo
                        : item.otherDetails.contactPersonName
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
                        :selectedProperty="item.allDetails"
                        :initSelectedTab="'PROPERTY_INFO'"
                        :showOnlySubTabs="true"
                        :isPublic="true"
                        :scrollNotNeeded="false"
                        :isBuyerRequirementMode="true"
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
import { mapActions } from "vuex";
import {
  PropertyTypeEnums,
  ShareInterestStatusEnums,
  UserRoleEnums,
} from "@/commons/enums";
import globals from "@/globals";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";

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
      sellerObj: {},
      sellerVal: "",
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
    ...mapGetters(["getUser", "getUserDetails"]),
  },

  props: {},

  watch: {},
  created() {
    this.getPublicBuyerRequirement(this.$route.params.id);
  },

  emits: ["close-dialog-property-list"],

  methods: {
    ...mapActions(["setProcessing"]),
    setBudget(searchedTransactionType, item) {
      console.log(item);
      var returnBudget = 0;
      switch (searchedTransactionType) {
        case "SELL":
          returnBudget =
            Object.keys(item.sellInformation).length > 0
              ? item.sellInformation.price +
                item.sellInformation.managementFee +
                item.sellInformation.sinkingFund
              : 0;
          break;
        case "RENT":
          returnBudget =
            Object.keys(item.rentInformation).length > 0
              ? item.rentInformation.rentFee +
                item.rentInformation.managementFee +
                item.rentInformation.sinkingFund
              : 0;
          break;

        default:
          break;
      }
      return returnBudget;
    },
    getPublicBuyerRequirement(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getPublicBuyerRequirement(
        options,
        (response) => {
          if (response) {
            this.getPublicBuyerRequirementShareList(
              response.data.transactionType == "BUY" ? "SELL" : "RENT",
              id
            );
          }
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
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    async setSeller(item) {
      console.log("Item", item);
      this.setProcessing(true);

      // Wait for getSeller to complete before returning sellerVal
      const sellerVal = await this.getSeller(item);

      this.setProcessing(false);
      return sellerVal; // Return the updated seller value
    },
    async getSeller(item) {
      this.loadingData = true;
      const options = {
        id: item.sellerId,
        data: {},
      };

      return new Promise((resolve, reject) => {
        Service.getSeller(
          options,
          async (response) => {
            this.loadingData = false;
            this.sellerObj = response.data;

            // Wait for setContactPersonName to complete and update sellerVal
            this.sellerVal = await this.setContactPersonName(item);
            resolve(this.sellerVal); // Resolve the Promise with the updated value
          },
          (error) => {
            this.loadingData = false;
            this.Alert.error(
              error.response
                ? error.response.data.fault.description
                : "Something went wrong!",
              true
            );
            reject(error); // Reject the Promise if there's an error
          }
        );
      });
    },

    async setContactPersonName(item) {
      console.log("sellerObj", this.sellerObj.type);
      console.log("Item get seller", item);

      if (
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        if (this.getUserDetails.transactionType == "RENT") {
          if (item.rentAgentId == this.getUser.id) {
            if (item.sellerName.length > 0) {
              if (this.sellerObj.type == "COOPERATE") {
                this.sellerVal = item.sellerName;
              } else {
                this.sellerVal = item.sellerSalutation + " " + item.sellerName;
              }
            } else {
              this.sellerVal = "---";
            }
          } else {
            this.sellerVal = "Primary Agent";
          }
        } else if (this.getUserDetails.transactionType == "SELL") {
          if (item.sellAgentId == this.getUser.id) {
            if (item.sellerName.length > 0) {
              if (this.sellerObj.type == "COOPERATE") {
                this.sellerVal = item.sellerName;
              } else {
                this.sellerVal = item.sellerSalutation + " " + item.sellerName;
              }
            } else {
              this.sellerVal = "---";
            }
          } else {
            this.sellerVal = "Primary Agent";
          }
        }
      } else {
        if (item.sellerName.length > 0) {
          if (this.sellerObj.type == "COOPERATE") {
            this.sellerVal = item.sellerName;
          } else {
            this.sellerVal = item.sellerSalutation + " " + item.sellerName;
          }
        } else {
          this.sellerVal = "---";
        }
      }
      return this.sellerVal;
      //this.setProcessing(false);
    },
    setContactPersonContactNo(item) {
      if (
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        if (this.getUserDetails.transactionType == "RENT") {
          if (item.rentAgentId == this.getUser.id) {
            if (item.sellerMobile && item.sellerMobile.length > 0) {
              return item.sellerMobile;
            } else {
              return "---";
            }
          } else {
            if (item.rentAgentName.length > 0) {
              return (
                item.rentAgentSalutation +
                " " +
                item.rentAgentName +
                " - " +
                item.rentAgetMobile
              );
            } else {
              return "---";
            }
          }
        } else if (this.getUserDetails.transactionType == "SELL") {
          if (item.sellAgentId == this.getUser.id) {
            if (item.sellerMobile && item.sellerMobile.length > 0) {
              return item.sellerMobile;
            } else {
              return "---";
            }
          } else {
            if (item.sellAgentName.length > 0) {
              return (
                item.sellAgentSalutation +
                " " +
                item.sellAgentName +
                " - " +
                item.sellAgetMobile
              );
            } else {
              return "---";
            }
          }
        }
      } else {
        if (item.sellerMobile && item.sellerMobile.length > 0) {
          return item.sellerMobile;
        } else {
          return "---";
        }
      }
    },
    getPublicBuyerRequirementShareList(searchedTransactionType, id) {
      const options = {
        id: id,
        data: {},
      };

      Service.getPublicBuyerRequirementShareList(
        options,
        async (response) => {
          if (response.data) {
            this.items = [];
            if (response.data.length > 0) {
              await response.data.sort((a, b) => {
              return b.createdAt - a.createdAt;
            });
              await response.data.sort((a, b) => {
                return b.share - a.share;
              });
              await response.data.forEach(async (element) => {
                if (
                  element.shareInterestStatus !=
                  ShareInterestStatusEnums.NOT_INTERESTED
                ) {
                  var obj = {};
                  obj.propertyItemCol = {
                    city: element.locationCity,
                    projectName: element.projectName
                      ? element.projectId + " - " + element.projectName
                      : "-- No Project --",
                    pid: element.pid,
                    propertyId: element.propertyId,
                    budget:
                      searchedTransactionType == "RENT"
                        ? CommonFunctions.numberWithCommas(
                            this.setBudget(searchedTransactionType, element)
                          ) + "/month"
                        : CommonFunctions.numberWithCommas(
                            this.setBudget(searchedTransactionType, element)
                          ),
                    name:
                      element.propertyClass == PropertyTypeEnums.HOUSE
                        ? element.name
                          ? element.name
                          : "---"
                        : "",
                  };
                  obj.otherDetails = {
                    contactPersonName: await this.setSeller(element),
                    contactPersonContactNo:
                      this.setContactPersonContactNo(element),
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
            this.setProcessing(false);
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
