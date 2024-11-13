<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper" style="flex: 0">
      <v-col cols="12" class="colContainerWrapper px-3 pb-0">
        <div
          style="
            display: flex;
            justify-content: space-between;
            align-items: center;
          "
        >
          <div
            style="font-size: 30px; font-weight: bold"
            class="main-txt-color-class"
          >
            Properties
          </div>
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

        <div
          class="pt-2"
          style="display: flex; justify-content: flex-start; gap: 3%"
        >
          <div
            style="
              display: grid;
              grid-template-columns: 1fr 1fr 1fr;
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
              @click="goToAddPropertyPage"
            >
              <v-icon class="mr-3">mdi-plus-box</v-icon>
              Property
            </v-btn>
            <v-btn
              class="pa-3 main-txt-color-class ml-3"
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
          </div>
          <div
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
              Edit / View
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
              @click="goToProjectsPage"
            >
              <v-icon class="mr-3">mdi-eye</v-icon>
              Projects
            </v-btn>
          </div>
        </div>
      </v-col>
    </v-row>
    <v-row class="rowContainerWrapper pb-3 px-3 mt-3">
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
        <div
          style="display: grid; grid-template-columns: 50% 50%"
          class="px-3 pt-4"
        >
          <div
            style="font-size: 20px; font-weight: 600"
            class="v-card-content-txt-color"
          >
            Recently Added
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
          rounded="lg"
          class="mx-3 mt-3"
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
              @click:row="openSelectedRowDialog"
              class="elevation-1 custom-table"
              hide-default-footer
            >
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
          class="main-txt-color-class"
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
        <div
          style="display: grid; grid-template-columns: 50% 50%"
          class="px-3 pt-4"
        >
          <div
            style="font-size: 20px; font-weight: 600"
            class="v-card-content-txt-color"
          >
            Property List
          </div>
        </div>
        <div
          class="pb-4 px-3 pt-2"
          style="
            display: flex;
            justify-content: space-between;
            align-items: center;
          "
        >
          <div>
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
          </div>
          <div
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
                  placeholder="Name | Whatsapp Number | Mobile Number | Email"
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
          rounded="lg"
          class="mx-3"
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
              @click:row="openSelectedRowDialog"
              class="elevation-1 custom-table"
              hide-default-footer
            >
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
          class="main-txt-color-class"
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

    <!-- <v-row class="rowContainerWrapper px-3 mb-3" style="flex: 0">
      <div>
        Special Note:
        <ol class="px-5">
          <li>Only CEO and managers can see the ALL Agents list</li>
          <li>
            Agents can see ONLY the Agents ASSIGNED TO THEM by the
            company/Agents who are introduced to the company by the agent
            (primary agents)
          </li>
          <li>
            Even for the staff members cant just view the Agent details if they
            don’t have the access to it.
          </li>
          <li>
            Access to the all Agent list is very crucial and handled only by the
            CEO/management.
          </li>
          <li>
            Adding Agents and making them active is possible to the authorised
            staff members and all agents.
          </li>
          <li>
            Still CEO is notified when a Agent’s state is changed to ‘active’.
          </li>
          <li>
            When at least one of the Agent’s properties is moved to the state of
            “sale in progress” then, Agent’s state will become ‘ACTIVE Agent'.
          </li>
        </ol>
      </div>
    </v-row> -->
  </div>
</template>
  
  <script>
import Service from "@/services/api.service";

export default {
  data() {
    return {
      items: [],
      loading: false,
      itemsPerPage: 10,
      headers: [
        { title: "Seller Name", key: "sellerName", minWidth: "200px" },
        { title: "Project Name", key: "projectName",  minWidth: "200px" },
        { title: "Ownership", key: "ownership",  minWidth: "200px" },
        { title: "Owners", key: "owners" },
        { title: "Note", key: "note" },
        { title: "Unit No", key: "unitNo", minWidth: "200px" },
        { title: "No of Units on Floor", key: "noOfUnitsOnFloor",  minWidth: "300px" },
        { title: "Tower No / Name", key: "towerNoOrName",  minWidth: "200px" },
        { title: "Floor No", key: "floorNo",  minWidth: "200px" },
        { title: "No of Rooms", key: "noOfRooms", minWidth: "200px" },
        { title: "No of ACs", key: "noOfACs",  minWidth: "200px" },
        { title: "No of Attached Bathrooms", key: "noOfAttachedBathrooms", minWidth: "300px" },
        { title: "No of Common Bathrooms", key: "noOfCommonBathrooms",  minWidth: "300px" },
        { title: "Unit Area Sqft", key: "unitAreaSqft",  minWidth: "200px" },
        { title: "No of Balconies", key: "noOfBalconies",  minWidth: "200px" },
        { title: "Furniture", key: "furniture" },
        { title: "No of Parkings", key: "noOfParkings",  minWidth: "200px" },
        { title: "Inspection Person Name", key: "inspectionPersonName",  minWidth: "300px" },
        { title: "Inspection Person Contact", key: "inspectionPersonContact",  minWidth: "300px" },
        { title: "Management Fee", key: "managementFee", minWidth: "200px" },
        { title: "Rent / Sell", key: "rentOrSell",  minWidth: "200px" },
        { title: "Status", key: "status" },
      ],
      searchStr: "",
      currentPage: 1,
      totalCount: 0,
      date1: null,
      date2: null,
      filteredStatus: null,
      tabValue: "Apartments",
      tabs: [
        { name: "Lands", value: "Lands" },
        { name: "Commercial Properties", value: "Commercial Properties" },
        { name: "Houses", value: "Houses" },
        { name: "Apartments", value: "Apartments" },
      ],
    };
  },
  computed: {
    totalPages() {
      return Math.ceil(this.totalCount / this.itemsPerPage);
    },
  },
  created() {
    this.getApartmentsList();
    this.getApartmentsCount(this.currentPage, this.itemsPerPage);
  },
  methods: {
    tabValueChanged(value) {
      this.tabValue = value;
      this.searchStr = "";
      this.currentPage = 1;
    },
    openSelectedRowDialog(event, row) {
      event;
      this.$router.push("/properties/create_property/"+row.item.pid);
    },
    searchEnterClicked() {
      this.getApartmentsCount();
      this.getApartmentsList(this.currentPage, this.itemsPerPage);
    },
    resetFilter() {
      this.searchStr = "";
      this.getApartmentsCount();
      this.getApartmentsList(this.currentPage, this.itemsPerPage);
    },
    reloadList() {
      this.getApartmentsCount();
      this.getApartmentsList(this.currentPage, this.itemsPerPage);
    },
    firstPage() {
      this.currentPage = 1;
      this.getApartmentsCount();
      this.getApartmentsList(this.currentPage, this.itemsPerPage);
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.getApartmentsCount();
        this.getApartmentsList(this.currentPage, this.itemsPerPage);
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.getApartmentsCount();
        this.getApartmentsList(this.currentPage, this.itemsPerPage);
      }
    },
    lastPage() {
      this.currentPage = this.totalPages;
      this.getApartmentsCount();
      this.getApartmentsList(this.currentPage, this.itemsPerPage);
    },
    goToAddNewAgentsPage() {
      this.$router.push("/agents/create");
    },
    getApartmentsList(currentPage, itemsPerPage) {
      this.loading = true;
      const options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          descending: false,
          filterData: [
            {
              property: "fullName",
              value: this.searchStr,
              operator: "CONTAINS",
            },
            {
              property: "mobileNumber",
              value: this.searchStr,
              operator: "CONTAINS",
              groupingOperator: "OR",
            },
          ],
          orderFields: ["created_at desc"],
        },
      };

      Service.getApartmentsList(
        options,
        (response) => {
          console.log("response", response);
          this.items = response.data;
          this.loading = false;
        },
        (error) => {
          console.log("error", error);
          this.loading = false;
        }
      );
    },
    getApartmentsCount() {
      const options = {
        data: {
          filterData: [
            {
              property: "fullName",
              value: this.searchStr,
              operator: "CONTAINS",
            },
            {
              property: "mobileNumber",
              value: this.searchStr,
              operator: "CONTAINS",
              groupingOperator: "OR",
            },
          ],
        },
      };

      Service.getApartmentsCount(
        options,
        (response) => {
          console.log("response", response);
          this.totalCount = response.data.count;
        },
        (error) => {
          console.log("error", error);
        }
      );
    },
    editUser(click, val) {
      click;
      console.log(val.item.id);
      //   this.$router.push("/property_details/" + val.item.id);
    },
    goToAddNewProjectPage() {
      this.$router.push("/properties/add_project/x");
    },
    goToAddPropertyPage() {
      this.$router.push("/properties/create_property/x");
    },
    goToProjectsPage() {
      this.$router.push("/properties/projects");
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