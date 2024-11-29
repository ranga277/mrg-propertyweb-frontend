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
              @click="goToProperyiesPage"
              size="30"
              style="border-radius: 8px"
            >
              mdi-chevron-left
            </v-icon>
            <div
              style="font-size: 23px; font-weight: bold"
              class="main-txt-color-class"
            >
              Property Details
            </div>
          </div>
          <div>
            <v-btn
              @click="editProperty"
              class="main-btn-theme-class"
              variant="outlined"
              style="font-weight: 600; display: flex; background-color: white"
            >
              <v-icon class="mr-3">mdi-pencil</v-icon>
              Edit Property
            </v-btn>
          </div>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" style="display: flex; flex-direction: column">
            <v-row class="rowContainerWrapper">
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
                <PropertyDetailsComponent
                  :selectedProperty="selectedProperty"
                />
              </div>
            </v-row>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </div>
  <NewDocumentUploadNavigationDrawer />
  <ImageUploadNavigationDrawer />
  <ImageChangeOrderNavigationDrawer />
  <!-- <StateChangeDrawer :showStateChangeDrawer="showStateChangeDrawer" /> -->
</template>
  
  <script>
import EventBus from "../commons/EventBus";
import { mapActions } from "vuex";
import Service from "@/services/api.service";
import CommonFunctions from "@/commons/CommonFunctions";
// import StateChangeDrawer from "@/components/StateChangeDrawer.vue";
import NewDocumentUploadNavigationDrawer from "@/components/NewDocumentUploadNavigationDrawer.vue";
import ImageUploadNavigationDrawer from "@/components/ImageUploadNavigationDrawer.vue";
import ImageChangeOrderNavigationDrawer from "@/components/ImageChangeOrderNavigationDrawer.vue";
import PropertyDetailsComponent from "@/components/properties/PropertyDetailsComponent.vue";

export default {
  data() {
    return {
      propertyId: null,
      loading: false,
      loadingData: false,
      showStateChangeDrawer: false,
      selectedProperty: {},
    };
  },

  components: {
    // StateChangeDrawer,
    NewDocumentUploadNavigationDrawer,
    ImageUploadNavigationDrawer,
    ImageChangeOrderNavigationDrawer,
    PropertyDetailsComponent,
  },
  computed: {
    totalPages() {
      return Math.ceil(this.totalCount / this.itemsPerPage);
    },
  },

  created() {
    let propertyId = this.$route.params.id;

    if (propertyId && propertyId !== "x") {
      this.propertyId = propertyId;
      this.selectedProperty = {
        pid: this.propertyId,
        propertyClass: this.$route.params.class,
      };
      // console.log(this.selectedProperty);
      // this.getAgent();
    } else {
      EventBus.emit("showToast", {
        type: "error",
        message: "Property ID not found",
        toastId: "00001",
      });
    }
  },

  methods: {
    ...mapActions(["setProcessing"]),
    searchEnterClicked() {
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    resetFilter() {
      this.searchStr = "";
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    reloadList() {
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    firstPage() {
      this.currentPage = 1;
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.getPropertiesList(this.currentPage, this.itemsPerPage);
        this.getPropertiesCount();
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.getPropertiesCount();
        this.getPropertiesList(this.currentPage, this.itemsPerPage);
      }
    },
    lastPage() {
      this.currentPage = this.totalPages;
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    filterStatusValueChanged() {
      // this.getPropertiesCount();
      // this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    editProperty() {
      this.$router.push("/properties/modify/" + this.$route.params.id);
    },
    openSelectedRowDialog(item) {
      console.log(item);
    },
    goToProperyiesPage() {
      this.$router.push("/properties");
    },
    getAgent() {
      this.setProcessing(true);
      this.loadingData = true;
      const options = {
        id: this.agentId,
        data: {},
      };

      Service.getAgent(
        options,
        (response) => {
          this.loadingData = false;
          this.agentObj = response.data;
          this.setProcessing(false);
          this.getPropertiesCount();
          this.getPropertiesList(this.currentPage, this.itemsPerPage);
        },
        (error) => {
          this.loadingData = false;
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00002",
          });
          this.setProcessing(false);
        }
      );
    },
    getPropertiesCount() {
      var options = {
        data: {
          filterData: [],
        },
      };

      if (this.agentObj.transactionType == "RENT") {
        options.data.filterData.push({
          property: "rentAgentId",
          value: this.agentId,
          operator: this.FilteringOperators.STRING_EQUAL,
        });
      } else if (this.agentObj.transactionType == "SELL") {
        options.data.filterData.push({
          property: "sellAgentId",
          value: this.agentId,
          operator: this.FilteringOperators.STRING_EQUAL,
        });
      }

      Service.getPropertiesCount(
        options,
        (response) => {
          this.totalCount = response.data.count;
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00001",
          });
        }
      );
    },

    getPropertiesList(currentPage, itemsPerPage) {
      this.loading = true;
      var options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          descending: false,
          filterData: [],
          orderFields: ["createdAt desc"],
        },
      };

      if (this.agentObj.transactionType == "RENT") {
        options.data.filterData.push({
          property: "rentAgentId",
          value: this.agentId,
          operator: this.FilteringOperators.STRING_EQUAL,
        });
      } else if (this.agentObj.transactionType == "SELL") {
        options.data.filterData.push({
          property: "sellAgentId",
          value: this.agentId,
          operator: this.FilteringOperators.STRING_EQUAL,
        });
      }

      Service.getPropertiesList(
        options,
        (response) => {
          if (response.data.length > 0) {
            response.data.forEach((element) => {
              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
            });
          }
          this.items = response.data;
          this.loading = false;
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00001",
          });
          console.log("error", error);
          this.loading = false;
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

.v-navigation-drawer__content {
  display: flex !important;
  flex-direction: column !important;
  flex: 1 !important;
}
</style>
  