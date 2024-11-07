<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper" style="flex: 0">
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
              Buyer > Buyer Details
            </div>
          </div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="overflow-y: scroll; height: 85vh"
        >
          <v-col class="pa-0">
            <v-row
              class="rowContainerWrapper pa-2"
              style="
                display: flex;
                align-items: center;
                justify-content: space-between;
              "
            >
            </v-row>
            <div
              style="
                display: grid;
                grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
                row-gap: 5px;
                column-gap: 5px;
              "
            >
              <v-col>
                <v-row class="rowContainerWrapper">
                  <div class="info-header">Name</div>
                </v-row>
                <v-row class="rowContainerWrapper">
                  <v-progress-circular
                    color="#0F7C80"
                    indeterminate
                    :size="25"
                    v-if="loadingData"
                  ></v-progress-circular>
                  <div class="info-text"></div>
                </v-row>
              </v-col>
              <v-col>
                <v-row class="rowContainerWrapper">
                  <div class="info-header">Mobile Number</div>
                </v-row>
                <v-row class="rowContainerWrapper">
                  <v-progress-circular
                    color="#0F7C80"
                    indeterminate
                    :size="25"
                    v-if="loadingData"
                  ></v-progress-circular>
                  <div class="info-text"></div>
                </v-row>
              </v-col>
              <v-col>
                <v-row class="rowContainerWrapper">
                  <div class="info-header">Whatsapp</div>
                </v-row>
                <v-row class="rowContainerWrapper">
                  <v-progress-circular
                    color="#0F7C80"
                    indeterminate
                    :size="25"
                    v-if="loadingData"
                  ></v-progress-circular>
                  <div class="info-text"></div>
                </v-row>
              </v-col>
              <v-col>
                <v-row class="rowContainerWrapper">
                  <div class="info-header">State</div>
                </v-row>
                <v-row class="rowContainerWrapper">
                  <v-progress-circular
                    color="#0F7C80"
                    indeterminate
                    :size="25"
                    v-if="loadingData"
                  ></v-progress-circular>
                  <div class="info-text"></div>
                </v-row>
              </v-col>
              <v-col>
                <v-row class="rowContainerWrapper">
                  <div class="info-header">Agent</div>
                </v-row>
                <v-row class="rowContainerWrapper">
                  <div class="info-text">Sam Smith| 0772233445</div>
                </v-row>
              </v-col>
              <v-col>
                <v-row class="rowContainerWrapper">
                  <div class="info-header">Address</div>
                </v-row>
                <v-row class="rowContainerWrapper">
                  <v-progress-circular
                    color="#0F7C80"
                    indeterminate
                    :size="25"
                    v-if="loadingData"
                  ></v-progress-circular>
                  <div class="info-text">123, ABC Road, XYZ</div>
                </v-row>
              </v-col>
              <v-col>
                <v-row class="rowContainerWrapper">
                  <div class="info-header">City</div>
                </v-row>
                <v-row class="rowContainerWrapper">
                  <v-progress-circular
                    color="#0F7C80"
                    indeterminate
                    :size="25"
                    v-if="loadingData"
                  ></v-progress-circular>
                  <div class="info-text">Colombo 02</div>
                </v-row>
              </v-col>
              <v-col>
                <v-row class="rowContainerWrapper">
                  <div class="info-header">Country</div>
                </v-row>
                <v-row class="rowContainerWrapper">
                  <v-progress-circular
                    color="#0F7C80"
                    indeterminate
                    :size="25"
                    v-if="loadingData"
                  ></v-progress-circular>
                  <div class="info-text">Sri Lanka</div>
                </v-row>
              </v-col>
              <v-col>
                <v-row class="rowContainerWrapper">
                  <div class="info-header">NIC</div>
                </v-row>
                <v-row class="rowContainerWrapper">
                  <v-progress-circular
                    color="#0F7C80"
                    indeterminate
                    :size="25"
                    v-if="loadingData"
                  ></v-progress-circular>
                  <div class="info-text">83456782903V</div>
                </v-row>
              </v-col>
            </div>
            <v-row
              class="rowContainerWrapper py-2 content-section"
              style="display: flex; flex-direction: column; flex: 1"
            >
              <v-card
                class="pa-6 my-2"
                style="border-radius: 5px; border: 1px solid #9d9393"
              >
                <v-row style="flex: 0" class="pa-3">
                  <div
                    style="
                      width: 100%;
                      border: 1px solid #6475c9;
                      border-radius: 5px;
                    "
                    class="pa-1 d-flex"
                  >
                    <v-btn
                      height="50px"
                      color="rgba(11, 47, 116, 1)"
                      class="mr-1"
                    >
                      <div class="d-flex flex-column align-center">
                        <v-img
                          src="@/assets/addIcon.svg"
                          height="25"
                          width="25"
                        >
                        </v-img>
                      </div>
                    </v-btn>

                    <v-tabs v-model="tabValue" :items="propertyList">
                      <template v-slot:tab="{ item }">
                        <v-tab
                          :value="item.id"
                          elevation="4"
                          style="
                            border-top-left-radius: 5px;
                            border-top-right-radius: 5px;
                            background-color: white;
                          "
                          :style="
                            item.id === tabValue
                              ? 'border: 2px solid;'
                              : 'border: 1px solid gray ;'
                          "
                          selectedClass="selectedTab"
                          class="mr-1"
                        >
                          {{ item.value }}
                        </v-tab>
                      </template>
                    </v-tabs>
                  </div>
                </v-row>
                <div
                  class="mx-16 mt-4 mb-0"
                  style="font-size: 20px; font-weight: bold"
                >
                  Interested Property List of Buyer: Ravi
                </div>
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
                  class="mx-16 mt-0 mb-3"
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
                      style="flex: 1 0 auto; height: 200px; overflow-y: auto"
                      :headers="headers"
                      :loading="loading"
                      :items="items"
                      :fixed-header="true"
                      :items-per-page="itemsPerPage"
                      @click:row="openBuyer"
                      class="elevation-1 custom-table"
                      hide-default-footer
                    >
                    </v-data-table>
                  </div>
                </v-card>
                <div
                  style="
                    font-size: 20px;
                    font-weight: bold;
                    padding-bottom: 15px;
                    padding-top: 15px;
                    display: flex;
                  "
                >
                  Buyer Requirements
                </div>
                <div
                  style="
                    font-size: 18px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                  "
                >
                  Requirement
                </div>
                <div
                  style="font-size: 18px; padding-bottom: 5px; display: flex"
                >
                  Apartment| Rent
                </div>
                <v-row
                  class="pt-0 mt-0 pa-2 list-wrapper-background-color"
                  style="border-radius: 5px"
                >
                  <v-row class="pa-2">
                    <v-col cols="3"></v-col>
                    <v-col cols="9">
                      <v-card
                        class="pt-0 mt-0 px-2"
                        style="border-radius: 5px; border: 1px solid #dbdcde"
                      >
                        <div
                          class="pt-2"
                          style="
                            display: grid;
                            grid-template-columns: 1fr 1fr 1fr;
                            row-gap: 5px;
                            column-gap: 5px;
                          "
                        >
                          <div class="ml-4">
                            <div
                              style="
                                font-size: 12px;
                                font-weight: bold;
                                padding-bottom: 5px;
                                display: flex;
                              "
                            >
                              Preferred Apartment
                            </div>
                            <div
                              class="mb-5"
                              style="
                                font-size: 18px;
                                padding-bottom: 5px;
                                display: flex;
                              "
                            >
                              {{ preferredApartment }}
                            </div>
                          </div>
                          <div class="ml-4">
                            <div
                              style="
                                font-weight: bold;
                                padding-bottom: 5px;
                                display: flex;
                                font-size: 12px;
                              "
                            >
                              Number of Rooms
                            </div>
                            <div
                              class="mb-5"
                              style="
                                font-size: 18px;
                                padding-bottom: 5px;
                                display: flex;
                              "
                            >
                              {{ noOfRooms }}
                            </div>
                          </div>
                          <div class="ml-4">
                            <div
                              style="
                                font-weight: bold;
                                padding-bottom: 5px;
                                display: flex;
                                font-size: 12px;
                              "
                            >
                              Rent
                            </div>
                            <div
                              class="mb-5"
                              style="
                                font-size: 18px;
                                padding-bottom: 5px;
                                display: flex;
                              "
                            >
                              {{ rent }}
                            </div>
                          </div>
                          <div class="ml-4">
                            <div
                              style="
                                font-weight: bold;
                                padding-bottom: 5px;
                                display: flex;
                                font-size: 12px;
                              "
                            >
                              Sq.ft Area
                            </div>
                            <div
                              class="mb-5"
                              style="
                                font-size: 18px;
                                padding-bottom: 5px;
                                display: flex;
                              "
                            >
                              {{ sqftArea }}
                            </div>
                          </div>
                          <div class="ml-4">
                            <div
                              style="
                                font-weight: bold;
                                padding-bottom: 5px;
                                display: flex;
                                font-size: 12px;
                              "
                            >
                              Number of Parking
                            </div>
                            <div
                              class="mb-5"
                              style="
                                font-size: 18px;
                                padding-bottom: 5px;
                                display: flex;
                              "
                            >
                              {{ noOfParking }}
                            </div>
                          </div>
                          <div class="ml-4">
                            <div
                              style="
                                font-weight: bold;
                                padding-bottom: 5px;
                                display: flex;
                                font-size: 12px;
                              "
                            >
                              Furnishing
                            </div>
                            <div
                              class="mb-5"
                              style="
                                font-size: 18px;
                                padding-bottom: 5px;
                                display: flex;
                              "
                            >
                              {{ furnishingType }}
                            </div>
                          </div>
                        </div>
                      </v-card>
                    </v-col>
                  </v-row>
                  <v-row class="pa-2">
                    <v-col cols="3">
                      <div
                        style="
                          font-size: 20px;
                          font-weight: bold;
                          padding-bottom: 5px;
                          display: flex;
                        "
                      >
                        Locations
                      </div>
                    </v-col>
                    <v-col cols="9">
                      <v-card
                        class="pt-0 mt-0"
                        style="border-radius: 5px; border: 1px solid #dbdcde"
                      >
                        <v-row class="pa-2">
                          <div
                            v-if="addedLocations.length === 0"
                            class="pa-2 pb-10"
                            style="color: #86868d"
                          >
                            Selected 10 locations displayed as labels here
                          </div>
                          <div
                            v-for="(item, idx) in addedLocations"
                            :key="idx"
                            style=""
                          >
                            <v-btn
                              class="pa-2 ma-2"
                              style="
                                background-color: #e4eeff;
                                border-radius: 10px;
                                color: black;
                                font-weight: 600;
                                font-size: 12px;
                              "
                            >
                              {{ item }}
                            </v-btn>
                          </div>
                        </v-row>
                      </v-card>
                    </v-col>
                  </v-row>
                </v-row>
              </v-card>
            </v-row>
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center mt-3"
          style="flex: 0"
        >
          <v-btn color="white" class="warning-button pl-8 pr-8 mx-2">
            Delete
          </v-btn>
          <v-btn color="white" class="active-button pl-8 pr-8 mx-2">
            Matching Property List
          </v-btn>
        </v-row>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import EventBus from "../commons/EventBus";
import Service from "@/services/api.service";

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
      ],
      itemsPerPage: 10,
      loading: false,
      loadingData: false,
      items: [],
      currentPage: 1,
      totalPages: 1,
      addedLocations: [
        "Kurana, Negombo, Gampaha District",
        "Bandarawatta, Gampaha, Gampaha District",
        "Colombo 02, Colombo, Colombo District ",
        "Jaela, Gampaha, Gampaha District ",
      ],
      propertyList: ["Property 1", "Property 2"],
    };
  },

  components: {},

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
        sellerId: this.sellerId,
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

.active-button {
  background-color: white !important;
  color: #0b2f74 !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}

.warning-button {
  background-color: white !important;
  color: #aa0011 !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}
</style>
