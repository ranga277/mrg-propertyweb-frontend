<template>
  <div>
    <v-row no-gutters>
      <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
        <v-container class="ma-0 mb-3">
          <v-expansion-panels
            v-model="leaseAgreementAppointment"
            expand
            focusable
          >
            <v-expansion-panel value="leaseAgreementAppointment">
              <v-expansion-panel-title>
                Lease Agreement Appointment
              </v-expansion-panel-title>
              <v-expansion-panel-text>
                <v-col class="pa-1">
                  <v-row no-gutters>
                    <v-col cols="12" md="2"> Date </v-col>
                    <v-col
                      cols="12"
                      md="10"
                      style="background-color: #eae0d566"
                    >
                      :
                      {{
                        dataObj.transactionDetails.date
                          ? dataObj.transactionDetails.date
                          : "---"
                      }}
                    </v-col>
                  </v-row>
                  <v-row no-gutters>
                    <v-col cols="12" md="2"> Start Time </v-col>
                    <v-col
                      cols="12"
                      md="10"
                      style="background-color: #eae0d566"
                    >
                      :
                      {{
                        dataObj.transactionDetails.startTime
                          ? dataObj.transactionDetails.startTime
                          : "---"
                      }}
                    </v-col>
                  </v-row>
                  <v-row no-gutters>
                    <v-col cols="12" md="2"> End Time </v-col>
                    <v-col
                      cols="12"
                      md="10"
                      style="background-color: #eae0d566"
                    >
                      :
                      {{
                        dataObj.transactionDetails.endTime
                          ? dataObj.transactionDetails.endTime
                          : "---"
                      }}
                    </v-col>
                  </v-row>
                  <v-row no-gutters>
                    <v-col cols="12" md="2"> Venue </v-col>
                    <v-col
                      cols="12"
                      md="10"
                      style="background-color: #eae0d566"
                    >
                      :
                      <a
                        :href="dataObj.transactionDetails.venue"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {{
                          dataObj.transactionDetails.venue
                            ? "see location"
                            : "---"
                        }}
                      </a>
                    </v-col>
                  </v-row>
                </v-col>
              </v-expansion-panel-text>
            </v-expansion-panel>
          </v-expansion-panels>
        </v-container>
        <!-- <v-checkbox
          label="Inventory Handed Over to Landlord"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.inventoryHandedOver"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-checkbox
          label="Landlord Received All the Payments as Agreed"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.landlordReceivedPayment"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-checkbox
          label="Invoice Handed Over to Landlord"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.invoicesHandedOver"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-checkbox
          label="Service Fee Required"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.serviceFeeRequired"
          class="ma-0 pa-0"
        ></v-checkbox>

        <v-checkbox
          label="Tenant Obligation Completed"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.tenantObligationCompleted"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-checkbox
          label="Landlord Obligation Completed"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.landlordObligationCompleted"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-checkbox
          label="Invoice Presented"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.invoicePresented"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-row class="ma-0 pa-0">
          <v-checkbox
            label="Payment Collected"
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.paymentCollected"
            class="ma-0 pa-0 mr-4"
          ></v-checkbox>
          <v-select
            :items="['Direct Transfer', 'Cash', 'Cheque', 'Payorder']"
            v-model="dataObj.paymentCollectedMethod"
            density="compact"
            variant="outlined"
            bg-color="white"
            hide-details
            max-width="360"
            placeholder="Select"
            style="width: min-content"
          ></v-select>
        </v-row>
        <v-checkbox
          label="Add comments box"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.addCommentsBoxSelected"
          class="ma-0 pa-0"
        ></v-checkbox> -->

        <!-- <v-checkbox
          label="Notify Landlord by email"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.notifiedLessor"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-checkbox
          label="Notify Tenant by email"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.notifiedLessee"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-checkbox
          label="Notify Notary"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.notifiedNotary"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-checkbox
          label="Power of attorney notified by email /whatsapp"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.notifiedPowerOfAttorny"
          class="ma-0 pa-0"
        ></v-checkbox>
        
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
        ></v-checkbox> -->

        <!-- <v-row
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
        </v-row> -->
      </v-col>
    </v-row>
    <!-- <RichTextEditorPopup
      v-model="showRichTextEditorPopup"
      :documentType="RichTextEditorEnums.DOCUMENT_VIEW"
      :readOnlyEditor="true"
      :items="selectedItem"
    /> -->
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
// import RichTextEditorPopup from "./popups/RichTextEditorPopup.vue";
import {
  // CommonEnums,
  // RichTextEditorEnums,
  UserRoleEnums,
} from "@/commons/enums";
import { mapActions, mapGetters } from "vuex";
import CommonFunctions from "@/commons/CommonFunctions";
export default {
  data() {
    return {
      dataObj: {
        transactionDetails: {
          startTime: null,
          endTime: null,
          date: null,
          venue: null,
          title: null,
          description: null,
          inviteesList: null,
          appointmentType: null,
        },
        inventoryHandedOver: false,
        landlordReceivedPayment: false,
        invoicesHandedOver: false,
        serviceFeeRequired: false,
        tenantObligationCompleted: false,
        landlordObligationCompleted: false,
        invoicePresented: false,
        paymentCollected: false,
        paymentCollectedMethod: "",
        addCommentsBoxSelected: false,
        isSharedConfirmationEmail: false,
        isPaymentCollected: false,
        paymentCollectedAmount: 0,
        paymentCollectedDate: null,
        isInvoicesGenerated: false,
        isCommissionAgreementDetailsShared: false,
        isLandlordPaymentDone: false,
        isPostTransactionFollowupDone: false,
        notifiedLessor: false,
        notifiedLessee: false,
        notifiedNotary: false,
        notifiedPowerOfAttorny: false,
      },
      leaseAgreementAppointment: "leaseAgreementAppointment",
      // RichTextEditorEnums,
      UserRoleEnums,
      paymentCollectedAmountFormatted: "",
      listId: null,
      // showRichTextEditorPopup: false,
      // lesserEmail: null,
      // lesseeEmail: null,
      // selectedItem: null,
      // selectedType: null,
    };
  },
  components: {
    // RichTextEditorPopup,
  },
  props: {
    pid: String,
    buyerId: String,
    sellerId: String,
    transactionDetailsObj: Object,
    propertyDetailObj: Object,
  },
  watch: {
    buyerId: {
      handler(newValue, oldValue) {
        if (newValue !== oldValue && (oldValue != null || newValue != null)) {
          // this.getCommon(CommonEnums.LEASE_AGREEMENT_APPOINTMENT_TEMPLATE);
          this.getDetailLists();
        }
      },
      deep: true,
    },
  },
  created() {
    // this.getCommon(CommonEnums.LEASE_AGREEMENT_APPOINTMENT_TEMPLATE);
    this.getDetailLists();
  },
  mounted() {
    EventBus.on("get-lease-agreement-appointment-details", this.getDetailLists);
  },
  beforeUnmount() {
    EventBus.off(
      "get-lease-agreement-appointment-details",
      this.getDetailLists
    );
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  methods: {
    ...mapActions(["setProcessing"]),
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    // saveAgreement(agreementWithTags, agreementText) {
    //   if (this.selectedType == "LESSER") {
    //     this.dataObj.lesserEmailWithTags = agreementWithTags;
    //     this.dataObj.lesserEmailText = agreementText;
    //   } else if (this.selectedType == "LESSEE") {
    //     this.dataObj.lesseeEmailWithTags = agreementWithTags;
    //     this.dataObj.lesseeEmailText = agreementText;
    //   }
    //   this.actionClicked();
    // },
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
            console.log("#getBuyerAppointments 0", response.data);
            this.listId = response.data[0].id;
            this.dataObj = response.data[0].data;
            this.paymentCollectedAmountFormatted = this.formatProperties(
              this.dataObj.paymentCollectedAmount
            );
            this.dataObj.paymentCollectedDate =
              this.dataObj.paymentCollectedDate != 0
                ? new Date(this.dataObj.paymentCollectedDate * 1000)
                : null;
            // if (response.data[0].data.lesserEmailWithTags) {
            //   this.lesserEmail = [response.data[0].data.lesserEmailWithTags];
            // }
            // if (response.data[0].data.lesseeEmailWithTags) {
            //   this.lesseeEmail = [response.data[0].data.lesseeEmailWithTags];
            // }
          } else {
            console.log("#getBuyerAppointments >>>", response.data);
            this.resetData();
            this.dataObj.transactionDetails = this.transactionDetailsObj;
          }
        },
        (error) => {
          console.log(error);
        }
      );
    },
    resetData() {
      (this.dataObj = {
        transactionDetails: {
          startTime: null,
          endTime: null,
          date: null,
          venue: null,
          title: null,
          description: null,
          inviteesList: null,
          appointmentType: null,
        },
        inventoryHandedOver: false,
        landlordReceivedPayment: false,
        invoicesHandedOver: false,
        serviceFeeRequired: false,
        tenantObligationCompleted: false,
        landlordObligationCompleted: false,
        invoicePresented: false,
        paymentCollected: false,
        paymentCollectedMethod: "",
        addCommentsBoxSelected: false,
        isSharedConfirmationEmail: false,
        isPaymentCollected: false,
        paymentCollectedAmount: 0,
        paymentCollectedDate: null,
        isInvoicesGenerated: false,
        isCommissionAgreementDetailsShared: false,
        isLandlordPaymentDone: false,
        isPostTransactionFollowupDone: false,
        notifiedLessor: false,
        notifiedLessee: false,
        notifiedNotary: false,
        notifiedPowerOfAttorny: false,
      }),
        (this.paymentCollectedAmountFormatted = "");
      this.listId = null;
      // this.showRichTextEditorPopup = false;
      // this.lesserEmail = null;
      // this.lesseeEmail = null;
      // this.selectedItem = null;
      // this.selectedType = null;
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

      Service.AddAppointmentEvent(
        options,
        (response) => {
          console.log(response.data);
          EventBus.emit("showToast", {
            type: "success",
            message: `Saved Changes`,
            toastId: "00001",
          });
          this.getDetailLists();
          this.$emit("close-panel");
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

      Service.AddAppointmentEvent(
        options,
        (response) => {
          console.log(response.data);
          // response;
          EventBus.emit("showToast", {
            type: "success",
            message: `Updated Changes`,
            toastId: "00001",
          });
          this.getDetailLists();
          this.$emit("close-panel");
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
    // getCommon(type, next) {
    //   this.setProcessing(true);
    //   const options = {
    //     data: {
    //       type: type,
    //     },
    //   };
    //   Service.getCommonWithGated(
    //     options,
    //     (res) => {
    //       if (res.data && res.data.length > 0) {
    //         const propertyClass = this.propertyDetailObj.propertyClass;
    //         console.log("propertyClass", propertyClass, res.data);
    //         const lesserEmailPicked = res.data.find(
    //           (item) => item.name === CommonEnums.LESSOR_EMAIL
    //         );
    //         const lesseeEmailPicked = res.data.find(
    //           (item) => item.name === CommonEnums.LESSEE_EMAIL
    //         );
    //         this.lesserEmail = [lesserEmailPicked.value.content];
    //         this.lesseeEmail = [lesseeEmailPicked.value.content];

    //         if (next) {
    //           next();
    //         }
    //       }

    //       this.setProcessing(false);
    //     },
    //     (err) => {
    //       console.log(err);
    //       this.setProcessing(false);
    //     }
    //   );
    // },
    // openRichTextEditor(type) {
    //   this.selectedType = type;
    //   if (type == "LESSER") {
    //     this.selectedItem = this.lesserEmail;
    //   } else if (type == "LESSEE") {
    //     this.selectedItem = this.lesseeEmail;
    //   }
    //   this.showRichTextEditorPopup = true;
    // },
  },
};
</script>

<style></style>
