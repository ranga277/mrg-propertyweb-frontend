<template>
  <div class="content-wrap" style="background-color: white">
    <v-row class="rowContainerWrapper" style="flex: 0">
      <v-col cols="12" class="colContainerWrapper px-3 pb-0">
        <div
          style="
            display: flex;
            justify-content: space-between;
            align-items: center;
          "
        >
          <v-spacer></v-spacer>
          <div
            style="
              display: flex;
              font-size: 15px;
              border: solid 1px #d3d3d3;
              color: #666666;
              border-radius: 20px;
              width: 400px;
              justify-content: space-between;
            "
            class="pa-2"
          >
            <div>Search Properties..</div>

            <v-icon>mdi-map-search-outline</v-icon>
          </div>
          <v-btn color="white" class="active-button pl-8 pr-8 ma-2">
            <v-icon>mdi-map-search-outline</v-icon>
            <div style="text-decoration: underline">Set on map</div>
          </v-btn>
          <v-spacer></v-spacer>
          <v-btn
            color="#F5F5F5"
            class="active-button pl-8 pr-8 rounded-bottom-left"
            @click.stop="drawer = !drawer"
          >
            <v-img
              src="@/assets/img/notificationIcon.svg"
              height="16"
              width="16"
            >
            </v-img>
            <div style="color: #4caf50; font-weight: bold; margin-left: 5px">
              Notifications
            </div>
          </v-btn>
        </div>
      </v-col>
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
        <div style="font-size: 14px; font-weight: bold">Recently Added</div>
        <v-slide-group class="pa-4" center-active show-arrows>
          <v-slide-group-item
            v-for="item in items"
            :key="item.id"
            v-slot="{ isSelected, toggle }"
          >
            <v-card
              style="background-color: #eae0d566; border-radius: 0"
              class="ma-0 pa-1"
              elevation="0"
              @click="toggle"
            >
              <div
                style="
                  display: flex;
                  align-items: center;
                  border-right: 1px solid #d3d3d3;
                  padding: 10px;
                "
              >
                <v-img
                  class="my-1 mx-1"
                  style="border-radius: 15px"
                  :src="item.image"
                  lazy-src="../assets/placeholder.png"
                  max-height="90"
                  max-width="90"
                  min-height="90"
                  min-width="90"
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
                <div class="ma-1" style="font-size: 12px">
                  <div style="font-weight: bold">
                    {{ item.propertyItemCol.propertyItem }}
                  </div>
                  <div>
                    {{ item.propertyItemCol.city }}
                  </div>
                </div>
              </div>
              <div class="d-flex fill-height align-center justify-center">
                <v-scale-transition>
                  <v-icon
                    v-if="isSelected"
                    color="white"
                    icon="mdi-close-circle-outline"
                    size="48"
                  ></v-icon>
                </v-scale-transition>
              </div>
            </v-card>
          </v-slide-group-item>
        </v-slide-group>

        <div style="font-size: 16px; font-weight: bold">
          Recently Engaged Properties
        </div>
        <v-card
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
              width: 100%;
            "
          >
            <v-card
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
                  v-model:expanded="expanded"
                  :headers="headers"
                  :loading="loading"
                  :items="items"
                  :fixed-header="true"
                  item-value="id"
                  return-object
                  :items-per-page="itemsPerPage"
                  @click:row="editUser"
                  class="custom-table py-1"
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
                    <div style="font-weight: bold">
                      {{ item.propertyItemCol.propertyItem }}
                    </div>
                    <div>
                      {{ item.propertyItemCol.city }}
                    </div>
                    <!-- <h2 class="mb-0">
                      {{ item.propertyItemCol.propertyItem }}
                    </h2>
                    <h4 class="mb-0">
                      {{ item.propertyItemCol.city }}
                    </h4> -->
                  </template>
                  <template v-slot:[`item.status`]="{ item }">
                    <div
                      style="font-size: 15px; border-radius: 20px; width: 140px"
                      class="pa-2 ready-to-sell-status-preview"
                    >
                      <v-icon>mdi-circle-small</v-icon>
                      {{ item.status }}
                    </div>
                    <!-- <h3 class="mb-0">
                      {{ "Created on " + item.otherDetails.createdOn }}
                    </h3> -->
                  </template>
                  <template v-slot:[`item.otherDetails`]="{ item }">
                    <div>Created on</div>
                    <div>
                      {{ item.otherDetails.createdOn }}
                    </div>
                    <!-- <h3 class="mb-0">
                      {{ "Created on " + item.otherDetails.createdOn }}
                    </h3> -->
                  </template>
                  <template v-slot:[`item.action`]="{ item }">
                    <v-col
                      style="display: flex; font-weight: bold"
                      class="align-center justify-center"
                      ><div>Actions</div></v-col
                    >
                    <v-col
                      style="display: flex"
                      class="align-center justify-center"
                    >
                      <v-btn
                        v-if="item"
                        color="white"
                        class="active-button pl-8 pr-8 ma-2"
                        >Inactive
                      </v-btn>
                      <v-btn
                        v-if="item"
                        color="white"
                        class="active-button pl-8 pr-8 ma-2"
                        >Archive
                      </v-btn>
                    </v-col>
                  </template>
                </v-data-table>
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
          </div>
        </v-card>

        <!-- </v-row> -->
      </div>
    </v-row>
  </div>
  <NotificationDrawer :showNotificationDrawer="drawer" />
</template>

<script>
import NotificationDrawer from "@/components/NotificationDrawer.vue";
export default {
  components: {
    NotificationDrawer,
  },
  data() {
    return {
      isLoaded: false,
      mediaList: [
        "1",
        "2",
        "3",
        "1",
        "2",
        "3",
        "1",
        "2",
        "3",
        "1",
        "2",
        "3",
        "1",
        "2",
        "3",
        "1",
        "2",
        "3",
        "1",
        "2",
        "3",
        "1",
        "2",
        "3",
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
          title: "Status",
          key: "status",
          minWidth: "200px",
        },
        {
          title: "Other Details",
          key: "otherDetails",
          minWidth: "200px",
        },
        // {
        //   title: "",
        //   key: "data-table-expand",
        //   // minWidth: "200px",
        // },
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
            propertyItem: "sell 232134",
            city: "Colombo 03",
          },
          status: "Ready to Sell",
          otherDetails: {
            createdOn: "11/11/2024",
          },
        },
        {
          image:
            "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
          propertyItemCol: {
            propertyItem: "sell 232134",
            city: "Colombo 03",
          },
          status: "Ready to Sell",
          otherDetails: {
            createdOn: "11/11/2024",
          },
        },
        {
          image:
            "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
          propertyItemCol: {
            propertyItem: "sell 232134",
            city: "Colombo 03",
          },
          status: "Ready to Sell",
          otherDetails: {
            createdOn: "11/11/2024",
          },
        },
        {
          image:
            "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
          propertyItemCol: {
            propertyItem: "sell 232134",
            city: "Colombo 03",
          },
          status: "Ready to Sell",
          otherDetails: {
            createdOn: "11/11/2024",
          },
        },
        {
          image:
            "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
          propertyItemCol: {
            propertyItem: "sell 232134",
            city: "Colombo 03",
          },
          status: "Ready to Sell",
          otherDetails: {
            createdOn: "11/11/2024",
          },
        },
        {
          image:
            "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
          propertyItemCol: {
            propertyItem: "sell 232134",
            city: "Colombo 03",
          },
          status: "Ready to Sell",
          otherDetails: {
            createdOn: "11/11/2024",
          },
        },
        {
          image:
            "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
          propertyItemCol: {
            propertyItem: "sell 232134",
            city: "Colombo 03",
          },
          status: "Ready to Sell",
          otherDetails: {
            createdOn: "11/11/2024",
          },
        },
        {
          image:
            "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
          propertyItemCol: {
            propertyItem: "sell 232134",
            city: "Colombo 03",
          },
          status: "Ready to Sell",
          otherDetails: {
            createdOn: "11/11/2024",
          },
        },
        {
          image:
            "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
          propertyItemCol: {
            propertyItem: "sell 232134",
            city: "Colombo 03",
          },
          status: "Ready to Sell",
          otherDetails: {
            createdOn: "11/11/2024",
          },
        },
      ],
      itemsPerPage: 25,
      currentPage: 1,
      totalCount: 0,
      drawer: false,
      expanded: [],
    };
  },
  created() {},
  computed: {
    totalPages() {
      return Math.ceil(this.totalCount / this.itemsPerPage);
    },
  },
  methods: {
    editUser() {},
    searchEnterClicked() {
      // this.getApartmentProjectCount();
      // this.getApartmentProjectList(this.currentPage, this.itemsPerPage);
    },
    resetFilter() {
      this.searchStr = "";
      // this.getApartmentProjectCount();
      // this.getApartmentProjectList(this.currentPage, this.itemsPerPage);
    },
    reloadList() {
      // this.getApartmentProjectCount();
      // this.getApartmentProjectList(this.currentPage, this.itemsPerPage);
    },
    firstPage() {
      this.currentPage = 1;
      // this.getApartmentProjectCount();
      // this.getApartmentProjectList(this.currentPage, this.itemsPerPage);
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        // this.getApartmentProjectList(this.currentPage, this.itemsPerPage);
        // this.getApartmentProjectCount();
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        // this.getApartmentProjectCount();
        // this.getApartmentProjectList(this.currentPage, this.itemsPerPage);
      }
    },
    lastPage() {
      this.currentPage = this.totalPages;
      // this.getApartmentProjectCount();
      // this.getApartmentProjectList(this.currentPage, this.itemsPerPage);
      // console.log("lastPage");
    },
    test1() {
      this.isLoaded = true;
    },
    test() {
      this.isLoaded = true;
    },
    gotoShoppingCart() {
      // this.$router.push("/client");
    },
  },
};
</script>

<style>
canvas.custom-canvas {
  width: 100% !important;
}
.ready-to-sell-status-preview {
  background-color: #6191f24d;
  color: #2b6ef6 !important;
  font-weight: 700;
}
.pending-status-preview {
  background-color: #f9c05d4d;
  color: #e19511 !important;
  font-weight: 700;
}
.media-scroller {
  display: grid;
  grid-auto-flow: column;
  /* grid-auto-columns: 15%; */
  overflow-x: auto;
  overscroll-behavior-inline: contain;
}
.rounded-bottom-left {
  border-radius: 0 0 0 8px;
  position: fixed;
  top: 0px;
  right: 0px;
  z-index: 1000;
}
</style>
