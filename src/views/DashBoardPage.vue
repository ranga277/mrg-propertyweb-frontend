<template>
  <div class="content-wrap" style="background-color: white">
    <v-row class="rowContainerWrapper" style="flex: 0">
      <v-col cols="12" class="colContainerWrapper px-3 pb-0">
        <div
          style="
            display: flex;
            justify-content: space-between;
            align-items: center;
          "
        >
          <v-spacer></v-spacer>
          <v-text-field
            variant="outlined"
            density="compact"
            hide-details
            v-model="searchStr"
            @keydown.enter="searchEnterClicked"
            @click:append-inner="searchEnterClicked"
            placeholder="ID | Area/City"
            append-inner-icon="mdi-magnify"
            rounded
          >
          </v-text-field>
          <v-btn class="ml-3"
            style="color: #ea0234; font-weight: 700"
            variant="outlined"
            @click="resetFilter"
            ><v-icon style="color: #ea0234" class="pr-2">mdi-replay</v-icon
            >Reset Filter</v-btn
          >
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
      <div
        style="
          display: flex;
          flex-direction: column;
          flex: 1 0 auto;
          width: 100%;
        "
      >
        <div style="font-size: 18px; font-weight: bold" class="mb-2">
          Recently Engaged Properties
        </div>
        <div
          style="
            display: flex;
            flex-direction: column;
            flex: 1 0 auto;
            width: 100%;
            border-radius: 10px;
          "
          class="main-v-card-border-color-class list-wrapper-background-color"
        >
          <v-card
            variant="outlined"
            color="#cbcbcb"
            style="
              background-color: white;
              display: flex;
              flex-direction: column;
              flex: 1 0 auto;
            "
            rounded="lg"
            class="mx-3 mt-3"
          >
            <div
              style="display: flex; flex-direction: column; flex: 1 0 auto"
              class="main-txt-color-class"
            >
              <v-data-table
                style="flex: 1 0 auto; height: 100px; overflow-y: auto"
                :headers="headers"
                :loading="loading"
                :items="items"
                :fixed-header="true"
                item-value="id"
                return-object
                :items-per-page="itemsPerPage"
                @click:row="openSelectedRowDialog"
                class="custom-table py-1"
                hide-default-footer
              >
                <template v-slot:[`item.imageUrl`]="{ item }">
                  <TableThumbnailImageComponent :item="item" />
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
                  <v-col
                    style="display: flex"
                    class="align-center justify-center"
                  >
                    <v-btn
                      v-if="item"
                      color="white"
                      class="active-button pl-8 pr-8 ma-2"
                      >Inactive
                    </v-btn>
                    <v-btn
                      v-if="item"
                      color="white"
                      class="active-button pl-8 pr-8 ma-2"
                      >Archive
                    </v-btn>
                  </v-col>
                </template>
              </v-data-table>
            </div>
          </v-card>
          <div
            style="
              display: flex;
              justify-content: space-between;
              align-items: center;
            "
            class="main-btn-theme-class"
          >
            <div>
              <v-btn
                density="compact"
                style="min-width: 0; padding: 0; margin: 5px"
              >
                <v-icon style="min-width: 0; padding: 0">mdi-tune</v-icon>
              </v-btn>

              <v-btn
                density="compact"
                style="min-width: 0; padding: 0; margin: 5px"
                @click="reloadList"
              >
                <v-icon style="min-width: 0; padding: 0">mdi-refresh</v-icon>
              </v-btn>
            </div>

            <div>
              <div class="pagination">
                <v-btn
                  variant="text"
                  @click="firstPage"
                  :disabled="currentPage === 1"
                >
                  <v-icon>mdi-page-first</v-icon>
                </v-btn>
                <v-btn
                  variant="text"
                  @click="prevPage"
                  :disabled="currentPage === 1"
                >
                  <v-icon>mdi-chevron-left</v-icon>
                </v-btn>
                <span> {{ currentPage }} of {{ totalPages }}</span>
                <v-btn
                  variant="text"
                  @click="nextPage"
                  :disabled="currentPage === totalPages"
                >
                  <v-icon>mdi-chevron-right</v-icon>
                </v-btn>
                <v-btn
                  variant="text"
                  @click="lastPage"
                  :disabled="currentPage === totalPages"
                >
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
import EventBus from "@/commons/EventBus";
import globals from "@/globals";
import Service from "@/services/api.service";
import { PropertyStatusEnums, UserRoleEnums } from "@/commons/enums";
import NotificationDrawer from "@/components/NotificationDrawer.vue";
import TableThumbnailImageComponent from "@/components/TableThumbnailImageComponent.vue";
import { mapGetters } from "vuex";

export default {
  components: {
    NotificationDrawer,
    TableThumbnailImageComponent,
  },
  data() {
    return {
      headers: [
        { title: "Image", key: "imageUrl", width: "120px" },
        { title: "ID", key: "propertyId" },
        { title: "Date", key: "createdAtReadable" },
        {
          title: "Property Category",
          key: "propertyClass",
          minWidth: "150px",
        },
        {
          title: "Sales Division",
          key: "rentOrSell",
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
      itemsPerPage: 25,
      currentPage: 1,
      totalCount: 0,
      drawer: false,
      expanded: [],
      searchStr: "",
    };
  },
  created() {
    this.getPropertiesCount();
    this.getPropertiesList(this.currentPage, this.itemsPerPage);
  },
  computed: {
    totalPages() {
      return Math.ceil(this.totalCount / this.itemsPerPage);
    },
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  methods: {
    editUser() {},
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
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    reloadList() {
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    firstPage() {
      this.currentPage = 1;
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.getPropertiesList(this.currentPage, this.itemsPerPage);
        this.getPropertiesCount();
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.getPropertiesCount();
        this.getPropertiesList(this.currentPage, this.itemsPerPage);
      }
    },
    lastPage() {
      this.currentPage = this.totalPages;
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    filterStatusValueChanged() {
      // this.getPropertiesCount();
      // this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    openSelectedRowDialog(event, row) {
      event;
      //if open in new route page below code should enable
      this.$router.push({
        path: "/properties/" + row.item.pid + "/" + row.item.propertyClass,
        query: { id: this.$route.params.id, last: "d_l" },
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
    getPropertiesCount() {
      const options = {
        data: {
          filterData: [
            {
              property: "createdBy",
              value: this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
                ? this.getUser.id
                : null,
              operator: this.FilteringOperators.STRING_EQUAL,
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
            ...(this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
              ? [
                  {
                    property: "status",
                    value: PropertyStatusEnums.REGISTERED,
                    operator: this.FilteringOperators.STRING_EQUAL,
                    groupingOperator: "AND",
                  },
                ]
              : []),
            {
              property: "propertyId",
              value: this.searchStr,
              operator: "CONTAINS",
              group: "search",
              groupingOperator: "AND",
            },
            {
              property: "locationCity",
              value: this.searchStr,
              operator: "CONTAINS",
              groupingOperator: "OR",
              group: "search",
            },
          ],
        },
      };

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

    getPropertiesList(currentPage, itemsPerPage) {
      this.loading = true;
      const options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          descending: false,
          filterData: [
            {
              property: "createdBy",
              value: this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
                ? this.getUser.id
                : null,
              operator: this.FilteringOperators.STRING_EQUAL,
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
            ...(this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
              ? [
                  {
                    property: "status",
                    value: PropertyStatusEnums.REGISTERED,
                    operator: this.FilteringOperators.STRING_EQUAL,
                    groupingOperator: "AND",
                  },
                ]
              : []),
            {
              property: "propertyId",
              value: this.searchStr,
              operator: "CONTAINS",
              group: "search",
              groupingOperator: "AND",
            },
            {
              property: "locationCity",
              value: this.searchStr,
              operator: "CONTAINS",
              groupingOperator: "OR",
              group: "search",
            },
          ],
          orderFields: ["createdAt desc"],
        },
      };

      Service.getPropertiesList(
        options,
        (response) => {
          if (response.data.length > 0) {
            response.data.forEach((element) => {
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
</style>
