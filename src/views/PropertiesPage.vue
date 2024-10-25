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
          <div style="font-size: 30px; font-weight: bold; color: #001d5a">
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
      </v-col>
    </v-row>
    <div class="pt-5 px-3" style="display: flex; justify-content: flex-start">
      <v-btn
        class="pa-3"
        variant="outlined"
        style="
          color: #0b2f74;
          font-weight: 600;
          font-size: 20px;
          display: flex;
          background-color: white;
        "
        hide-details
        @click="goToNewClientPage"
      >
        <v-icon class="mr-3">mdi-plus-box</v-icon>
        Add New Property
      </v-btn>
    </div>
    <v-row class="rowContainerWrapper mb-5" style="flex: 0">
      <v-spacer></v-spacer>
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
      <v-spacer></v-spacer>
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
        <!-- <div> -->

        <!-- </div> -->
        <!-- <v-row class="rowContainerWrapper pr-4 pb-4"> -->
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
            <v-data-table
              style="flex: 1 0 auto; height: 100px; overflow-y: auto"
              :headers="headers"
              :loading="loading"
              :items="items"
              :fixed-header="true"
              item-value="id"
              return-object
              :items-per-page="itemsPerPage"
              @click:row="editUser"
              class="elevation-1 custom-table py-1"
              hide-default-footer
              hide-default-header
            >
              <template v-slot:[`item.image`]="{ item }">
                <!-- <img :src="item.image" style="width: 50px; height: 50px" /> -->

                <v-img
                  class="my-3 mx-0"
                  style="border-radius: 15px"
                  :src="item.image"
                  lazy-src="../assets/placeholder.png"
                  max-height="100"
                  max-width="200"
                  min-height="48"
                  min-width="48"
                  cover
                  @load="test"
                  @error="test1"
                >
                  <template v-slot:placeholder>
                    <v-row
                      class="fill-height ma-0"
                      align="center"
                      justify="center"
                    >
                      <v-progress-circular
                        v-if="!isLoaded"
                        size="20"
                        width="2"
                        indeterminate
                        color="blue-grey darken-1"
                      ></v-progress-circular>
                    </v-row>
                  </template>

                  <v-icon
                    v-if="item.imageError"
                    color="error"
                    depressed
                    style="
                      position: absolute;
                      right: 0;
                      bottom: 0;
                      background-color: #ffffff;
                      border-radius: 50%;
                    "
                    >mdi-alert-circle</v-icon
                  >
                </v-img>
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
              <template v-slot:[`item.action`]="{ item }"
                ><v-btn
                  v-if="item"
                  variant="outlined"
                  hide-details
                >
                  Request Permission
                </v-btn>
              </template>
            </v-data-table>
            <!-- Advanced Features Section -->
            <div
              style="
                display: flex;
                justify-content: space-between;
                align-items: center;
              "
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
        </v-card>

        <!-- </v-row> -->
      </div>
    </v-row>
  </div>
</template>
  
  <script>
import Service from "../services/api.service";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";
export default {
  data() {
    return {
      tabValue: "Lands",
      isLoaded: false,
      tabs: [
        { name: "Lands", value: "Lands" },
        { name: "Houses", value: "Houses" },
        { name: "Apartments", value: "Apartments" },
      ],
      headers: [
        {
          title: "Image",
          key: "image",
          //   minWidth: "200px",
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
        {
          title: "Action",
          key: "action",
          minWidth: "200px",
        },
      ],
      loading: false,
      items: [
        {
          image:
            "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
          propertyItemCol: {
            city: "Colombo 03",
            project: "Alfred Garden",
            revenue: "100K/month",
          },
          otherDetails: {
            username: "John Doe",
            phoneNo: "0773256787",
          },
        },
        {
          image:
            "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
          propertyItemCol: {
            city: "Colombo 04",
            project: "Shangrila",
            revenue: "300K/month",
          },
          otherDetails: {
            username: "John Doe",
            phoneNo: "0773256787",
          },
        },
        {
          image:
            "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
          propertyItemCol: {
            city: "Colombo 07",
            project: "Altair",
            revenue: "200K/month",
          },
          otherDetails: {
            username: "Atif",
            phoneNo: "0773256787",
          },
        },
        {
          image:
            "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
          propertyItemCol: {
            city: "Colombo 03",
            project: "Alfred Garden",
            revenue: "100K/month",
          },
          otherDetails: {
            username: "John Doe",
            phoneNo: "0773256787",
          },
        },
        {
          image:
            "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
          propertyItemCol: {
            city: "Colombo 04",
            project: "Shangrila",
            revenue: "300K/month",
          },
          otherDetails: {
            username: "John Doe",
            phoneNo: "0773256787",
          },
        },
        {
          image:
            "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
          propertyItemCol: {
            city: "Colombo 07",
            project: "Altair",
            revenue: "200K/month",
          },
          otherDetails: {
            username: "Atif",
            phoneNo: "0773256787",
          },
        },
        {
          image:
            "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
          propertyItemCol: {
            city: "Colombo 03",
            project: "Alfred Garden",
            revenue: "100K/month",
          },
          otherDetails: {
            username: "John Doe",
            phoneNo: "0773256787",
          },
        },
        {
          image:
            "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
          propertyItemCol: {
            city: "Colombo 04",
            project: "Shangrila",
            revenue: "300K/month",
          },
          otherDetails: {
            username: "John Doe",
            phoneNo: "0773256787",
          },
        },
        {
          image:
            "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
          propertyItemCol: {
            city: "Colombo 07",
            project: "Altair",
            revenue: "200K/month",
          },
          otherDetails: {
            username: "Atif",
            phoneNo: "0773256787",
          },
        },
      ],
      itemsPerPage: 25,
      currentPage: 1,
      totalCount: 0,
    };
  },
  created() {
    this.getUserCount();
    this.getUserList(this.currentPage, this.itemsPerPage);
  },
  computed: {
    ...mapGetters(["getUser"]),
    totalPages() {
      return Math.ceil(this.totalCount / this.itemsPerPage);
    },
  },
  methods: {
    test1() {
      this.isLoaded = true;
    },
    test() {
      this.isLoaded = true;
    },
    tabValueChanged(value) {
      this.tabValue = value;
      this.searchStr = "";
      this.currentPage = 1;
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.getUserCount();
        this.getUserList(this.currentPage, this.itemsPerPage);
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.getUserCount();
        this.getUserList(this.currentPage, this.itemsPerPage);
      }
    },
    firstPage() {
      this.currentPage = 1;
      this.getUserCount();
      this.getUserList(this.currentPage, this.itemsPerPage);
    },
    lastPage() {
      this.currentPage = this.totalPages;
      this.getUserCount();
      this.getUserList(this.currentPage, this.itemsPerPage);
    },
    goToNewClientPage() {
      this.$router.push("/business_account/x");
      //   this.$router.push("/client/x");
    },
    getUserList(page, limit) {
      const options = {
        data: {
          page: page,
          limit: limit,
          filterData: [
            {
              property: "id",
              value: this.getUser.id,
              operator: "NOT_EQUAL",
            },
            // {
            //   property: "roles",
            //   value: "USER",
            //   operator: "EQUAL",
            //   groupingOperator: "AND",
            // },
          ],
          orderFields: ["created_at desc"],
        },
      };

      Service.getBusinessAccountList(
        options,
        (res) => {
          console.log(res.data);
          res.data.forEach((element) => {
            element.createdAtReadable = CommonFunctions.getReadableDateTime(
              element.createdAt
            );
          });
          this.items = res.data;
          this.loading = false;
        },
        (err) => {
          console.log(err);
          this.loading = false;
        }
      );
    },
    getUserCount(page, limit) {
      this.loading = true;
      const options = {
        data: {
          page: page,
          limit: limit,
          filterData: [
            {
              property: "id",
              value: this.getUser.id,
              operator: "NOT_EQUAL",
            },
            // {
            //   property: "role",
            //   value: "USER",
            //   operator: "EQUAL",
            //   groupingOperator: "AND",
            // },
          ],
        },
      };

      Service.getBusinessAccountCount(
        options,
        (res) => {
          console.log(res.data);
          this.totalCount = res.data.count;
        },
        (err) => {
          console.log(err);
          this.loading = false;
        }
      );
    },
    editUser(click, val) {
      click;
      console.log(val.item.id);
    //   this.$router.push("/business_account/" + val.item.id);
    },
    reloadList() {
      this.getUserCount();
      this.getUserList(this.currentPage, this.itemsPerPage);
    },
  },
};
</script>
  
  <style scoped>
.selectedTab {
  background-color: #0b2f74 !important;
  /* border: 1px solid #0b2f74 !important; */
  border-radius: 10px !important;
  color: white;
}
</style>