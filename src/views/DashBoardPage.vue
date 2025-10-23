<template>
  <div class="content-wrap" style="background-color: white">
    <v-row class="rowContainerWrapper" style="flex: 0">
      <v-col cols="12" class="colContainerWrapper px-3 pb-0">
        <div style="
            display: flex;
            justify-content: space-between;
            align-items: center;
          ">
          <v-spacer></v-spacer>
          <v-text-field variant="outlined" density="compact" hide-details v-model="searchStr"
            @keydown.enter="searchEnterClicked" @click:append-inner="searchEnterClicked" placeholder="ID | Area/City"
            append-inner-icon="mdi-magnify" rounded>
          </v-text-field>
          <v-btn class="ml-3" style="color: #ea0234; font-weight: 700" variant="outlined" @click="resetFilter"><v-icon
              style="color: #ea0234" class="pr-2">mdi-replay</v-icon>Reset Filter</v-btn>
          <!-- <v-btn color="white" class="active-button pl-8 pr-8 ma-2">
            <v-icon>mdi-map-search-outline</v-icon>
            <div style="text-decoration: underline">Set on map</div>
          </v-btn> -->
          <v-spacer></v-spacer>
          <!-- <v-btn
            color="#F5F5F5"
            class="active-button pl-8 pr-8 rounded-bottom-left"
            @click.stop="drawer = !drawer"
          >
            <v-img
              src="@/assets/img/notificationIcon.svg"
              height="16"
              width="16"
            >
            </v-img>
            <div style="color: #4caf50; font-weight: bold; margin-left: 5px">
              Notifications
            </div>
          </v-btn> -->
        </div>
      </v-col>
    </v-row>

    <v-row class="rowContainerWrapper pb-3 px-3">
      <div style="
          display: flex;
          flex-direction: column;
          flex: 1 0 auto;
          width: 100%;
        ">
        <!-- <div style="font-size: 18px; font-weight: bold" class="mb-2">
          Recently Engaged Properties
        </div> -->
        <!-- style="height: 120px; border: 1px solid gainsboro; border-radius: 10px; margin-bottom: 3px;" -->
        <div style="margin-bottom: 10px; margin-top: 10px" class="d-flex justify-space-around align-center">
          <div>
            <v-card width="120px" height="100px" style="margin: 0; padding: 0" density="compact" @click="
              currentSelectedFilter = propertySummeryType.CA_REQUIRED;
            currentPage = 1;
            setFilters();
            " :color="currentSelectedFilter === propertySummeryType.CA_REQUIRED
              ? '#B12721'
              : '#fcbd8e'
              ">
              <v-card-text>
                <div align-self="center" class="text-center">
                  <p class="text-h4">
                    {{ propertyStatusSummary.caRequiredCount }}
                  </p>
                  <p>CA Required</p>
                </div>
              </v-card-text>
            </v-card>
          </div>
          <div>
            <v-card width="110px" height="100px" style="margin: 0; padding: 0" density="compact" @click="
              currentSelectedFilter = propertySummeryType.PENDING;
            currentPage = 1;
            setFilters();
            " :color="currentSelectedFilter === propertySummeryType.PENDING
              ? '#B12721'
              : '#fcbd8e'
              ">
              <v-card-text>
                <div align-self="center" class="text-center">
                  <p class="text-h4">
                    {{ propertyStatusSummary.pendingCount }}
                  </p>
                  <p>CA Pending</p>
                </div>
              </v-card-text>
            </v-card>
          </div>
          <div>
            <v-card width="120px" height="100px" style="margin: 0; padding: 0" density="compact" @click="
              currentSelectedFilter = propertySummeryType.CA_SENT;
            currentPage = 1;
            setFilters();
            " :color="currentSelectedFilter === propertySummeryType.CA_SENT
              ? '#B12721'
              : '#fcbd8e'
              ">
              <v-card-text>
                <div align-self="center" class="text-center">
                  <p class="text-h4">{{ propertyStatusSummary.caSentCount }}</p>
                  <p>CA Sent</p>
                </div>
              </v-card-text>
            </v-card>
          </div>
          <!-- <div>
            <v-card width="120px" height="100px"
              style="margin: 0; padding: 0;"
              density="compact"
              @click="currentSelectedFilter = propertySummeryType.CA_INFORM; currentPage = 1 ; setFilters()"
              :color="currentSelectedFilter === propertySummeryType.CA_INFORM ? '#B12721' : '#fcbd8e'">
              <v-card-text>
                <div align-self="center" class="text-center">
                  <p class="text-h4">{{ propertyStatusSummary.caInformCount }}</p>
                  <p>CA Inform</p>
                </div>
              </v-card-text>
            </v-card>
          </div> -->
          <!-- <div v-if="isgetUserCEO()"> -->
          <div>
            <v-card width="110px" height="100px" style="margin: 0; padding: 0" density="compact" @click="
              currentSelectedFilter = propertySummeryType.INSPECTION_REQUIRED;
            currentPage = 1;
            setFilters();
            " :color="currentSelectedFilter ===
              propertySummeryType.INSPECTION_REQUIRED
              ? '#B12721'
              : '#fcbd8e'
              ">
              <v-card-text>
                <div align-self="center" class="text-center">
                  <p class="text-h4">
                    {{ propertyStatusSummary.inspectionRequiredCount }}
                  </p>
                  <p>All Inspection</p>
                </div>
              </v-card-text>
            </v-card>
          </div>
          <div>
            <v-card width="110px" height="100px" style="margin: 0; padding: 0" density="compact" @click="
              currentSelectedFilter =
              propertySummeryType.INSPECTION_REQUIRED_OWN;
            currentPage = 1;
            setFilters();
            " :color="currentSelectedFilter ===
              propertySummeryType.INSPECTION_REQUIRED_OWN
              ? '#B12721'
              : '#fcbd8e'
              ">
              <v-card-text>
                <div align-self="center" class="text-center">
                  <p class="text-h4">
                    {{ propertyStatusSummary.inspectionRequiredOwnCount }}
                  </p>
                  <p>Inspection Required</p>
                </div>
              </v-card-text>
            </v-card>
          </div>
          <div>
            <v-card width="110px" height="100px" style="margin: 0; padding: 0" density="compact" @click="
              currentSelectedFilter =
              propertySummeryType.INSPECTION_DONE
            currentPage = 1;
            setFilters();
            " :color="currentSelectedFilter ===
              propertySummeryType.INSPECTION_DONE
              ? '#B12721'
              : '#fcbd8e'
              ">
              <v-card-text>
                <div align-self="center" class="text-center">
                  <p class="text-h4">
                    {{ propertyStatusSummary.inspectionDoneCount }}
                  </p>
                  <p>Inspection Done</p>
                </div>
              </v-card-text>
            </v-card>
          </div>
          <div>
            <v-card width="110px" height="100px" style="margin: 0; padding: 0" density="compact" @click="
              currentSelectedFilter = propertySummeryType.PROMOTION_REQUIRED;
            currentPage = 1;
            setFilters();
            " :color="currentSelectedFilter === propertySummeryType.PROMOTION_REQUIRED
              ? '#B12721'
              : '#fcbd8e'
              ">
              <v-card-text>
                <div align-self="center" class="text-center">
                  <p class="text-h4">
                    {{ propertyStatusSummary.promotionRequiredCount }}
                  </p>
                  <p>Promotion Required</p>
                </div>
              </v-card-text>
            </v-card>
          </div>
          <div>
            <v-card width="120px" height="100px" style="margin: 0; padding: 0" density="compact" @click="
              currentSelectedFilter = propertySummeryType.PROMOTION_PENDING;
            currentPage = 1;
            setFilters();
            " :color="currentSelectedFilter === propertySummeryType.PROMOTION_PENDING
              ? '#B12721'
              : '#fcbd8e'
              ">
              <v-card-text>
                <div align-self="center" class="text-center">
                  <p class="text-h4">
                    {{ propertyStatusSummary.promotionPendingCount }}
                  </p>
                  <p>To be Published</p>
                </div>
              </v-card-text>
            </v-card>
          </div>
          <div>
            <v-card width="120px" height="100px" style="margin: 0; padding: 0" density="compact" @click="
              currentSelectedFilter =
              propertySummeryType.PROMOTION_INPROGRESS;
            currentPage = 1;
            setFilters();
            " :color="currentSelectedFilter ===
              propertySummeryType.PROMOTION_INPROGRESS
              ? '#B12721'
              : '#fcbd8e'
              ">
              <v-card-text>
                <div align-self="center" class="text-center" no-gutter>
                  <p class="text-h4">
                    {{ propertyStatusSummary.promotionInProgressCount }}
                  </p>
                  <p>Promotion INPROGRESS</p>
                </div>
              </v-card-text>
            </v-card>
          </div>
          <div v-if="isPermittedUserForPromotionCompleted()">
            <v-card width="110px" height="100px" style="margin: 0; padding: 0" density="compact" @click="
              currentSelectedFilter = propertySummeryType.PROMOTION_DONE;
            currentPage = 1;
            setFilters();
            " :color="currentSelectedFilter === propertySummeryType.PROMOTION_DONE
              ? '#B12721'
              : '#fcbd8e'
              ">
              <v-card-text>
                <div align-self="center" class="text-center">
                  <p class="text-h4">
                    {{ propertyStatusSummary.promotionDoneCount }}
                  </p>
                  <p>Promotion Completed</p>
                </div>
              </v-card-text>
            </v-card>
          </div>
        </div>
        <div style="
            display: flex;
            flex-direction: column;
            flex: 1 0 auto;
            width: 100%;
            border-radius: 10px;
          " class="main-v-card-border-color-class list-wrapper-background-color">
          <v-card variant="outlined" color="#cbcbcb" style="
              background-color: white;
              display: flex;
              flex-direction: column;
              flex: 1 0 auto;
            " rounded="lg" class="mx-3 mt-3">
            <div style="display: flex; flex-direction: column; flex: 1 0 auto" class="main-txt-color-class">
              <v-data-table style="flex: 1 0 auto; height: 100px; overflow-y: auto" :headers="headers"
                :loading="loading" :items="items" :fixed-header="true" item-value="id" return-object
                :items-per-page="itemsPerPage" @click:row="openSelectedRowDialog" class="custom-table py-1"
                hide-default-footer density="compact" :row-props="colorItem">
                <!-- <template v-slot:[`item.imageUrl`]="{ item }">
                  <TableThumbnailImageComponent :item="item" />
                </template> -->
                <template v-slot:[`item.sellerName`]="{ item }">
                  <v-tooltip class="custom-tooltip" v-model="item.tooltipVisible" :open-on-hover="false"
                    :open-on-click="false">
                    <template v-slot:activator="{ props }">
                      <span v-bind="props" @mouseenter="onMouseEnter(item, 'Name')" @mouseleave="onMouseLeave(item)">
                        <div>
                          {{ item.sellerName ? item.sellerName : "---" }}
                        </div>
                      </span>
                    </template>
                    <v-card class="pa-2" elevation="3" style="
                      background-color: #faefce;
                      color: #e74b02;
                      width: 100%;
                      max-width: none;
                      min-width: 200px;
                      min-height: 100%;
                    ">
                      <v-card-text>
                        <div>
                          <div v-if="isLoadingPropertyDetails == true">
                            Loading..
                          </div>

                          <div v-if="isLoadingPropertyDetails == false">
                            <div>
                              {{
                                propertyObj.sellerSalutation && propertyObj.sellerName && propertyObj.sellerName.length <
                                  22 ? propertyObj.sellerSalutation : "" }} {{ propertyObj.sellerName &&
                                  propertyObj.sellerName.length < 22 ? propertyObj.sellerName : "Seller" }}- {{
                                  item.sellerMobile ? item.sellerMobile : "---" }} </div>
                                <div v-if="
                                  propertyObj && propertyObj.inspectionPersonContact
                                ">
                                  {{
                                    propertyObj.inspectionPersonName && propertyObj.inspectionPersonName.length < 22 ?
                                      propertyObj.inspectionPersonName : "Inspection Person" }}- {{
                                      propertyObj.inspectionPersonContact4ewqayt }} </div>
                                    <div v-else>No other contact numbers</div>
                                </div>
                            </div>
                      </v-card-text>
                    </v-card>
                  </v-tooltip>
                </template>
                <template v-slot:[`item.propertyItemCol`]="{ item }">
                  <div style="font-weight: bold">
                    {{ item.propertyItemCol.propertyItem }}
                  </div>
                  <div>
                    {{ item.propertyItemCol.city }}
                  </div>
                  <!-- <h2 class="mb-0">
                      {{ item.propertyItemCol.propertyItem }}
                    </h2>
                    <h4 class="mb-0">
                      {{ item.propertyItemCol.city }}
                    </h4> -->
                </template>
                <template v-slot:[`item.action`]="{ item }">
                  <v-col style="display: flex" class="align-center justify-center">
                    <v-btn v-if="item" color="white" class="active-button pl-8 pr-8 ma-2">Inactive
                    </v-btn>
                    <v-btn v-if="item" color="white" class="active-button pl-8 pr-8 ma-2">Archive
                    </v-btn>
                  </v-col>
                </template>
                <template v-slot:[`item.sourceType`]="{ item }">
                  <div>
                    {{ item.sourceType ? item.sourceType : "---" }}
                  </div>
                </template>
                <template v-slot:[`item.caRequired`]="{ item }">
                  <span>
                    <!-- 1. If caRequired is false -->
                    <template v-if="!item.caRequired">
                      Not required
                    </template>

                    <template v-else>

                      <template v-if="!item.commissionAgreementStatus">
                        not Sent
                      </template>

                      <template v-else-if="['Sent', 'Informed'].includes(item.commissionAgreementStatus)">
                        Pending
                      </template>

                      <template v-else-if="item.commissionAgreementStatus === 'Signed'">
                        Signed
                      </template>

                      <template v-else>
                        {{ item.commissionAgreementStatus }}
                      </template>

                    </template>
                  </span>
                </template>
                <template v-slot:[`item.locationCity`]="{ item }">
                  <v-tooltip class="custom-tooltip" v-model="item.tooltipVisibleAddress" :open-on-hover="false"
                    :open-on-click="false">
                    <template v-slot:activator="{ props }">
                      <span v-bind="props" @mouseenter="onMouseEnter(item, 'Address')"
                        @mouseleave="onMouseLeave(item)">
                        <div>
                          {{ item.locationCity ? item.locationCity : "---" }}
                        </div>
                      </span>
                    </template>
                    <v-card v-if="item.propertyClass === 'HOUSE' || item.propertyClass === 'LAND'" class="pa-2"
                      elevation="3" style="
                        background-color: #faefce;
                        color: #e74b02;
                        width: 100%;
                        max-width: none;
                        min-width: 200px;
                        min-height: 100%;
                      ">
                      <v-card-text>
                        <div>
                          <div v-if="isLoadingPropertyDetails == true">
                            Loading..
                          </div>

                          <div v-if="isLoadingPropertyDetails == false">
                            <div
                              v-if="propertyObj && (propertyObj.addressAssessmentNo || propertyObj.addressStreetName || propertyObj.addressTown)">
                              Address-
                              <div v-if="propertyObj && propertyObj.addressAssessmentNo">
                                {{ propertyObj.addressAssessmentNo }}
                                {{ propertyObj.addressStreetName || item.addressStreetName ? "," : "" }}
                              </div>
                              <div v-if="propertyObj && propertyObj.addressStreetName">
                                {{ propertyObj.addressStreetName }}
                                {{ propertyObj.locationCity ? "," : "" }}
                              </div>
                              <div v-if="propertyObj && propertyObj.addressTown">
                                {{ propertyObj.addressTown }}
                              </div>
                              <div v-if="
                                propertyObj && propertyObj.addressTown
                              ">
                                Town- {{
                                  propertyObj.addressTown
                                }}
                              </div>
                            </div>
                            <div v-else>No address details</div>
                          </div>
                        </div>
                      </v-card-text>
                    </v-card>
                  </v-tooltip>
                </template>
              </v-data-table>
            </div>
          </v-card>
          <div style="
              display: flex;
              justify-content: space-between;
              align-items: center;
            " class="main-btn-theme-class">
            <div>
              <v-btn density="compact" style="min-width: 0; padding: 0; margin: 5px">
                <v-icon style="min-width: 0; padding: 0">mdi-tune</v-icon>
              </v-btn>

              <v-btn density="compact" style="min-width: 0; padding: 0; margin: 5px" @click="reloadList">
                <v-icon style="min-width: 0; padding: 0">mdi-refresh</v-icon>
              </v-btn>
            </div>

            <div>
              <div class="pagination">
                <v-btn variant="text" @click="firstPage" :disabled="currentPage === 1">
                  <v-icon>mdi-page-first</v-icon>
                </v-btn>
                <v-btn variant="text" @click="prevPage" :disabled="currentPage === 1">
                  <v-icon>mdi-chevron-left</v-icon>
                </v-btn>
                <span> {{ currentPage }} of {{ totalPages }}</span>
                <v-btn variant="text" @click="nextPage" :disabled="currentPage === totalPages">
                  <v-icon>mdi-chevron-right</v-icon>
                </v-btn>
                <v-btn variant="text" @click="lastPage" :disabled="currentPage === totalPages">
                  <v-icon>mdi-page-last</v-icon>
                </v-btn>
              </div>
            </div>
          </div>
        </div>

        <!-- </v-row> -->
      </div>
    </v-row>
  </div>
  <NotificationDrawer :showNotificationDrawer="drawer" />
</template>

<script>
import CommonFunctions from "@/commons/CommonFunctions";
import globals from "@/globals";
import Service from "@/services/api.service";
import { PropertyStatusEnums, UserRoleEnums, PropertyTypeEnums } from "@/commons/enums";
import NotificationDrawer from "@/components/NotificationDrawer.vue";
// import TableThumbnailImageComponent from "@/components/TableThumbnailImageComponent.vue";
import { mapGetters } from "vuex";
import EventBus from "@/commons/EventBus";

export default {
  components: {
    NotificationDrawer,
    // TableThumbnailImageComponent,
  },
  data() {
    return {
      headers: [
        // { title: "Image", key: "imageUrl", width: "120px" },
        {
          title: "ID",
          key: "propertyId",
          minWidth: "150px",
        },
        {
          title: "Seller Name",
          key: "sellerName",
          minWidth: "150px",
        },
        {
          title: "CA",
          key: "caRequired",
          minWidth: "150px",
        },
        {
          title: "Contract",
          key: "caStatusType",
          minWidth: "150px",
        },
        {
          title: "Area / City",
          key: "locationCity",
          minWidth: "150px",
        },
        {
          title: "State",
          key: "status",
          minWidth: "150px",
        },
        // {
        //   title: "Property Category",
        //   key: "propertyClass",
        //   minWidth: "150px",
        // },
        // { title: "Date", key: "createdAtReadable" },
        // {
        //   title: "Sales Division",
        //   key: "rentOrSell",
        //   minWidth: "150px",
        // },
        // {
        //   title: "Source",
        //   key: "sourceType",
        //   minWidth: "75px",
        // },


        // {
        //   title: "Last Com. Trail Note",
        //   key: "lastCom.TrailNote",
        //   minWidth: "150px",
        // },
        // {
        //   title: "Action",
        //   key: "action",
        //   minWidth: "200px",
        // },
      ],
      loading: false,
      items: [],
      selectedProperty: null,
      itemsPerPage: 100,
      currentPage: 1,
      totalCount: 0,
      drawer: false,
      expanded: [],
      searchStr: "",

      propertyStatusSummary: {
        caRequiredCount: 0,
        pendingCount: 0,
        caSentCount: 0,
        caInformCount: 0,
        inspectionRequiredCount: 0,
        inspectionRequiredOwnCount: 0,
        promotionRequiredCount: 0,
        promotionPendingCount: 0,
        promotionInProgressCount: 0,
        promotionDoneCount: 0,
        inspectionDoneCount: 0,
      },
      currentSelectedFilter: null,
      currentFilters: [],
      propertySummeryType: {
        CA_REQUIRED: "caRequired",
        PENDING: "pending",
        CA_SENT: "caSent",
        CA_INFORM: "caInform",
        INSPECTION_REQUIRED: "inspectionRequired",
        INSPECTION_REQUIRED_OWN: "inspectionRequiredOwn",
        PROMOTION_REQUIRED: "promotionRequired",
        PROMOTION_PENDING: "promotionPending",
        PROMOTION_INPROGRESS: "promotionInProgress",
        PROMOTION_DONE: "promotionDone",
        INSPECTION_DONE: "inspectionDone",
      },
      propertyObj: {},
      isLoadingPropertyDetails: false,
    };
  },
  created() {
    if (this.$route.query.currentSelectedFilter) {
      this.currentSelectedFilter = this.$route.query.currentSelectedFilter;
    } else {
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    }
    this.getPropertySummeries(this.propertySummeryType.PENDING);
    this.getPropertySummeries(this.propertySummeryType.CA_SENT);
    this.getPropertySummeries(this.propertySummeryType.CA_INFORM);
    this.getPropertySummeries(this.propertySummeryType.INSPECTION_REQUIRED);
    this.getPropertySummeries(this.propertySummeryType.INSPECTION_REQUIRED_OWN);
    this.getPropertySummeries(this.propertySummeryType.PROMOTION_REQUIRED);
    this.getPropertySummeries(this.propertySummeryType.PROMOTION_PENDING);
    this.getPropertySummeries(this.propertySummeryType.PROMOTION_INPROGRESS);
    this.getPropertySummeries(this.propertySummeryType.PROMOTION_DONE);
    this.getPropertySummeries(this.propertySummeryType.CA_REQUIRED);
    this.getPropertySummeries(this.propertySummeryType.INSPECTION_DONE);

  },
  computed: {
    totalPages() {
      return Math.ceil(this.totalCount / this.itemsPerPage);
    },
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  async mounted() {
    this.selectedProperty = localStorage.getItem("selectedId");
    this.currentSelectedFilter = localStorage.getItem("selectedFilter");
    this.setFilters();
    EventBus.on("Back-to-Dashboard", this.setFilters)
  },
  methods: {
    editUser() { },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    searchEnterClicked() {
      this.currentPage = 1;
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    resetFilter() {
      this.currentPage = 1;
      this.searchStr = "";
      this.currentSelectedFilter = null;
      this.currentFilters = [];
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    reloadList() {
      this.currentPage = 1;
      // this.getPropertiesCount();
      // this.getPropertiesList(this.currentPage, this.itemsPerPage);
      this.setFilters();
    },
    firstPage() {
      this.currentPage = 1;
      // this.getPropertiesCount();
      // this.getPropertiesList(this.currentPage, this.itemsPerPage);
      this.setFilters();
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        // this.getPropertiesList(this.currentPage, this.itemsPerPage);
        // this.getPropertiesCount();
        this.setFilters();
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        // this.getPropertiesCount();
        // this.getPropertiesList(this.currentPage, this.itemsPerPage);
        this.setFilters();
      }
    },
    lastPage() {
      this.currentPage = this.totalPages;
      // this.getPropertiesCount();
      // this.getPropertiesList(this.currentPage, this.itemsPerPage);
      this.setFilters();
    },
    filterStatusValueChanged() {
      // this.getPropertiesCount();
      // this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    openSelectedRowDialog(event, row) {
      event;
      localStorage.setItem("selectedId", row.item.pid);
      localStorage.setItem("selectedFilter", this.currentSelectedFilter);
      this.selectedProperty = row.item.pid;
      //if open in new route page below code should enable
      this.$router.push({
        path: "/properties/" + row.item.pid + "/" + row.item.propertyClass,
        query: { id: this.$route.params.id, last: "d_l", currentSelectedFilter: this.currentSelectedFilter ? JSON.stringify(this.currentSelectedFilter) : "", },
      });

      //if open in drawer below code should enable
      // this.selectedProperty = row.item;
      // this.drawer = true;
    },
    isfilterByOwn(permission) {
      if (CommonFunctions.checkUserPermissions(this.getUser, permission))
        return true;
      else return false;
    },

    setFilters() {
      switch (this.currentSelectedFilter) {
        case this.propertySummeryType.CA_REQUIRED: {
          const pendingFilter = [
            {
              property: "caRequired",
              value: true,
              operator: "EQUAL",
              groupingOperator: "AND",
            },
            // {
            //   property: "commissionAgreementStatus",
            //   value: "",
            //   operator: "STRING_EQUAL",
            //   groupingOperator: "AND",
            // },
            {
              property: "commissionAgreementStatus",
              value: "Informed",
              operator: "STRING_NOT_EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "commissionAgreementStatus",
              value: "Sent",
              operator: "STRING_NOT_EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "commissionAgreementStatus",
              value: "Signed",
              operator: "STRING_NOT_EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "status",
              value: PropertyStatusEnums.REGISTERED,
              operator: "STRING_NOT_EQUAL",
              groupingOperator: "AND",
            },

          ];

          this.getPropertiesCount(
            pendingFilter,
            this.propertySummeryType.CA_REQUIRED
          );
          this.getPropertiesList(
            this.currentPage,
            this.itemsPerPage,
            pendingFilter,
            this.propertySummeryType.CA_REQUIRED
          );
          break;
        }
        case this.propertySummeryType.PENDING: {
          const pendingFilter = [
            {
              property: "status",
              value: PropertyStatusEnums.PENDING,
              operator: "STRING_EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "caRequired",
              value: true,
              operator: "EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "commissionAgreementStatus",
              value: "",
              operator: "STRING_EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "commissionAgreementStatus",
              value: "Informed",
              operator: "STRING_NOT_EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "commissionAgreementStatus",
              value: "Sent",
              operator: "STRING_NOT_EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "commissionAgreementStatus",
              value: "Signed",
              operator: "STRING_NOT_EQUAL",
              groupingOperator: "AND",
            },
          ];

          this.getPropertiesCount(
            pendingFilter,
            this.propertySummeryType.PENDING
          );
          this.getPropertiesList(
            this.currentPage,
            this.itemsPerPage,
            pendingFilter,
            this.propertySummeryType.PENDING
          );
          break;
        }
        case this.propertySummeryType.CA_SENT: {
          const caSentFilter = [
            {
              property: "commissionAgreementStatus",
              value: "Sent",
              operator: "STRING_EQUAL",
              groupingOperator: "AND",
            },
          ];

          this.getPropertiesCount(
            caSentFilter,
            this.propertySummeryType.CA_SENT
          );
          this.getPropertiesList(
            this.currentPage,
            this.itemsPerPage,
            caSentFilter,
            this.propertySummeryType.CA_SENT
          );
          break;
        }

        case this.propertySummeryType.CA_INFORM: {
          const caInformFilter = [
            {
              property: "commissionAgreementStatus",
              value: "Informed",
              operator: "STRING_EQUAL",
              groupingOperator: "AND",
            },
          ];
          this.getPropertiesCount(
            caInformFilter,
            this.propertySummeryType.CA_INFORM
          );
          this.getPropertiesList(
            this.currentPage,
            this.itemsPerPage,
            caInformFilter,
            this.propertySummeryType.CA_INFORM
          );
          break;
        }

        case this.propertySummeryType.INSPECTION_REQUIRED: {
          let inspectionRequiredFilter = [];
          // if (this.getUser.roles.some((role) => role === UserRoleEnums.CEO)) {
          //   inspectionRequiredFilter = [
          //     {
          //       property: "propertyInspectionStatus",
          //       value: "Required",
          //       operator: "STRING_EQUAL",
          //       groupingOperator: "AND",
          //     },
          //     {
          //     property: "status",
          //     value: PropertyStatusEnums.REGISTERED,
          //     operator: "STRING_NOT_EQUAL",
          //     groupingOperator: "AND",
          //   },
          //   ];
          // } else {
          //   inspectionRequiredFilter = [
          //     {
          //       property: "propertyInspectionStatus",
          //       value: "Required",
          //       operator: "STRING_EQUAL",
          //       groupingOperator: "AND",
          //     },
          //     {
          //       property: "inspectionUser",
          //       value: this.getUser.id,
          //       operator: "STRING_EQUAL",
          //       groupingOperator: "AND",
          //     },
          //     {
          //     property: "status",
          //     value: PropertyStatusEnums.REGISTERED,
          //     operator: "STRING_NOT_EQUAL",
          //     groupingOperator: "AND",
          //   },
          //   ];
          // }
          inspectionRequiredFilter = [
            {
              property: "propertyInspectionStatus",
              value: "Required",
              operator: "STRING_EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "status",
              value: PropertyStatusEnums.REGISTERED,
              operator: "STRING_NOT_EQUAL",
              groupingOperator: "AND",
            },
          ];
          this.getPropertiesCount(
            inspectionRequiredFilter,
            this.propertySummeryType.INSPECTION_REQUIRED
          );
          this.getPropertiesList(
            this.currentPage,
            this.itemsPerPage,
            inspectionRequiredFilter,
            this.propertySummeryType.INSPECTION_REQUIRED
          );
          break;
        }

        case this.propertySummeryType.INSPECTION_REQUIRED_OWN: {
          let inspectionRequiredFilter = [];

          inspectionRequiredFilter = [
            {
              property: "propertyInspectionStatus",
              value: "Required",
              operator: "STRING_EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "inspectionUser",
              value: this.getUser.id,
              operator: "STRING_EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "status",
              value: PropertyStatusEnums.REGISTERED,
              operator: "STRING_NOT_EQUAL",
              groupingOperator: "AND",
            },
          ];

          this.getPropertiesCount(
            inspectionRequiredFilter,
            this.propertySummeryType.INSPECTION_REQUIRED_OWN
          );
          this.getPropertiesList(
            this.currentPage,
            this.itemsPerPage,
            inspectionRequiredFilter,
            this.propertySummeryType.INSPECTION_REQUIRED_OWN
          );
          break;
        }

        case this.propertySummeryType.PROMOTION_REQUIRED: {
          let promotionRequiredFilter = [];
          promotionRequiredFilter = [
            {
              property: "propertyInspectionStatus",
              value: "Required",
              operator: "STRING_NOT_EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "commissionAgreementStatus",
              value: "Signed",
              operator: "STRING_EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "caStatusType",
              value: "Within - Private NE",
              operator: "STRING_NOT_EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "caStatusType",
              value: "Outside - Private NE",
              operator: "STRING_NOT_EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "promotionPlanStatus",
              value: "PENDING",
              operator: "STRING_NOT_EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "promotionPlanStatus",
              value: "INPROGRESS",
              operator: "STRING_NOT_EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "promotionPlanStatus",
              value: "DONE",
              operator: "STRING_NOT_EQUAL",
              groupingOperator: "AND",
            },
            {
              property: "status",
              value: PropertyStatusEnums.READY_TO_SELL,
              operator: this.FilteringOperators.STRING_EQUAL,
              groupingOperator: "AND",
            },
          ];
          this.getPropertiesCount(
            promotionRequiredFilter,
            this.propertySummeryType.PROMOTION_REQUIRED
          );
          this.getPropertiesList(
            this.currentPage,
            this.itemsPerPage,
            promotionRequiredFilter,
            this.propertySummeryType.PROMOTION_REQUIRED
          );
          break;
        }

        case this.propertySummeryType.PROMOTION_PENDING: {
          let promotionPendingFilter = [];
          if (this.getUser.roles.some((role) => role === UserRoleEnums.CEO)) {
            promotionPendingFilter = [
              {
                property: "promotionPlanStatus",
                value: "PENDING",
                operator: "STRING_EQUAL",
                groupingOperator: "AND",
              },
            ];
          } else {
            promotionPendingFilter = [
              {
                property: "promotionPlanStatus",
                value: "PENDING",
                operator: "STRING_EQUAL",
                groupingOperator: "AND",
              },
              {
                property: "promotionUser",
                value: this.getUser.id,
                operator: "STRING_EQUAL",
                groupingOperator: "AND",
              },
            ];
          }
          this.getPropertiesCount(
            promotionPendingFilter,
            this.propertySummeryType.PROMOTION_PENDING
          );
          this.getPropertiesList(
            this.currentPage,
            this.itemsPerPage,
            promotionPendingFilter,
            this.propertySummeryType.PROMOTION_PENDING
          );
          break;
        }

        case this.propertySummeryType.PROMOTION_INPROGRESS: {
          let promotionInProgressFilter = [];
          if (this.getUser.roles.some((role) => role === UserRoleEnums.CEO || role === UserRoleEnums.FRANCHISEE || role === UserRoleEnums.BDE || role === UserRoleEnums.MANAGER || role === UserRoleEnums.SUPER_ADMIN)) {
            promotionInProgressFilter = [
              {
                property: "promotionPlanStatus",
                value: "INPROGRESS",
                operator: "STRING_EQUAL",
                groupingOperator: "AND",
              },
              {
                property: "own",
                value: this.isfilterByOwn([
                  UserRoleEnums.BDE,
                  UserRoleEnums.FRANCHISEE,
                ]),
                operator: this.FilteringOperators.CUSTOM,
                groupingOperator: "AND",
              },
            ];
          }
          else {
            promotionInProgressFilter = [
              {
                property: "promotionPlanStatus",
                value: "INPROGRESS",
                operator: "STRING_EQUAL",
                groupingOperator: "AND",
              },
              {
                property: "promotionUser",
                value: this.getUser.id,
                operator: "STRING_EQUAL",
                groupingOperator: "AND",
              },
            ];
          }
          this.getPropertiesCount(
            promotionInProgressFilter,
            this.propertySummeryType.PROMOTION_INPROGRESS
          );
          this.getPropertiesList(
            this.currentPage,
            this.itemsPerPage,
            promotionInProgressFilter,
            this.propertySummeryType.PROMOTION_INPROGRESS
          );
          break;
        }

        case this.propertySummeryType.PROMOTION_DONE: {
          let promotionDoneFilter = [];
          if (this.getUser.roles.some((role) => UserRoleEnums.CEO || role === UserRoleEnums.FRANCHISEE || role === UserRoleEnums.BDE || role === UserRoleEnums.MANAGER || role === UserRoleEnums.SUPER_ADMIN)) {
            promotionDoneFilter = [
              {
                property: "promotionPlanStatus",
                value: "DONE",
                operator: "STRING_EQUAL",
                groupingOperator: "AND",
              },
              {
                property: "promotionPlanCompleteStatus",
                value: false,
                operator: "EQUAL",
                groupingOperator: "AND",
              },
              {
                property: "own",
                value: this.isfilterByOwn([
                  UserRoleEnums.BDE,
                  UserRoleEnums.FRANCHISEE,
                ]),
                operator: this.FilteringOperators.CUSTOM,
                groupingOperator: "AND",
              },
            ];
          } else {
            promotionDoneFilter = [
              {
                property: "promotionPlanStatus",
                value: "DONE",
                operator: "STRING_EQUAL",
                groupingOperator: "AND",
              },
              {
                property: "promotionPlanCompleteStatus",
                value: false,
                operator: "EQUAL",
                groupingOperator: "AND",
              },
              {
                property: "promotionUser",
                value: this.getUser.id,
                operator: "STRING_EQUAL",
                groupingOperator: "AND",
              },
            ];
          }
          this.getPropertiesCount(
            promotionDoneFilter,
            this.propertySummeryType.PROMOTION_DONE
          );
          this.getPropertiesList(
            this.currentPage,
            this.itemsPerPage,
            promotionDoneFilter,
            this.propertySummeryType.PROMOTION_DONE
          );
          break;
        }
        case this.propertySummeryType.INSPECTION_DONE: {
          let inspectionDoneFilter = [];
          inspectionDoneFilter = [
            {
              property: "propertyInspectionStatus",
              value: "Required",
              operator: this.FilteringOperators.STRING_NOT_EQUAL,
              groupingOperator: "AND",
            },
            {
              property: "status",
              value: PropertyStatusEnums.PENDING,
              operator: this.FilteringOperators.STRING_EQUAL,
              groupingOperator: "AND",
            },

          ];
          this.getPropertiesCount(
            inspectionDoneFilter,
            this.propertySummeryType.INSPECTION_DONE
          );
          this.getPropertiesList(
            this.currentPage,
            this.itemsPerPage,
            inspectionDoneFilter,
            this.propertySummeryType.INSPECTION_DONE
          );
          break;
        }

        default:
          break;
      }
    },

    getPropertySummeries(type) {
      const options = {
        data: {
          filterData: [
            ...(type === this.propertySummeryType.CA_REQUIRED
              ? [
                {
                  property: "caRequired",
                  value: true,
                  operator: "EQUAL",
                  groupingOperator: "AND",
                },
                // {
                //   property: "commissionAgreementStatus",
                //   value: "",
                //   operator: "STRING_EQUAL",
                //   groupingOperator: "AND",
                // },
                {
                  property: "commissionAgreementStatus",
                  value: "Informed",
                  operator: "STRING_NOT_EQUAL",
                  groupingOperator: "AND",
                },
                {
                  property: "commissionAgreementStatus",
                  value: "Sent",
                  operator: "STRING_NOT_EQUAL",
                  groupingOperator: "AND",
                },
                {
                  property: "commissionAgreementStatus",
                  value: "Signed",
                  operator: "STRING_NOT_EQUAL",
                  groupingOperator: "AND",
                },
                {
                  property: "own",
                  value: this.isfilterByOwn([
                    UserRoleEnums.BDE,
                    UserRoleEnums.FRANCHISEE,
                  ]),
                  operator: this.FilteringOperators.CUSTOM,
                  groupingOperator: "AND",
                },
                {
                  property: "status",
                  value: PropertyStatusEnums.REGISTERED,
                  operator: "STRING_NOT_EQUAL",
                  groupingOperator: "AND",
                },
              ]
              : type === this.propertySummeryType.PENDING
                ? [
                  {
                    property: "status",
                    value: PropertyStatusEnums.PENDING,
                    operator: "STRING_EQUAL",
                    groupingOperator: "AND",
                  },
                  {
                    property: "caRequired",
                    value: true,
                    operator: "EQUAL",
                    groupingOperator: "AND",
                  },
                  {
                    property: "commissionAgreementStatus",
                    value: "",
                    operator: "STRING_EQUAL",
                    groupingOperator: "AND",
                  },
                  {
                    property: "commissionAgreementStatus",
                    value: "Informed",
                    operator: "STRING_NOT_EQUAL",
                    groupingOperator: "AND",
                  },
                  {
                    property: "commissionAgreementStatus",
                    value: "Sent",
                    operator: "STRING_NOT_EQUAL",
                    groupingOperator: "AND",
                  },
                  {
                    property: "commissionAgreementStatus",
                    value: "Signed",
                    operator: "STRING_NOT_EQUAL",
                    groupingOperator: "AND",
                  },
                  {
                    property: "own",
                    value: this.isfilterByOwn([
                      UserRoleEnums.BDE,
                      UserRoleEnums.FRANCHISEE,
                    ]),
                    operator: this.FilteringOperators.CUSTOM,
                    groupingOperator: "AND",
                  },
                ]
                : type === this.propertySummeryType.CA_SENT
                  ? [
                    {
                      property: "commissionAgreementStatus",
                      value: "Sent",
                      operator: "STRING_EQUAL",
                      groupingOperator: "AND",
                    },
                    {
                      property: "own",
                      value: this.isfilterByOwn([
                        UserRoleEnums.BDE,
                        UserRoleEnums.FRANCHISEE,
                      ]),
                      operator: this.FilteringOperators.CUSTOM,
                      groupingOperator: "AND",
                    },
                  ]
                  : type === this.propertySummeryType.CA_INFORM
                    ? [
                      {
                        property: "commissionAgreementStatus",
                        value: "Informed",
                        operator: "STRING_EQUAL",
                        groupingOperator: "AND",
                      },
                      {
                        property: "own",
                        value: this.isfilterByOwn([
                          UserRoleEnums.BDE,
                          UserRoleEnums.FRANCHISEE,
                        ]),
                        operator: this.FilteringOperators.CUSTOM,
                        groupingOperator: "AND",
                      },
                    ]
                    : // : type === this.propertySummeryType.INSPECTION_REQUIRED
                    //   ? (this.getUser.roles.some((role) => role === UserRoleEnums.CEO))
                    //     ? [
                    //         {
                    //           "property": "propertyInspectionStatus",
                    //           "value": "Required",
                    //           "operator": "STRING_EQUAL",
                    //           "groupingOperator": "AND"
                    //         },
                    //       ]
                    //     : [
                    //         {
                    //           "property": "propertyInspectionStatus",
                    //           "value": "Required",
                    //           "operator": "STRING_EQUAL",
                    //           "groupingOperator": "AND"
                    //         },
                    //         {
                    //           "property": "inspectionUser",
                    //           "value": this.getUser.id,
                    //           "operator": "STRING_EQUAL",
                    //           "groupingOperator": "AND",
                    //         },
                    //       ]
                    type === this.propertySummeryType.INSPECTION_REQUIRED
                      // ? this.getUser.roles.some((role) => role === UserRoleEnums.CEO)
                      ? [
                        {
                          property: "propertyInspectionStatus",
                          value: "Required",
                          operator: "STRING_EQUAL",
                          groupingOperator: "AND",
                        },
                        {
                          property: "status",
                          value: PropertyStatusEnums.REGISTERED,
                          operator: "STRING_NOT_EQUAL",
                          groupingOperator: "AND",
                        },
                      ]
                      // : [
                      //     {
                      //       property: "propertyInspectionStatus",
                      //       value: "Required",
                      //       operator: "STRING_EQUAL",
                      //       groupingOperator: "AND",
                      //     },
                      //     {
                      //       property: "inspectionUser",
                      //       value: this.getUser.id,
                      //       operator: "STRING_EQUAL",
                      //       groupingOperator: "AND",
                      //     },
                      //   ]
                      : type === this.propertySummeryType.INSPECTION_REQUIRED_OWN
                        ? [
                          {
                            property: "propertyInspectionStatus",
                            value: "Required",
                            operator: "STRING_EQUAL",
                            groupingOperator: "AND",
                          },
                          {
                            property: "inspectionUser",
                            value: this.getUser.id,
                            operator: "STRING_EQUAL",
                            groupingOperator: "AND",
                          },
                          {
                            property: "status",
                            value: PropertyStatusEnums.REGISTERED,
                            operator: "STRING_NOT_EQUAL",
                            groupingOperator: "AND",
                          },
                        ]
                        : type === this.propertySummeryType.PROMOTION_REQUIRED
                          ? [
                            {
                              property: "propertyInspectionStatus",
                              value: "Required",
                              operator: "STRING_NOT_EQUAL",
                              groupingOperator: "AND",
                            },
                            {
                              property: "commissionAgreementStatus",
                              value: "Signed",
                              operator: "STRING_EQUAL",
                              groupingOperator: "AND",
                            },
                            {
                              property: "caStatusType",
                              value: "Within - Private NE",
                              operator: "STRING_NOT_EQUAL",
                              groupingOperator: "AND",
                            },
                            {
                              property: "caStatusType",
                              value: "Outside - Private NE",
                              operator: "STRING_NOT_EQUAL",
                              groupingOperator: "AND",
                            },
                            {
                              property: "promotionPlanStatus",
                              value: "PENDING",
                              operator: "STRING_NOT_EQUAL",
                              groupingOperator: "AND",
                            },
                            {
                              property: "promotionPlanStatus",
                              value: "INPROGRESS",
                              operator: "STRING_NOT_EQUAL",
                              groupingOperator: "AND",
                            },
                            {
                              property: "promotionPlanStatus",
                              value: "DONE",
                              operator: "STRING_NOT_EQUAL",
                              groupingOperator: "AND",
                            },
                            {
                              property: "status",
                              value: PropertyStatusEnums.READY_TO_SELL,
                              operator: this.FilteringOperators.STRING_EQUAL,
                              groupingOperator: "AND",
                            },
                            {
                              property: "own",
                              value: this.isfilterByOwn([
                                UserRoleEnums.BDE,
                                UserRoleEnums.FRANCHISEE,
                              ]),
                              operator: this.FilteringOperators.CUSTOM,
                              groupingOperator: "AND",
                            },
                          ]
                          : type === this.propertySummeryType.PROMOTION_PENDING
                            ? this.getUser.roles.some((role) => role === UserRoleEnums.CEO)
                              ? [
                                {
                                  property: "promotionPlanStatus",
                                  value: "PENDING",
                                  operator: "STRING_EQUAL",
                                  groupingOperator: "AND",
                                },
                              ]
                              : [
                                {
                                  property: "promotionPlanStatus",
                                  value: "PENDING",
                                  operator: "STRING_EQUAL",
                                  groupingOperator: "AND",
                                },
                                {
                                  property: "promotionUser",
                                  value: this.getUser.id,
                                  operator: "STRING_EQUAL",
                                  groupingOperator: "AND",
                                },
                              ]
                            : type === this.propertySummeryType.PROMOTION_INPROGRESS
                              ? this.getUser.roles.some((role) => role === UserRoleEnums.CEO || role === UserRoleEnums.FRANCHISEE || role === UserRoleEnums.BDE || role === UserRoleEnums.MANAGER || role === UserRoleEnums.SUPER_ADMIN)
                                ? [
                                  {
                                    property: "promotionPlanStatus",
                                    value: "INPROGRESS",
                                    operator: "STRING_EQUAL",
                                    groupingOperator: "AND",
                                  },
                                  {
                                    property: "own",
                                    value: this.isfilterByOwn([
                                      UserRoleEnums.BDE,
                                      UserRoleEnums.FRANCHISEE,
                                    ]),
                                    operator: this.FilteringOperators.CUSTOM,
                                    groupingOperator: "AND",
                                  },
                                ]
                                : [
                                  {
                                    property: "promotionPlanStatus",
                                    value: "INPROGRESS",
                                    operator: "STRING_EQUAL",
                                    groupingOperator: "AND",
                                  },
                                  {
                                    property: "promotionUser",
                                    value: this.getUser.id,
                                    operator: "STRING_EQUAL",
                                    groupingOperator: "AND",
                                  },
                                ]
                              : type === this.propertySummeryType.PROMOTION_DONE
                                ? this.getUser.roles.some((role) => UserRoleEnums.CEO || role === UserRoleEnums.FRANCHISEE || role === UserRoleEnums.BDE || role === UserRoleEnums.MANAGER || role === UserRoleEnums.SUPER_ADMIN)
                                  ? [
                                    {
                                      property: "promotionPlanStatus",
                                      value: "DONE",
                                      operator: "STRING_EQUAL",
                                      groupingOperator: "AND",
                                    },
                                    {
                                      property: "promotionPlanCompleteStatus",
                                      value: false,
                                      operator: "EQUAL",
                                      groupingOperator: "AND",
                                    },
                                    {
                                      property: "own",
                                      value: this.isfilterByOwn([
                                        UserRoleEnums.BDE,
                                        UserRoleEnums.FRANCHISEE,
                                      ]),
                                      operator: this.FilteringOperators.CUSTOM,
                                      groupingOperator: "AND",
                                    },
                                  ]
                                  : [
                                    {
                                      property: "promotionPlanStatus",
                                      value: "DONE",
                                      operator: "STRING_EQUAL",
                                      groupingOperator: "AND",
                                    },
                                    {
                                      property: "promotionPlanCompleteStatus",
                                      value: false,
                                      operator: "EQUAL",
                                      groupingOperator: "AND",
                                    },
                                    {
                                      property: "promotionUser",
                                      value: this.getUser.id,
                                      operator: "STRING_EQUAL",
                                      groupingOperator: "AND",
                                    },
                                  ]
                                : type === this.propertySummeryType.INSPECTION_DONE
                                  // ? this.getUser.roles.some((role) => UserRoleEnums.CEO || role === UserRoleEnums.FRANCHISEE || role === UserRoleEnums.BDE || role === UserRoleEnums.MANAGER || role === UserRoleEnums.SUPER_ADMIN)
                                  ? [
                                    {
                                      property: "propertyInspectionStatus",
                                      value: "Required",
                                      operator: this.FilteringOperators.STRING_NOT_EQUAL,
                                      groupingOperator: "AND",
                                    },
                                    {
                                      property: "status",
                                      value: PropertyStatusEnums.PENDING,
                                      operator: this.FilteringOperators.STRING_EQUAL,
                                      groupingOperator: "AND",
                                    },

                                  ]

                                  : []),
          ],
        },
      };

      Service.getPropertiesCount(
        options,
        (response) => {
          switch (type) {
            case this.propertySummeryType.CA_REQUIRED:
              this.propertyStatusSummary.caRequiredCount = response.data.count;
              break;
            case this.propertySummeryType.PENDING:
              this.propertyStatusSummary.pendingCount = response.data.count;
              break;
            case this.propertySummeryType.CA_SENT:
              this.propertyStatusSummary.caSentCount = response.data.count;
              break;
            case this.propertySummeryType.CA_INFORM:
              this.propertyStatusSummary.caInformCount = response.data.count;
              break;
            case this.propertySummeryType.INSPECTION_REQUIRED:
              this.propertyStatusSummary.inspectionRequiredCount =
                response.data.count;
              break;
            case this.propertySummeryType.INSPECTION_REQUIRED_OWN:
              this.propertyStatusSummary.inspectionRequiredOwnCount =
                response.data.count;
              break;
            case this.propertySummeryType.PROMOTION_REQUIRED:
              this.propertyStatusSummary.promotionRequiredCount =
                response.data.count;
              break;
            case this.propertySummeryType.PROMOTION_PENDING:
              this.propertyStatusSummary.promotionPendingCount =
                response.data.count;
              break;
            case this.propertySummeryType.PROMOTION_INPROGRESS:
              this.propertyStatusSummary.promotionInProgressCount =
                response.data.count;
              break;
            case this.propertySummeryType.PROMOTION_DONE:
              this.propertyStatusSummary.promotionDoneCount =
                response.data.count;
              break;
            case this.propertySummeryType.INSPECTION_DONE:
              this.propertyStatusSummary.inspectionDoneCount =
                response.data.count;
              break;
            default:
              break;
          }
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },

    getPropertiesCount(filterArray, propertySummeryType) {
      let filterData;
      if (
        propertySummeryType &&
        (propertySummeryType === "inspectionRequiredOwn" ||
          propertySummeryType === "inspectionRequired" ||
          propertySummeryType === "promotionPending" ||
          (propertySummeryType === "promotionInProgress" && !this.isPermittedUserForPromotionInprogress) ||
          (propertySummeryType === "promotionDone" && !this.isPermittedUserForPromotionCompleted))
      ) {
        filterData = [
          // {
          //   property: "createdBy",
          //   value: this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
          //     ? this.getUser.id
          //     : null,
          //   operator: this.FilteringOperators.STRING_EQUAL,
          // },

          // ...(this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
          //   ? [
          //       {
          //         property: "status",
          //         value: PropertyStatusEnums.REGISTERED,
          //         operator: this.FilteringOperators.STRING_EQUAL,
          //         groupingOperator: "AND",
          //       },
          //     ]
          //   : []),
          {
            property: "propertyId",
            value: this.searchStr,
            operator: "CONTAINS",
            group: "search",
            groupingOperator: "AND",
          },

          ...(filterArray || []),
        ];
      } else {
        filterData = [
          // {
          //   property: "createdBy",
          //   value: this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
          //     ? this.getUser.id
          //     : null,
          //   operator: this.FilteringOperators.STRING_EQUAL,
          // },
          {
            property: "own",
            value: this.isfilterByOwn([
              UserRoleEnums.BDE,
              UserRoleEnums.FRANCHISEE,
            ]),
            operator: this.FilteringOperators.CUSTOM,
            groupingOperator: "AND",
          },
          // ...(this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
          //   ? [
          //       {
          //         property: "status",
          //         value: PropertyStatusEnums.REGISTERED,
          //         operator: this.FilteringOperators.STRING_EQUAL,
          //         groupingOperator: "AND",
          //       },
          //     ]
          //   : []),
          {
            property: "propertyId",
            value: this.searchStr,
            operator: "CONTAINS",
            group: "search",
            groupingOperator: "AND",
          },

          ...(filterArray || []),
        ];
      }
      const options = {
        data: {
          filterData: filterData,
          // [
          //   // {
          //   //   property: "createdBy",
          //   //   value: this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
          //   //     ? this.getUser.id
          //   //     : null,
          //   //   operator: this.FilteringOperators.STRING_EQUAL,
          //   // },
          //   {
          //     property: "own",
          //     value: this.isfilterByOwn([
          //       UserRoleEnums.BDE,
          //       UserRoleEnums.FRANCHISEE,
          //     ]),
          //     operator: this.FilteringOperators.CUSTOM,
          //     groupingOperator: "AND",
          //   },
          //   // ...(this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
          //   //   ? [
          //   //       {
          //   //         property: "status",
          //   //         value: PropertyStatusEnums.REGISTERED,
          //   //         operator: this.FilteringOperators.STRING_EQUAL,
          //   //         groupingOperator: "AND",
          //   //       },
          //   //     ]
          //   //   : []),
          //   {
          //     property: "propertyId",
          //     value: this.searchStr,
          //     operator: "CONTAINS",
          //     group: "search",
          //     groupingOperator: "AND",
          //   },

          //   ...filterArray || []
          // ],
        },
      };

      !filterArray
        ? options.data.filterData.push({
          property: "status",
          value: PropertyStatusEnums.INACTIVE,
          operator: "STRING_NOT_EQUAL",
          groupingOperator: "AND",
        })
        : null;

      Service.getPropertiesCount(
        options,
        (response) => {
          this.totalCount = response.data.count;
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },

    getPropertiesList(
      currentPage,
      itemsPerPage,
      filterArray,
      propertySummeryType
    ) {
      this.loading = true;
      let filterData;
      if (
        propertySummeryType &&
        (propertySummeryType === "inspectionRequiredOwn" ||
          propertySummeryType === "inspectionRequired" ||
          propertySummeryType === "promotionPending" ||
          (propertySummeryType === "promotionInProgress" && !this.isPermittedUserForPromotionInprogress) ||
          (propertySummeryType === "promotionDone" && !this.isPermittedUserForPromotionCompleted))
      ) {
        filterData = [
          // {
          //   property: "createdBy",
          //   value: this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
          //     ? this.getUser.id
          //     : null,
          //   operator: this.FilteringOperators.STRING_EQUAL,
          // },

          // ...(this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
          //   ? [
          //       {
          //         property: "status",
          //         value: PropertyStatusEnums.REGISTERED,
          //         operator: this.FilteringOperators.STRING_EQUAL,
          //         groupingOperator: "AND",
          //       },
          //     ]
          //   : []),
          {
            property: "propertyId",
            value: this.searchStr,
            operator: "CONTAINS",
            group: "search",
            groupingOperator: "AND",
          },

          ...(filterArray || []),
        ];
      } else {
        filterData = [
          // {
          //   property: "createdBy",
          //   value: this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
          //     ? this.getUser.id
          //     : null,
          //   operator: this.FilteringOperators.STRING_EQUAL,
          // },
          {
            property: "own",
            value: this.isfilterByOwn([
              UserRoleEnums.BDE,
              UserRoleEnums.FRANCHISEE,
            ]),
            operator: this.FilteringOperators.CUSTOM,
            groupingOperator: "AND",
          },
          // ...(this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
          //   ? [
          //       {
          //         property: "status",
          //         value: PropertyStatusEnums.REGISTERED,
          //         operator: this.FilteringOperators.STRING_EQUAL,
          //         groupingOperator: "AND",
          //       },
          //     ]
          //   : []),
          {
            property: "propertyId",
            value: this.searchStr,
            operator: "CONTAINS",
            group: "search",
            groupingOperator: "AND",
          },

          ...(filterArray || []),
        ];
      }
      const options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          descending: false,
          filterData: filterData,
          // [
          //   // {
          //   //   property: "createdBy",
          //   //   value: this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
          //   //     ? this.getUser.id
          //   //     : null,
          //   //   operator: this.FilteringOperators.STRING_EQUAL,
          //   // },
          //   {
          //     property: "own",
          //     value: this.isfilterByOwn([
          //       UserRoleEnums.BDE,
          //       UserRoleEnums.FRANCHISEE,
          //     ]),
          //     operator: this.FilteringOperators.CUSTOM,
          //     groupingOperator: "AND",
          //   },
          //   // ...(this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
          //   //   ? [
          //   //       {
          //   //         property: "status",
          //   //         value: PropertyStatusEnums.REGISTERED,
          //   //         operator: this.FilteringOperators.STRING_EQUAL,
          //   //         groupingOperator: "AND",
          //   //       },
          //   //     ]
          //   //   : []),
          //   {
          //     property: "propertyId",
          //     value: this.searchStr,
          //     operator: "CONTAINS",
          //     group: "search",
          //     groupingOperator: "AND",
          //   },

          //   ...filterArray || []
          // ],
          // orderFields: ["propertyId desc"],
          orderFields: ["updatedAt desc"],
        },
      };

      !filterArray
        ? options.data.filterData.push({
          property: "status",
          value: PropertyStatusEnums.INACTIVE,
          operator: "STRING_NOT_EQUAL",
          groupingOperator: "AND",
        })
        : null;

      Service.getPropertiesList(
        options,
        (response) => {
          if (response.data.length > 0) {
            response.data.forEach((element) => {
              element.tooltipVisible = false;
              element.tooltipTimer = null;
              element.tooltipVisibleAddress = false;

              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
              if (element.previewImageUrl)
                element.imageUrl = globals.API_URL + element.previewImageUrl;

            });


          }
          this.items = response.data;
          this.loading = false;
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          console.log("error", error);
          this.loading = false;
        }
      );
    },
    gotoShoppingCart() {
      // this.$router.push("/client");
    },
    isgetUserCEO() {
      return (
        this.getUser?.roles?.some((role) => role === UserRoleEnums.CEO) || false
      );
    },
    isPermittedUserForPromotionInprogress() {
      return (
        this.getUser?.roles?.some((role) => role === UserRoleEnums.CEO || role === UserRoleEnums.FRANCHISEE || role === UserRoleEnums.BDE || role === UserRoleEnums.MANAGER || role === UserRoleEnums.SUPER_ADMIN || this.getUser.id === "promotionUser")
      );
    },
    isPermittedUserForPromotionCompleted() {
      return (
        this.getUser?.roles?.some((role) => UserRoleEnums.CEO || role === UserRoleEnums.FRANCHISEE || role === UserRoleEnums.BDE || role === UserRoleEnums.MANAGER || role === UserRoleEnums.SUPER_ADMIN)
      );
    },
    colorItem(item) {
      // console.log('colorItem', item);
      if (item && this.selectedProperty) {
        return item.internalItem.raw.pid === this.selectedProperty
          ? {
            class: {
              "selected-row": true,
            },
          }
          : {};
      }
    },
    onMouseOver(item) {
      this.propertyObj = {};
      this.isLoadingPropertyDetails = true;
      this.getProperty(item);

      console.log("Mouse over sellerMobile:", item.sellerMobile);
      // Add your logic here
    },
    onMouseEnter(item, coloumn) {
      // clear previous timer if exists
      this.propertyObj = {};
      this.isLoadingPropertyDetails = true;
      clearTimeout(item.tooltipTimer);

      // set new timer to show tooltip after 2 seconds
      item.tooltipTimer = setTimeout(() => {
        if (coloumn == 'Name') {
          item.tooltipVisible = true;

        } else if (coloumn == 'Address') {
          item.tooltipVisibleAddress = true;

        }


        this.getProperty(item);
      }, 700);
    },

    onMouseLeave(item) {
      // clear timer and hide tooltip immediately
      clearTimeout(item.tooltipTimer);
      item.tooltipVisible = false;
      item.tooltipVisibleAddress = false;
    },
    getProperty(item) {
      console.log("Inside get property");
      if (
        item.propertyClass == PropertyTypeEnums.APARTMENT
      ) {
        return this.getApartmentDetails(item.pid);
      } else if (
        item.propertyClass == PropertyTypeEnums.HOUSE
      ) {
        return this.getHouseDetails(item.pid);
      } else if (
        item.propertyClass == PropertyTypeEnums.LAND
      ) {
        return this.getLandDetails(item.pid);
      }
    },
    getApartmentDetails(id) {
      return new Promise((resolve, reject) => {
        const options = {
          id: id,
          data: {},
        };
        Service.getApartment(
          options,
          (res) => {

            console.log(res.data);
            this.propertyObj = res.data;
            this.isLoadingPropertyDetails = false;
            resolve(res.data);
          },
          (err) => {
            console.log(err);
            reject(err);
          }
        );

      });

    },
    getHouseDetails(id) {
      return new Promise((resolve, reject) => {
        const options = {
          id: id,
          data: {},
        };
        Service.getHouse(
          options,
          (res) => {
            console.log("Got House", res.data);
            this.propertyObj = res.data;
            this.isLoadingPropertyDetails = false;
            resolve(res.data);
          },
          (err) => {
            console.log(err);
            reject(err);
          }
        );
      });
    },
    getLandDetails(id) {
      return new Promise((resolve, reject) => {
        const options = {
          id: id,
          data: {},
        };
        Service.getLand(
          options,
          (res) => {
            console.log(res.data);
            this.propertyObj = res.data;
            this.isLoadingPropertyDetails = false;
            resolve(res.data);
          },
          (err) => {
            console.log(err);
            reject(err);
          }
        );
      });
    },
  },
};
</script>

<style>
canvas.custom-canvas {
  width: 100% !important;
}

.ready-to-sell-status-preview {
  background-color: #6191f24d;
  color: #2b6ef6;
  font-weight: 700;
}

.pending-status-preview {
  background-color: #f9c05d4d;
  color: #e19511 !important;
  font-weight: 700;
}

.media-scroller {
  display: grid;
  grid-auto-flow: column;
  /* grid-auto-columns: 15%; */
  overflow-x: auto;
  overscroll-behavior-inline: contain;
}

.rounded-bottom-left {
  border-radius: 0 0 0 8px;
  position: fixed;
  top: 0px;
  right: 0px;
  z-index: 1000;
}

.selected-row {
  background-color: #6d9ced !important;
}

.custom-tooltip {
  --v-theme-surface-variant: #f5e6b8 !important;
}
</style>
