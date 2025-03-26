<template>
  <div>
    <v-row no-gutters>
      <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
        <v-container class="ma-0 mb-3">
          <v-expansion-panels expand focusable>
            <v-expansion-panel>
              <v-expansion-panel-title>
                Lease Agreement Appointment
              </v-expansion-panel-title>
              <v-expansion-panel-text>
                <v-row no-gutters>
                  <v-col cols="3" class="pa-1">
                    <v-row no-gutters>
                      <div>Date</div>
                      <v-col style="background-color: #eae0d566">
                        : {{ dataObj.transactionDetails.date }}
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col cols="3">
                    <v-row no-gutters>
                      <div>Time </div>
                      <v-col style="background-color: #eae0d566">
                        : {{ dataObj.transactionDetails.time }}
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col cols="6" class="pa-1">
                    <v-row no-gutters>
                      <div>Venue </div>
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
        <v-row no-gutters v-if="dataObj.transactionDetails.date && dataObj.transactionDetails.time && dataObj.transactionDetails.venue"
        >
          <!--   -->
          <v-col cols="4">
            <v-row no-gutters align="center" justify="center">
              <v-img
                class="my-3 mx-0"
                style="position: relative; overflow: hidden"
                width="100"
                height="100"
                lazy-src="@/assets/img/documentthumbnail.png"
                src="@/assets/img/documentthumbnail.png"
              />
            </v-row>
            <v-row no-gutters align="center" justify="center">
              <!-- <v-btn>
                                                    Copy Agreement
                                                </v-btn> -->
              <v-btn
                class="ml-2"
                @click="openRichTextEditor('LESSER')"
                v-if="
                  checkUserPermissions([
                    UserRoleEnums.BDE,
                    UserRoleEnums.CEO,
                    UserRoleEnums.SUPER_ADMIN,
                    UserRoleEnums.FRANCHISEE,
                    UserRoleEnums.MANAGER,
                    UserRoleEnums.STAFF,
                    UserRoleEnums.TC,
                  ])
                "
              >
                View Lesser's Email
              </v-btn>
              <!-- <v-btn
                class="ml-3"
                icon
                flat
                small
                @click="
                  deleteWorkflow(
                    legalAgreementWorkflow.id,
                    WorkFlowEnums.LEGAL_AGREEMENT
                  )
                "
              >
                <v-icon> mdi-delete </v-icon>
              </v-btn> -->
            </v-row>
          </v-col>
          <v-col cols="4">
            <v-row no-gutters align="center" justify="center">
              <v-img
                class="my-3 mx-0"
                style="position: relative; overflow: hidden"
                width="100"
                height="100"
                lazy-src="@/assets/img/documentthumbnail.png"
                src="@/assets/img/documentthumbnail.png"
              />
            </v-row>
            <v-row no-gutters align="center" justify="center">
              <!-- <v-btn>
                                                    Copy Agreement
                                                </v-btn> -->
              <v-btn
                class="ml-2"
                @click="openRichTextEditor('LESSEE')"
                v-if="
                  checkUserPermissions([
                    UserRoleEnums.BDE,
                    UserRoleEnums.CEO,
                    UserRoleEnums.SUPER_ADMIN,
                    UserRoleEnums.FRANCHISEE,
                    UserRoleEnums.MANAGER,
                    UserRoleEnums.STAFF,
                    UserRoleEnums.TC,
                  ])
                "
              >
                View Lessee's Email
              </v-btn>
              <!-- <v-btn
                class="ml-3"
                icon
                flat
                small
                @click="
                  deleteWorkflow(
                    legalAgreementWorkflow.id,
                    WorkFlowEnums.LEGAL_AGREEMENT
                  )
                "
              >
                <v-icon> mdi-delete </v-icon>
              </v-btn> -->
            </v-row>
          </v-col>
        </v-row>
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
    <RichTextEditorPopup
            v-model="showRichTextEditorPopup"
            :documentType="RichTextEditorEnums.DOCUMENT_VIEW"
            :items="selectedItem" @save="saveAgreement"
        />
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import RichTextEditorPopup from "./popups/RichTextEditorPopup.vue";
import { CommonEnums, PropertyTypeEnums, RichTextEditorEnums, UserRoleEnums } from "@/commons/enums";
import { mapActions,mapGetters } from "vuex";
import CommonFunctions from "@/commons/CommonFunctions";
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
        lesserEmailWithTags: null,
        lesserEmailText: null,
        lesseeEmailWithTags: null,
        lesseeEmailText: null,
      },
      RichTextEditorEnums,
      UserRoleEnums,
      paymentCollectedAmountFormatted: "",
      listId: null,
      showRichTextEditorPopup: false,
      lesserEmail: null,
      lesseeEmail: null,
      selectedItem: null,
      selectedType: null,
    };
  },
  components: {
    RichTextEditorPopup
  },
  props: {
    pid: String,
    buyerId: String,
    sellerId: String,
    transactionDetailsObj: Object,
    propertyDetailObj: Object,
  },
  created() {
    this.getDetailLists();
    this.getCommon(CommonEnums.LEASE_AGREEMENT_LESSER_EMAIL);
    this.getCommon(CommonEnums.LEASE_AGREEMENT_LESSEE_EMAIL);
  },
  computed: {
        ...mapGetters(["getUser", "getUserDetails"]),
    },
  methods: {
    ...mapActions(["setProcessing"]),
    checkUserPermissions(permission) {
            return CommonFunctions.checkUserPermissions(this.getUser, permission);
        },
    saveAgreement(agreementWithTags,agreementText){
      if (this.selectedType == "LESSER") {
        this.dataObj.lesserEmailWithTags = agreementWithTags;
        this.dataObj.lesserEmailText = agreementText;
      } else if (this.selectedType == "LESSEE") {
        this.dataObj.lesseeEmailWithTags = agreementWithTags;
        this.dataObj.lesseeEmailText = agreementText;
      }
      this.actionClicked();
    },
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
            this.lesserEmail = [response.data[0].data.lesserEmailWithTags];
            this.lesseeEmail = [response.data[0].data.lesseeEmailWithTags];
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
    getCommon(type,next) {
            this.setProcessing(true);
            const options = {
                data: {
                    type: type,
                },
            };
            Service.getCommonWithGated(
                options,
                (res) => {
                    if (res.data && res.data.length > 0) {
                        const propertyClass = this.propertyDetailObj.propertyClass;
                        console.log("propertyClass", propertyClass, res.data);
                        if(propertyClass === PropertyTypeEnums.APARTMENT){
                            const legalAgreementPicked = res.data.find((item) => item.name === PropertyTypeEnums.APARTMENT);
                            if (type == CommonEnums.LEASE_AGREEMENT_LESSER_EMAIL) {
                              this.lesserEmail = [legalAgreementPicked.value.content];
                            } else if (type == CommonEnums.LEASE_AGREEMENT_LESSEE_EMAIL) {
                              this.lesseeEmail = [legalAgreementPicked.value.content];
                            }
                            
                        } 
                        else if(propertyClass === PropertyTypeEnums.COMMERCIAL_PROPERTY){
                            const legalAgreementPicked = res.data.find((item) => item.name === PropertyTypeEnums.COMMERCIAL_PROPERTY)
                            if (type == CommonEnums.LEASE_AGREEMENT_LESSER_EMAIL) {
                              this.lesserEmail = [legalAgreementPicked.value.content];
                            } else if (type == CommonEnums.LEASE_AGREEMENT_LESSEE_EMAIL) {
                              this.lesseeEmail = [legalAgreementPicked.value.content];
                            }
                        }
                        else if(propertyClass === PropertyTypeEnums.LAND){
                            const legalAgreementPicked = res.data.find((item) => item.name === PropertyTypeEnums.LAND)
                            if (type == CommonEnums.LEASE_AGREEMENT_LESSER_EMAIL) {
                              this.lesserEmail = [legalAgreementPicked.value.content];
                            } else if (type == CommonEnums.LEASE_AGREEMENT_LESSEE_EMAIL) {
                              this.lesseeEmail = [legalAgreementPicked.value.content];
                            }
                        }
                        else if(propertyClass === PropertyTypeEnums.HOUSE){
                            const legalAgreementPicked = res.data.find((item) => item.name === PropertyTypeEnums.HOUSE)
                            if (type == CommonEnums.LEASE_AGREEMENT_LESSER_EMAIL) {
                              this.lesserEmail = [legalAgreementPicked.value.content];
                            } else if (type == CommonEnums.LEASE_AGREEMENT_LESSEE_EMAIL) {
                              this.lesseeEmail = [legalAgreementPicked.value.content];
                            }
                        }

                        if(next){
                            next();
                        }
                    }

                    this.setProcessing(false);
                },
                (err) => {
                    console.log(err);
                    this.setProcessing(false);
                }
            );
        },
        openRichTextEditor(type){
          this.selectedType = type;
          if (type == "LESSER") {
            this.selectedItem = this.lesserEmail;
          } else if ((type == "LESSEE")) {
            this.selectedItem = this.lesseeEmail;
          }
          this.showRichTextEditorPopup = true;
        }
  },
};
</script>

<style>
</style>