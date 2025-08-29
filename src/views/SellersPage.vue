<template>
  <div class="content-wrap">
    <v-row
      class="rowContainerWrapper"
      style="flex: 0"
      v-if="
        checkUserPermissions([
          UserRoleEnums.CEO,
          UserRoleEnums.MANAGER,
          UserRoleEnums.TC,
          UserRoleEnums.BDE,
          UserRoleEnums.STAFF,
          UserRoleEnums.FRANCHISEE,
          UserRoleEnums.DATA_ENTRY,
        ])
      "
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
            Sellers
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
            @click="addNew"
          >
            <v-icon class="mr-3">mdi-plus-box</v-icon>
            New {{ getTitle("Seller") }}
          </v-btn>
        </div>
      </v-col>
    </v-row>

    <v-row class="mt-4 mx-0 mb-0 pb-3 px-3">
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
            Manage Sellers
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
              <div class="px-2" style="border-right: 1px solid #cbcbcb">
                <v-select
                  :items="statuses"
                  min-width="130"
                  variant="plain"
                  density="compact"
                  item-title="name"
                  item-value="value"
                  hide-details
                  label="Status"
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
                  placeholder="Name | Whatsapp Number | Primary Mobile"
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
              @click:row="openSeller"
              class="custom-table"
              hide-default-footer
              return-object
            >
              <!-- :item-value="getItemValue" -->
              <template v-slot:[`item.fullName`]="{ item }">
                <div v-if="item.type == 'COOPERATE'">
                  {{
                    item.fullName.length > 22
                      ? item.fullName.substring(0, 21) + "..."
                      : item.fullName
                      ? item.fullName
                      : "---"
                  }}
                </div>
                <div v-if="item.type == 'PERSONAL'">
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
              <template v-slot:[`item.city`]="{ item }">
                <div v-if="item">
                  {{
                    item.city.length > 15
                      ? item.city.substring(0, 14) + "..."
                      : item.city
                  }}
                </div>
              </template>
              <template v-slot:[`item.broker`]="{ item }">
                <div v-if="item">
                  {{
                    item.broker
                      ? "Yes"
                      : "---"
                  }}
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
              <template v-slot:[`item.timeZone`]="{ item }">
                <div v-if="item">
                  {{ getCurrentTime(item.timeZone) }}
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
import { SellerStatusEnums, StaffTypesEnums, UserRoleEnums } from "@/commons/enums";
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      UserRoleEnums,
      items: [],
      loading: false,
      itemsPerPage: 13,
      headers: [
        { title: "Name", key: "fullName", minWidth: "200px" },
        { title: "Primary Mobile", key: "primaryContactNumber" },
        { title: "WhatsApp", key: "whatsAppNumber" },
        // { title: "City", key: "city" },
        { title: "Address", key: "address", minWidth: "250px" },
        { title: "Emails", key: "emails" },
        { title: "Prop. Count", key: "noOfProperties" },
        { title: "Status", key: "status" },
        { title: "Broker", key: "broker" },
        // { title: "NIC / Passport Number / BR", key: "idNumber" },
        { title: "Country", key: "country" },
        { title: "Overseas Current Time", key: "timeZone" },
        { title: "Created At", key: "createdAtReadable" },
      ],
      currentPage: 1,
      totalCount: 0,
      date1: null,
      date2: null,
      filteredStatus: null,

      searchStr: "",
      statuses: [
        {
          name: "REGISTERED",
          value: SellerStatusEnums.REGISTERED,
        },
        {
          name: "ACTIVE",
          value: SellerStatusEnums.ACTIVE,
        },
        {
          name: "ACTIVE SELLER",
          value: SellerStatusEnums.ACTIVE_SELLER,
        },
        {
          name: "INACTIVE",
          value: SellerStatusEnums.INACTIVE,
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
    this.getSellersCount();
    this.getSellersList(this.currentPage, this.itemsPerPage);
  },
  methods: {
    getItemValue(item, header) {
      console.log(item, header);
      const value = item[header.key];
      return value !== null && value !== undefined && value !== ""
        ? value
        : "---";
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
    getCurrentTime(timeZone) {
      try {
        const formatter = new Intl.DateTimeFormat("en-US", {
          timeZone,
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          // second: "2-digit",
          hour12: true,
        });

        const parts = formatter.formatToParts(new Date());
        const year = parts.find((part) => part.type === "year").value;
        const month = parts.find((part) => part.type === "month").value;
        const day = parts.find((part) => part.type === "day").value;
        const hour = parts.find((part) => part.type === "hour").value;
        const minute = parts.find((part) => part.type === "minute").value;
        // const second = parts.find((part) => part.type === "second").value;
        const period = parts.find((part) => part.type === "dayPeriod").value;

        // Combine into desired format
        return `${year}-${month}-${day} ${hour}:${minute} ${period}`;
      } catch {
        return "---";
      }
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    addNew() {
      this.$router.push("/sellers/modify/x");
    },
    openSeller(event, row) {
      event;
      this.$router.push("/sellers/" + row.item.sellerId);
    },
    searchEnterClicked() {
      this.currentPage = 1;
      this.getSellersCount();
      this.getSellersList(this.currentPage, this.itemsPerPage);
    },
    resetFilter() {
      this.currentPage = 1;
      this.searchStr = "";
      this.filteredStatus = null;
      this.getSellersCount();
      this.getSellersList(this.currentPage, this.itemsPerPage);
    },
    reloadList() {
      this.getSellersCount();
      this.getSellersList(this.currentPage, this.itemsPerPage);
    },
    firstPage() {
      this.currentPage = 1;
      this.getSellersCount();
      this.getSellersList(this.currentPage, this.itemsPerPage);
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.getSellersList(this.currentPage, this.itemsPerPage);
        this.getSellersCount();
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.getSellersCount();
        this.getSellersList(this.currentPage, this.itemsPerPage);
      }
    },
    lastPage() {
      this.currentPage = this.totalPages;
      this.getSellersCount();
      this.getSellersList(this.currentPage, this.itemsPerPage);
      console.log("lastPage");
    },
    isfilterByOwn(permission) {
      if (CommonFunctions.checkUserPermissions(this.getUser, permission))
        return true;
      else return false;
    },

    getSellersCount() {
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
            // {
            //   property: "own",
            //   value: this.isfilterByOwn([
            //     UserRoleEnums.BDE,
            //     UserRoleEnums.FRANCHISEE,
            //   ]),
            //   operator: this.FilteringOperators.CUSTOM,
            //   groupingOperator: "AND",
            // },
            {
              property: "createdBy",
              value: this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
                ? this.getUser.id
                : null,
              operator: this.FilteringOperators.CUSTOM,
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
              property: "primaryContactNumber",
              value: this.searchStr,
              operator: this.FilteringOperators.CONTAINS,
              groupingOperator: "OR",
              group: "search",
            },
            // {
            //   property: "emails",
            //   value: this.searchStr,
            //   operator: this.FilteringOperators.CONTAINS,
            //   groupingOperator: "OR",
            //   group: "search",
            // },
          ],
        },
      };

      Service.getSellersCount(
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

    getSellersList(currentPage, itemsPerPage) {
      this.loading = true;
      const options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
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
            // {
            //   property: "own",
            //   value: this.isfilterByOwn([
            //     UserRoleEnums.BDE,
            //     UserRoleEnums.FRANCHISEE,
            //   ]),
            //   operator: this.FilteringOperators.CUSTOM,
            //   groupingOperator: "AND",
            // },
            {
              property: "createdBy",
              value: this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
                ? this.getUser.id
                : null,
              operator: this.FilteringOperators.CUSTOM,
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
              property: "primaryContactNumber",
              value: this.searchStr,
              operator: this.FilteringOperators.CONTAINS,
              groupingOperator: "OR",
              group: "search",
            },
              {
              property: "otherContactNumbers",
              value: this.searchStr,
              operator: this.FilteringOperators.CONTAINS,
              groupingOperator: "OR",
              group: "search",
            },
            // {
            //   property: "emails",
            //   value: this.searchStr,
            //   operator: this.FilteringOperators.CONTAINS,
            //   groupingOperator: "OR",
            //   group: "search",
            // },
          ],
          orderFields: ["fullName desc"],
          // orderFields:["noOfProperties"] 
        },
      };

      Service.getSellersList(
        options,
        (response) => {
          if (response.data.length > 0) {
            response.data.forEach((element) => {
              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
              element.timeZone =
                Object.keys(element.overseasNumber).length > 0
                  ? element.overseasNumber.timeZone
                    ? element.overseasNumber.timeZone
                    : "---"
                  : "---";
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
      this.currentPage = 1;
      this.getSellersCount();
      this.getSellersList(this.currentPage, this.itemsPerPage);
    },
    getTitle(title){
      if(this.getUser && (this.getUser.type == "AGENT" || (this.getUser.type == "STAFF" && this.getUser.roles.some(
          (role) => role === StaffTypesEnums.BDE
        )))){
        if (this.getUserDetails.transactionType == "RENT") {
          return "Landlord";
        } else if (this.getUserDetails.transactionType == "SELL") {
          return "Seller";
        } else {
          return title;
        }
      }else{
        return title;
      }
    }
  },
};
</script>