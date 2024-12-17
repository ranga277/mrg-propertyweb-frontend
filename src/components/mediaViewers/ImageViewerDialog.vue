<template>
  <v-dialog
    v-model="dialog"
    max-width="900"
    height="100vh"
    persistent
    class="ma-0"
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
        style="display: flex; justify-content: space-between; flex: 0"
        class="ma-0"
      >
        <v-card-title style="font-weight: bold">{{ title }}</v-card-title>
        <v-spacer></v-spacer>
        <v-icon style="color: #0b2f74" @click="closeDialog">mdi-close</v-icon>
      </v-row>
      <div
        class="ma-0 main-v-card-border-color-class"
        style="flex: 1 0 auto; height: 100px;background-color: #00000066; overflow-y: auto;"
      >
        <v-img
          width="100%"
          height="100%"
          lazy-src="@/assets/placeholder.png"
          :src="
            viewItem.documentUrlOriginal ? viewItem.documentUrlOriginal : ''
          "
        ></v-img>
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  data() {
    return {
      dialog: false,
      srcUrl: "",
    };
  },
  watch: {
    showDialog: function (val) {
      if (val) {
        this.openDialog();
      }
    },
  },
  components: {},
  emits: ["close-dialog"],
  props: {
    showDialog: Boolean,
    title: String,
    subTitle: String,
    viewItem: Object,
  },
  methods: {
    openDialog() {
      this.dialog = true;
    },
    closeDialog() {
      this.$emit("close-dialog");
      this.dialog = false;
      this.srcUrl = "";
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