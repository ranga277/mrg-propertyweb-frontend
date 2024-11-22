<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper">
      <v-col cols="12" class="colContainerWrapper px-3 pb-0">
        <v-row
          class="rowContainerWrapper px-2 pb-2"
          style="
            display: flex;
            flex: 0;
            justify-content: space-between;
            align-items: center;
          "
        >
          <div
            style="display: flex; align-items: center"
            class="Header main-txt-color-class"
          >
            <v-btn
              class="mr-2 main-border-color-class"
              icon
              style="border-radius: 15px; background-color: transparent"
              @click="goToSellersPage"
            >
              <v-icon style="color: #001d5a; font-weight: bold">
                mdi-chevron-left
              </v-icon>
            </v-btn>
            <div
              style="font-size: 30px; font-weight: bold"
              class="main-txt-color-class"
            >
              Seller > Seller Details
            </div>
          </div>
          <div>
            <v-btn @click="editSeller">
              <div style="color: #008b8b; font-weight: bold">Edit Seller</div>
            </v-btn>
          </div>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" style="display: flex; flex-direction: column">
            <v-row
              class="rowContainerWrapper px-3"
              style="
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex: 0;
              "
            >
              <div style="font-weight: bold">Seller Information</div>
              <v-icon
                v-if="showDetails"
                style="border-radius: 5px; cursor: pointer"
                size="30"
                @click="toggleDetails"
                >mdi-chevron-up</v-icon
              >
              <v-icon
                v-if="!showDetails"
                style="border-radius: 5px; cursor: pointer"
                size="30"
                @click="toggleDetails"
                >mdi-chevron-down</v-icon
              >
            </v-row>
            <div v-if="showDetails" style="flex: 0">
              <v-row class="rowContainerWrapper">
                <v-col>
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Name</div>
                  </v-row>
                </v-col>
                <v-col>
                  <v-row class="rowContainerWrapper">
                    <v-progress-circular
                      color="#0F7C80"
                      indeterminate
                      :size="25"
                      v-if="loadingData"
                    ></v-progress-circular>
                    <div class="info-text">{{ sellerObj.fullName }}</div>
                  </v-row>
                </v-col>
                <v-col>
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Email</div>
                  </v-row>
                </v-col>
                <v-col>
                  <v-row class="rowContainerWrapper">
                    <v-progress-circular
                      color="#0F7C80"
                      indeterminate
                      :size="25"
                      v-if="loadingData"
                    ></v-progress-circular>
                    <div class="info-text">{{ sellerObj.email }}</div>
                  </v-row>
                </v-col>
                <v-col>
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Primary Contact Number</div>
                  </v-row>
                </v-col>
                <v-col>
                  <v-row class="rowContainerWrapper">
                    <v-progress-circular
                      color="#0F7C80"
                      indeterminate
                      :size="25"
                      v-if="loadingData"
                    ></v-progress-circular>
                    <div class="info-text">{{ sellerObj.primaryContactNumber }}</div>
                  </v-row>
                </v-col>
                <v-col>
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Whatsapp Number</div>
                  </v-row>
                </v-col>
                <v-col>
                  <v-row class="rowContainerWrapper">
                    <v-progress-circular
                      color="#0F7C80"
                      indeterminate
                      :size="25"
                      v-if="loadingData"
                    ></v-progress-circular>
                    <div class="info-text">{{ sellerObj.whatsAppNumber }}</div>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col>
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Address</div>
                  </v-row>
                </v-col>
                <v-col>
                  <v-row class="rowContainerWrapper">
                    <v-progress-circular
                      color="#0F7C80"
                      indeterminate
                      :size="25"
                      v-if="loadingData"
                    ></v-progress-circular>
                    <div class="info-text">{{ sellerObj.address }}</div>
                  </v-row>
                </v-col>
                <v-col>
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">City</div>
                  </v-row>
                </v-col>
                <v-col>
                  <v-row class="rowContainerWrapper">
                    <v-progress-circular
                      color="#0F7C80"
                      indeterminate
                      :size="25"
                      v-if="loadingData"
                    ></v-progress-circular>
                    <div class="info-text">{{ sellerObj.city }}</div>
                  </v-row>
                </v-col>
                <v-col>
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Country</div>
                  </v-row>
                </v-col>
                <v-col>
                  <v-row class="rowContainerWrapper">
                    <v-progress-circular
                      color="#0F7C80"
                      indeterminate
                      :size="25"
                      v-if="loadingData"
                    ></v-progress-circular>
                    <div class="info-text">{{ sellerObj.country }}</div>
                  </v-row>
                </v-col>
                <v-col>
                  <v-row
                    class="rowContainerWrapper"
                    style="
                      display: flex;
                      justify-content: space-between;
                      align-items: center;
                    "
                  >
                    <div class="info-header">NIC</div>
                    <div
                      :disabled="loadingData"
                      style="
                        cursor: pointer;
                        text-decoration: underline;
                        color: #366bfd;
                        font-size: 14px;
                      "
                    >
                      view
                    </div>
                  </v-row>
                </v-col>
                <v-col>
                  <v-row class="rowContainerWrapper">
                    <v-progress-circular
                      color="#0F7C80"
                      indeterminate
                      :size="25"
                      v-if="loadingData"
                    ></v-progress-circular>
                    <div class="info-text">{{ sellerObj.idNumber }}</div>
                  </v-row>
                </v-col>
              </v-row>
            </div>
            <v-row class="rowContainerWrapper">
              <v-col style="display: flex; flex-direction: column">
                <v-row
                  class="rowContainerWrapper pb-2"
                  style="padding-top: 5px; font-weight: bold; flex: 0"
                >
                  Property list
                </v-row>
                <v-row class="rowContainerWrapper pb-2" style="flex: 0">
                  <v-btn
                    class="pa-3"
                    variant="outlined"
                    style="
                      color: #008b8b;
                      font-weight: 600;
                      font-size: 14px;
                      display: flex;
                      background-color: white;
                    "
                    hide-details
                  >
                    <v-icon class="mr-3">mdi-plus-box</v-icon>
                    Add new property
                  </v-btn>
                </v-row>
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
                >
                  <div
                    style="
                      display: flex;
                      flex-direction: column;
                      flex: 1 0 auto;
                    "
                    class="main-txt-color-class"
                  >
                    <v-data-table
                      style="flex: 1 0 auto; overflow-y: auto; height: 200px"
                      :headers="clientAccountHeaders"
                      :loading="loading"
                      :items="items"
                      :fixed-header="true"
                      item-value="adGroupID"
                      :items-per-page="itemsPerPage"
                      class="elevation-1 custom-table"
                      @click:row="openSelectedRowDialog"
                      @click.stop="drawer = !drawer"
                      hide-default-footer
                    >
                    </v-data-table>

                    <!-- <v-row> -->
                  </div>
                </v-card>
                <!-- <v-row class="rowContainerWrapper" style="flex: 1">
                  <div
                    style="
                      display: flex;
                      flex-direction: column;
                      flex: 1 0 auto;
                    "
                    class="main-txt-color-class"
                  >
                    <v-data-table
                      style="flex: 1 0 auto; overflow-y: auto; height: 200px"
                      :headers="clientAccountHeaders"
                      :loading="loading"
                      :items="items"
                      :fixed-header="true"
                      item-value="adGroupID"
                      :items-per-page="itemsPerPage"
                      class="elevation-1 custom-table"
                      @click:row="openSelectedRowDialog"
                      @click.stop="drawer = !drawer"
                      hide-default-footer
                    >
                    </v-data-table>
                  </div>
                  
                </v-row> -->
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding-top: 5px;
                  "
                >
                  <v-spacer></v-spacer>
                  <!-- <v-btn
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
                    <v-icon style="min-width: 0; padding: 0"
                      >mdi-refresh</v-icon
                    >
                  </v-btn> -->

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

                <!-- Advanced Features Section -->
              </v-col>
            </v-row>
          </v-col>
        </v-row>
        <v-navigation-drawer
          class="customNavigationDrawer"
          v-model="drawer"
          location="right"
          temporary
          width="1500"
          style="display: flex;flex-direction: column;"
        >
          <v-row
            class="rowContainerWrapper"
            style="
              display: flex;
              gap: 10px;
              flex: 0;
              align-items: center;
              font-weight: bold;
            "
          >
            <v-icon @click="closeNaviationDrawer"> mdi-close </v-icon>
            <div class="font-weight-black" style="font-size: 18px;">Property Details</div>
          </v-row>
          <PropertyDetailsComponent />
        </v-navigation-drawer>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import EventBus from "../commons/EventBus";
import PropertyDetailsComponent from "@/components/properties/PropertyDetailsComponent.vue";
import Service from "@/services/api.service";

export default {
  data() {
    return {
      sellerId: null,
      sellerObj: {
        id: "",
        fullName: "",
        email: "",
        contactNumbers: "",
        whatsAppNumber: "",
        address: "",
        overseasNumber: "",
        secondEmail: "",
        sourceType: "",
        dateOfAdvertisement: "",
        status: "",
        createdAt: "",
        updatedAt: "",
      },

      clientAccountHeaders: [
        {
          title: "Date",
          key: "date",
          minWidth: "150px",
        },
        {
          title: "City",
          key: "city",
          minWidth: "150px",
        },
        {
          title: "Address",
          key: "address",
          minWidth: "150px",
        },
        {
          title: "State",
          key: "state",
          minWidth: "150px",
        },
        {
          title: "Last Com. Trail Note",
          key: "lastCom.TrailNote",
          minWidth: "150px",
        },
      ],
      itemsPerPage: 10,
      loading: false,
      loadingData: false,
      items: [
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
        { date: "2024.10.23", city: "Negombo", address: "AAA", state: "" },
      ],
      currentPage: 1,
      totalPages: 1,
      drawer: null,
      showDetails: true,
    };
  },

  components: {
    PropertyDetailsComponent,
  },

  created() {
    let sellerId = this.$route.params.id;

    if (sellerId && sellerId !== "x") {
      this.sellerId = sellerId;
      this.getSeller();
    } else {
      EventBus.emit("showToast", {
        type: "error",
        message: "Seller ID not found",
        toastId: "00001",
      });
    }
  },

  methods: {
    editSeller() {
      this.$router.push("/sellers/modify/" + this.$route.params.id);
    },
    openSelectedRowDialog(item) {
      console.log(item);
    },
    firstPage() {
      this.currentPage = 1;
    },
    prevPage() {
      this.currentPage--;
    },
    nextPage() {
      this.currentPage++;
    },
    lastPage() {
      this.currentPage = this.totalPages;
    },
    goToSellersPage() {
      this.$router.push("/sellers");
    },
    getSeller() {
      this.loadingData = true;
      const options = {
        id: this.sellerId,
        data: {},
      };

      Service.getSeller(
        options,
        (response) => {
          this.loadingData = false;
          this.sellerObj = response.data;
        },
        (error) => {
          this.loadingData = false;
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00002",
          });
        }
      );
    },
    closeNaviationDrawer() {
      this.drawer = false;
    },
    toggleDetails() {
      this.showDetails = !this.showDetails;
    },
  },
};
</script>

<style scoped>
.Header {
  font-size: 24px;
  font-weight: bold;
}

.info-header {
  font-size: 12px;
  font-weight: bold;
}

.info-text {
  font-size: 14px;
}

.advertisement-note {
  background-color: rgb(252, 200, 69);
  padding: 5px;
}
</style>
<style>
.customNavigationDrawer .v-navigation-drawer__content{
  display: flex !important;
  flex-direction: column !important;
  flex: 1 !important;
}
</style>
