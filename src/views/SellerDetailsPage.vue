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
              Seller > Seller Details
            </div>
          </div>
          <div>
            <v-btn @click="editSeller">
              <div style="color: #008B8B; font-weight: bold">Edit Seller</div>
            </v-btn>
          </div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="overflow-y: scroll; height: 90vh"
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
              <div style="font-weight: bold">Seller Information</div>
              <div
                style="
                  background-color: white;
                  border-radius: 5px;
                  cursor: pointer;
                "
              >
                <v-icon size="40" color="#008B8B">mdi-menu-down-outline</v-icon>
              </div>
            </v-row>
            <v-row class="rowContainerWrapper">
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
                  <div class="info-text">{{ sellerObj.fullName }}</div>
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
                  <div class="info-text">{{ sellerObj.whatsAppNumber }}</div>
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
                  <div class="info-text">{{ sellerObj.whatsAppNumber }}</div>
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
                  <div class="info-text">{{ sellerObj.status }}</div>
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
            </v-row>
            <v-row
              class="rowContainerWrapper py-2"
              style="
                align-items: center;
                justify-content: center;
              "
            >
              <v-card class="pa-2" style="flex: 1; border: 1px solid #86868d">
                <v-card-item>
                  <div
                    style="
                      display: flex;
                      justify-content: space-between;
                      align-items: center;
                      padding-top: 5px;
                    "
                  >
                    <v-card-title style="font-weight: bold">
                    Property list
                  </v-card-title>
                    <div>
                      <v-btn
                        class="pa-3"
                        variant="outlined"
                        style="
                          color: #008B8B;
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
                      
                    </div>
                  </div>
                  
                </v-card-item>
                <v-card-item>
                  <v-data-table
                    style="flex: 1 0 auto; overflow-y: auto"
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
                  <!-- Advanced Features Section -->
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
                </v-card-item>
              </v-card>
            </v-row>

            
          </v-col>
        </v-row>
        <v-navigation-drawer v-model="drawer" location="right" temporary width="1500">
          <v-row
            class="rowContainerWrapper"
            style="
              display: flex;
              justify-content: space-between;
              align-items: center;
              flex: 0;
              font-weight: bold;
            "
          >
            <v-spacer></v-spacer>
            <v-icon @click="closeNaviationDrawer"> mdi-close </v-icon>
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
        {date: "2024.10.23", city: "Negombo", address: "AAA", state: "", },
      ],
      currentPage: 1,
      totalPages: 1,
      drawer: null,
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
    editSeller(){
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
        data: {}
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
    closeNaviationDrawer(){
      this.drawer = false;
    }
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
