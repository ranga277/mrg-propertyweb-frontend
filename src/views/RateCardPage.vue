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
            Rate Cards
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

    <div style="display: flex; flex-direction: column; flex: 1;"
      v-if="
        !showSelectedPublishedRateCard &&
        !showSelectedUserBasedRateCard &&
        !showCreateRateCard
      "
    >
      <div class="py-6 px-3" style="display: flex">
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
          @click="viewCreateRateCard"
        >
          <v-icon class="mr-3">mdi-plus-box</v-icon>
          Create new
        </v-btn>
      </div>
      <div class="px-3 pb-3" style="display: flex; justify-content: center">
        <v-tabs v-model="rateCardTabValue" :items="rateCardTabs">
          <template v-slot:tab="{ item }">
            <v-tab
              :value="item.id"
              elevation="0"
              style="
                border-radius: 5px;
                background-color: #e4eeff;
                font-weight: 400;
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

      <v-row class="rowContainerWrapper pb-3 px-3" style="flex: 1;">
        <div
          style="
            display: flex;
            flex-direction: column;
            flex: 1 0 auto;
            width: 100%;
          "
        >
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
                    <v-icon style="min-width: 0; padding: 0"
                      >mdi-refresh</v-icon
                    >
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

    <!-- Selected Published Rate Card  -->
    <DetailedPublishedRateCardPage
      v-if="showSelectedPublishedRateCard"
      :showSelectedPublishedRateCard="showSelectedPublishedRateCard"
      @close-published-rate-card="closePublishedRateCard"
    />

    <!-- Selected User Based Rate Card  -->
    <DetailedUserBasedRateCardPage
      v-if="showSelectedUserBasedRateCard"
      :showSelectedUserBasedRateCard="showSelectedUserBasedRateCard"
      @close-user-based-rate-card="closeUserBasedRateCard"
    />

    <!-- Create New Rate Card  -->
    <CreateRateCardPage
      v-if="showCreateRateCard"
      :rateCardType="rateCardTabValue"
      :showCreateRateCard="showCreateRateCard"
      @close-created-rate-card="closeCreateRateCard"
    />
  </div>
</template>

<script>
import DetailedPublishedRateCardPage from "@/components/RateCard/DetailedPublishedRateCardPage.vue";
import DetailedUserBasedRateCardPage from "@/components/RateCard/DetailedUserBasedRateCardPage.vue";
import CreateRateCardPage from "@/components/RateCard/CreateRateCardPage.vue";
export default {
  data() {
    return {
      clientAccountHeaders: [
        {
          title: "ID",
          key: "id",
          minWidth: "200px",
        },
        {
          title: "Status",
          key: "status",
          minWidth: "200px",
        },
        { title: "Rate Card Name", key: "rateCardName", minWidth: "200px" },
        { title: "Description", key: "description", minWidth: "200px" },
        { title: "Created Date", key: "createdDate", minWidth: "200px" },
        { title: "Created By", key: "createdBy", minWidth: "200px" },
        { title: "Last Updated", key: "lastUpdated", minWidth: "200px" },
      ],
      loading: false,
      items: [
        {
          id: "ID",
          status: "Status",
          rateCardName: "Rate Card Name",
          description: "Financial Type",
          createdDate: "Created Date",
          createdBy: "Created By",
          lastUpdated: "Last Updated",
        },
      ],
      itemsPerPage: 25,
      currentPage: 1,
      rateCardTabValue: 1,
      rateCardTabs: [
        {
          id: 1,
          name: "Published Rates",
          value: "PUBLISHED RATES",
        },
        {
          id: 2,
          name: "User Based Rates",
          value: "USER BASED RATES",
        },
      ],
      showSelectedPublishedRateCard: false,
      showSelectedUserBasedRateCard: false,
      showCreateRateCard: false,
    };
  },
  components: {
    DetailedPublishedRateCardPage,
    DetailedUserBasedRateCardPage,
    CreateRateCardPage,
  },
  computed: {
    totalPages() {
      return Math.ceil(this.items.length / this.itemsPerPage);
    },
  },
  methods: {
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
      }
    },
    firstPage() {
      this.currentPage = 1;
    },
    lastPage() {
      this.currentPage = this.totalPages;
    },
    goToNewRateCardPage() {
      this.$router.push("/admin_reports");
    },
    openSelectedRowDialog(click) {
      click;
      if (this.rateCardTabValue == 1) {
        this.showSelectedPublishedRateCard = true;
      }
      if (this.rateCardTabValue == 2) {
        this.showSelectedUserBasedRateCard = true;
      }
    },
    closePublishedRateCard() {
      this.showSelectedPublishedRateCard = false;
    },

    closeUserBasedRateCard() {
      this.showSelectedUserBasedRateCard = false;
    },
    viewCreateRateCard() {
      this.showCreateRateCard = true;
    },
    closeCreateRateCard() {
      this.showCreateRateCard = false;
    },
  },
};
</script>

<style scoped>
.selectedTab {
  background-color: #0b2f74 !important;
  color: white;
}
</style>
