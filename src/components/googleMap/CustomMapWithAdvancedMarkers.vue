<template>
  <!-- <div> -->
  <!-- <label for="country">Select Country:</label>
    <select v-model="selectedCountry" @change="focusMapOnCountry">
      <option v-for="(country, code) in countries" :key="code" :value="code">
        {{ country.name }}
      </option>
    </select> -->
  <div class="mt-2">
    Enter the city where you will select the pin location on the map
  </div>
  <div class="my-2">
    <v-text-field
      hide-details
      density="compact"
      variant="outlined"
      v-model="city"
      placeholder="Enter city"
      append-inner-icon="mdi-magnify"
      @click:append-inner="changeCityToGetFocusIntoSelectedCity"
      @keydown.enter="changeCityToGetFocusIntoSelectedCity"
    ></v-text-field>
  </div>
  <div v-if="isRadiusInputAvailable">Radius (Km)</div>
  <div class="my-2" v-if="isRadiusInputAvailable">
    <v-text-field
      hide-details
      density="compact"
      variant="outlined"
      type="number"
      v-model.number="radius"
      id="radius"
      placeholder="Enter radius in km"
      @update:modelValue="changeRadius"
      min="0"
    ></v-text-field>
  </div>

  <div class="mb-2">{{ locationSelectTopic }}</div>
  <GoogleMap
    :api-key="Globals.GOOGLE_MAP_API_KEY"
    :map-id="Globals.GOOGLE_MAP_ID"
    style="width: 100%; flex: 1 0 auto; border: 1px solid grey"
    :center="mapCenter"
    :zoom="mapZoom"
    @click="addPin"
  >
    <MarkerCluster>
      <AdvancedMarker
        v-for="(location, i) in locations"
        :key="i"
        :options="{ position: location, draggable }"
        :pin-options="pinOptions"
        @dragend.stop="onPinDragEnd(i, $event)"
        @click="removePin(i)"
      />
      <Circle
        v-for="(circle, i) in circles"
        :key="i + refreshKey"
        :options="circle"
      />
    </MarkerCluster>
  </GoogleMap>
  <div class="mt-2" style="color: #95530e; font-weight: bold">
    <li>
      To remove a pin you have selected on the map, simply click on the pin.
    </li>
  </div>

  <!-- <div v-if="nearbyCities.length">
      <h3>Nearby Cities</h3>
      <ul>
        <li v-for="(city, index) in nearbyCities" :key="index">
          {{ city.name }} ({{ city.distance }} km)
        </li>
      </ul>
    </div> -->
  <!-- <div v-if="nearestCity">
      <h3>Nearest City</h3>
      <p>{{ nearestCity.name }} - {{ nearestCity.distance }} km away</p>
    </div> -->
  <!-- {{ locations }} -->
  <!-- </div> -->
</template>

<script>
import axios from "axios";
import {
  AdvancedMarker,
  GoogleMap,
  MarkerCluster,
  Circle,
} from "vue3-google-map";
import Globals from "@/globals";
import EventBus from "@/commons/EventBus";

export default {
  data() {
    return {
      Globals,
      selectedCountry: "LK",
      mapZoom: 8,
      radius: 5, // default radius in kilometers
      city: "",
      mapCenter: { lat: 7.8731, lng: 80.7718 }, // Center of the map (example: Sri Lanka)
      locations: [
        // Add more locations here
      ],
      countries: {
        US: { name: "United States", lat: 37.0902, lng: -95.7129, zoom: 4 },
        CA: { name: "Canada", lat: 56.1304, lng: -106.3468, zoom: 4 },
        FR: { name: "France", lat: 46.6034, lng: 1.8883, zoom: 5 },
        DE: { name: "Germany", lat: 51.1657, lng: 10.4515, zoom: 5 },
        IN: { name: "India", lat: 20.5937, lng: 78.9629, zoom: 5 },
        JP: { name: "Japan", lat: 36.2048, lng: 138.2529, zoom: 5 },
        LK: { name: "Sri Lanka", lat: 7.8731, lng: 80.7718, zoom: 7 },
        // Add more countries as needed
      },
      nearestCity: null,
      nearbyCities: [], // Stores the list of nearby cities
      pinOptions: { background: "red" },
      circles: [],
      refreshKey: Math.random(),
    };
  },
  props: {
    locationPinsLimit: Number,
    isRadiusInputAvailable: Boolean,
    locationSelectTopic: String,
    selectedLocationObj: Object,
  },
  components: {
    GoogleMap,
    AdvancedMarker,
    MarkerCluster,
    Circle,
  },
  emits: ["locations-items-emitted"],
  watch: {
    locations: {
      handler: function (val) {
        this.$emit("locations-items-emitted", val);
      },
      deep: true,
    },
  },
  created() {
    var allocatedAreas = [];
    if (Object.keys(this.selectedLocationObj).length > 0)
      allocatedAreas.push(this.selectedLocationObj);
    else allocatedAreas = [];
    this.initiateLocations(allocatedAreas);
  },
  mounted() {
    EventBus.on("reset-locations-called", this.resetLocationsTriggered);
  },
  beforeUnmount() {
    EventBus.off("reset-locations-called", this.resetLocationsTriggered);
  },
  methods: {
    resetLocationsTriggered(items) {
      this.initiateLocations(items);
    },
    initiateLocations(items) {
      this.radius = 0;
      if (this.isRadiusInputAvailable) this.radius = 5;
      this.city = "";
      this.circles = [];
      this.locations = items;
      console.log("location", this.locations);
      if (this.locations.length > 0) {
        this.radius = this.locations[0].radius;
        this.city = this.locations[0].cities[0];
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
      }
      this.refreshKey = Math.random();
    },
    changeRadius() {
      for (let index = 0; index < this.circles.length; index++) {
        this.circles[index].radius =
          this.radius * 1000 ? this.radius * 1000 : 0;
        this.locations[index].radius = this.radius ? this.radius : 0;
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
    onPinDragEnd(index, event) {
      const newLat = event.latLng.lat();
      const newLng = event.latLng.lng();

      // Update the location coordinates
      this.locations[index].lat = newLat;
      this.locations[index].lng = newLng;

      // Optionally, update circles or any other dependent data
      if (this.isRadiusInputAvailable) {
        this.circles[index].center = { lat: newLat, lng: newLng };
      }

      this.refreshKey = Math.random(); // Refresh the map if needed
    },
    addPin(event) {
      if (this.city) {
        const lat = event.latLng.lat();
        const lng = event.latLng.lng();
        const radius = this.radius;
        const cities = [];
        cities.push(this.city);
        if (this.locationPinsLimit) {
          if (this.locations.length < this.locationPinsLimit) {
            if (this.isRadiusInputAvailable)
              this.locations.push({ lat, lng, radius, cities });
            else this.locations.push({ lat, lng, cities });
            this.setCircles({ lat, lng }, this.radius);
          }
        } else {
          if (this.isRadiusInputAvailable)
            this.locations.push({ lat, lng, radius, cities });
          else this.locations.push({ lat, lng, cities });
          this.setCircles({ lat, lng }, this.radius);
        }
      } else {
        this.Alert.info(
          "Please enter the city where you will select the pin location on the map.",
          true
        );
      }
    },
    removePin(index) {
      this.locations.splice(index, 1);
      this.circles.splice(index, 1);
    },
    focusMapOnCountry() {
      const country = this.countries[this.selectedCountry];
      if (country) {
        this.mapCenter = { lat: country.lat, lng: country.lng };
        this.mapZoom = country.zoom;
      }
    },
    changeCity() {
      // console.log(this.city);
      if (
        this.city &&
        this.locations.length > 0 &&
        this.locations[0].cities &&
        this.locations[0].cities.length > 0
      ) {
        this.locations[0].cities[0] = this.city;
      }
    },
    async getNearbyCities(position) {
      const { lat, lng } = position;
      const radiusInMeters = this.radius * 1000; // Convert km to meters

      try {
        const response = await axios.get(
          `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${radiusInMeters}&type=locality&key=${Globals.GOOGLE_MAP_API_KEY}`
        );
        this.nearbyCities = response.data.results.map((place) => ({
          name: place.name,
          distance: (place.distance || 0) / 1000, // Distance, if provided, converted to km
        }));
      } catch (error) {
        console.error("Error fetching nearby cities:", error);
      }
    },
    async getNearestCity(position) {
      const { lat, lng } = position;

      try {
        const response = await axios.get(
          `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&rankby=distance&type=locality&key=${Globals.GOOGLE_MAP_API_KEY}`,
          {
            headers: {
              "content-type": "application/json",
              Accept: "*/*",
            },
          }
        );
        const nearestPlace = response.data.results[0];
        if (nearestPlace) {
          this.nearestCity = {
            name: nearestPlace.name,
            distance: 0, // Distance is zero since it's the closest place
          };
        } else {
          this.nearestCity = null;
        }
      } catch (error) {
        console.error("Error fetching nearest city:", error);
      }
    },
    async getNearbyTowns(position) {
      const { lat, lng } = position;

      try {
        const response = await axios.get(
          `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&rankby=distance&type=locality&key=${Globals.GOOGLE_MAP_API_KEY}`
        );
        this.nearbyTowns = response.data.results.map((place) => ({
          name: place.name,
          distance: 0, // Distance here is approximate
        }));
      } catch (error) {
        console.error("Error fetching nearby towns:", error);
      }
    },
    async getNearbyRailwayStations(position) {
      const { lat, lng } = position;

      try {
        const response = await axios.get(
          `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&rankby=distance&type=train_station&key=${Globals.GOOGLE_MAP_API_KEY}`
        );
        this.nearbyStations = response.data.results.map((place) => ({
          name: place.name,
          distance: 0, // Distance here is approximate
        }));
      } catch (error) {
        console.error("Error fetching nearby railway stations:", error);
      }
    },
    changeCityToGetFocusIntoSelectedCity() {
      this.locations = [];
      this.circles = [];
      if (this.city) {
        // Update city name in the first location's cities array
        // if (
        //   this.locations.length > 0 &&
        //   this.locations[0].cities &&
        //   this.locations[0].cities.length > 0
        // ) {
        //   this.locations[0].cities[0] = this.city;
        // }

        // Fetch the city coordinates using Geocoding API
        axios
          .get(
            `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
              this.city
            )}&key=${Globals.GOOGLE_MAP_API_KEY}`
          )
          .then((response) => {
            if (response.data.results.length > 0) {
              const location = response.data.results[0].geometry.location;
              this.mapCenter = {
                lat: location.lat,
                lng: location.lng,
              };
              this.mapZoom = 16; // Adjust the zoom level as necessary
            } else {
              console.warn("No results found for the city:", this.city);
            }
          })
          .catch((error) => {
            console.error("Error fetching city coordinates:", error);
          });
      }
    },
  },
};
</script>

<style>
</style>