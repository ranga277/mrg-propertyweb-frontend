<template>
  <div>
    <label for="country">Select Country:</label>
    <select v-model="selectedCountry" @change="focusMapOnCountry">
      <option v-for="(country, code) in countries" :key="code" :value="code">
        {{ country.name }}
      </option>
    </select>
    <label for="radius">Radius (km):</label>
    <input
      type="number"
      v-model="radius"
      id="radius"
      placeholder="Enter radius in km"
    />
    <GMapMap
      :center="mapCenter"
      :zoom="mapZoom"
      style="width: 100%; height: 500px"
      @click="addPin"
    >
      <GMapMarker
        v-for="(location, index) in locations"
        :key="index"
        :position="location.position"
        :clickable="true"
        :draggable="false"
        @click="removePin(index)"
        @dblclick="getNearestCity(location.position)"
      />
      <!-- @dblclick="getNearbyCities(location.position)" -->
    </GMapMap>

    <!-- <div v-if="nearbyCities.length">
      <h3>Nearby Cities</h3>
      <ul>
        <li v-for="(city, index) in nearbyCities" :key="index">
          {{ city.name }} ({{ city.distance }} km)
        </li>
      </ul>
    </div> -->
    <div v-if="nearestCity">
      <h3>Nearest City</h3>
      <p>{{ nearestCity.name }} - {{ nearestCity.distance }} km away</p>
    </div>
    {{ locations }}
  </div>
</template>

<script>
import axios from "axios";
import Globals from "@/globals";
export default {
  data() {
    return {
      selectedCountry: "LK",
      mapZoom: 8,
      radius: 5, // default radius in kilometers
      mapCenter: { lat: 7.8731, lng: 80.7718 }, // Center of the map (example: Sri Lanka)
      locations: [
        { position: { lat: 37.7749, lng: -122.4194 } },
        { position: { lat: 37.7849, lng: -122.4094 } },
        { position: { lat: 37.7649, lng: -122.4294 } },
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
      geonamesUsername: "your_geonames_username", // Replace with your Geonames username
    };
  },
  computed: {
    filteredLocations() {
      return this.locations.filter((location) =>
        this.isWithinRadius(location.position, this.mapCenter, this.radius)
      );
    },
  },
  methods: {
    // Haversine formula to calculate the distance between two lat/lng points
    getDistanceBetweenPoints(lat1, lng1, lat2, lng2) {
      const R = 6371; // Radius of the Earth in km
      const dLat = this.deg2rad(lat2 - lat1);
      const dLon = this.deg2rad(lng2 - lng1);
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(this.deg2rad(lat1)) *
          Math.cos(this.deg2rad(lat2)) *
          Math.sin(dLon / 2) *
          Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return R * c; // Distance in km
    },
    deg2rad(deg) {
      return deg * (Math.PI / 180);
    },
    isWithinRadius(point, center, radius) {
      const distance = this.getDistanceBetweenPoints(
        point.lat,
        point.lng,
        center.lat,
        center.lng
      );
      return distance <= radius;
    },
    addPin(event) {
      const lat = event.latLng.lat();
      const lng = event.latLng.lng();
      this.locations.push({
        position: { lat, lng },
      });
    },
    removePin(index) {
      this.locations.splice(index, 1);
    },
    focusMapOnCountry() {
      const country = this.countries[this.selectedCountry];
      if (country) {
        this.mapCenter = { lat: country.lat, lng: country.lng };
        this.mapZoom = country.zoom;
      }
    },
    // async getNearbyCities(position) {
    //   const { lat, lng } = position;
    //   const radiusInKm = this.radius;

    //   try {
    //     const response = await axios.get(
    //       `http://api.geonames.org/findNearbyPlaceNameJSON?lat=${lat}&lng=${lng}&radius=${radiusInKm}&username=${this.geonamesUsername}`
    //     );
    //     this.nearbyCities = response.data.geonames.map((place) => ({
    //       name: place.name,
    //       distance: place.distance, // Distance in km
    //     }));
    //   } catch (error) {
    //     console.error("Error fetching nearby cities:", error);
    //   }
    // },
    async getNearbyCities(position) {
      const { lat, lng } = position;
      const radiusInMeters = this.radius * 1000; // Convert km to meters
              const url =`https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${radiusInMeters}&type=locality&key=${Globals.GOOGLE_MAP_API_KEY}`;


      try {
        // const response = await axios.get(
        //   `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${radiusInMeters}&type=locality&key=${Globals.GOOGLE_MAP_API_KEY}`
        // );
         const response = await cleanAxios.get(url);
        
        this.nearbyCities = response.data.results.map((place) => ({
          name: place.name,
          distance: (place.distance || 0) / 1000, // Distance, if provided, converted to km
        }));
      } catch (error) {
        console.error("Error fetching nearby cities:", error);
      }
    },
    // async getNearestCity(position) {
    //   const { lat, lng } = position;

    //   try {
    //     const response = await axios.get(
    //       `http://api.geonames.org/findNearbyPlaceNameJSON?lat=${lat}&lng=${lng}&username=${this.geonamesUsername}`
    //     );
    //     const nearestPlace = response.data.geonames[0];
    //     if (nearestPlace) {
    //       this.nearestCity = {
    //         name: nearestPlace.name,
    //         distance: parseFloat(nearestPlace.distance).toFixed(2), // Distance in km
    //       };
    //     } else {
    //       this.nearestCity = null;
    //     }
    //   } catch (error) {
    //     console.error("Error fetching nearest city:", error);
    //   }
    // },
    async getNearestCity(position) {
      const { lat, lng } = position;
              const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&rankby=distance&type=locality&key=${Globals.GOOGLE_MAP_API_KEY}`;


      try {
        // const response = await axios.get(
        //   `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&rankby=distance&type=locality&key=${Globals.GOOGLE_MAP_API_KEY}`
        // );
        const response = await cleanAxios.get(url);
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
        const url =  `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&rankby=distance&type=locality&key=${Globals.GOOGLE_MAP_API_KEY}`;


      try {
        // const response = await axios.get(
        //   `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&rankby=distance&type=locality&key=${Globals.GOOGLE_MAP_API_KEY}`
        // );
         const response = await cleanAxios.get(url);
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
      const cleanAxios = axios.create(); // No Authorization by default

        const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&rankby=distance&type=train_station&key=${Globals.GOOGLE_MAP_API_KEY}`;

      try {
        // const response = await axios.get(
        //   `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&rankby=distance&type=train_station&key=${Globals.GOOGLE_MAP_API_KEY}`
        // );
        const response = await cleanAxios.get(url);
        this.nearbyStations = response.data.results.map((place) => ({
          name: place.name,
          distance: 0, // Distance here is approximate
        }));
      } catch (error) {
        console.error("Error fetching nearby railway stations:", error);
      }
    },
  },
};
</script>

<style>
</style>