<template>
  <v-dialog v-model="showMiniDialog" persistent max-width="400">
    <v-card :loading="loading">
      <v-card-title class="d-flex justify-space-between align-center">
        <span>Enter Buyer Info</span>
        <v-btn
          icon
          @click="
            showMiniDialog = false;
            buyerName = null;
            buyerMobile = null;
          "
          size="small"
          class="ml-2"
        >
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-card-title>
      <v-card-text
        style="display: flex; flex-direction: column; gap: 5px; padding: 10px"
      >
        <div style="display: flex; align-items: center; gap: 10px">
          <v-select
            class="custom-error-field"
            :items="salutationList"
            v-model="salutation"
            density="compact"
            variant="outlined"
            bg-color="white"
            hide-details
            style="max-width: max-content"
            :rules="[(value) => !!value || 'Required']"
            required
          ></v-select>
          <v-text-field
            v-model="buyerName"
            label="Name"
            hide-details
            density="compact"
            variant="outlined"
          />
        </div>

        <v-text-field
          v-model="buyerMobile"
          label="Mobile Number"
          hide-details
          density="compact"
          variant="outlined"
          :rules="requiredRule"
          required
          v-on:keypress="isNumberPhoneNumber($event)"
          @paste="preventNonNumericPaste"
        />
      </v-card-text>
      <v-card-actions
        style="display: flex; justify-content: center; align-items: center"
      >
        <v-btn
          elevation="2"
          variant="outlined"
          style="font-weight: bold"
          :disabled="!buyerMobile"
          @click="checkBuyer"
          >Submit</v-btn
        >
      </v-card-actions>
    </v-card>
  </v-dialog>
  <v-dialog v-model="showDialog" height="90%" width="90%">
    <v-card style="flex: 1 0 auto">
      <v-row
        class="rowContainerWrapper"
        style="display: flex; flex: 0; justify-content: flex-end"
      >
        <v-icon class="pr-2 pt-2" @click="closeBuyerDialog"> mdi-close </v-icon>
      </v-row>
      <ModifyBuyerPage
        :isComponent="true"
        :pid="pid"
        :pClass="pClass"
        :pTransactionType="pTransactionType"
        :bSalutation="salutation"
        :bName="buyerName"
        :bMobile="buyerMobile"
      />
    </v-card>
  </v-dialog>
</template>

<script>
import ModifyBuyerPage from "@/components/buyers/ModifyBuyerPage.vue";
import EventBus from "@/commons/EventBus";
import Service from "@/services/api.service";
import { PropertyTypeEnums } from "@/commons/enums";
import ApartmentBuyerRequirementCreateJson from "@/components/defaultJsons/apartmentBuyerRequirementCreateJson.json";
import HouseBuyerRequirementCreateJson from "@/components/defaultJsons/houseBuyerRequirementCreateJson.json";
import LandBuyerRequirementCreateJson from "@/components/defaultJsons/landBuyerRequirementCreateJson.json";
import { mapActions } from "vuex";
import CommonFunctions from "@/commons/CommonFunctions";
export default {
  name: "BuyerDialogWrapper",
  components: {
    ModifyBuyerPage,
  },
  data() {
    return {
      showDialog: false,
      showMiniDialog: false,
      loading: false,
      buyerName: null,
      buyerMobile: null,
      pid: null,
      pClass: null,
      pTransactionType: null,
      requiredRule: [(v) => !!v || "*Required"],
      salutation: "Mr.",
      salutationList: CommonFunctions.getSalutationsList(),
    };
  },
  async mounted() {
    EventBus.on("new-buyer-create-emitted", this.closeBuyerDialog);
  },

  beforeUnmount() {
    EventBus.off("new-buyer-create-emitted", this.closeBuyerDialog);
  },
  methods: {
    ...mapActions(["setProcessing"]),
    async checkBuyer() {
      try {
        const buyers = await this.getBuyersByMobile(this.buyerMobile);

        const exactMatch = buyers.find(
          (buyer) => buyer.mobileNumber === this.buyerMobile
        );

        if (!exactMatch) {
          this.showMiniDialog = false;
          this.showDialog = true;
        } else {
          var reqObj = this.propertyClassChanged(exactMatch.buyerId);
          const reqList = await this.getBuyerRequirementList(
            exactMatch.buyerId
          );
          this.createBuyerRequirement(reqObj, reqList.length);

          // alert("Buyer already exists!");
          // Or emit/handle however you need
        }
      } catch (err) {
        console.error("Error checking buyer:", err);
      }
    },
    getBuyersByMobile(mobileNumber) {
      this.loading = true;

      const options = {
        data: {
          descending: false,
          filterData: [
            {
              property: "mobileNumber",
              value: mobileNumber,
              operator: this.FilteringOperators.CONTAINS,
              group: "search",
            },
          ],
          orderFields: ["fullName asc"],
        },
      };

      return new Promise((resolve, reject) => {
        Service.getBuyersList(
          options,
          (response) => {
            this.loading = false;
            resolve(response.data);
          },
          (error) => {
            this.loading = false;
            reject(error);
          }
        );
      });
    },
    // isNumberPhoneNumber(e) {
    //   const char = String.fromCharCode(e.keyCode);
    //   if (/^[0-9+]$/.test(char)) return true;
    //   e.preventDefault();
    // },
    isNumberPhoneNumber(e) {
      const char = String.fromCharCode(e.keyCode || e.which);
      const currentValue = e.target.value;

      if (char >= "0" && char <= "9") {
        return true; // allow digits
      }

      if (
        char === "+" &&
        currentValue.length === 0 &&
        !currentValue.includes("+")
      ) {
        return true; // allow only one '+' at the beginning
      }

      e.preventDefault(); // block everything else
    },

    preventNonNumericPaste(event) {
      const pastedText = (event.clipboardData || window.clipboardData).getData(
        "text"
      );
      if (!/^\+?\d+$/.test(pastedText)) {
        event.preventDefault(); // Block the paste
      }
    },
    getBuyerRequirementList(buyerId) {
      this.setProcessing(true);

      const options = {
        data: {
          descending: false,
          buyerId: buyerId,
          orderFields: ["createdAt asc"],
        },
      };

      return new Promise((resolve, reject) => {
        Service.getBuyerRequirementList(
          options,
          (response) => {
            this.setProcessing(false);
            resolve(response.data);
          },
          (error) => {
            this.setProcessing(false);
            this.Alert.error(
              error.response
                ? error.response.data.fault.description
                : "Something went wrong!",
              true
            );
            reject(error);
          }
        );
      });
    },
    propertyClassChanged(bid) {
      var requestObj = {};
      if (this.pClass == PropertyTypeEnums.APARTMENT) {
        requestObj = JSON.parse(
          JSON.stringify(ApartmentBuyerRequirementCreateJson)
        );
      } else if (this.pClass == PropertyTypeEnums.HOUSE) {
        requestObj = JSON.parse(
          JSON.stringify(HouseBuyerRequirementCreateJson)
        );
      } else if (this.pClass == PropertyTypeEnums.LAND) {
        requestObj = JSON.parse(JSON.stringify(LandBuyerRequirementCreateJson));
      }
      requestObj.buyerId = bid;
      requestObj.transactionType =
        this.pTransactionType == "SELL" ? "BUY" : "RENT";
      // console.log("PROPERTY_CLASS_SET",requestObj);
      return requestObj;
    },
    createBuyerRequirement(reqObj, number) {
      // console.log("CREATE_BUYER_REQUIREMENT_STARTED");
      this.setProcessing(true);
      reqObj.name = "RQ " + (number + 1);
      const options = {
        data: reqObj,
      };

      Service.createBuyerRequirement(
        options,
        (response) => {
          if (response.data) {
            // console.log("BUYER_REQUIREMENT_CREATED");
            this.shareProperties(response.data.buyerRequirementId);
            this.setProcessing(false);
          }
        },
        (error) => {
          console.log("error", error);
          this.setProcessing(false);
        }
      );
    },
    shareProperties(brId) {
      // console.log("SHARE_PROPERTY_STARTED");
      this.setProcessing(true);
      var properties = [];
      properties.push({ pid: this.pid });
      const options = {
        id: brId,
        data: {
          properties: properties,
        },
      };

      Service.shareBuyerRequirement(
        options,
        (response) => {
          if (response) {
            this.Alert.success("Buyer requirement shared successfully!", false);
            this.closeBuyerDialog();
            this.setProcessing(false);
          }
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.setProcessing(false);
        }
      );
    },
    openBuyerDialog(item) {
      this.pid = item.pid;
      this.pClass = item.propertyClass;
      this.pTransactionType = item.rentOrSell;
      this.showMiniDialog = true;
    },
    closeBuyerDialog() {
      this.showDialog = false;
      this.showMiniDialog = false;
      this.pid = null;
      this.pClass = null;
      this.pTransactionType = null;

      this.buyerName = null;
      this.buyerMobile = null;
    },
  },
};
</script>
