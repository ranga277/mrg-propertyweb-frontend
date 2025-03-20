<template>
  <div>
    <v-row no-gutters>
      <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
        <v-row no-gutters>
          Follow the compliance checklist below to create the email content that
          to be shared with the respective parties.
        </v-row>
        <v-row no-gutters style="font-weight: bold">
          Compliance Checklist - Email Content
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
              If the Lessee is a limited liability company:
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
              Payments due at signing by the lessee communicated:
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
                    v-model.number="dataObj.leaseRentFee"
                    density="compact"
                    placeholder="Lease rent Rs."
                    hide-details
                    variant="outlined"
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
                    v-model.number="dataObj.rentInAdvance"
                    density="compact"
                    placeholder="Rent in Advance Rs."
                    hide-details
                    variant="outlined"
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
                    v-model.number="dataObj.securityDepositAmount"
                    density="compact"
                    placeholder="Security Deposit Rs."
                    hide-details
                    variant="outlined"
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
                    v-model.number="dataObj.stampDutyAmount"
                    density="compact"
                    placeholder="Stamp Duty Rs."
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
                    v-model="dataObj.checkLesseeLegalFee"
                    class="ma-0 pa-0"
                  ></v-checkbox>
                  <v-text-field
                    class="ma-0 pa-0 pl-2"
                    v-model.number="dataObj.lesseeLegalFee"
                    density="compact"
                    placeholder="50% of the Legal Fees Rs."
                    hide-details
                    variant="outlined"
                  >
                  </v-text-field>
                </v-row>
              </v-col>
            </v-row>
          </v-col>
        </div>
        <div>
          <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
            <v-row no-gutters> Lessor to Bring: </v-row>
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
                    v-model.number="dataObj.lessorLegalFee"
                    density="compact"
                    placeholder="50% of the Legal Fees Rs."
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
                    v-model="dataObj.checkAgencyFee"
                    class="ma-0 pa-0"
                  ></v-checkbox>
                  <v-text-field
                    class="ma-0 pa-0 pl-2"
                    v-model.number="dataObj.agencyFee"
                    density="compact"
                    placeholder="50% of the Legal Fees Rs."
                    hide-details
                    variant="outlined"
                  >
                  </v-text-field>
                </v-row>
              </v-col>
            </v-row>
          </v-col>
        </div>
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
      },
      listId: null,
    };
  },
  props: {
    pid: String,
    buyerId: String,
    sellerId: String,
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
          name: "complianceChecklist",
        },
      };

      Service.getBuyerAppointments(
        options,
        (response) => {
          if (response.data.length > 0) {
            this.listId = response.data[0].id;
            this.dataObj = response.data[0].data;
          }
        },
        (error) => {
          console.log(error);
        }
      );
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
  },
};
</script>

<style>
</style>