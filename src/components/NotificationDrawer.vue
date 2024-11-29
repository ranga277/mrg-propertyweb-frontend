<template>
    <v-navigation-drawer v-model="drawer" temporary location="right" style="border-radius: 12px 0 12px 0;" width="600">
    <v-list-item>
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <!-- <v-list-item-avatar>
          <img :src="notificationIcon" alt="Avatar" />
        </v-list-item-avatar> -->
        <div style="color: #4caf50; font-weight: bold; margin-left: 5px">
          Notifications
        </div>
      </div>
    </v-list-item>
    <v-divider></v-divider>
  </v-navigation-drawer>
</template>

<script>
export default {
    data() {
        return {
            drawer:false,
            notificationIcon: require("@/assets/img/notificationIcon.svg"),
        }
        
    },
    props: {
    showNotificationDrawer: Boolean,
  },
  watch: {
    showNotificationDrawer: function (val) {
      if (val) {
        this.drawer = true;
      }
    },
  },

}
</script>