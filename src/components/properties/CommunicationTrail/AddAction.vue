<template>
  <div>
    <div v-if="newEntryUserType === 'Buyer'">
      <!-- Date and Contact Info -->

      <div class="pa-2 rounded-lg ma-1" style="border: gainsboro solid 1px">
        <!-- Tags -->
        <div class="d-flex flex-wrap mt-4">
          <v-chip
            v-for="action of buyerActions"
            :key="action.action"
            :color="action.color + ' lighten-3 ma-1'"
            prepend-icon="mdi-plus"
            @click="addBuyerItem(action.action, action.color)"
            :disabled="isBuyerItemSelected"
            v-show="EntryAction != 'UPDATE'"
            >{{ action.action }}</v-chip
          >
        </div>

        <!-- Inputs Section -->

        <div v-if="isBuyerItemSelected" class="d-flex align-center mb-3">
          <!-- <v-chip :color="buyerItem.color" text-color="white" small class="mr-2">
                        {{ buyerItem.type }}
                    </v-chip> -->
          <v-chip :color="action.color" text-color="white" small class="mr-2">
            {{ action.type }}
          </v-chip>

          <input
            v-if="actionTime"
            type="datetime-local"
            name="datetime"
            v-model="actionTime"
            class="mr-3"
            @input="sendActionTime"
          />
          <v-icon
            v-else
            class="mr-3"
            @click="
              showDateTimeInput = true;
              setCurrentTime();
            "
          >
            mdi-calendar
          </v-icon>
          <v-text-field
            label="comment"
            variant="solo"
            class="ma-2"
            v-model="comment"
            @input="sendComment"
          >
          </v-text-field>

          <v-icon
            class="ml-2"
            @click="removeBuyerItem()"
            v-show="EntryAction != 'UPDATE'"
          >
            mdi-close</v-icon
          >
        </div>
      </div>
    </div>

    <div v-if="newEntryUserType == 'Seller'">
      <!-- Date and Contact Info -->

      <div class="pa-2 rounded-lg ma-1" style="border: gainsboro solid 1px">
        <!-- Tags -->

        <div class="d-flex flex-wrap mt-4">
          <v-chip
            v-for="action of sellerActions"
            :key="action.action"
            :color="action.color + ' lighten-3 ma-1'"
            prepend-icon="mdi-plus"
            @click="addSellerItem(action.action, action.color)"
            :disabled="isSellerItemSelected"
            >{{ action.action }}</v-chip
          >
        </div>

        <!-- Inputs Section -->

        <div v-if="isSellerItemSelected" class="d-flex align-center mb-3">
          <!-- <v-chip :color="sellerItem.color" text-color="white" small class="mr-3">
                        {{ sellerItem.type }}
                    </v-chip> -->
          <v-chip :color="action.color" text-color="white" small class="mr-2">
            {{ action.type }}
          </v-chip>

          <input
            v-if="actionTime"
            type="datetime-local"
            name="datetime"
            v-model="actionTime"
            class="mr-3"
            @input="sendActionTime"
          />
          <v-icon
            v-else
            class="mr-3"
            @click="
              showDateTimeInput = true;
              setCurrentTime();
            "
          >
            mdi-calendar
          </v-icon>

          <v-text-field
            label="comment"
            variant="solo"
            class="ma-2"
            v-model="comment"
            @input="sendComment"
          ></v-text-field>

          <v-icon class="ml-2" @click="removeSellerItem(index)">
            mdi-close</v-icon
          >
        </div>
      </div>
    </div>

    <div v-if="newEntryUserType == 'Self'">
      <!-- Date and Contact Info -->

      <div class="pa-2 rounded-lg ma-1" style="border: gainsboro solid 1px">
        <!-- Tags -->

        <div class="d-flex flex-wrap mt-4">
          <v-chip
            v-for="action in selfActions[getUser.roles[0]]"
            :key="action.action"
            :color="action.color + ' lighten-3 ma-1'"
            prepend-icon="mdi-plus"
            @click="addSelfItem(action.action, action.color)"
            :disabled="isSelfItemSelected"
            >{{ action.action }}</v-chip
          >
        </div>

        <!-- Inputs Section -->

        <div v-if="isSelfItemSelected" class="d-flex align-center mb-3">
          <!-- <v-chip :color="selfItem.color" text-color="white" small class="mr-2">
                        {{ selfItem.type }}
                    </v-chip> -->
          <v-chip :color="action.color" text-color="white" small class="mr-2">
            {{ action.type }}
          </v-chip>

          <input
            v-if="actionTime"
            type="datetime-local"
            name="datetime"
            v-model="actionTime"
            class="mr-3"
            @input="sendActionTime"
          />
          <v-icon
            v-else
            class="mr-3"
            @click="
              showDateTimeInput = true;
              setCurrentTime();
            "
          >
            mdi-calendar
          </v-icon>
          <v-text-field
            label="comment"
            variant="solo"
            class="ma-2"
            v-model="comment"
            @input="sendComment"
          ></v-text-field>

          <v-icon class="ml-2" @click="removeSelfItem()"> mdi-close</v-icon>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import EventBus from "@/commons/EventBus";
import { CommunicationTrailStateEnums } from "@/commons/enums";
import { mapGetters } from "vuex";
import { DateTime } from "luxon";

export default {
  props: [
    "newEntryUserType",
    "resetKey",
    "selectedCommunicationTrailEntry",
    "EntryAction",
  ],
  data() {
    // const currentTime = new Date().toISOString().slice(0, 16);
    return {
      CommunicationTrailStateEnums,
      attachment: null,
      action: null,
      actionType: "Seller",
      comment: "",

      buyerActions: [
        { action: "Called", color: "pink" },
        { action: "Link Shared", color: "pink" },
        { action: "Visit", color: "blue" },
        { action: "No interest", color: "pink" },
        { action: "Offer", color: "purple" },
        { action: "Agreed to buy", color: "green" },
        { action: "Declined", color: "orange" },
        { action: "Complained", color: "red" },
      ],
      sellerActions: [
        { action: "Called", color: "pink" },
        { action: "Offer decline", color: "orange" },
        { action: "Close", color: "orange" },
        { action: "Visit", color: "blue" },
        { action: "Non Exclusive Agreed", color: "orange" },
        { action: "Exclusive Agreed", color: "orange" },
        { action: "Terms shared", color: "orange" },
        { action: "Document shared", color: "yellow-darken-2" },
      ],
      selfActions: {
        FRANCHISEE: [
          { action: "Inspection", color: "blue" },
          { action: "Call Seller", color: "blue" },
          { action: "Documents Collected", color: "green" },
          { action: "Promo", color: "pink" },
          { action: "Call Buyer", color: "blue" },
          { action: "Documents Requested", color: "orange" },
          { action: "Information Requested", color: "orange" },
          { action: "Terms shared", color: "orange" },
        ],
        MANAGER: [
          { action: "Call Franchisee", color: "blue" },
          { action: "Call Seller", color: "blue" },
          { action: "Call Buyer", color: "blue" },
          { action: "Documents Collected", color: "orange" },
          { action: "Call TC", color: "orange" },
        ],
        CEO: [
          { action: "Call Franchisee", color: "blue" },
          { action: "Call Seller", color: "blue" },
          { action: "Call Buyer", color: "blue" },
          { action: "Documents Collected", color: "orange" },
          { action: "Call TC", color: "orange" },
        ],
        SUPER_ADMIN: [],
        STAFF_GENERAL: [],
        TC: [
          { action: "Call Seller", color: "blue" },
          { action: "Call Buyer", color: "blue" },
          { action: "Call Attorney", color: "orange" },
          { action: "Documents Collected", color: "orange" },
          { action: "Transaction Completed", color: "orange" },
          { action: "Call Manager", color: "orange" },
        ],
        BDE: [],
        DATA_ENTRY: [],
      },

      isBuyerItemSelected: false,
      isSellerItemSelected: false,
      isSelfItemSelected: false,

      // currentTime: new Date().toISOString().slice(0, 16),
      // currentTime,
      actionTime: null,
      showDateTimeInput: false,
    };
  },
  computed: {
    ...mapGetters(["getUser"]),
  },

  watch: {
    actionTime(val) {
      console.log(">>>>", val);
    },
    newEntryUserType() {
      this.action = null;
      this.isBuyerItemSelected = false;
      this.isSellerItemSelected = false;
      this.isSelfItemSelected = false;
      this.comment = "";
      this.actionTime = null;
    },
    resetKey() {
      this.action = null;
      this.isBuyerItemSelected = false;
      this.isSellerItemSelected = false;
      this.isSelfItemSelected = false;
      this.actionType = "Seller";
      this.comment = "";
      this.actionTime = null;
    },
  },
  mounted() {
    this.updateAttributes();
  },

  methods: {
    setCurrentTime() {
      // If actionTime is empty, set it to current time
      if (!this.actionTime) {
        // Get current time in Asia/Colombo timezone
        const now = DateTime.now().setZone("Asia/Colombo");
        // Format as 'YYYY-MM-DDTHH:mm' for datetime-local input
        this.actionTime = now.toFormat("yyyy-MM-dd'T'HH:mm");
      }
    },
    addBuyerItem(type, color) {
      // this.buyerItem = { type, color };
      this.isBuyerItemSelected = true;
      this.action = { type, color };

      EventBus.emit("actionEvent", this.action);
    },
    removeBuyerItem() {
      // this.buyerItem = null;
      this.isBuyerItemSelected = false;
      this.action = null;
      this.comment = "";
      this.actionTime = null;
      EventBus.emit("actionEvent", this.action);
    },
    addSellerItem(type, color) {
      // this.sellerItem = { type, color };
      this.isSellerItemSelected = true;
      this.action = { type, color };
      EventBus.emit("actionEvent", this.action);
    },
    removeSellerItem() {
      // this.sellerItem = null;
      this.isSellerItemSelected = false;
      this.action = null;
      this.comment = "";
      this.actionTime = null;
      EventBus.emit("actionEvent", this.action);
    },
    addSelfItem(type, color) {
      // this.selfItem = { type, color };
      this.isSelfItemSelected = true;
      this.action = { type, color };
      this.comment = "";
      EventBus.emit("actionEvent", this.action);
    },
    removeSelfItem() {
      // this.selfItem = null;
      this.isSelfItemSelected = false;
      this.action = null;
      this.comment = "";
      this.actionTime = null;
      EventBus.emit("actionEvent", this.action);
    },
    sendComment() {
      EventBus.emit("commentSubmitted", this.comment);
    },
    sendActionTime() {
      EventBus.emit("actionTimeSubmitted", this.actionTime);
    },
    clearDocuments() {
      this.attachment = null;
      this.action = "Seller";
      this.comment = "";
      this.actionTime = null;
    },
    buyerUpdate() {
      this.isBuyerItemSelected = true;
      for (let i = 0; i < this.buyerActions.length; i++) {
        let a = this.selectedCommunicationTrailEntry.action;
        if (this.buyerActions[i].action == a) {
          this.action = { type: a, color: this.buyerActions[i].color };
          EventBus.emit("actionEvent", this.action);
          break;
        }
      }
    },
    sellerUpdate() {
      this.isSellerItemSelected = true;
      for (let i = 0; i < this.sellerActions.length; i++) {
        let a = this.selectedCommunicationTrailEntry.action;
        if (this.sellerActions[i].action == a) {
          this.action = { type: a, color: this.sellerActions[i].color };
          EventBus.emit("actionEvent", this.action);
          break;
        }
      }
    },
    selfUpdate_() {
      this.isSelfItemSelected = true;
      for (let i = 0; i < this.selfActions.length; i++) {
        let a = this.selectedCommunicationTrailEntry.action;
        if (this.selfActions[i].action == a) {
          this.action = { type: a, color: this.selfActions[i].color };
          EventBus.emit("actionEvent", this.action);
          break;
        }
      }
    },
    selfUpdate() {
      this.isSelfItemSelected = true;

      // Get the role-specific actions
      const roleActions = this.selfActions[this.getUser.roles[0]] || [];

      // Iterate through the actions for the current role
      for (let i = 0; i < roleActions.length; i++) {
        const currentAction = roleActions[i].action;
        const selectedAction = this.selectedCommunicationTrailEntry.action;

        if (currentAction === selectedAction) {
          this.action = { type: currentAction, color: roleActions[i].color };
          EventBus.emit("actionEvent", this.action);
          break;
        }
      }
    },

    updateAttributes() {
      console.log(">>>>>>>>>>>>>>", this.selectedCommunicationTrailEntry);

      if (this.EntryAction === "UPDATE") {
        switch (this.selectedCommunicationTrailEntry.type) {
          case CommunicationTrailStateEnums.SELLER:
            this.sellerUpdate();
            break;
          case CommunicationTrailStateEnums.BUYER:
            this.buyerUpdate();
            break;
          case CommunicationTrailStateEnums.SELF:
            this.selfUpdate();
            break;

          default:
            this.isBuyerItemSelected = false;
            this.isSellerItemSelected = false;
            this.isSelfItemSelected = false;
            break;
        }

        this.comment = this.selectedCommunicationTrailEntry.comment;
        //This should be converted according to the specific time zone
        this.actionTime = DateTime.fromSeconds(
          this.selectedCommunicationTrailEntry.actionAt
        )
          .setZone("Asia/Colombo")
          .toISO({ suppressMilliseconds: true, includeOffset: false })
          .slice(0, 16);
      }
    },
  },
};
</script>
<style scoped>
/* Adjust the calendar icon size */
input[type="datetime-local"]::-webkit-calendar-picker-indicator {
  width: 24px; /* Set desired width */
  height: 24px; /* Set desired height */
}
</style>