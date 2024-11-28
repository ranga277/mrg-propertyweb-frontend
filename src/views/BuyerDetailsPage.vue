<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper">
      <v-col cols="12" class="colContainerWrapper pa-3">
        <v-row
          class="rowContainerWrapper pb-2"
          style="
            display: flex;
            flex: 0;
            justify-content: space-between;
            align-items: center;
          "
        >
          <div style="display: flex; align-items: center">
            <v-icon
              class="mr-3 pa-4 main-txt-color-class main-border-color-class"
              @click="goToBuyersPage"
              size="30"
              style="border-radius: 8px"
            >
              mdi-chevron-left
            </v-icon>
            <div
              style="font-size: 23px; font-weight: bold"
              class="main-txt-color-class"
            >
              Buyer Details
            </div>
          </div>
          <div>
            <v-btn
              @click="editBuyer"
              class="main-btn-theme-class"
              variant="outlined"
              style="font-weight: 600; display: flex; background-color: white"
            >
              <v-icon class="mr-3">mdi-pencil</v-icon>
              Edit Buyer
            </v-btn>
          </div>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" style="display: flex; flex-direction: column">
            <div
              class="main-v-card-border-color-class"
              style="border-radius: 10px; background-color: white"
            >
              <v-row
                class="rowContainerWrapper"
                style="
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  flex: 0;
                "
              >
                <div
                  style="font-weight: bold"
                  class="px-3 pt-3"
                  :class="!showDetails ? 'pb-3' : ''"
                >
                  Buyer Information
                </div>
                <v-icon
                  v-if="showDetails"
                  style="border-radius: 5px; cursor: pointer"
                  size="30"
                  @click="toggleDetails"
                  class="pr-3"
                  >mdi-chevron-up</v-icon
                >
                <v-icon
                  v-if="!showDetails"
                  style="border-radius: 5px; cursor: pointer"
                  size="30"
                  class="pr-3"
                  @click="toggleDetails"
                  >mdi-chevron-down</v-icon
                >
              </v-row>
              <div v-if="showDetails" style="flex: 0">
                <v-row class="rowContainerWrapper">
                  <v-col cols="3">
                    <div style="display: flex; gap: 3%; align-items: center">
                      <div class="info-header">Name :</div>
                      <div class="info-text">
                        {{ buyerObj.fullName ? buyerObj.fullName : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Email :</div>
                      <div class="info-text">
                        {{ buyerObj.email ? buyerObj.email : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Mobile Number :</div>
                      <div class="info-text">
                        {{
                          buyerObj.mobileNumber ? buyerObj.mobileNumber : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Whatsapp Number :</div>
                      <div class="info-text">
                        {{
                          buyerObj.whatsAppNumber
                            ? buyerObj.whatsAppNumber
                            : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Address :</div>
                      <div class="info-text">
                        {{ buyerObj.address ? buyerObj.address : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">City :</div>
                      <div class="info-text">
                        {{ buyerObj.city ? buyerObj.city : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Country :</div>
                      <div class="info-text">
                        {{ buyerObj.country ? buyerObj.country : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">NIC / Passport Number :</div>
                      <div
                        class="info-text"
                        style="
                          display: flex;
                          justify-content: space-between;
                          flex-wrap: wrap;
                          align-items: center;
                          flex: 1 0 auto;
                        "
                      >
                        {{ buyerObj.idNumber ? buyerObj.idNumber : "---" }}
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
                      </div>
                    </div>
                  </v-col>
                </v-row>
              </div>
            </div>
            <v-row
              class="rowContainerWrapper pb-2 px-3 my-2 main-v-card-border-color-class align-center"
              style="
                padding-top: 5px;
                font-weight: bold;
                flex: 0;
                border-radius: 10px;
                background-color: white;
              "
            >
              State
              <div
                style="font-size: 15px; border-radius: 20px; width: 140px"
                class="pa-2 ma-4 ready-to-sell-status-preview align-center justify-center"
              >
                <v-icon>mdi-circle-small</v-icon>
                Ready to Sell
              </div>
              <v-btn color="white" class="pl-8 pr-8 ma-4" @click.stop="showStateChangeDrawer = !showStateChangeDrawer">Change </v-btn>
            </v-row>
            <!-- <v-row
              class="rowContainerWrapper pb-2 px-3 my-2 main-v-card-border-color-class"
              style="
                padding-top: 5px;
                font-weight: bold;
                flex: 0;
                border-radius: 10px;
                background-color: white;
              "
            >
              Buyer Requirement list
            </v-row> -->
            <v-row class="rowContainerWrapper mt-2">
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
                <BuyerRequirement />
              </div>
            </v-row>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </div>
  <StateChangeDrawer :showStateChangeDrawer="showStateChangeDrawer"/>
</template>

<script>
import EventBus from "../commons/EventBus";
import Service from "@/services/api.service";
import { mapActions } from "vuex";
import BuyerRequirement from "@/components/buyers/BuyerRequirement.vue";
import StateChangeDrawer from "@/components/StateChangeDrawer.vue"

export default {
  data() {
    return {
      buyerId: null,
      buyerObj: {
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

      headers: [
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
        { title: "Created At", key: "createdAtReadable" },
      ],
      itemsPerPage: 10,
      loading: false,
      loadingData: false,
      currentPage: 1,
      addedLocations: [
        "Kurana, Negombo, Gampaha District",
        "Bandarawatta, Gampaha, Gampaha District",
        "Colombo 02, Colombo, Colombo District ",
        "Jaela, Gampaha, Gampaha District ",
      ],
      propertyList: ["Property 1", "Property 2"],
      showDetails: true,
      statuses: ["DRAFT", "RUNNING", "APPROVED"],
      filteredStatus: null,
      searchStr: "",
      totalCount: 0,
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
      showStateChangeDrawer: false,
    };
  },

  components: {
    BuyerRequirement,
    StateChangeDrawer,
  },
  computed: {
    totalPages() {
      return Math.ceil(this.totalCount / this.itemsPerPage);
    },
  },

  created() {
    let buyerId = this.$route.params.id;

    if (buyerId && buyerId !== "x") {
      this.buyerId = buyerId;
      this.getBuyer();
    } else {
      EventBus.emit("showToast", {
        type: "error",
        message: "Seller ID not found",
        toastId: "00001",
      });
    }
  },

  methods: {
    ...mapActions(["setProcessing"]),
    resetFilter() {
      this.searchStr = "";
      // this.getSellersCount();
      // this.getSellersList(this.currentPage, this.itemsPerPage);
    },
    reloadList() {
      // this.getSellersCount();
      // this.getSellersList(this.currentPage, this.itemsPerPage);
    },
    searchEnterClicked() {
      // this.getSellersCount();
      // this.getSellersList(this.currentPage, this.itemsPerPage);
    },
    filterStatusValueChanged() {
      // this.getSellersCount();
      // this.getSellersList(this.currentPage, this.itemsPerPage);
    },
    toggleDetails() {
      this.showDetails = !this.showDetails;
    },
    editBuyer() {
      this.$router.push("/buyers/modify/" + this.$route.params.id);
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
    goToBuyersPage() {
      this.$router.push("/buyers");
    },
    getBuyer() {
      this.loadingData = true;
      const options = {
        id: this.buyerId,
        data: {},
      };

      Service.getBuyer(
        options,
        (response) => {
          this.loadingData = false;
          this.buyerObj = response.data;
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
