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
            User Accounts
          </div>
          <div style="display: flex; gap: 20px">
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
          </div>
        </div>
      </v-col>
    </v-row>
    <div class="py-6 px-3" style="display: flex; justify-content: flex-end">
      <v-btn
        class="pa-3"
        variant="outlined"
        style="color: #0b2f74; font-weight: 600; font-size: 20px; display: flex;background-color: white;"
        hide-details
        @click="goToNewClientPage"
      >
        <v-icon class="mr-3">mdi-plus-box</v-icon>
        Create New
      </v-btn>
    </div>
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
              :headers="clientAccountHeaders"
              :loading="loading"
              :items="userList"
              :fixed-header="true"
              item-value="id"
              return-object
              :items-per-page="usersPerPage"
              @click:row="editUser"
              class="elevation-1 custom-table"
              hide-default-footer
            >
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
      clientAccountHeaders: [
        {
          title: "Name",
          key: "name",
          minWidth: "200px",
        },
        {
          title: "Username",
          key: "username",
          minWidth: "200px",
        },
        {
          title: "Business Name",
          key: "businessName",
          minWidth: "200px",
        },
        {
          title: "Representative Name",
          key: "representativeName",
          minWidth: "200px",
        },
        {
          title: "Business Address",
          key: "businessAddress",
          minWidth: "200px",
        },
        { title: "Financial Type", key: "financialType", minWidth: "200px" },
        { title: "Type", key: "type", minWidth: "200px" },
        { title: "Approvers", key: "approvers", minWidth: "200px" },
        { title: "Mobile No", key: "mobileNo", minWidth: "200px" },
        { title: "Email", key: "email", minWidth: "200px" },
        { title: "Status", key: "status", minWidth: "200px" },
        {
          title: "VAT Registration No.",
          key: "vatRegisteredNo",
          minWidth: "200px",
        },
        { title: "Created Date", key: "createdAtReadable", minWidth: "200px" },
      ],
      loading: false,
      userList: [],
      usersPerPage: 25,
      currentPage: 1,
      totalCount: 0,
    };
  },
  created() {
    this.getUserCount();
    this.getUserList(this.currentPage, this.usersPerPage);
  },
  computed: {
    ...mapGetters(["getUser"]),
    totalPages() {
      return Math.ceil(this.totalCount / this.usersPerPage);
    },
  },
  methods: {
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.getUserCount();
        this.getUserList(this.currentPage, this.usersPerPage);
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.getUserCount();
        this.getUserList(this.currentPage, this.usersPerPage);
      }
    },
    firstPage() {
      this.currentPage = 1;
      this.getUserCount();
      this.getUserList(this.currentPage, this.usersPerPage);
    },
    lastPage() {
      this.currentPage = this.totalPages;
      this.getUserCount();
      this.getUserList(this.currentPage, this.usersPerPage);
    },
    goToNewClientPage() {
      // this.$router.push("/user/x");
      this.$router.push("/client/x");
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
            {
              property: "role",
              value: "USER",
              operator: "EQUAL",
              groupingOperator: "AND",
            },
          ],
          orderFields: ["created_at desc"],
        },
      };

      Service.getUserList(
        options,
        (res) => {
          console.log(res.data);
          res.data.forEach((element) => {
            element.createdAtReadable = CommonFunctions.getReadableDateTime(
              element.createdAt
            );
          });
          this.userList = res.data;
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
            {
              property: "role",
              value: "USER",
              operator: "EQUAL",
              groupingOperator: "AND",
            },
          ],
        },
      };

      Service.getUserCount(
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
      console.log(val);
      this.$router.push("/client/" + val.item.id);
      // this.$router.push("/user/" + val.item.id);
    },
    reloadList() {
      this.getUserCount();
      this.getUserList(this.currentPage, this.usersPerPage);
    },
  },
};
</script>

<style>
</style>