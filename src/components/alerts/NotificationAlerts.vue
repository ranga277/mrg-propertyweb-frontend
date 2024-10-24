<template>
  <!-- <vSnackbars v-model:object.sync="alertsQueue"></vSnackbars> -->
  <v-snackbar
    v-model="alert.show"
    :timeout="alert.dismiss"
    :color="alert.type"
    location="bottom right"
    app
    width="100"
    :min-height="alert.type == 'success' ? '50px' : '60px'"
  >
    <v-icon dark right class="alert-symbol">{{ alert.icon }}</v-icon>

    <div class="snack-text" style="flex: 1">
      {{ alert.message }}
    </div>
    <v-icon @click="alert.show = false" v-if="alert.showClose"
      >mdi-close</v-icon
    >
  </v-snackbar>
</template>

<script>
// import vSnackbars from "../vSnackbars.vue";
import EventBus from "../../commons/EventBus";

export default {
  name: "NotificationAlerts",
  data: () => ({
    alertsQueue: [],
    alert: {
      show: false,
      message: "",
      dismiss: 2000,
      type: "success",
      showClose: true,
      icon: "",
      items: [
        { title: "Click Me" },
        { title: "Click Me" },
        { title: "Click Me" },
        { title: "Click Me 2" },
      ],
    },
    //
  }),
  components: {
    // vSnackbars,
  },
  mounted() {
    EventBus.on("alert", (ele) => {
      var alert = {
        show: false,
        message: "",
        dismiss: 2000,
        type: "success",
        showClose: true,
        icon: "",
        top: false,
        bottom: false,
        left: false,
        right: false,
      };
      if (ele.type === "success") {
        alert.icon = "mdi-checkbox-marked-circle";
      } else if (ele.type === "info") {
        alert.icon = "mdi-alert-circle-outline";
      } else if (ele.type === "warning") {
        alert.icon = "mdi-alert-circle-outline";
      } else if (ele.type === "error") {
        alert.icon = "mdi-alert-remove-outline";
      }

      alert.show = true;
      alert.message = ele.message;
      alert.type = ele.type;
      alert.showClose = ele.showClose;
      alert.dismiss = ele.dismiss;
      alert.top = ele.top;
      alert.bottom = ele.bottom;
      alert.left = ele.left;
      alert.right = ele.right;

      // this.alertsQueue.push(alert);
      this.alert = alert;
      console.log(this.alert);
    });
  },
};
</script>

<style>
</style>