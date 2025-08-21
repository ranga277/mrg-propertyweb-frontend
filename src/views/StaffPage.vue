<template>
  <div class="content-wrap">
    <v-row
      class="rowContainerWrapper"
      style="flex: 0"
      v-if="checkUserPermissions([UserRoleEnums.CEO, UserRoleEnums.MANAGER])"
    >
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
            Staff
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

        <div style="display: flex; justify-content: flex-start">
          <v-btn
            class="pa-3 main-btn-theme-class"
            variant="outlined"
            style="
              font-weight: 600;
              font-size: 20px;
              display: flex;
              background-color: white;
            "
            hide-details
            @click="goToAddNewStaffsPage"
          >
            <v-icon class="mr-3">mdi-plus-box</v-icon>
            New Staff Member
          </v-btn>
        </div>
      </v-col>
    </v-row>
    <v-row class="mt-4 mx-0 mt-0 pb-3 px-3">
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
            Manage Staff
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
            to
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
              <div class="px-2" style="border-right: 1px solid #cbcbcb">
                <v-select
                  :items="statuses"
                  min-width="130"
                  variant="plain"
                  density="compact"
                  hide-details
                  label="Status"
                  item-title="name"
                  item-value="value"
                  v-model="filteredStatus"
                  @update:modelValue="filterStatusValueChanged"
                ></v-select>
              </div>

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
                  placeholder="Name | Whatsapp Number | Mobile Number"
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
              @click:row="openSelectedRow"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.fullName`]="{ item }">
                <div v-if="item">
                  {{
                    item.fullName &&
                    (item.salutation + " " + item.fullName).length > 22
                      ? (item.salutation + " " + item.fullName).substring(
                          0,
                          21
                        ) + "..."
                      : item.fullName
                      ? item.salutation + " " + item.fullName
                      : "---"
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
              <template v-slot:[`item.emails`]="{ item }">
                <div v-if="item">
                  {{ setEmailValue(item.emails) }}
                </div>
              </template>
              <template v-slot:[`item.roles`]="{ item }">
                <div>
                  <span v-if="item.roles && item.roles.length">
                    {{ item.roles.map((r) => underScoreRemove(r)).join(", ") }}
                  </span>
                  <span v-else>—</span>
                </div>
              </template>
              <template v-slot:[`item.country`]="{ item }">
                <div v-if="item">
                  {{
                    item.country.length > 15
                      ? item.country.substring(0, 14) + "..."
                      : item.country.length > 0
                      ? item.country
                      : "Sri Lanka"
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
import CommonFunctions from "../commons/CommonFunctions";
import { StaffStatusEnums, UserRoleEnums } from "@/commons/enums";
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      UserRoleEnums,
      items: [],
      loading: false,
      itemsPerPage: 13,
      headers: [
        { title: "Name", key: "fullName" },
        { title: "Role Type", key: "roles" },
        { title: "WhatsApp", key: "whatsAppNumber" },
        { title: "Mobile", key: "mobileNumber" },
        { title: "Address", key: "address" },
        { title: "Emails", key: "emails" },
        { title: "Status", key: "status" },
        { title: "NIC / Passport Number / BR", key: "idNumber" },
        { title: "Created At", key: "createdAtReadable" },
      ],
      searchStr: "",
      currentPage: 1,
      totalCount: 0,
      date1: null,
      date2: null,
      filteredStatus: null,
      statuses: [
        {
          name: "REGISTERED",
          value: StaffStatusEnums.REGISTERED,
        },
        {
          name: "ACTIVE",
          value: StaffStatusEnums.ACTIVE,
        },
        {
          name: "RETIRE",
          value: StaffStatusEnums.RETIRE,
        },
        {
          name: "REMOVE FROM SERVICE",
          value: StaffStatusEnums.REMOVE_FROM_SERVICE,
        },
        {
          name: "INACTIVE",
          value: StaffStatusEnums.INACTIVE,
        },
      ],
    };
  },
  computed: {
    totalPages() {
      return Math.ceil(this.totalCount / this.itemsPerPage);
    },
    ...mapGetters(["getUser"]),
  },
  created() {
    this.getStaffList();
    this.getStaffCount(this.currentPage, this.itemsPerPage);
  },
  methods: {
    underScoreRemove(item) {
      return CommonFunctions.underScoreRemove(item);
    },
    setEmailValue(emails) {
      if (emails.length > 0) {
        var arr = [];
        emails.forEach((element) => {
          var str = element.type
            ? element.name + " - " + element.type
            : element.name;
          arr.push(str);
        });
        if (arr.length > 0) {
          if (arr.join(", ").length > 25) {
            return arr.join(", ").substring(0, 24) + "...";
          } else {
            return arr.join(", ");
          }
        } else {
          return "---";
        }
      } else {
        return "---";
      }
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    openSelectedRow(event, row) {
      event;
      this.$router.push("/staff/" + row.item.staffId);
    },
    searchEnterClicked() {
      this.currentPage = 1;
      this.getStaffCount();
      this.getStaffList(this.currentPage, this.itemsPerPage);
    },
    resetFilter() {
      this.currentPage = 1;
      this.searchStr = "";
      this.filteredStatus = null;
      this.getStaffCount();
      this.getStaffList(this.currentPage, this.itemsPerPage);
    },
    reloadList() {
      this.getStaffCount();
      this.getStaffList(this.currentPage, this.itemsPerPage);
    },
    firstPage() {
      this.currentPage = 1;
      this.getStaffCount();
      this.getStaffList(this.currentPage, this.itemsPerPage);
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.getStaffCount();
        this.getStaffList(this.currentPage, this.itemsPerPage);
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.getStaffCount();
        this.getStaffList(this.currentPage, this.itemsPerPage);
      }
    },
    lastPage() {
      this.currentPage = this.totalPages;
      this.getStaffCount();
      this.getStaffList(this.currentPage, this.itemsPerPage);
    },
    goToAddNewStaffsPage() {
      this.$router.push("/staff/modify/x");
    },
    async getStaffList(currentPage, itemsPerPage) {
      this.loading = true;

      const options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage,
          limit: itemsPerPage,
          descending: false,
          filterData: [
            {
              property: "status",
              value: this.filteredStatus ? this.filteredStatus : "DELETED",
              operator: this.filteredStatus
                ? this.FilteringOperators.STRING_EQUAL
                : this.FilteringOperators.STRING_NOT_EQUAL,
            },
            {
              property: "fullName",
              value: this.searchStr,
              operator: this.FilteringOperators.CONTAINS,
              groupingOperator: "AND",
              group: "search",
            },
            {
              property: "whatsappNumber",
              value: this.searchStr,
              operator: this.FilteringOperators.CONTAINS,
              groupingOperator: "OR",
              group: "search",
            },
            {
              property: "mobileNumber",
              value: this.searchStr,
              operator: this.FilteringOperators.CONTAINS,
              groupingOperator: "OR",
              group: "search",
            },
          ],
          orderFields: ["fullName asc"],
        },
      };

      // Wrap Service.getStaffList in a Promise
      const fetchStaffList = (opts) => {
        return new Promise((resolve) => {
          Service.getStaffList(
            opts,
            (response) => resolve(response),
          );
        });
      };

      try {
        const response = await fetchStaffList(options);

        if (response.data.length > 0) {
          // Fetch roles for all staff in parallel
          const enriched = await Promise.all(
            response.data.map(async (element) => {
              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
              element.roles = await this.getAccount(element.staffId); // roles fetched before assigning
              return element;
            })
          );

          this.items = enriched;
        } else {
          this.items = [];
        }
      } catch (error) {
        console.error("Error fetching staff list:", error);
        this.items = [];
      } finally {
        this.loading = false;
      }
    },

    getAccount(id) {
      return new Promise((resolve) => {
        const options = { id, data: {} };
        Service.getAccount(
          options,
          (response) => {
            console.log(`Roles for staff ${id}:`, response.data.roles);
            resolve(response.data.roles || []); // always return an array
          },
          (error) => {
            console.error(`Error fetching account for staff ${id}:`, error);
            resolve([]); // fallback to empty array so table doesn't break
          }
        );
      });
    },
    getStaffCount() {
      const options = {
        data: {
          filterData: [
            {
              property: "status",
              value: this.filteredStatus ? this.filteredStatus : "DELETED",
              operator: this.filteredStatus
                ? this.FilteringOperators.STRING_EQUAL
                : this.FilteringOperators.STRING_NOT_EQUAL,
            },
            {
              property: "fullName",
              value: this.searchStr,
              operator: this.FilteringOperators.CONTAINS,
              groupingOperator: "AND",
              group: "search",
            },
            {
              property: "whatsappNumber",
              value: this.searchStr,
              operator: this.FilteringOperators.CONTAINS,
              groupingOperator: "OR",
              group: "search",
            },
            {
              property: "mobileNumber",
              value: this.searchStr,
              operator: this.FilteringOperators.CONTAINS,
              groupingOperator: "OR",
              group: "search",
            },
          ],
        },
      };

      Service.getStaffCount(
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
    filterStatusValueChanged() {
      this.currentPage = 1;
      this.getStaffCount();
      this.getStaffList(this.currentPage, this.itemsPerPage);
    },
  },
};
</script>