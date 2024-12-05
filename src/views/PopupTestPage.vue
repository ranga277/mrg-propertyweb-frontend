<template>
  <v-row
    class="rowContainerWrapper"
    style="display: flex; justify-content: center; flex: 0"
  >
    <v-btn @click="actionButtonClicked"> BuyerRegisteredDialog </v-btn>
  </v-row>
  <v-row
    class="rowContainerWrapper"
    style="display: flex; justify-content: center; flex: 0"
  >
    <v-btn @click="openCreatePropertyListConfirmationDialog">
      CreatePropertyListConfirmationDialog
    </v-btn>
  </v-row>
  <v-row
    class="rowContainerWrapper"
    style="display: flex; justify-content: center; flex: 0"
  >
    <v-btn @click="openCreatePropertyListConfirmationDialog">
      Buyer Requirements
    </v-btn>
  </v-row>
  <v-row
    class="rowContainerWrapper"
    style="display: flex; justify-content: center; flex: 0"
  >
    <v-btn @click="openDeleteConfirmationDialog"> Delete </v-btn>
  </v-row>
  <v-row
    class="rowContainerWrapper"
    style="display: flex; justify-content: center; flex: 0"
  >
    <v-btn @click="openRejectDocumentDialog"> Reject Document </v-btn>
  </v-row>

  <!-- Dialogs -->
  <v-dialog v-model="showBuyerRegisteredDialog" max-width="368px">
    <v-card class="pa-2" style="border-radius: 5px">
      <v-col
        v-if="!buyerRequirementsConfirmed"
        class="colContainerWrapper d-flex align-center justify-center pt-2"
        style="flex: 0"
      >
        <div
          class="mb-5"
          style="font-size: 18px; display: flex; font-weight: bold"
        >
          Buyer Registered!
        </div>
        <div class="mb-5" style="font-size: 14px; display: flex">
          Would you like to add requirements now?
        </div>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center"
          style="flex: 0"
        >
          <v-btn
            color="white"
            class="warning-button pl-8 pr-8 mx-2"
            @click="closeBuyerRegisteredDialog"
          >
            Cancel
          </v-btn>
          <v-btn color="white" class="active-button pl-8 pr-8 mx-2">
            Confirm
          </v-btn>
        </v-row>
      </v-col>
    </v-card>
  </v-dialog>
  <v-dialog
    v-model="showCreatePropertyListConfirmationDialog"
    max-width="368px"
  >
    <v-card class="pa-2" style="border-radius: 5px">
      <v-col
        v-if="!buyerRequirementsConfirmed"
        class="colContainerWrapper d-flex align-center justify-center pt-2"
        style="flex: 0"
      >
        <div
          class="mb-5"
          style="font-size: 18px; display: flex; font-weight: bold"
        >
          Property RQ - 1
        </div>
        <div class="mb-5" style="font-size: 14px; display: flex">
          Would you like to create the matching property list for this
          requirement now?
        </div>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center"
          style="flex: 0"
        >
          <v-btn
            color="white"
            class="warning-button pl-8 pr-8 mx-2"
            @click="closeCreatePropertyListConfirmationDialog"
          >
            Cancel
          </v-btn>
          <v-btn
            color="white"
            class="active-button pl-8 pr-8 mx-2"
            @click="closeCreatePropertyListConfirmationDialog"
          >
            Confirm
          </v-btn>
        </v-row>
      </v-col>
    </v-card>
  </v-dialog>
  <v-dialog v-model="showRejectDocumentDialog" max-width="530px">
    <v-card class="pa-2" style="border-radius: 5px">
      <v-col
        class="colContainerWrapper d-flex align-left justify-center pt-2"
        style="flex: 0"
      >
        <div
          class="mb-5"
          style="font-size: 18px; display: flex; font-weight: bold"
        >
          Reject Document!
        </div>
        <div class="mb-5" style="font-size: 14px; display: flex">
          You are about to reject the document. Please enter the remarks and
          confirm the action.
        </div>
        <div
          class="mb-5"
          style="font-size: 14px; display: flex; font-weight: bold; font-color:#3A4750;"
        >
          Remarks
        </div>
        <v-text-field
          placeholder="Type the remark for the document here"
          density="compact"
          variant="outlined"
          bg-color="white"
          v-model="sellerName"
          hide-details
          class="mt-2 mb-2"
        ></v-text-field>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center"
          style="flex: 0"
        >
          <v-btn
            color="white"
            class="warning-button pl-8 pr-8 mx-2"
            @click="closeBuyerRegisteredDialog"
          >
            Cancel
          </v-btn>
          <v-btn color="white" class="active-button pl-8 pr-8 mx-2">
            Confirm
          </v-btn>
        </v-row>
      </v-col>
    </v-card>
  </v-dialog>
  <v-dialog v-model="showDeleteConfirmationDialog" max-width="368px">
    <v-card class="pa-2" style="border-radius: 5px">
      <v-col
        v-if="!buyerRequirementsConfirmed"
        class="colContainerWrapper d-flex align-center justify-center pt-2"
        style="flex: 0"
      >
        <div
          class="mb-5"
          style="font-size: 18px; display: flex; font-weight: bold"
        >
          Delete!
        </div>
        <div class="mb-5" style="font-size: 14px; display: flex">
          Once deleted this entry cannot be retrieved. Also it will keep a
          record as “Entry Deleted” in the communication trail. Do you wish to
          continue?
        </div>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center"
          style="flex: 0"
        >
          <v-btn
            color="white"
            class="warning-button pl-8 pr-8 mx-2"
            @click="closeDeleteConfirmationDialog"
          >
            Cancel
          </v-btn>
          <v-btn color="white" class="active-button pl-8 pr-8 mx-2">
            Confirm
          </v-btn>
        </v-row>
      </v-col>
    </v-card>
  </v-dialog>
</template>

<script>
// import CustomMapWithAdvancedMarkers from "@/components/googleMap/CustomMapWithAdvancedMarkers.vue";
// import ImageSliderComponent from "@/components/ImageSliderComponent.vue";
// import ImageUploadComponent from "@/components/ImageUploadComponent.vue";
// import PdfViewerDialog from "@/components/PdfViewerDialog.vue";
export default {
  components: {},
  data() {
    return {
      showBuyerRegisteredDialog: false,
      showCreatePropertyListConfirmationDialog: false,
      showDeleteConfirmationDialog: false,
      showRejectDocumentDialog: false,
    };
  },
  methods: {
    actionButtonClicked() {
      this.showBuyerRegisteredDialog = true;
    },
    closeBuyerRegisteredDialog() {
      this.showBuyerRegisteredDialog = false;
    },
    openCreatePropertyListConfirmationDialog() {
      this.showCreatePropertyListConfirmationDialog = true;
      this.showBuyerRequirementsDialog = false;
    },
    closeCreatePropertyListConfirmationDialog() {
      this.showCreatePropertyListConfirmationDialog = false;
    },
    openDeleteConfirmationDialog() {
      this.showDeleteConfirmationDialog = true;
    },
    closeDeleteConfirmationDialog() {
      this.showDeleteConfirmationDialog = false;
    },
    openRejectDocumentDialog() {
      this.showRejectDocumentDialog = true;
    },
    closeRejectDocumentDialog() {
      this.showRejectDocumentDialog = false;
    },
  },
};
</script>

<style scoped>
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

.not-active-button {
  background-color: #b2b2b7 !important;
  color: white !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}
</style>
