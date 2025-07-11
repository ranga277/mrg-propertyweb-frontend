<template>
  <v-img
    class="my-3 mx-0 main-v-card-border-color-class"
    style=" position: relative; overflow: hidden"
    :src="item.imageUrl"
    lazy-src="../assets/placeholder.png"
    :max-height="maxHeight"
    :max-width="maxWidth"
    :min-width="minwidth"
    cover
    @load="load(item)"
    @error="error(item)"
  >
    <template v-slot:placeholder>
      <v-row class="fill-height ma-0" align="center" justify="center">
        <v-progress-circular
          v-if="!isLoaded && item.imageUrl"
          size="20"
          width="2"
          indeterminate
          color="blue-grey darken-1"
        ></v-progress-circular>
        <span style="text-align: center;">
          {{ item.imageUrl ? "" : "Image" }}
        </span>
      </v-row>
    </template>
    <template v-slot:default>
      <v-icon
        v-if="item.imageError"
        color="error"
        depressed
        size="30"
        style="
          position: absolute;
          right: 5px;
          bottom: 5px;
          background-color: #ffffff;
          border-radius: 50%;
        "
        >mdi-alert-circle</v-icon
      >
      <v-icon
        v-if="item.keyIsAvailable"
        color="white"
        size="20"
        style="
          position: absolute;
          top: 0px;
          right: 0px;
          background-color: red;
          border-radius: 50%;
          padding: 10px;
        "
        >mdi-key</v-icon
      >
      <div class="sold-badge" v-if="item.status == PropertyStatusEnums.SOLD">
        SOLD
      </div>
    </template>
  </v-img>
</template>

<script>
import { PropertyStatusEnums } from "@/commons/enums";

export default {
  data() {
    return {
      PropertyStatusEnums,
      isLoaded: false,
    };
  },
  props: {
    item: Object,
    isSold: Boolean,
    height: {
      type: [String, Number],
      default: "50",
    },
    maxHeight: {
      type: [String, Number],
      default: "50",
    },
    minwidth: {
      type: [String, Number],
      default: "60",
    },
    maxWidth: {
      type: [String, Number],
      default: "60",
    }
  },
  methods: {
    error(item) {
      item.imageError = true;
      this.isLoaded = true;
    },
    load(item) {
      item.imageError = false;
      this.isLoaded = true;
    },
  },
};
</script>

<style>
.sold-badge {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) rotate(-45deg); /* Rotate the badge diagonally */
  background-color: rgba(255, 0, 0, 0.8); /* Red background with transparency */
  color: white;
  font-size: 1.2rem;
  font-weight: bold;
  padding: 0 100px;
  border-radius: 5px;
  text-align: center;
  pointer-events: none; /* Prevent interference with clicks */
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); /* Optional: Add some shadow for depth */
}
</style>