<template>
  <v-dialog
    v-model="dialog"
    max-width="900"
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
        <v-icon style="color: #0b2f74" @click="closeAddLocationsDialog"
          >mdi-close</v-icon
        >
      </v-row>
      <div
        class="px-4 ma-0"
        style="display: flex; flex-direction: column; flex: 1 0 auto"
      >
        <div style="font-weight: bold; margin-bottom: 10px" v-if="subTitle">
          {{ subTitle }}
        </div>

        <div style="display: flex; flex-direction: column; flex: 1 0 auto;">
          <CustomMapWithAdvancedMarkers
            @locations-items-emitted="locationsChanged"
            :locationPinsLimit="locationPinsLimit"
            :isRadiusInputAvailable="isRadiusInputAvailable"
            :locationSelectTopic="locationSelectTopic"
            :allocatedAreas="locations"
          />
        </div>
      </div>
      <v-row style="flex: 0" justify="center" class="ma-0 pt-3">
        <v-btn
          color="white"
          class="warning-button"
          variant="outlined"
          width="200px"
          @click="resetLocations"
        >
          Reset
        </v-btn>
        <v-btn
          color="white"
          variant="outlined"
          class="active-button"
          width="200px"
          @click="addLocations"
        >
          Set
        </v-btn>
      </v-row>
    </v-card>
  </v-dialog>
</template>

<script>
import CustomMapWithAdvancedMarkers from "@/components/googleMap/CustomMapWithAdvancedMarkers.vue";
import EventBus from "@/commons/EventBus";

export default {
  data() {
    return {
      dialog: false,
      locations: [],
    };
  },
  watch: {
    showLoactionsDialog: function (val) {
      if (val) {
        this.openAddLocationsDialog();
      }
    },
  },
  components: {
    CustomMapWithAdvancedMarkers,
  },
  props: {
    showLoactionsDialog: Boolean,
    title: String,
    subTitle: String,
    isRadiusInputAvailable: Boolean,
    locationSelectTopic: String,
    allocatedAreas: Array,
    locationPinsLimit: Number
  },
  emits: ["close-dialog-set-location", "set-locations-emitted"],
  methods: {
    locationsChanged(items) {
      this.locations = items;
    },
    openAddLocationsDialog() {
      this.locations = JSON.parse(JSON.stringify(this.allocatedAreas));
      this.dialog = true;
    },
    closeAddLocationsDialog() {
      this.$emit("close-dialog-set-location");
      this.dialog = false;
    },
    resetLocations() {
      this.locations = JSON.parse(JSON.stringify(this.allocatedAreas));
      EventBus.emit("reset-locations-called", this.locations);
    },
    addLocations() {
      this.$emit("set-locations-emitted", this.locations);
      this.closeAddLocationsDialog();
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
</style>