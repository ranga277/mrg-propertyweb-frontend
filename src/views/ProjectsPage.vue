<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper" style="flex: 0" >
      <v-col cols="12" class="colContainerWrapper px-3 pb-0">
        <div
          style="
            display: flex;
            justify-content: space-between;
            align-items: center;
          "
        >
          <!-- <div
            style="font-size: 30px; font-weight: bold"
            class="main-txt-color-class"
          >
            Projects
          </div> -->
          <!-- <div style="display: flex; gap: 20px">
              <div
                style="
                  background-color: rgba(228, 238, 255, 1);
                  border-radius: 8px;
                  display: flex;
                  gap: 20px;
                  align-items: center;
                "
                class="px-4 py-2"
              >
                <v-img
                  style="background-color: white; border-radius: 50px"
                  src="@/assets/img/lightModeIcon.svg"
                  width="30px"
                  height="30px"
                ></v-img>
                <v-img
                  style="background-color: white; border-radius: 50px"
                  src="@/assets/img/darkModeIcon.svg"
                  width="30px"
                  height="30px"
                ></v-img>
              </div>
            </div> -->
        </div>
        <div style="display: flex; justify-content: flex-start; gap: 3%">
          <v-btn
            class="pa-3 main-btn-theme-class"
            variant="outlined"
            style="
              font-weight: 600;
              font-size: 18px;
              display: flex;
              background-color: white;
            "
            hide-details
            @click="goToAddNewProjectPage"
            v-if="
        checkUserPermissions([
          UserRoleEnums.CEO,
          UserRoleEnums.MANAGER,
          UserRoleEnums.DATA_ENTRY,
        ]) ? true : checkUserPermissions([
          UserRoleEnums.BDE,
          UserRoleEnums.FRANCHISEE,
        ]) ? getUserDetails && getUserDetails.propertyClass == PropertyTypeEnums.APARTMENT ? true :false :false
      "
          >
            <v-icon class="mr-3">mdi-plus-box</v-icon>
            New Project
          </v-btn>
          <!-- <div
            style="
              display: grid;
              grid-template-columns: 1fr 1fr;
              align-items: center;
              border-radius: 10px;
            "
            class="main-v-card-border-color-class pa-3 list-wrapper-background-color"
          >
            <div
              class="v-card-content-txt-color"
              style="font-size: 20px; font-weight: 600"
            >
              Add New
            </div>
            <v-btn
              class="pa-3 main-txt-color-class"
              variant="outlined"
              style="
                font-weight: 600;
                font-size: 18px;
                display: flex;
                background-color: white;
              "
              hide-details
              @click="goToAddNewProjectPage"
            >
              <v-icon class="mr-3">mdi-plus-box</v-icon>
              Project
            </v-btn>
          </div> -->
        </div>
      </v-col>
    </v-row>
    <v-row class="mb-5 mt-0 mx-0" style="flex: 0">
      <v-spacer></v-spacer>
      <v-tabs
        v-model="tabValue"
        :items="tabs"
        :color="primaryColor"
        style="background-color: white; border-radius: 10px"
      >
        <template v-slot:tab="{ item }">
          <v-tab :value="item.value" @click="tabValueChanged(item.value)">
            <div class="d-flex flex-column" style="font-weight: bold">
              <span>{{ item.name }}</span>
            </div>
          </v-tab>
        </template>
      </v-tabs>
      <v-spacer></v-spacer>
    </v-row>
    <v-row class="rowContainerWrapper pb-3 px-3">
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
        <!-- <div
          style="display: grid; grid-template-columns: 50% 50%"
          class="px-3 pt-4"
        >
          <div
            style="font-size: 20px; font-weight: 600"
            class="v-card-content-txt-color"
          >
            Manage Projects
          </div>
          <div
            style="display: flex; gap: 5px; align-items: center"
            class="v-card-content-txt-color"
          >
            <v-date-input
              v-model="date1"
              label="Select a date"
              prepend-icon=""
              variant="solo"
              density="compact"
              append-inner-icon="$calendar"
              hide-details
              :hide-actions="true"
              class="v-card-calendar-border"
              style="font-weight: bold; border-radius: 5px"
              @update:modelValue="dateInputChanged('From', date1)"
            ></v-date-input>
            <div style="color: black">to</div>

            <v-date-input
              v-model="date2"
              label="Select a date"
              prepend-icon=""
              append-inner-icon="$calendar"
              variant="solo"
              density="compact"
              hide-details
              :hide-actions="true"
              class="v-card-calendar-border"
              style="font-weight: bold; border-radius: 5px"
              @update:modelValue="dateInputChanged('To', date2)"
            ></v-date-input>
          </div>
        </div> -->
        <div
          class="pb-4 px-3 pt-2"
          style="display: flex; justify-content: center"
        >
          <div
            class="mt-2"
            style="border: 2px solid #cbcbcb; border-radius: 10px; width: 60%"
          >
            <div
              style="
                display: flex;
                flex-direction: row;
                border-radius: 5px;
                background-color: white;
                width: 100%;
                border-radius: 10px;
              "
              class="pa-2 v-card-content-txt-color"
            >
              <div
                class="pr-2"
                style="
                  border-right: 1px solid #cbcbcb;
                  display: flex;
                  align-items: center;
                "
              >
                <div
                  style="display: flex; align-items: center; font-weight: 700"
                  variant="text"
                >
                  <v-icon style="color: #0b2f74" class="pr-2"
                    >mdi-filter-outline</v-icon
                  >Filter by
                </div>
              </div>
              <!-- <div class="px-2" style="border-right: 1px solid #cbcbcb">
                <v-select
                  :items="statuses"
                  min-width="130"
                  variant="plain"
                  density="compact"
                  hide-details
                  label="State"
                  v-model="filteredStatus"
                  @update:modelValue="filterStatusValueChanged"
                ></v-select>
              </div> -->

              <div
                class="px-2"
                style="border-right: 1px solid #cbcbcb; flex: 1 0 auto"
              >
                <v-text-field
                  variant="plain"
                  density="compact"
                  hide-details
                  v-model="searchStr"
                  @keydown.enter="searchEnterClicked"
                  @click:append-inner="searchEnterClicked"
                  placeholder="ID | Name | Contractor | Developer | Area/City"
                  append-inner-icon="mdi-magnify"
                >
                </v-text-field>
              </div>
              <!-- <div class="px-2" style="border-right: 1px solid #cbcbcb">
                                <v-select min-width="130" variant="plain" density="compact" hide-details
                                    label="Type"></v-select>
                            </div> -->
              <div class="pl-2" style="display: flex; align-items: center">
                <v-btn
                  style="color: #ea0234; font-weight: 700"
                  variant="text"
                  @click="resetFilter"
                  ><v-icon style="color: #ea0234" class="pr-2"
                    >mdi-replay</v-icon
                  >Reset Filter</v-btn
                >
              </div>
            </div>
          </div>
        </div>
        <!-- <div> -->

        <!-- </div> -->
        <!-- <v-row class="rowContainerWrapper pr-4 pb-4"> -->
        <v-card
          variant="outlined"
          color="#cbcbcb"
          style="
            background-color: white;
            display: flex;
            flex-direction: column;
            flex: 1 0 auto;
          "
          class="mx-3"
          rounded="lg"
        >
          <div
            style="display: flex; flex-direction: column; flex: 1 0 auto"
            class="main-txt-color-class"
          >
            <v-data-table
              style="flex: 1 0 auto; height: 200px; overflow-y: auto"
              :headers="headers"
              :loading="loading"
              :items="items"
              :fixed-header="true"
              :items-per-page="itemsPerPage"
              @click:row="openProject"
              class="custom-table"
              hide-default-footer
              return-object
            >
              <template v-slot:[`item.name`]="{ item }">
                <div v-if="item">
                  {{
                    item.name.length > 22
                      ? item.name.substring(0, 21) + "..."
                      : item.name
                  }}
                </div>
              </template>
              <template v-slot:[`item.address`]="{ item }">
                <div v-if="item">
                  {{
                    item.address.length > 40
                      ? item.address.substring(0, 39) + "..."
                      : item.address
                  }}
                </div>
              </template>
            </v-data-table>

            <!-- <v-row> -->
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
    </v-row>
    <!-- </v-row> -->

    <!-- <v-row class="rowContainerWrapper px-3" style="flex: 0">
      <div>State of Seller</div>
    </v-row> -->

    <!-- <v-row class="rowContainerWrapper px-3 mb-2" style="flex: 0">
      <div
        class="mt-1 d-flex align-center justify-space-between"
        style="width: 450px"
      >
        <v-btn>Register</v-btn>
        <v-btn>Active</v-btn>
        <v-btn>Active Seller</v-btn>
        <v-btn>Inactive</v-btn>
      </div>
    </v-row> -->

    <!-- <v-row class="rowContainerWrapper px-3 mb-3" style="flex: 0">
      <div>
        Special Note:
        <ol class="px-5">
          <li>Only CEO and managers can see the ALL SELLERs list</li>
          <li>
            Agents can see ONLY the sellers ASSIGNED TO THEM by the
            company/sellers who are introduced to the company by the agent
            (primary agents)
          </li>
          <li>
            Even for the staff members cant just view the seller details if they
            don’t have the access to it.
          </li>
          <li>
            Access to the all seller list is very crucial and handled only by
            the CEO/management.
          </li>
          <li>
            Adding sellers and making them active is possible to the authorised
            staff members and all agents.
          </li>
          <li>
            Still CEO is notified when a seller’s state is changed to ‘active’.
          </li>
          <li>
            When at least one of the seller’s properties is moved to the state
            of “sale in progress” then, seller’s state will become ‘ACTIVE
            SELLER'.
          </li>
        </ol>
      </div>
    </v-row> -->
  </div>
</template>

<script>
import Service from "@/services/api.service";
import CommonFunctions from "@/commons/CommonFunctions";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import { PropertyTypeEnums, UserRoleEnums } from "@/commons/enums";
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      UserRoleEnums,
      PropertyTypeEnums,
      primaryColor: ColorVariables.mainTxtColor,
      items: [],
      loading: false,
      itemsPerPage: 12,
      headers: [
        { title: "ID", key: "projectId" },
        { title: "Name", key: "name" },
        { title: "Contractor", key: "contractor" },
        { title: "Developer", key: "company" },
        { title: "Address", key: "address" },
        { title: "Town", key: "addressTown" },
        { title: "Area / City", key: "locationCity" },
        // { title: "Status", key: "status" },
        { title: "Created At", key: "createdAtReadable" },
      ],
      currentPage: 1,
      totalCount: 0,
      date1: null,
      date2: null,
      filteredStatus: null,
      searchStr: "",
      statuses: ["DRAFT", "RUNNING", "APPROVED"],
      tabValue: PropertyTypeEnums.APARTMENT,
      tabs: [
        // {
        //   name: "Land",
        //   value: PropertyTypeEnums.LAND,
        // },
        // {
        //   name: "Commercial Property",
        //   value: PropertyTypeEnums.COMMERCIAL_PROPERTY,
        // },
        // {
        //   name: "House",
        //   value: PropertyTypeEnums.HOUSE,
        // },
        {
          name: "Apartment",
          value: PropertyTypeEnums.APARTMENT,
        },
      ],
    };
  },
  computed: {
    totalPages() {
      return Math.ceil(this.totalCount / this.itemsPerPage);
    },
    ...mapGetters(["getUser","getUserDetails"]),
  },
  created() {
    this.getListData(this.tabValue);
  },
  methods: {
    tabValueChanged(value) {
      this.items = [];
      this.tabValue = value;
      this.searchStr = "";
      this.currentPage = 1;
      this.setListDataHeaders(this.tabValue);
      this.getListData(this.tabValue);
    },
    getListData(tabValue) {
      switch (tabValue) {
        case PropertyTypeEnums.APARTMENT:
          this.getApartmentProjectCount();
          this.getApartmentProjectList(this.currentPage, this.itemsPerPage);
          break;
        case PropertyTypeEnums.LAND:
          break;
        case PropertyTypeEnums.COMMERCIAL_PROPERTY:
          break;
        case PropertyTypeEnums.HOUSE:
          break;

        default:
          break;
      }
    },
    setListDataHeaders(tabValue) {
      switch (tabValue) {
        case PropertyTypeEnums.APARTMENT:
          this.headers = [
            { title: "ID", key: "projectId" },
            { title: "Name", key: "name" },
            { title: "Contractor", key: "contractor" },
            { title: "Developer", key: "company" },
            { title: "Address", key: "address" },
            { title: "Town", key: "addressTown" },
            // { title: "Status", key: "status" },
            { title: "Created At", key: "createdAtReadable" },
          ];
          break;
        case PropertyTypeEnums.LAND:
          break;
        case PropertyTypeEnums.COMMERCIAL_PROPERTY:
          break;
        case PropertyTypeEnums.HOUSE:
          this.headers = [
            { title: "ID", key: "projectId" },
            { title: "Name", key: "name" },
            { title: "Contractor", key: "contractor" },
            { title: "Developer", key: "company" },
            { title: "Address", key: "address" },
            { title: "Town", key: "addressTown" },
            // { title: "Status", key: "status" },
            { title: "Created At", key: "createdAtReadable" },
          ];
          break;

        default:
          break;
      }
    },
    addNew() {
      this.$router.push("/sellers/create");
    },
    openProject(event, row) {
      event;
      // this.$router.push("/properties/projects/modify/" + row.item.projectId);
      // event;
      this.$router.push(
        "/properties/projects/" + row.item.projectId + "/" + row.item.type
      );
    },
    searchEnterClicked() {
      this.currentPage = 1;
      this.getListData(this.tabValue);
    },
    resetFilter() {
      this.currentPage = 1;
      this.searchStr = "";
      this.getListData(this.tabValue);
    },
    reloadList() {
      this.getListData(this.tabValue);
    },
    firstPage() {
      this.currentPage = 1;
      this.getListData(this.tabValue);
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.getListData(this.tabValue);
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.getListData(this.tabValue);
      }
    },
    lastPage() {
      this.currentPage = this.totalPages;
      this.getListData(this.tabValue);
    },

    getApartmentProjectCount() {
      const options = {
        data: {
          filterData: [
            {
              property: "name",
              value: this.searchStr,
              operator: "CONTAINS",
              group: "search",
            },
            {
              property: "projectId",
              value: this.searchStr,
              operator: "CONTAINS",
              groupingOperator: "OR",
              group: "search",
            },
            {
              property: "contractor",
              value: this.searchStr,
              operator: "CONTAINS",
              groupingOperator: "OR",
              group: "search",
            },
            {
              property: "company",
              value: this.searchStr,
              operator: "CONTAINS",
              groupingOperator: "OR",
              group: "search",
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

      Service.getApartmentProjectCount(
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

    getApartmentProjectList(currentPage, itemsPerPage) {
      this.loading = true;
      const options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          descending: false,
          filterData: [
            {
              property: "name",
              value: this.searchStr,
              operator: "CONTAINS",
              group: "search",
            },
            {
              property: "projectId",
              value: this.searchStr,
              operator: "CONTAINS",
              groupingOperator: "OR",
              group: "search",
            },
            {
              property: "contractor",
              value: this.searchStr,
              operator: "CONTAINS",
              groupingOperator: "OR",
              group: "search",
            },
            {
              property: "company",
              value: this.searchStr,
              operator: "CONTAINS",
              groupingOperator: "OR",
              group: "search",
            },
            {
              property: "locationCity",
              value: this.searchStr,
              operator: "CONTAINS",
              groupingOperator: "OR",
              group: "search",
            },
          ],
          orderFields: ["projectId desc"],
        },
      };

      Service.getApartmentProjectList(
        options,
        (response) => {
          if (response.data.length > 0) {
            response.data.forEach((element) => {
              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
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

    filterStatusValueChanged() {
      // this.getApartmentProjectCount();
      // this.getApartmentProjectList(this.currentPage, this.itemsPerPage);
    },
    goToProperties() {
      this.$router.push("/properties");
    },
    goToAddNewProjectPage() {
      this.$router.push("/properties/projects/modify/x");
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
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
</style>