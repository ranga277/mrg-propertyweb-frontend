<template>
    <v-navigation-drawer v-model="drawer" temporary location="right" style="border-radius: 12px 0 12px 0;" width="450">
    <v-list-item>
      <div style="display: flex;align-items: center;">
        <v-icon>mdi-close</v-icon>
        <div style="font-weight: bold; margin-left: 5px">
          Change State
        </div>
      </div>
    </v-list-item>
    <v-divider></v-divider>
    <div class="pa-4">
    <div style="
    margin-left: 5px">
          Current State:
        </div>
                    
                    <div
                      style="font-size: 15px; border-radius: 20px; width: 140px"
                      class="pa-2 ready-to-sell-status-preview"
                    >
                      <v-icon>mdi-circle-small</v-icon>
                      Registered
                    </div>
        <div style="
    margin-left: 5px">
          Change State to:
        </div>
    </div>
  </v-navigation-drawer>
</template>

<script>
export default {
    data() {
        return {
            drawer:false,
        }
        
    },
    props: {
    showStateChangeDrawer: Boolean,
  },
  watch: {
    showStateChangeDrawer: function (val) {
      if (val) {
        this.drawer = true;
      }
    },
  },

}
</script>