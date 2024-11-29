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
        style="flex: 1 0 auto; height: 100px"
      >
        <PDF
          src="https://s28.q4cdn.com/392171258/files/doc_downloads/test.pdf"
        />
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
import PDF from "pdf-vue3";

export default {
  data() {
    return {
      dialog: false,
    };
  },
  watch: {
    showDialog: function (val) {
      if (val) {
        this.openDialog();
      }
    },
  },
  components: {
    PDF,
  },
  emits: ["close-dialog"],
  props: {
    showDialog: Boolean,
    title: String,
    subTitle: String,
  },
  methods: {
    openDialog() {
      this.dialog = true;
    },
    closeDialog() {
      this.$emit("close-dialog");
      this.dialog = false;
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