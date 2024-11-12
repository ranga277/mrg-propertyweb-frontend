<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper content-section">
      <v-col cols="12" class="colContainerWrapper">
        <v-container class="fill-height">
          <v-row align="center" justify="center">
            <v-col class="text-center">
              <v-icon size="50" color="red">mdi-alert-circle-outline</v-icon>
              <h1>404 - Page Not Found</h1>
              <p>The page you are looking for doesn't exist.</p>
              <v-btn class="mt-4" :color="primaryBtnColor" @click="goHome" style="color: white"
                >Go Home</v-btn
              >
            </v-col>
          </v-row>
        </v-container>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import EventBus from "@/commons/EventBus";
export default {
  data() {
    return {
      primaryBtnColor: ColorVariables.mainTxtColor,
    }
  },
  methods: {
    goHome() {
      EventBus.emit("redirect-to-dashbaord-by-default");
    },
  },
};
</script>

<style>
</style>