<template>
  <v-dialog
    v-model="dialog"
    max-width="1200"
    persistent
    class="ma-0"
    height="100vh"
  >
    <v-card
      class="pa-2"
      style="
        display: flex;
        flex-direction: column;
        border-radius: 5px;
        height: 100%;
      "
    >
      <v-row
        style="
          display: flex;
          justify-content: space-between;
          border-bottom: 1px solid #dbdcde;
          flex: 0;
        "
        class="ma-0"
      >
        <v-card-title style="font-weight: bold">{{ title }}</v-card-title>
        <v-spacer></v-spacer>
        <v-icon style="color: #0b2f74" @click="closeViewLocationsDialog"
          >mdi-close</v-icon
        >
      </v-row>
      <div
        class="px-4 ma-0"
        style="display: flex; flex-direction: column; flex: 1 0 auto"
      >

        <div style="display: flex; flex-direction: column; flex: 1 0 auto; margin-top:10px">
          <CustomMapWithAdvancedMarkersViewOnly
            :locationPinsLimit="locationPinsLimit"
            :isRadiusInputAvailable="false"
            :selectedLocationObj="selectedLocationObj"
          />
        </div>
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
import CustomMapWithAdvancedMarkersViewOnly from "@/components/googleMap/CustomMapWithAdvancedMarkersViewOnly.vue";

export default {
  data() {
    return {
      dialog: false,
    };
  },
  watch: {
    showLocationsDialog: function (val) {
      if (val) {
        this.openViewLocationsDialog();
      }
    },
  },
  components: {
    CustomMapWithAdvancedMarkersViewOnly,
  },
  props: {
    showLocationsDialog: Boolean,
    title: String,
    selectedLocationObj: Object,
    locationPinsLimit: Number,
  },
  emits: ["close-dialog-view-location"],
  methods: {
    openViewLocationsDialog() {
      this.dialog = true;
      console.log("sssss");
    },
    closeViewLocationsDialog() {
      this.$emit("close-dialog-view-location");
      this.dialog = false;
    },
  },
};
</script>

<style scoped>
</style>
