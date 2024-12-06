<template>
  <v-img
    class="my-3 mx-0 main-v-card-border-color-class"
    style="border-radius: 15px"
    :src="item.imageUrl"
    lazy-src="../assets/placeholder.png"
    max-height="100"
    max-width="120"
    min-width="120"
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
        {{ item.imageUrl ? "" : "No Image" }}
      </v-row>
    </template>

    <v-icon
      v-if="item.imageError"
      color="error"
      depressed
      size="30"
      style="
        position: absolute;
        right: 0;
        bottom: 0;
        background-color: #ffffff;
        border-radius: 50%;
      "
      >mdi-alert-circle</v-icon
    >
  </v-img>
</template>

<script>
export default {
  data() {
    return {
      isLoaded: false,
    };
  },
  props: {
    item: Object,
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
</style>