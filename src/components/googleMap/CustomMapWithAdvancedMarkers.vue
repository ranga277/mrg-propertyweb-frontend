<template>
  <!-- <div> -->
  <!-- <label for="country">Select Country:</label>
    <select v-model="selectedCountry" @change="focusMapOnCountry">
      <option v-for="(country, code) in countries" :key="code" :value="code">
        {{ country.name }}
      </option>
    </select> -->
  <v-tabs v-model="selectedTab" :color="primaryColor" fixed-tabs @update:modelValue="tabChanged">
    <v-tab>By Coordinates</v-tab>
    <v-tab disabled>By Link</v-tab>
    <v-tab>By Current Location</v-tab>
    <v-tab>By Manually</v-tab>
  </v-tabs>
  <div class="mt-2" v-if="selectedTab == 0">
    Enter coordinates where you want to select the pin location on the map
  </div>
  <div class="my-2" v-if="selectedTab == 0">
    <v-text-field hide-details density="compact" variant="outlined" v-model="coordinateInput"
      placeholder="Enter latitude, longitude" append-inner-icon="mdi-magnify"
      @click:append-inner="addPinFromCoordinates" @keydown.enter="addPinFromCoordinates"></v-text-field>
  </div>
  <div class="mt-2" v-if="selectedTab == 1">
    Enter link where you want to select the pin location on the map
  </div>
  <div class="my-2" v-if="selectedTab == 1">
    <v-text-field hide-details density="compact" variant="outlined" v-model="sharedLocationLink"
      placeholder="Paste shared location link here"></v-text-field>
    <v-btn @click="addPinFromLink">Add Pin</v-btn>
  </div>

  <div class="mt-2" v-if="selectedTab == 3">
    Enter the city where you will select the pin location on the map
  </div>
  <div class="my-2" v-if="selectedTab == 3">
    <v-text-field hide-details density="compact" variant="outlined" v-model="city" placeholder="Enter city"
      append-inner-icon="mdi-magnify" @click:append-inner="changeCityToGetFocusIntoSelectedCity"
      @keydown.enter="changeCityToGetFocusIntoSelectedCity"></v-text-field>
  </div>
  <div v-if="isRadiusInputAvailable">Radius (Km)</div>
  <div class="my-2" v-if="isRadiusInputAvailable">
    <v-text-field hide-details density="compact" variant="outlined" type="number" v-model.number="radius" id="radius"
      placeholder="Enter radius in km" @update:modelValue="changeRadius" min="0"></v-text-field>
  </div>

  <div style="display: flex; justify-content: space-between; align-items: center">
    <div class="mb-2">{{ locationSelectTopic }}</div>
    <v-btn color="success" @click="addCurrentLocationPin" class="my-4" v-if="selectedTab == 2">
      Set Current Location
    </v-btn>
  </div>

  <GoogleMap :api-key="Globals.GOOGLE_MAP_API_KEY" :map-id="Globals.GOOGLE_MAP_ID"
    style="width: 100%; flex: 1 0 auto; border: 1px solid grey" :center="mapCenter" :zoom="mapZoom" @click="addPin">
    <MarkerCluster>
      <AdvancedMarker v-for="(location, i) in locations" :key="i" :options="{ position: location }"
        :pin-options="pinOptions" @dragend.stop="onPinDragEnd(i, $event)" @click="removePin(i)" />
      <Circle v-for="(circle, i) in circles" :key="i + refreshKey" :options="circle" />
    </MarkerCluster>
  </GoogleMap>
  <div class="mt-2" style="font-weight: bold">
    <li>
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
    </li>
    <li style="color: #95530e">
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
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";

export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      selectedTab: 0,
      Globals,
      selectedCountry: "LK",
      mapZoom: 8,
      radius: 2, // default radius in kilometers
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
      sharedLocationLink: "",
      coordinateInput: "",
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
    tabChanged() {
      var allocatedAreas = [];
      if (Object.keys(this.selectedLocationObj).length > 0)
        allocatedAreas.push(this.selectedLocationObj);
      else allocatedAreas = [];
      this.initiateLocations(allocatedAreas);
    },
    addPinFromCoordinates() {
      if (this.coordinateInput) {
        // Split the input string by comma to extract latitude and longitude
        const coordinates = this.coordinateInput.split(",");

        if (coordinates.length === 2) {
          const lat = parseFloat(coordinates[0].trim());
          const lng = parseFloat(coordinates[1].trim());

          if (!isNaN(lat) && !isNaN(lng)) {
            // Add the pin to the map
            this.addNewLocation(lat, lng);
            this.mapCenter = { lat, lng }; // Center the map on the new location
            this.mapZoom = 16; // Adjust the zoom level for closer view
          } else {
            alert(
              "Invalid coordinates. Please enter valid latitude and longitude."
            );
          }
        } else {
          alert(
            "Invalid input. Please enter coordinates in the format 'lat, lng'."
          );
        }
      }
    },
    async getLatLngFromPlaceId(placeId) {
      const url = `https://maps.googleapis.com/maps/api/place/details/json?placeid=${placeId}&key=${Globals.GOOGLE_MAP_API_KEY}`;

      try {
        // const response = await axios.get(url);
        const response = await axios.get(url, {
          headers: {
            Authorization: undefined,
          },
        });

        const lat = response.data.result.geometry.location.lat;
        const lng = response.data.result.geometry.location.lng;
        console.log(`Latitude: ${lat}, Longitude: ${lng}`);
        this.locations.push({ lat, lng });
        this.mapCenter = { lat, lng };
        this.mapZoom = 16;
      } catch (error) {
        console.error("Error fetching place details:", error);
      }
    },
    async addPinFromLink() {
      if (!this.sharedLocationLink) {
        alert("Please enter a valid Google Maps location link.");
        return;
      }

      try {
        const url = this.sharedLocationLink;
        const regex = /@([-+]?\d{1,2}\.\d+),([-+]?\d{1,3}\.\d+)/;
        const match = url.match(regex);
        console.log("match: ", match);
        if (match) {
          var obj = {
            lat: match[1],
            lng: match[2],
          };
          this.coordinateInput = "";
          const [, latStr, lngStr] = match;
          const lat = parseFloat(latStr);
          const lng = parseFloat(lngStr);

          this.addNewLocation(lat, lng);
          this.mapCenter = { lat, lng };
          this.mapZoom = 16;
          // console.log({ lat, lng });
          console.log(obj);
        } else {
          console.error("Coordinates not found in the URL");
        }
      } catch (error) {
        console.error("Error processing the location link:", error);
      }
    },
    addCurrentLocationPin() {
      this.coordinateInput = "";
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude: lat, longitude: lng } = position.coords;
            this.coordinateInput = "";
            this.addNewLocation(lat, lng);
            this.mapCenter = { lat, lng }; // Center the map on the current location
            this.mapZoom = 16; // Adjust the zoom level for a closer view
          },
          (error) => {
            console.error("Error fetching current location:", error);
            alert(
              "Unable to fetch current location. Please enable location services."
            );
          }
        );
      } else {
        alert("Geolocation is not supported by this browser.");
      }
    },
    async addNewLocation(lat, lng) {
      this.sharedLocationLink = "";
      // this.radius = 0;
      this.locations = [];
      this.circles = [];

      const radius = this.radius;
      const cities = [];
      var locationDetails = await this.setDetails(lat, lng);
      const province = locationDetails.province;
      const district = locationDetails.district;
      const dsDivision = locationDetails.dsDivision;
      const localAuthority = locationDetails.localAuthority;
      cities.push(locationDetails.city);
      if (this.locationPinsLimit) {
        if (this.locations.length < this.locationPinsLimit) {
          if (this.isRadiusInputAvailable)
            this.locations.push({
              lat,
              lng,
              radius,
              cities,
              province,
              district,
              dsDivision,
              localAuthority
            });
          else
            this.locations.push({
              lat,
              lng,
              cities,
              province,
              district,
              dsDivision,
              localAuthority
            });
          this.setCircles({ lat, lng }, this.radius);
        }
      } else {
        if (this.isRadiusInputAvailable)
          this.locations.push({
            lat,
            lng,
            radius,
            cities,
            province,
            district,
            dsDivision,
            localAuthority
          });
        else
          this.locations.push({
            lat,
            lng,
            cities,
            province,
            district,
            dsDivision,
            localAuthority
          });
        this.setCircles({ lat, lng }, this.radius);
      }
      this.refreshKey = Math.random();
    },
    resetLocationsTriggered(items) {
      this.initiateLocations(items);
    },
    initiateLocations(items) {
      this.radius = 0;
      if (this.isRadiusInputAvailable) this.radius = 2;
      this.coordinateInput = "";
      this.sharedLocationLink = "";
      this.city = "";
      this.circles = [];
      this.locations = items;
      console.log("location", this.locations);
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
    extractLocality(results) {
      for (const result of results) {
        for (const component of result.address_components) {
          if (component.types.includes("locality")) {
            return component;
          }
        }
      }
      return null; // Handle fallback here if necessary
    },
    extractLocalAuthorityArea(results) {
      for (const result of results) {
        for (const component of result.address_components) {
          if (component.types.includes("sublocality")) {
            return component;
          }
        }
      }
      return null; // Handle fallback here if necessary
    },
    extractProvince(results) {
      for (const result of results) {
        for (const component of result.address_components) {
          if (component.types.includes("administrative_area_level_1")) {
            return component;
          }
        }
      }
      return null; // Handle fallback here if necessary
    },
    async setDetails(lat, lng) {
      try {
       

        //  const response = await axios.get(
        //   `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${Globals.GOOGLE_MAP_API_KEY}`
        // );

        const response = await axios.get(
          `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${Globals.GOOGLE_MAP_API_KEY}`,
          {
            headers: {
              Authorization: undefined,
            },
          }
        );

        console.log("get map response ", response);

        if (response.data.results.length > 0) {
          const addressComponents = response.data.results[0].address_components;
          const exactResult = response.data.results.find((result) =>
            result.address_components.some((component) =>
              component.types.includes("administrative_area_level_3")
            )
          );

          const countryResult = response.data.results.find((result) =>
            result.address_components.some((component) =>
              component.types.includes("country")
            )
          );

          var country = "";

          if (countryResult) {
            const countryComponent = countryResult.address_components.find(
              (component) => component.types.includes("country")
            );
            country = countryComponent
              ? countryComponent.long_name
              : "Country not found";
          }

          var province = "";
          const provinceComponent = this.extractProvince(response.data.results);
          province = provinceComponent
            ? provinceComponent.long_name
            : "Province not found";

          // Extract District
          const districtComponent = addressComponents.find((component) =>
            component.types.includes("administrative_area_level_2")
          );
          const district = districtComponent
            ? districtComponent.long_name
            : "District not found";

          // Extract GN Division
          var dsDivision = "";
          if (exactResult) {
            const addressComponentsNew = exactResult.address_components;
            const gnDivisionComponent = addressComponentsNew.find((component) =>
              component.types.includes("administrative_area_level_3")
            );
            dsDivision = gnDivisionComponent
              ? gnDivisionComponent.long_name
              : "GN Division not found";
          }

          // Extract City

          var city = "";
          const cityComponent = this.extractLocality(response.data.results);
          city = cityComponent ? cityComponent.long_name : "City not found";

          // Extract Local Authority Area
          var localAuthority = "";
          if (exactResult) {
            const localAuthorityComponent = this.extractLocalAuthorityArea(response.data.results);
            console.log("LCA",localAuthorityComponent,city);
            // if (localAuthorityComponent) {
            //   localAuthority = city;
            // } else {
              localAuthority = dsDivision !== "GN Division not found"
              ? dsDivision
              : "Local authority area not found";
            // }
            
          }

          // Output the results
          console.log("Province:", province);
          console.log("District:", district);
          console.log("GN Division:", dsDivision);
          console.log("Local Authority:", localAuthority);
          console.log("City:", city);
          console.log("Country:", country);

          // Store them in Vue data or use as needed
          return {
            province: province,
            district: district,
            dsDivision: dsDivision,
            localAuthority: localAuthority,
            city: city,
            country: country,
          };
        } else {
          console.warn("No results found for the given coordinates.");
        }
      } catch (error) {
        console.error("Error during reverse geocoding:", error);
      }
    },
    async addPin(event) {
      try {
        const lat = event.latLng.lat();
        const lng = event.latLng.lng();
        const radius = this.radius;

        const locationDetails = await this.setDetails(lat, lng);
        const province = locationDetails.province;
        const district = locationDetails.district;
        const dsDivision = locationDetails.dsDivision;
        const localAuthority = locationDetails.localAuthority;
        const cities = [];
        cities.push(locationDetails.city);

        // Build location object with mandatory fields
        const locationObj = {
          lat,
          lng,
          cities,
          province,
          district,
          dsDivision,
          localAuthority
        };

        // Add radius if applicable
        if (this.isRadiusInputAvailable) {
          locationObj.radius = radius;
        }

        // Add city only if this.city exists
        if (this.city) {
          locationObj.name = this.city;
        }

        // Check locationPinsLimit
        if (
          this.locationPinsLimit &&
          this.locations.length >= this.locationPinsLimit
        ) {
          return; // limit reached, do not add more
        }

        // Push to locations
        this.locations.push(locationObj);

        // Draw circle on the map
        this.setCircles({ lat, lng }, radius);
      } catch (error) {
        console.error("Error occurred while processing location:", error);

        EventBus.emit("showToast", {
          type: "error",
          message: error,
          toastId: "00003",
        });
        // Optionally, show user feedback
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
          `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${radiusInMeters}&type=locality&key=${Globals.GOOGLE_MAP_API_KEY}`,
          {
            headers: {
              Authorization: undefined
            }
          }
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
              Authorization: undefined,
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

          , {
            headers: {
              Authorization: undefined
            }
          }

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

          , {
            headers: {
              Authorization: undefined
            }
          });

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
            )}&key=${Globals.GOOGLE_MAP_API_KEY}`,
            {
              headers: {
                Authorization: undefined
              }
            }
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

<style></style>
