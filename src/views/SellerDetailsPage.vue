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
          <div style="display: flex; align-items: center" class="Header main-txt-color-class">
            <v-btn
              class="mr-2 main-border-color-class"
              icon
              style="
                border-radius: 15px;
                background-color: transparent;
              "
              @click="goToSellersPage"
            >
              <v-icon style="color: #001d5a; font-weight: bold">
                mdi-chevron-left
              </v-icon>
            </v-btn>
            <div style="font-size: 30px; font-weight: bold;" class="main-txt-color-class">
              Seller > Seller Details
            </div>
            
          </div>
          <div>
            <v-btn
              ><div style="color: #0b2f74; font-weight: bold">
                Edit Seller
              </div></v-btn
            >
          </div>
        </v-row>
        <v-row class="rowContainerWrapper" style="overflow-y: scroll; height: 90vh;">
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
                  background-color: #e4eeff;
                  border-radius: 5px;
                  cursor: pointer;
                "
              >
                <v-icon size="40" color="#0b2f74">mdi-menu-down-outline</v-icon>
              </div>
            </v-row>
            <v-row class="rowContainerWrapper">
              <v-col>
                <v-row class="rowContainerWrapper"
                  ><div class="info-header">Name</div></v-row
                >
                <v-row class="rowContainerWrapper">
                  <div class="info-text">John Doe</div>
                </v-row>
              </v-col>
              <v-col>
                <v-row class="rowContainerWrapper"
                  ><div class="info-header">Mobile Number</div></v-row
                >
                <v-row class="rowContainerWrapper">
                  <div class="info-text">0773344556</div>
                </v-row>
              </v-col>
              <v-col>
                <v-row class="rowContainerWrapper"
                  ><div class="info-header">Whatsapp</div></v-row
                >
                <v-row class="rowContainerWrapper">
                  <div class="info-text">0773344556</div>
                </v-row>
              </v-col>
              <v-col>
                <v-row class="rowContainerWrapper"
                  ><div class="info-header">State</div></v-row
                >
                <v-row class="rowContainerWrapper">
                  <div class="info-text">Active Seller</div>
                </v-row>
              </v-col>
              <v-col>
                <v-row class="rowContainerWrapper"
                  ><div class="info-header">Agent</div></v-row
                >
                <v-row class="rowContainerWrapper">
                  <div class="info-text">Sam Smith| 0772233445</div>
                </v-row>
              </v-col>
            </v-row>
            <v-row
              class="rowContainerWrapper py-2"
              style="
                padding-left: 100px;
                padding-right: 100px;
                align-items: center;
                justify-content: center;
              "
            >
              <v-card class="pa-2" style="flex: 1; border: 1px solid #86868D;">
                <v-card-item>
                  <v-card-title style="font-weight: bold">
                    Property list
                  </v-card-title>
                </v-card-item>
                <v-card-item>
                  <v-data-table
                    style="flex: 1 0 auto; height: 100px; overflow-y: auto"
                    :headers="clientAccountHeaders"
                    :loading="loading"
                    :items="items"
                    :fixed-header="true"
                    item-value="adGroupID"
                    :items-per-page="itemsPerPage"
                    class="elevation-1 custom-table"
                    @click:row="openSelectedRowDialog"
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
                    <div>
                      <v-btn
                        class="pa-3"
                        variant="outlined"
                        style="
                          color: #0b2f74;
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
                </v-card-item>
              </v-card>
            </v-row>

            
              <PropertyInfo />



          </v-col>
        </v-row>

      </v-col>
    </v-row>
  </div>
</template>

<script>

import PropertyInfo from "@/components/PropertyInfo.vue";

export default {
  data () {
    return {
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
      items: [],
      currentPage: 1,
      totalPages: 1,
    }
  },

  components: {
    PropertyInfo,
  },

  methods: {
    openSelectedRowDialog (item) {
      console.log(item);
    },
    firstPage () {
      this.currentPage = 1;
    },
    prevPage () {
      this.currentPage--;
    },
    nextPage () {
      this.currentPage++;
    },
    lastPage () {
      this.currentPage = this.totalPages;
    },
    goToSellersPage() {
      this.$router.push("/sellers");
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