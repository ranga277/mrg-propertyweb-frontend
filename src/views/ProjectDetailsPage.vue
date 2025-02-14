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
              v-if="
        checkUserPermissions([
          UserRoleEnums.CEO,
          UserRoleEnums.MANAGER,
          UserRoleEnums.DATA_ENTRY,
        ]) ? true : checkUserPermissions([
          UserRoleEnums.BDE,
          UserRoleEnums.FRANCHISEE,
        ]) ? getUserDetails && getUserDetails.propertyClass == PropertyTypeEnums.APARTMENT ? true :false :false
      "
            >
              Edit Project Info
            </v-btn>
          </div>
        </v-row>
        <div
          style="display: flex; height: 100px; overflow-y: auto; flex: 1 0 auto"
          class=""
        >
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
  <VideoUploadNavigationDrawer />
  <ImageChangeOrderNavigationDrawer />
  <VideoChangeOrderNavigationDrawer />
  <!-- <StateChangeDrawer :showStateChangeDrawer="showStateChangeDrawer" /> -->
</template>
  
  <script>
import { mapActions } from "vuex";
// import StateChangeDrawer from "@/components/StateChangeDrawer.vue";
import NewDocumentUploadNavigationDrawer from "@/components/NewDocumentUploadNavigationDrawer.vue";
import ImageUploadNavigationDrawer from "@/components/ImageUploadNavigationDrawer.vue";
import VideoUploadNavigationDrawer from "@/components/VideoUploadNavigationDrawer.vue";
import ImageChangeOrderNavigationDrawer from "@/components/ImageChangeOrderNavigationDrawer.vue";
import VideoChangeOrderNavigationDrawer from "@/components/VideoChangeOrderNavigationDrawer.vue";
import ProjectDetailsComponent from "@/components/projectComponents/ProjectDetailsComponent.vue";
import { UserRoleEnums,PropertyTypeEnums } from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      UserRoleEnums,
      PropertyTypeEnums,
      projectId: null,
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
    VideoUploadNavigationDrawer,
    ImageChangeOrderNavigationDrawer,
    VideoChangeOrderNavigationDrawer,
    ProjectDetailsComponent,
  },
  computed: {
    ...mapGetters(["getUser","getUserDetails"]),
  },

  created() {
    let projectId = this.$route.params.id;

    if (projectId && projectId !== "x") {
      this.projectId = projectId;
      this.selectedProperty = {
        pid: this.projectId,
        propertyClass: this.$route.params.class,
      };
    } else {
      this.Alert.error("Property ID not found !",
            true
          );
    }
  },

  methods: {
    ...mapActions(["setProcessing"]),
    editProperty() {
      this.$router.push({
        path: "/properties/projects/modify/" + this.$route.params.id,
        query: {
          type: this.$route.params.class,
        },
      });
      // this.$router.push("/properties/modify/" + this.$route.params.id);
    },
    openSelectedRowDialog(item) {
      console.log(item);
    },
    goToProperyiesPage() {
      this.$router.push("/properties/projects");
    },
    closeNaviationDrawer() {
      this.drawer = false;
    },
    toggleDetails() {
      this.showDetails = !this.showDetails;
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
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
  