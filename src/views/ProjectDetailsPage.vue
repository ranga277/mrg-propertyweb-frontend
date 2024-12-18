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
              Project Details
            </div>
          </div>
          <div>
            <v-btn
              @click="editProperty"
              class="main-btn-theme-class"
              variant="outlined"
              style="font-weight: 600; display: flex; background-color: white"
            >
              Edit Project Info
            </v-btn>
          </div>
        </v-row>
        <div style="height: 100px; overflow-y: auto; flex: 1 0 auto" class="my-2">
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" style="display: flex; flex-direction: column;" >
            <v-row class="rowContainerWrapper">
              <div
                style="
                  display: flex;
                  flex-direction: column;
                  flex: 1 0 auto;
                  width: 100%;
                  border-radius: 10px;
                "
                
              >
                <ProjectDetailsComponent
                  :selectedProperty="selectedProperty"
                  :isPublic="false"
                />
              </div>
            </v-row>
          </v-col>
        </v-row>
        </div>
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
// import StateChangeDrawer from "@/components/StateChangeDrawer.vue";
import NewDocumentUploadNavigationDrawer from "@/components/NewDocumentUploadNavigationDrawer.vue";
import ImageUploadNavigationDrawer from "@/components/ImageUploadNavigationDrawer.vue";
import ImageChangeOrderNavigationDrawer from "@/components/ImageChangeOrderNavigationDrawer.vue";
import ProjectDetailsComponent from "@/components/projectComponents/ProjectDetailsComponent.vue";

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
    ProjectDetailsComponent,
  },
  computed: {
  },

  created() {
    let propertyId = this.$route.params.id;

    if (propertyId && propertyId !== "x") {
      this.propertyId = propertyId;
      this.selectedProperty = {
        pid: this.propertyId,
        propertyClass: this.$route.params.class,
      };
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
    editProperty() {
      this.$router.push("/properties/modify/" + this.$route.params.id);
    },
    openSelectedRowDialog(item) {
      console.log(item);
    },
    goToProperyiesPage() {
      this.$router.push("/properties");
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
  