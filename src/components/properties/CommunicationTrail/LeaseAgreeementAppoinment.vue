<template>
  <div>
    <v-row no-gutters>
      <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
        <v-container class="ma-0 mb-3">
          <v-expansion-panels expand focusable >
            <v-expansion-panel>
              <v-expansion-panel-title>
                Lease Agreement Appointment
              </v-expansion-panel-title>
              <v-expansion-panel-text>
                <v-row no-gutters>
                  <v-col cols="4" class="pa-1">
                    <v-row no-gutters>
                      <v-col>Appointment Date</v-col>
                      <v-col style="background-color: #eae0d566">
                        : {{ dataObj.transactionDetails.date }}
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col cols="2">
                    <v-row no-gutters>
                      <v-col>Time </v-col>
                      <v-col style="background-color: #eae0d566">
                        : {{ dataObj.transactionDetails.time }}
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col cols="6" class="pa-1">
                    <v-row no-gutters>
                      <v-col>Venue </v-col>
                      <v-col style="background-color: #eae0d566">
                        :
                        <a
                          :href="dataObj.transactionDetails.venue"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {{ dataObj.transactionDetails.venue }}
                        </a>
                      </v-col>
                    </v-row>
                  </v-col>
                </v-row>
              </v-expansion-panel-text>
            </v-expansion-panel>
          </v-expansion-panels>
        </v-container>

        <v-checkbox
          label="Bimsara shared the transaction confirmation email"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.isSharedConfirmationEmail"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-row no-gutters>
          <v-checkbox
            label="Payment Collected"
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.isPaymentCollected"
            class="ma-0 pa-0"
          ></v-checkbox>
          <v-text-field
            class="ma-0 pa-0 pl-2"
            v-model="paymentCollectedAmountFormatted"
            density="compact"
            placeholder=""
            hide-details
            variant="outlined"
            v-on:keypress="
              blockFirstZero(
                $event,
                'PAYMENT_COLLECTED_AMOUNT',
                'paymentCollectedAmount'
              )
            "
            @input="
              onInput(
                $event,
                'PAYMENT_COLLECTED_AMOUNT',
                'paymentCollectedAmount'
              )
            "
          >
          </v-text-field>
          <v-date-input
            v-model="dataObj.paymentCollectedDate"
            label="Select a date"
            prepend-icon=""
            variant="outlined"
            density="compact"
            append-inner-icon="$calendar"
            hide-details
            :hide-actions="true"
            style="border-radius: 5px"
          ></v-date-input>
        </v-row>
        <v-checkbox
          label="Invoices generated"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.isInvoicesGenerated"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-row no-gutters>
          <v-checkbox
            label="Commission Agreement details shared by Bimsara"
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.isCommissionAgreementDetailsShared"
            class="ma-0 pa-0"
          ></v-checkbox>
          <v-btn> Show Future Invoices Details </v-btn>
        </v-row>
        <v-checkbox
          label="Landlord commission payment done"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.isLandlordPaymentDone"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-checkbox
          label="Post transaction follow up completed"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.isPostTransactionFollowupDone"
          class="ma-0 pa-0"
        ></v-checkbox>

        <v-row
          class="rowContainerWrapper pa-3"
          style="
            display: flex;
            align-items: center;
            justify-content: center;
            flex: 0;
          "
        >
          <v-btn @click="actionClicked()">
            {{ this.listId ? "Update Details" : "Save Details" }}
          </v-btn>
        </v-row>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
export default {
  data() {
    return {
      dataObj: {
        transactionDetails: {
          time: null,
          date: null,
          venue: null,
        },
        isSharedConfirmationEmail: false,
        isPaymentCollected: false,
        paymentCollectedAmount: 0,
        paymentCollectedDate: null,
        isInvoicesGenerated: false,
        isCommissionAgreementDetailsShared: false,
        isLandlordPaymentDone: false,
        isPostTransactionFollowupDone: false,
      },
      paymentCollectedAmountFormatted: "",
      listId: null,
    };
  },
  props: {
    pid: String,
    buyerId: String,
    sellerId: String,
    transactionDetailsObj: Object,
  },
  created() {
    this.getDetailLists();
  },
  methods: {
    actionClicked() {
      if (this.listId) {
        this.updateDetails(this.listId);
      } else {
        this.saveDetails();
      }
    },
    getDetailLists() {
      const options = {
        data: {
          pid: this.pid,
          buyerId: this.buyerId,
          sellerId: this.sellerId,
          name: "transactionCoordination",
        },
      };

      Service.getBuyerAppointments(
        options,
        (response) => {
          if (response.data.length > 0) {
            this.listId = response.data[0].id;
            this.dataObj = response.data[0].data;
            this.paymentCollectedAmountFormatted = this.formatProperties(
              this.dataObj.paymentCollectedAmount
            );
            this.dataObj.paymentCollectedDate =
              this.dataObj.paymentCollectedDate != 0
                ? new Date(this.dataObj.paymentCollectedDate * 1000)
                : null;
          } else {
            this.dataObj.transactionDetails = this.transactionDetailsObj;
          }
        },
        (error) => {
          console.log(error);
        }
      );
    },

    saveDetails() {
      const dateEpoch =
        new Date(this.dataObj.paymentCollectedDate).getTime() / 1000;
      this.dataObj.paymentCollectedDate = dateEpoch;
      const options = {
        data: {
          pid: this.pid,
          buyerId: this.buyerId,
          sellerId: this.sellerId,
          name: "transactionCoordination",
          data: this.dataObj,
        },
      };
      console.log(options);

      Service.saveBuyerAppointmentDetails(
        options,
        (response) => {
          console.log(response.data);
          EventBus.emit("showToast", {
            type: "success",
            message: `Saved Changes`,
            toastId: "00001",
          });
          this.getDetailLists();
        },
        (error) => {
          console.log(error);
        }
      );
    },
    updateDetails(id) {
      const dateEpoch =
        new Date(this.dataObj.paymentCollectedDate).getTime() / 1000;
      this.dataObj.paymentCollectedDate = dateEpoch;
      const options = {
        data: {
          id: id,
          pid: this.pid,
          buyerId: this.buyerId,
          sellerId: this.sellerId,
          name: "transactionCoordination",
          data: this.dataObj,
        },
      };

      Service.saveBuyerAppointmentDetails(
        options,
        (response) => {
          console.log(response.data);
          EventBus.emit("showToast", {
            type: "success",
            message: `Updated Changes`,
            toastId: "00001",
          });
          this.getDetailLists();
        },
        (error) => {
          console.log(error);
        }
      );
    },
    onInput(event, transactionType, propertyKey) {
      let input = event.target.value.replace(/[^0-9.]/g, "");
      if (input.length > 1 && input.startsWith("0")) {
        input = input.slice(1);
      }

      let [integer, decimal] = input.split(".");

      if (integer) {
        integer = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      }

      if (decimal) {
        decimal = decimal.substring(0, 2);
      }
      if (transactionType == "PAYMENT_COLLECTED_AMOUNT") {
        this[`${propertyKey}Formatted`] = decimal
          ? `${integer}.${decimal}`
          : integer;
        this.dataObj[propertyKey] = parseFloat(input) || 0;
      }
    },
    blockFirstZero(event, transactionType, propertyKey) {
      if (transactionType == "PAYMENT_COLLECTED_AMOUNT") {
        if (this[`${propertyKey}Formatted`].length === 0 && event.key === "0") {
          event.preventDefault();
        }
      }
    },
    formatProperties(value) {
      if (value == 0) return "";
      else return Math.round(value).toLocaleString("en-US");
    },
  },
};
</script>

<style>
</style>