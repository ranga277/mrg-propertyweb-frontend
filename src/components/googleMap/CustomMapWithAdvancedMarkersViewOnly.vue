<template>
  <GoogleMap
    :api-key="Globals.GOOGLE_MAP_API_KEY"
    :map-id="Globals.GOOGLE_MAP_ID"
    style="width: 100%; flex: 1 0 auto; border: 1px solid grey"
    :center="mapCenter"
    :zoom="mapZoom"
  >
    <MarkerCluster>
      <AdvancedMarker
        v-for="(location, i) in locations"
        :key="i"
        :options="{ position: location }"
        :pin-options="pinOptions"
      />
      <Circle
        v-for="(circle, i) in circles"
        :key="i + refreshKey"
        :options="circle"
      />
    </MarkerCluster>
  </GoogleMap>
  <div class="mt-4 mb-3" style="font-weight: bold">
    <li style="display: flex; align-items: center; justify-content: space-between;">
      Property Location:
      {{
        locations.length > 0
          ? locations[0].province +
            ", " +
            locations[0].district +
            " District, " +
            locations[0].cities[0] +
            " City, " +
            locations[0].dsDivision +
            " District Secretory Division"
          : "---"
      }}

      <v-btn
        :color="primaryColor"
        style="color: white"
        @click="copyLocation(locations[0].lat, locations[0].lng)"
        outlined
      >
        <v-icon left>mdi-content-copy</v-icon>
        {{ buttonText }}
      </v-btn>
    </li>
  </div>
</template>

<script>
import {
  AdvancedMarker,
  GoogleMap,
  MarkerCluster,
  Circle,
} from "vue3-google-map";
import Globals from "@/globals";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";

export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      selectedTab: 0,
      Globals,
      selectedCountry: "LK",
      mapZoom: 8,
      radius: 0,
      city: "",
      mapCenter: { lat: 7.8731, lng: 80.7718 }, // Center of the map (example: Sri Lanka)
      locations: [],
      pinOptions: { background: "red" },
      circles: [],
      refreshKey: Math.random(),
      buttonText: "Copy",
    };
  },
  props: {
    locationPinsLimit: Number,
    isRadiusInputAvailable: Boolean,
    selectedLocationObj: Object,
  },
  components: {
    GoogleMap,
    AdvancedMarker,
    MarkerCluster,
    Circle,
  },
  created() {
    var allocatedAreas = [];
    if (Object.keys(this.selectedLocationObj).length > 0)
      allocatedAreas.push(this.selectedLocationObj);
    else allocatedAreas = [];
    this.initiateLocations(allocatedAreas);
  },
  methods: {
    copyLocation(locationLatitude, locationLongitude) {
      if (!locationLatitude || !locationLongitude) {
        console.error("Invalid latitude or longitude");
        return;
      }

      // Generate the Google Maps link
      const googleMapsLink = `https://www.google.com/maps?q=${locationLatitude},${locationLongitude}`;

      // Copy the link to the clipboard
      navigator.clipboard
        .writeText(googleMapsLink)
        .then(() => {

          // Update button text to "Copied"
          this.buttonText = "Copied";

          // Reset the button text after 2 seconds
          setTimeout(() => {
            this.buttonText = "Copy";
          }, 2000);
        })
        .catch((error) => {
          console.error("Failed to copy the link to clipboard:", error);
        });
    },
    initiateLocations(items) {
      this.radius = 0;
      if (this.isRadiusInputAvailable) this.radius = 2;
      this.city = "";
      this.circles = [];
      this.locations = items;
      if (this.locations.length > 0) {
        this.radius = this.locations[0].radius;
        // this.city = this.locations[0].cities[0];
        for (let index = 0; index < this.locations.length; index++) {
          const element = this.locations[index];
          const lat = element.lat;
          const lng = element.lng;
          this.setCircles({ lat, lng }, this.radius);
        }
        this.mapCenter = {
          lat: this.locations[0].lat,
          lng: this.locations[0].lng,
        };
        this.mapZoom = 16;
      } else {
        this.mapCenter = { lat: 7.8731, lng: 80.7718 };
        this.mapZoom = 8;
      }
      this.refreshKey = Math.random();
    },
    setCircles(coordinates, radius) {
      var obj = {
        center: coordinates,
        radius: radius * 1000, //radius in meters
        strokeColor: "#FF0000",
        strokeOpacity: 0.8,
        strokeWeight: 2,
        fillColor: "#FF0000",
        fillOpacity: 0.35,
      };
      this.circles.push(obj);
    },
  },
};
</script>

<style>
</style>