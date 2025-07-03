<template>
    <v-dialog v-model="showDialog" height="90%" width="90%">
      <v-card style="flex: 1 0 auto">
        <v-row
          class="rowContainerWrapper"
          style="display: flex; flex: 0; justify-content: flex-end"
        >
          <v-icon class="pr-2 pt-2" @click="closeBuyerDialog">
            mdi-close
          </v-icon>
        </v-row>
        <ModifyBuyerPage
          :isComponent="true"
          :pid="pid"
          :pClass="pClass"
          :pTransactionType="pTransactionType"
        />
      </v-card>
    </v-dialog>
</template>

<script>
import ModifyBuyerPage from "@/components/buyers/ModifyBuyerPage.vue";
import EventBus from "@/commons/EventBus";

export default {
  name: 'BuyerDialogWrapper',
  components: {
    ModifyBuyerPage
  },
  data() {
    return {
      showDialog: false,
      pid: null,
      pClass: null,
      pTransactionType: null
    }
  },
   async mounted() {
   
    EventBus.on("new-buyer-create-emitted", this.closeBuyerDialog);
  
  },

  beforeUnmount() {
  
    EventBus.off("new-buyer-create-emitted", this.closeBuyerDialog);
  },
  methods: {
    openBuyerDialog(item) {
      this.pid = item.pid;
      this.pClass = item.propertyClass;
      this.pTransactionType = item.rentOrSell;
      this.showDialog = true;
    },
    closeBuyerDialog() {
      this.showDialog = false;
      this.pid = null;
      this.pClass = null;
      this.pTransactionType = null;
    }
  }
}
</script>
