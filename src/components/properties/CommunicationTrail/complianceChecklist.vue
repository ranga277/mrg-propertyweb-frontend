<template>
  <div>
    <v-row no-gutters>
      <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
        <v-row no-gutters>
          Follow the compliance checklist below to create the email content that
          to be shared with the respective parties.
        </v-row>
        <v-checkbox
          label="Time date and venue for agreement execution agreed with the Landlord, Tenant and the lawyer"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.isTimeDateVenueAgreed"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-checkbox
          label="Each signatory to bring 4 copies of their NIC"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.isNicCopyBrought"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-checkbox
          label="Arrange the Witnesses"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.isWitnessArranged"
          class="ma-0 pa-0"
        ></v-checkbox>
        <div>
          <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
            <v-row no-gutters>
              If the Tenant is a limited liability company:
            </v-row>
            <v-row no-gutters>
              <v-col cols="12" class="d-flex flex-column ma-0 pa-0 pl-2">
                <v-checkbox
                  label="Business Registration Certificate"
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.checkRegistrationCertiface"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <v-checkbox
                  label="Resolution passed by the Board of Directors (the draft to be pre approved)"
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.checkResolutionPass"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <v-checkbox
                  label="Latest Form 15"
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.checkLatestForm"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <v-checkbox
                  label="Currently applicable Form 1 or Form 20"
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.checkCurrentlyApplicableForm"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <v-checkbox
                  label="Articles of Association"
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.checkArticlesOfAssociation"
                  class="ma-0 pa-0"
                ></v-checkbox>
              </v-col>
            </v-row>
          </v-col>
        </div>
        <div>
          <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
            <v-row no-gutters>
              Payments due at signing by the tenant communicated:
            </v-row>
            <v-row no-gutters>
              <v-col cols="12" class="d-flex flex-column ma-0 pa-0 pl-2">
                <v-checkbox
                  label="Real Time Bank transfer, Bank Payorder, or by cash, (No personal cheques)."
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.checkPaymentRealTime"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <v-row no-gutters>
                  <v-checkbox
                    label="Lease rent Rs."
                    color="red-darken-3"
                    hide-details
                    density="compact"
                    v-model="dataObj.checkLeaseRent"
                    class="ma-0 pa-0"
                  ></v-checkbox>
                  <v-text-field
                    class="ma-0 pa-0 pl-2"
                    v-model="leaseRentFeeFormatted"
                    density="compact"
                    placeholder="Lease rent Rs."
                    hide-details
                    variant="outlined"
                    v-on:keypress="blockFirstZero($event, 'leaseRentFee')"
                    @input="onInput($event, 'leaseRentFee')"
                  >
                  </v-text-field>
                </v-row>
                <v-row no-gutters>
                  <v-checkbox
                    label="Rent in Advance Rs."
                    color="red-darken-3"
                    hide-details
                    density="compact"
                    v-model="dataObj.checkRentInAdvance"
                    class="ma-0 pa-0"
                  ></v-checkbox>
                  <v-text-field
                    class="ma-0 pa-0 pl-2"
                    v-model="rentInAdvanceFormatted"
                    density="compact"
                    placeholder="Rent in Advance Rs."
                    hide-details
                    variant="outlined"
                    v-on:keypress="blockFirstZero($event, 'rentInAdvance')"
                    @input="onInput($event, 'rentInAdvance')"
                  >
                  </v-text-field>
                </v-row>
                <v-row no-gutters>
                  <v-checkbox
                    label="Security Deposit Rs."
                    color="red-darken-3"
                    hide-details
                    density="compact"
                    v-model="dataObj.checkSecurityDeposit"
                    class="ma-0 pa-0"
                  ></v-checkbox>
                  <v-text-field
                    class="ma-0 pa-0 pl-2"
                    v-model="securityDepositAmountFormatted"
                    density="compact"
                    placeholder="Security Deposit Rs."
                    hide-details
                    variant="outlined"
                    v-on:keypress="
                      blockFirstZero($event, 'securityDepositAmount')
                    "
                    @input="onInput($event, 'securityDepositAmount')"
                  >
                  </v-text-field>
                </v-row>
                <v-row no-gutters>
                  <v-checkbox
                    label="Stamp Duty Rs."
                    color="red-darken-3"
                    hide-details
                    density="compact"
                    v-model="dataObj.checkStampDuty"
                    class="ma-0 pa-0"
                  ></v-checkbox>
                  <v-text-field
                    class="ma-0 pa-0 pl-2"
                    v-model="stampDutyAmountFormatted"
                    density="compact"
                    placeholder="Stamp Duty Rs."
                    hide-details
                    variant="outlined"
                    v-on:keypress="blockFirstZero($event, 'stampDutyAmount')"
                    @input="onInput($event, 'stampDutyAmount')"
                  >
                  </v-text-field>
                </v-row>
                <v-row no-gutters>
                  <v-checkbox
                    label="50% of the Legal Fees Rs."
                    color="red-darken-3"
                    hide-details
                    density="compact"
                    v-model="dataObj.checkLesseeLegalFee"
                    class="ma-0 pa-0"
                  ></v-checkbox>
                  <v-text-field
                    class="ma-0 pa-0 pl-2"
                    v-model="lesseeLegalFeeFormatted"
                    density="compact"
                    placeholder="50% of the Legal Fees Rs."
                    hide-details
                    variant="outlined"
                    v-on:keypress="blockFirstZero($event, 'lesseeLegalFee')"
                    @input="onInput($event, 'lesseeLegalFee')"
                  >
                  </v-text-field>
                </v-row>
              </v-col>
            </v-row>
          </v-col>
        </div>
        <div>
          <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
            <v-row no-gutters> Landlord to Bring: </v-row>
            <v-row no-gutters>
              <v-col cols="12" class="d-flex flex-column ma-0 pa-0 pl-2">
                <v-checkbox
                  label="House Keys"
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.checkHouseKeys"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <v-row no-gutters>
                  <v-checkbox
                    label="Inventory and Property Inspection Report"
                    color="red-darken-3"
                    hide-details
                    density="compact"
                    v-model="dataObj.checkInspection"
                    class="ma-0 pa-0"
                  ></v-checkbox>
                  <v-text-field
                    class="ma-0 pa-0 pl-2"
                    v-model.number="dataObj.inspectionReport"
                    density="compact"
                    placeholder="Inventory and Property Inspection Report"
                    hide-details
                    variant="outlined"
                  >
                  </v-text-field>
                </v-row>
                <v-row no-gutters>
                  <v-checkbox
                    label="50% of the Legal Fees Rs."
                    color="red-darken-3"
                    hide-details
                    density="compact"
                    v-model="dataObj.checkLessorLegalFee"
                    class="ma-0 pa-0"
                  ></v-checkbox>
                  <v-text-field
                    class="ma-0 pa-0 pl-2"
                    v-model="lessorLegalFeeFormatted"
                    density="compact"
                    placeholder="50% of the Legal Fees Rs."
                    hide-details
                    variant="outlined"
                    v-on:keypress="blockFirstZero($event, 'lessorLegalFee')"
                    @input="onInput($event, 'lessorLegalFee')"
                  >
                  </v-text-field>
                </v-row>
                <v-row no-gutters>
                  <v-checkbox
                    label="Agency Fee Rs."
                    color="red-darken-3"
                    hide-details
                    density="compact"
                    v-model="dataObj.checkAgencyFee"
                    class="ma-0 pa-0"
                  ></v-checkbox>
                  <v-text-field
                    class="ma-0 pa-0 pl-2"
                    v-model="agencyFeeFormatted"
                    density="compact"
                    placeholder="Agency Fee Rs."
                    hide-details
                    variant="outlined"
                    v-on:keypress="blockFirstZero($event, 'agencyFee')"
                    @input="onInput($event, 'agencyFee')"
                  >
                  </v-text-field>
                </v-row>
              </v-col>
            </v-row>
          </v-col>
        </div>
        <v-row no-gutters> Email prepared and forwarded to </v-row>
        <v-col class="pa-0 pl-2">
          <v-checkbox
            label="Landlord"
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.emailForwardedList"
            :value="'Landlord'"
            class="ma-0 pa-0"
          ></v-checkbox>
          <v-checkbox
            label="Tenant"
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.emailForwardedList"
            :value="'Tenant'"
            class="ma-0 pa-0"
          ></v-checkbox>
          <v-checkbox
            label="Notary"
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.emailForwardedList"
            :value="'Notary'"
            class="ma-0 pa-0"
          ></v-checkbox>
        </v-col>
        <v-row
          class="rowContainerWrapper pa-3"
          style="
            display: flex;
            align-items: center;
            justify-content: center;
            flex: 0;
          "
        >
        <!-- <LeaseAgreeementAppoinmentPopup
                v-if="!(transactionList.length > 0)"
                :calanderList="calanderList"
                class="ma-1 mt-n3 mb-n2 ml-2"
                :buyer="selectedBuyer"
                :propertyDetailObj="propertyDetailObj"
                @appointment-create-clicked="handleLeaseAgreementCreate"
                ref="childRef"
                :dialogVisible="openLeaseAgreementAppointmant"
              >
              </LeaseAgreeementAppoinmentPopup> -->
          <!-- <v-container class="ma-0 mb-3">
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
          </v-container> -->
          <v-btn @click="actionClicked()">
            {{ this.listId ? "Update Changes" : "Save Changes" }}
          </v-btn>
        </v-row>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
//import LeaseAgreeementAppoinmentPopup from "./LeaseAgreeementAppoinmentPopup.vue";
export default {
  data() {
    return {
      dataObj: {
        isTimeDateVenueAgreed: false,
        isNicCopyBrought: false,
        isWitnessArranged: false,

        checkRegistrationCertiface: false,
        checkResolutionPass: false,
        checkLatestForm: false,
        checkCurrentlyApplicableForm: false,
        checkArticlesOfAssociation: false,

        checkPaymentRealTime: false,
        checkLeaseRent: false,
        leaseRentFee: 0,
        checkRentInAdvance: false,
        rentInAdvance: 0,
        checkSecurityDeposit: false,
        securityDepositAmount: 0,
        checkStampDuty: false,
        stampDutyAmount: 0,
        checkLesseeLegalFee: false,
        lesseeLegalFee: 0,

        checkHouseKeys: false,
        checkInspection: false,
        inspectionReport: "",
        checkLessorLegalFee: false,
        lessorLegalFee: 0,
        checkAgencyFee: false,
        agencyFee: 0,
        emailForwardedList: [],
      },
      listId: null,
      leaseRentFeeFormatted: "",
      rentInAdvanceFormatted: "",
      securityDepositAmountFormatted: "",
      stampDutyAmountFormatted: "",
      lesseeLegalFeeFormatted: "",
      lessorLegalFeeFormatted: "",
      agencyFeeFormatted: "",
      leaseAgreementAppointment: "leaseAgreementAppointment",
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
    };
  },
  components: {
    //LeaseAgreeementAppoinmentPopup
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
  watch: {
    buyerId: {
      handler(newValue, oldValue) {
        if (newValue !== oldValue && (oldValue != null || newValue != null)) {
          this.getDetailLists();
        }
      },
      deep: true,
    },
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
          name: "complianceChecklist",
        },
      };

      Service.getBuyerAppointments(
        options,
        (response) => {
          if (response.data.length > 0) {
            this.listId = response.data[0].id;
            this.dataObj = response.data[0].data;
            this.leaseRentFeeFormatted = this.formatProperties(
              this.dataObj.leaseRentFee
            );
            this.rentInAdvanceFormatted = this.formatProperties(
              this.dataObj.rentInAdvance
            );
            this.securityDepositAmountFormatted = this.formatProperties(
              this.dataObj.securityDepositAmount
            );
            this.stampDutyAmountFormatted = this.formatProperties(
              this.dataObj.stampDutyAmount
            );
            this.lesseeLegalFeeFormatted = this.formatProperties(
              this.dataObj.lesseeLegalFee
            );
            this.lessorLegalFeeFormatted = this.formatProperties(
              this.dataObj.lessorLegalFee
            );
            this.agencyFeeFormatted = this.formatProperties(
              this.dataObj.agencyFee
            );
          } else {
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
      this.dataObj = {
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
        isTimeDateVenueAgreed: false,
        isNicCopyBrought: false,
        isWitnessArranged: false,

        checkRegistrationCertiface: false,
        checkResolutionPass: false,
        checkLatestForm: false,
        checkCurrentlyApplicableForm: false,
        checkArticlesOfAssociation: false,

        checkPaymentRealTime: false,
        checkLeaseRent: false,
        leaseRentFee: 0,
        checkRentInAdvance: false,
        rentInAdvance: 0,
        checkSecurityDeposit: false,
        securityDepositAmount: 0,
        checkStampDuty: false,
        stampDutyAmount: 0,
        checkLesseeLegalFee: false,
        lesseeLegalFee: 0,

        checkHouseKeys: false,
        checkInspection: false,
        inspectionReport: "",
        checkLessorLegalFee: false,
        lessorLegalFee: 0,
        checkAgencyFee: false,
        agencyFee: 0,
        emailForwardedList: [],
      };
      this.listId = null;
      this.leaseRentFeeFormatted = "";
      this.rentInAdvanceFormatted = "";
      this.securityDepositAmountFormatted = "";
      this.stampDutyAmountFormatted = "";
      this.lesseeLegalFeeFormatted = "";
      this.lessorLegalFeeFormatted = "";
      this.agencyFeeFormatted = "";
    },

    saveDetails() {
      const options = {
        data: {
          pid: this.pid,
          buyerId: this.buyerId,
          sellerId: this.sellerId,
          name: "complianceChecklist",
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
          this.$emit("appointment-create-clicked");
        },
        (error) => {
          console.log(error);
        }
      );
    },
    updateDetails(id) {
      const options = {
        data: {
          id: id,
          pid: this.pid,
          buyerId: this.buyerId,
          sellerId: this.sellerId,
          name: "complianceChecklist",
          data: this.dataObj,
        },
      };

      Service.AddAppointmentEvent(
        options,
        (response) => {
          console.log(response.data);
          EventBus.emit("showToast", {
            type: "success",
            message: `Updated Changes`,
            toastId: "00001",
          });
          this.getDetailLists();
          this.$emit("appointment-create-clicked");
        },
        (error) => {
          console.log(error);
        }
      );
    },
    onInput(event, propertyKey) {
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
      this[`${propertyKey}Formatted`] = decimal
        ? `${integer}.${decimal}`
        : integer;
      this.dataObj[propertyKey] = parseFloat(input) || 0;
    },
    blockFirstZero(event, propertyKey) {
      if (this[`${propertyKey}Formatted`].length === 0 && event.key === "0") {
        event.preventDefault();
      }
    },
    formatProperties(value) {
      if (value == 0) return "";
      else return Math.round(value).toLocaleString("en-US");
    },
  },
};
</script>

<style></style>
