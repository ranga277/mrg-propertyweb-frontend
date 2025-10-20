<template>
  <div>
    <v-row no-gutters>
      <v-container class="ma-0 pa-0 mt-3 mb-3">
        <div
          height="50"
          width="100"
          class="d-flex justify-space-between align-center"
          style="border: 1px solid #e0e0e0; border-radius: 10px; padding: 5px"
        >
          <div>Appointments</div>

          <div class="d-flex align-center">
            <v-btn
              :disabled="!selectedBuyer"
              class="ma-1 mt-n2 mb-n1 ml-3"
              @click="addBuyerAppointment()"
              v-if="!addAppointmet"
            >
              <v-icon start class="bg-grey rounded-lg">mdi-plus</v-icon>
              Appointment
            </v-btn>

            <v-btn
              :disabled="!selectedBuyer"
              variant="elevated"
              icon
              @click="showEntryPopup(entryPopupTypesEnums.APPOINTMENT_POPUP)"
            >
              <v-icon>mdi-open-in-new</v-icon>
            </v-btn>
          </div>
        </div>
        <v-row class="rowContainerWrapper py-2" style="font-weight: bold">
          Pre marketing documentation clearance for Exclusive Properties
        </v-row>
        <div
          height="50"
          width="100"
          class="d-flex justify-space-between align-center"
          style="border: 1px solid #e0e0e0; border-radius: 10px; padding: 5px"
        >
          <div>Pre Marketing Documentation Checklist</div>

          <div class="d-flex align-center">
            <v-btn
              :disabled="!selectedBuyer"
              variant="elevated"
              icon
              @click="
                showEntryPopup(entryPopupTypesEnums.PRE_MARKETING_CHECKLIST)
              "
            >
              <v-icon>mdi-open-in-new</v-icon>
            </v-btn>
          </div>
        </div>
        <v-row class="rowContainerWrapper py-2" style="font-weight: bold">
          Post price agreement transaction coordination on ongoing transactions
        </v-row>
        <div
          height="50"
          width="100"
          class="d-flex justify-space-between align-center mt-2"
          style="border: 1px solid #e0e0e0; border-radius: 10px; padding: 5px"
        >
          <div>1. Offer Sheets</div>

          <div class="d-flex align-center">
            <AddOffer
              :propertyDetailObj="propertyDetailObj"
              :buyer="selectedBuyer"
              @get-offers="getWorkFlows('offerSheet')"
              @get-Tratil-count="getCommunicationTrailsCount"
              :key="addOfferKey"
            >
            </AddOffer>

            <v-btn
              class="ml-2"
              :disabled="!selectedBuyer"
              variant="elevated"
              icon
              @click="showEntryPopup(entryPopupTypesEnums.OFFER_POPUP)"
            >
              <v-icon>mdi-open-in-new</v-icon>
            </v-btn>
          </div>
        </div>
        <div
          height="50"
          width="100"
          class="d-flex justify-space-between align-center mt-2"
          style="border: 1px solid #e0e0e0; border-radius: 10px; padding: 5px"
        >
          <div>2. Appointment of Attorneys</div>

          <div class="d-flex align-center">
            <v-btn
              class="ml-2"
              :disabled="!selectedBuyer"
              variant="elevated"
              icon
              @click="
                showEntryPopup(
                  entryPopupTypesEnums.APPOINTMENT_OF_ATTORNEYS_POPUP
                )
              "
            >
              <v-icon>mdi-open-in-new</v-icon>
            </v-btn>
          </div>
        </div>
        <div
          height="50"
          width="100"
          class="d-flex justify-space-between align-center mt-2"
          style="border: 1px solid #e0e0e0; border-radius: 10px; padding: 5px"
        >
          <div>3. Documents</div>

          <div class="d-flex align-center">
            <v-btn
              class="ml-2"
              :disabled="!selectedBuyer"
              variant="elevated"
              icon
              @click="showEntryPopup(entryPopupTypesEnums.DOCUMENTS_POPUP)"
            >
              <v-icon>mdi-open-in-new</v-icon>
            </v-btn>
          </div>
        </div>
        <div
          height="50"
          width="100"
          class="d-flex justify-space-between align-center mt-2"
          style="border: 1px solid #e0e0e0; border-radius: 10px; padding: 5px"
        >
          <div>4. Title Search and Legal Due Diligence</div>

          <div class="d-flex align-center">
            <v-btn
              class="ml-2"
              :disabled="!selectedBuyer"
              variant="elevated"
              icon
              @click="showEntryPopup(entryPopupTypesEnums.TITLE_SEARCH)"
            >
              <v-icon>mdi-open-in-new</v-icon>
            </v-btn>
          </div>
        </div>
        <div
          height="50"
          width="100"
          class="d-flex justify-space-between align-center mt-2"
          style="border: 1px solid #e0e0e0; border-radius: 10px; padding: 5px"
        >
          <div>
            5. Receiving Feedback of Title from the Notary/Lending Institution
            (list of possible issues)
          </div>

          <div class="d-flex align-center">
            <v-btn
              class="ml-2"
              :disabled="!selectedBuyer"
              variant="elevated"
              icon
              @click="showEntryPopup(entryPopupTypesEnums.RECEIVING_FEEDBACK)"
            >
              <v-icon>mdi-open-in-new</v-icon>
            </v-btn>
          </div>
        </div>
        <div
          height="50"
          width="100"
          class="d-flex justify-space-between align-center mt-2"
          style="border: 1px solid #e0e0e0; border-radius: 10px; padding: 5px"
        >
          <div>6. Additional Follow Ups -Mortgage related</div>

          <div class="d-flex align-center">
            <v-btn
              class="ml-2"
              :disabled="!selectedBuyer"
              variant="elevated"
              icon
              @click="showEntryPopup(entryPopupTypesEnums.ADDITIONAL_FOLLOWUP)"
            >
              <v-icon>mdi-open-in-new</v-icon>
            </v-btn>
          </div>
        </div>
        <div
          height="50"
          width="100"
          class="d-flex justify-space-between align-center mt-2"
          style="border: 1px solid #e0e0e0; border-radius: 10px; padding: 5px"
        >
          <div>7. Sale and Purchase Agreement (SPA)</div>

          <div class="d-flex align-center">
            <v-btn
              class="ma-1 mt-n2 mb-n1 ml-3"
              @click="openLeaseAgreementClausePopup"
              :disabled="!selectedBuyer"
            >
              <v-icon variant="flat" start class="bg-grey rounded-lg"
                >mdi-plus</v-icon
              >
              Sale and Purchase Agreement
            </v-btn>
            <v-btn
              class="ml-2"
              :disabled="!selectedBuyer"
              variant="elevated"
              icon
              @click="showEntryPopup(entryPopupTypesEnums.SALES_AND_PURCHASES)"
            >
              <v-icon>mdi-open-in-new</v-icon>
            </v-btn>
          </div>
        </div>
        <div
          height="50"
          width="100"
          class="d-flex justify-space-between align-center mt-2"
          style="border: 1px solid #e0e0e0; border-radius: 10px; padding: 5px"
        >
          <div>8. Final Arrangements</div>

          <div class="d-flex align-center">
            <v-btn
              class="ml-2"
              :disabled="!selectedBuyer"
              variant="elevated"
              icon
              @click="showEntryPopup(entryPopupTypesEnums.FINAL_ARRANGEMENTS)"
            >
              <v-icon>mdi-open-in-new</v-icon>
            </v-btn>
          </div>
        </div>
        <div
          height="50"
          width="100"
          class="d-flex justify-space-between align-center mt-2"
          style="border: 1px solid #e0e0e0; border-radius: 10px; padding: 5px"
        >
          <div>9. Post Transaction Followup</div>

          <div class="d-flex align-center">
            <v-btn
              class="ml-2"
              :disabled="!selectedBuyer"
              variant="elevated"
              icon
              @click="
                showEntryPopup(entryPopupTypesEnums.POST_TRANSACTION_FOLLWUP)
              "
            >
              <v-icon>mdi-open-in-new</v-icon>
            </v-btn>
          </div>
        </div>
        <div
          height="50"
          width="100"
          class="d-flex justify-space-between align-center mt-2"
          style="border: 1px solid #e0e0e0; border-radius: 10px; padding: 5px"
        >
          <div>10. Removing Advertisements</div>

          <div class="d-flex align-center">
            <v-btn
              class="ml-2"
              :disabled="!selectedBuyer"
              variant="elevated"
              icon
              @click="
                showEntryPopup(entryPopupTypesEnums.REMOVING_ADVERTISEMENTS)
              "
            >
              <v-icon>mdi-open-in-new</v-icon>
            </v-btn>
          </div>
        </div>
        <div
          height="50"
          width="100"
          class="d-flex justify-space-between align-center mt-2"
          style="border: 1px solid #e0e0e0; border-radius: 10px; padding: 5px"
        >
          <div>11. Broker Fee Settlement</div>

          <div class="d-flex align-center">
            <v-btn
              class="ml-2"
              :disabled="!selectedBuyer"
              variant="elevated"
              icon
              @click="
                showEntryPopup(entryPopupTypesEnums.BROKER_FEE_SETTLEMENT)
              "
            >
              <v-icon>mdi-open-in-new</v-icon>
            </v-btn>
          </div>
        </div>
      </v-container>
    </v-row>
    <v-dialog
      v-model="showAppointmentPopup"
      scrollable
      persistent
      :overlay="false"
      height="90vh"
      width="60vw"
      transition="dialog-transition"
    >
      <v-card>
        <v-card-title class="text-h5">
          <v-col>
            <v-row>
              <span> 1. Appointments </span>
              <v-spacer></v-spacer>
              <v-btn
                icon
                @click="
                  showCloseConfirmation(entryPopupTypesEnums.APPOINTMENT_POPUP)
                "
              >
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
          </v-col>
        </v-card-title>
        <v-card-text>
          <v-expansion-panels>
            <v-expansion-panel
              v-for="(appointment, index) in buyerAppoinments"
              :key="index"
              class="ma-0"
            >
              <v-expansion-panel-title>
                Appointment {{ index + 1 }}
              </v-expansion-panel-title>
              <v-expansion-panel-text>
                <v-row no-gutters class="mt-n4">
                  <v-col cols="12" class="d-flex align-center">
                    <strong class="mr-2 mb-3"
                      >Selected appointment type:
                      {{ appointment.data.type }}</strong
                    >
                  </v-col>

                  <v-col
                    cols="12"
                    class="pa-0 ma-0"
                    v-if="appointment.data.type == 'Accompanied'"
                  >
                    <div
                      style="
                        border-radius: 5px;
                        background-color: #e6e8eb;
                        padding: 10px;
                      "
                    >
                      <v-row no-gutters class="mt-n4">
                        <v-col cols="12" md="5">
                          <v-checkbox
                            label="Appointment Date/time"
                            color="red-darken-3"
                            hide-details
                            dense
                            v-model="appointment.data.accompaniedInfo.isDateSet"
                            readonly
                            class="ma-0 pa-0"
                          ></v-checkbox>
                        </v-col>

                        <v-col
                          cols="12"
                          md="4"
                          class="d-flex align-center mt-1"
                        >
                          <input
                            type="date"
                            :value="formatedDate(appointment.data.startTime)"
                            class="rounded-lg pa-2"
                            readonly
                            style="
                              width: 130px;
                              height: 40px;
                              border: none;
                              outline: none;
                              box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                              margin: 5px;
                            "
                          />
                        </v-col>

                        <v-col
                          cols="12"
                          md="3"
                          class="d-flex align-center mt-1"
                        >
                          <input
                            type="text"
                            :value="formatedTime(appointment.data.startTime)"
                            class="rounded-lg pa-2"
                            readonly
                            style="
                              width: 80px;
                              height: 40px;
                              border: none;
                              outline: none;
                              box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                              margin: 5px;
                            "
                          />
                        </v-col>
                      </v-row>

                      <!-- Reduce space between checkboxes -->
                      <v-row no-gutters class="mt-n4">
                        <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
                          <v-checkbox
                            label="Seller available"
                            color="red-darken-3"
                            hide-details
                            dense
                            v-model="
                              appointment.data.accompaniedInfo
                                .isLandlordAvaliable
                            "
                            readonly
                            class="ma-0 pa-0"
                          ></v-checkbox>
                          <v-checkbox
                            label="Buyer available"
                            color="red-darken-3"
                            dense
                            hide-details
                            v-model="
                              appointment.data.accompaniedInfo.isTenantAvailable
                            "
                            readonly
                            class="ma-0 pa-0 mt-n4"
                          ></v-checkbox>
                        </v-col>
                      </v-row>

                      <v-row no-gutters class="ml-2 mr-2 mt-n3">
                        <v-col cols="12" md="6">
                          <!-- <v-select :value="appointment.data.accompaniedInfo.fieldOfficer"
                                            item-value="staffId"
                                            item-title="displayText"
                                                variant="solo" dense readonly class="ma-0 pa-0"></v-select> -->
                          <!-- <v-combobox v-model="appointment.data.accompaniedInfo.fieldOfficer 
                                                            " :items="officerList" variant="solo" dense readonly item-value="staffId" hide-details
                                                            density="compact"
                                                            item-title="displayText"></v-combobox> -->
                          <v-combobox
                            v-model="
                              appointment.data.accompaniedInfo.fieldOfficer
                            "
                            :items="officerList"
                            density="compact"
                            variant="solo"
                            dense
                            item-value="staffId"
                            readonly
                            item-title="displayText"
                          ></v-combobox>
                        </v-col>

                        <v-col cols="12" md="6" class="mt-n2">
                          <v-checkbox
                            label="Field Officer available"
                            color="red-darken-3"
                            hide-details
                            dense
                            v-model="
                              appointment.data.accompaniedInfo
                                .isFieldOfficerAvailable
                            "
                            readonly
                            class="ma-0 pa-0"
                          ></v-checkbox>
                        </v-col>
                        <v-col cols="12" md="2">
                          <p>Keys:</p>
                        </v-col>
                        <v-col cols="12" md="3" class="mt-n4 ml-n7">
                          <v-checkbox
                            label="With Us"
                            color="red-darken-3"
                            dense
                            v-model="
                              appointment.data.accompaniedInfo.isKeyWithUs
                            "
                            readonly
                            class="ma-0 pa-0"
                            hide-details
                          ></v-checkbox>
                        </v-col>
                        <v-col cols="12" md="5" class="mt-n4 ml-n7">
                          <v-checkbox
                            label="With the Seller"
                            color="red-darken-3"
                            dense
                            hide-details
                            v-model="
                              appointment.data.accompaniedInfo.isKeyWithLandlord
                            "
                            readonly
                            class="ma-0 pa-0"
                          ></v-checkbox>
                        </v-col>
                      </v-row>
                    </div>
                  </v-col>
                  <v-col
                    cols="12"
                    class="pa-0 ma-0"
                    v-if="appointment.data.type == 'Unaccompanied'"
                  >
                    <div
                      style="
                        border-radius: 5px;
                        background-color: #e6e8eb;
                        padding: 10px;
                      "
                    >
                      <!-- Reduce space between checkboxes -->
                      <v-row no-gutters>
                        <v-col cols="12" md="4" class="mt-n2">
                          <v-checkbox
                            label="Tenant Name"
                            color="red-darken-3"
                            dense
                            placeholder="Tenant Name"
                            hide-details
                            v-model="
                              appointment.data.unaccompaniedInfo
                                .isTenantNameChecked
                            "
                            readonly
                            class="ma-0 pa-0"
                          ></v-checkbox>
                        </v-col>
                        <v-col cols="12" md="8">
                          <!-- <v-text-field label="Label"  variant="solo" class="rounded-lg pa-2" ></v-text-field> -->
                          <input
                            type="text"
                            class="rounded-lg pa-2"
                            variant="solo"
                            v-model="
                              appointment.data.unaccompaniedInfo.tenantName
                            "
                            readonly
                          />
                        </v-col>
                      </v-row>
                      <v-row no-gutters>
                        <v-col cols="12" md="4" class="mt-n2">
                          <v-checkbox
                            label="Tenant NIC"
                            color="red-darken-3"
                            dense
                            hide-details
                            v-model="
                              appointment.data.unaccompaniedInfo
                                .isTenantNICChecked
                            "
                            readonly
                            class="ma-0 pa-0"
                          ></v-checkbox>
                        </v-col>
                        <v-col cols="12" md="8">
                          <!-- <v-text-field label="Label"  variant="solo" class="rounded-lg pa-2" ></v-text-field> -->
                          <input
                            type="text"
                            class="rounded-lg pa-2"
                            variant="solo"
                            v-model="
                              appointment.data.unaccompaniedInfo.tenantNIC
                            "
                            readonly
                          />
                        </v-col>
                      </v-row>
                      <v-row no-gutters>
                        <v-col cols="12" md="4" class="mt-n2">
                          <v-checkbox
                            label="Vehicle Number"
                            color="red-darken-3"
                            dense
                            hide-details
                            v-model="
                              appointment.data.unaccompaniedInfo
                                .isVehicleNumberChecked
                            "
                            readonly
                            class="ma-0 pa-0"
                          ></v-checkbox>
                        </v-col>
                        <v-col cols="12" md="8">
                          <!-- <v-text-field label="Label"  variant="solo" class="rounded-lg pa-2" ></v-text-field> -->
                          <input
                            type="text"
                            class="rounded-lg pa-2"
                            variant="solo"
                            v-model="
                              appointment.data.unaccompaniedInfo.vehicleNumber
                            "
                            readonly
                          />
                        </v-col>
                      </v-row>
                      <v-row no-gutters>
                        <v-col cols="12" md="4" class="mt-n2">
                          <v-checkbox
                            label="Seller Informed"
                            color="red-darken-3"
                            dense
                            hide-details
                            v-model="
                              appointment.data.unaccompaniedInfo
                                .isLandlordInformed
                            "
                            readonly
                            class="ma-0 pa-0"
                          ></v-checkbox>
                        </v-col>

                        <v-col
                          cols="12"
                          md="4"
                          class="d-flex align-center mt-n1"
                        >
                          <input
                            type="date"
                            :value="formatedDate(appointment.data.startTime)"
                            class="rounded-lg pa-2"
                            readonly
                            style="
                              width: 130px;
                              height: 40px;
                              border: none;
                              outline: none;
                              box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                              margin: 5px;
                            "
                          />
                        </v-col>

                        <v-col
                          cols="12"
                          md="3"
                          class="d-flex align-center ml-n3 mt-n1"
                        >
                          <input
                            type="text"
                            :value="formatedTime(appointment.data.startTime)"
                            class="rounded-lg pa-2"
                            readonly
                            style="
                              width: 100px;
                              height: 40px;
                              border: none;
                              outline: none;
                              box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                              margin: 5px;
                            "
                          />
                        </v-col>
                      </v-row>

                      <v-row no-gutters>
                        <v-col cols="12" md="4" class="mt-n2">
                          <v-checkbox
                            label="Buyer Informed"
                            color="red-darken-3"
                            dense
                            hide-details
                            readonly
                            v-model="
                              appointment.data.unaccompaniedInfo
                                .isTenantInformed
                            "
                            class="ma-0 pa-0"
                          ></v-checkbox>
                        </v-col>
                        <v-col cols="12" md="6">
                          <!-- <v-text-field label="Label"  variant="solo" class="rounded-lg pa-2" ></v-text-field> -->
                          <input
                            type="text"
                            class="rounded-lg pa-2"
                            variant="solo"
                            readonly
                            v-model="
                              appointment.data.unaccompaniedInfo.tenantInformed
                            "
                          />
                        </v-col>
                      </v-row>
                    </div>
                  </v-col>
                  <v-col class="pa-0">
                    <v-row
                      no-gutters
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: flex-end;
                      "
                    >
                      <v-btn
                        class=""
                        @click="showSellerMsgDialog()"
                        v-if="appointment.data.description"
                        :style="{ border: '2px solid ' + primaryColor }"
                      >
                        Show Seller Message
                      </v-btn>
                      <v-btn
                        class=""
                        @click="showBuyerMsgDialog()"
                        v-if="appointment.data.description"
                        :style="{ border: '2px solid ' + primaryColor }"
                      >
                        Show Buyer Message
                      </v-btn>
                    </v-row>

                    <v-dialog
                      v-model="showSellerMsg"
                      scrollable
                      persistent
                      :overlay="false"
                      height="600"
                      width="800"
                      transition="dialog-transition"
                    >
                      <v-card>
                        <v-card-title class="text-h5">
                          <v-col>
                            <v-row>
                              <span> Seller Message </span>
                              <v-spacer></v-spacer>
                              <v-btn icon @click="showSellerMsgDialog()">
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-row>
                          </v-col>
                        </v-card-title>
                        <v-card-text>
                          <div
                            v-if="showSellerMsg"
                            v-html="appointment.data.sellerMsg"
                            style="
                              padding: 2px;
                              white-space: normal;
                              background-color: rgba(245, 245, 245);
                            "
                          ></div>
                        </v-card-text>
                      </v-card>
                    </v-dialog>

                    <v-dialog
                      v-model="showBuyerMsg"
                      scrollable
                      persistent
                      :overlay="false"
                      height="600"
                      width="800"
                      transition="dialog-transition"
                    >
                      <v-card>
                        <v-card-title class="text-h5">
                          <v-col>
                            <v-row>
                              <span> Buyer Message </span>
                              <v-spacer></v-spacer>
                              <v-btn icon @click="showBuyerMsgDialog()">
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-row>
                          </v-col>
                        </v-card-title>
                        <v-card-text>
                          <div
                            v-if="showBuyerMsg"
                            v-html="appointment.data.buyerMsg"
                            style="
                              padding: 2px;
                              white-space: normal;
                              background-color: rgba(245, 245, 245);
                            "
                          ></div>
                        </v-card-text>
                      </v-card>
                    </v-dialog>
                    <!-- <textarea
                type="text"
                v-model="eventData.description"
                style="
                  width: 750px;
                  outline: none;
                  border: 1px solid gainsboro;
                  min-height: 100px;
                  font-size: 14px;
                  display: flex;
                  padding: 10px;
                "
                class="rounded-lg pa-2"
              /> -->
                  </v-col>
                  <!-- <v-row v-if="appointment.data.type == 'Accompanied'" no-gutters  style="background-color: white; padding:0px; margin: 0px;" > -->
                  <v-col cols="12" class="mt-3 ml-2 mb-n5">
                    <p>Confirmed Appointment via text/whatsapp</p>

                    <v-row no-gutters class="mt-n4">
                      <v-col cols="12">
                        <v-checkbox
                          label="Seller"
                          color="red-darken-3"
                          dense
                          v-model="appointment.data.landlordConfirmedViaMobile"
                          class="ma-0 pa-0"
                          hide-details
                        ></v-checkbox>
                      </v-col>
                    </v-row>
                    <v-row no-gutters class="mt-n4">
                      <v-col cols="12">
                        <v-checkbox
                          label="Buyer"
                          color="red-darken-3"
                          dense
                          v-model="appointment.data.tenantConfirmedViaMobile"
                          class="ma-0 pa-0"
                          hide-details
                        ></v-checkbox>
                      </v-col>
                    </v-row>
                    <v-row
                      no-gutters
                      class="mt-n4"
                      v-if="appointment.data.type == 'Accompanied'"
                    >
                      <v-col cols="12">
                        <v-checkbox
                          label="Field Officer"
                          color="red-darken-3"
                          dense
                          v-model="
                            appointment.data.fieldOfficerConfirmedViaMobile
                          "
                          class="ma-0 pa-0"
                          hide-details
                        ></v-checkbox>
                      </v-col>
                    </v-row>
                    <v-radio-group
                      color="red-darken-3"
                      v-model="appointment.data.appointmetStatus"
                    >
                      <v-radio
                        label="Inspection Completed"
                        value="Inspection Completed"
                        class="ma-0 pa-0 mt-0"
                      ></v-radio>
                      <v-radio
                        label="Inspection Rescheduled"
                        value="Inspection Rescheduled"
                        class="ma-0 pa-0 mt-0"
                      ></v-radio>
                      <v-radio
                        label="Inspection Cancel"
                        value="Inspection Cancel"
                        class="ma-0 pa-0 mt-0"
                      ></v-radio>
                    </v-radio-group>
                    <!-- <v-row no-gutters class="mt-n5">
                          <v-col cols="12">
                            <v-checkbox
                              label="Landlord Mobile"
                              color="red-darken-3"
                              dense
                              v-model="
                                appointment.data.accompaniedInfo
                                  .isAccompaniedLandlordMobile
                              "
                              class="ma-0 pa-0"
                              hide-details
                            ></v-checkbox>
                          </v-col>
                        </v-row> -->
                  </v-col>

                  <!-- </v-row> -->
                  <v-col cols="12" class="pa-0 ma-0">
                    <div style="border-radius: 5px; padding: 10px">
                      <!-- <p>Calendar event general note</p>
                          <v-row no-gutters class="mt-n3">
                            <v-col cols="12">
                              <v-checkbox
                                label="Landlord and Tenants telephone numbers"
                                hide-details
                                v-model="
                                  appointment.data
                                    .isLandlordTenantsContactsChecked
                                "
                                color="red-darken-3"
                                dense
                                class="ma-0 pa-0"
                              ></v-checkbox>
                            </v-col>
                          </v-row> -->
                      <!-- <v-row no-gutters class="mt-n5">
                                                    <v-col cols="12">
                                                        <v-checkbox label="Property ref ID" color="red-darken-3" dense   hide-details
                                                            v-model="appointment.data.isPropertyRefIdChecked"
                                                            class="ma-0 pa-0"></v-checkbox>
                                                    </v-col>
                                                </v-row> -->
                      <!-- <v-row no-gutters class="mt-n5">
                            <v-col cols="12">
                              <v-checkbox
                                label="Google Pin"
                                color="red-darken-3"
                                dense
                                hide-details
                                v-model="appointment.data.isGooglePinChecked"
                                class="ma-0 pa-0"
                              ></v-checkbox>
                            </v-col>
                          </v-row> -->
                      <!-- <p>Confirm Appointment via email</p>
                                                <v-row no-gutters class="mt-n3">
                                                    <v-col cols="12">
                                                        <v-checkbox label="Landlord" color="red-darken-3" dense v-model="appointment.data.landlordConfirmedViaEmail
                                                            " class="ma-0 pa-0"   hide-details></v-checkbox>
                                                    </v-col>
                                                </v-row>
                                                <v-row no-gutters class="mt-n5">
                                                    <v-col cols="12">
                                                        <v-checkbox label="Tenant" color="red-darken-3" dense   hide-details
                                                            v-model="appointment.data.tenantConfirmedViaEmail"
                                                            class="ma-0 pa-0"></v-checkbox>
                                                    </v-col>
                                                </v-row>
                                                <v-row no-gutters class="mt-n5">
                                                    <v-col cols="12">
                                                        <v-checkbox label="Field Officer" color="red-darken-3" dense   hide-details
                                                            v-model="appointment.data.fieldOfficerConfirmedViaEmail
                                                                " class="ma-0 pa-0"></v-checkbox>
                                                    </v-col>
                                                </v-row> -->

                      <v-row
                        no-gutters
                        style="display: flex; justify-content: flex-end"
                      >
                        {{
                          "Last Updated: " +
                          formatDate(
                            appointment?.updatedAt !== 0
                              ? appointment?.updatedAt
                              : appointment?.createdAt
                          )
                        }}
                        <v-col cols="12" class="d-flex justify-center">
                          <v-btn
                            class="ma-1"
                            @click="updateAppoinment(appointment)"
                          >
                            Save Changes
                          </v-btn>
                        </v-col>
                      </v-row>
                    </div>
                  </v-col>
                </v-row>
              </v-expansion-panel-text>
            </v-expansion-panel>
            <!-- </v-expansion-panels> -->
            <!-- </v-container>
        <v-container class="ma-0" v-if="addAppointmet"> -->
            <!-- <v-container class="ma-0"> -->
            <!-- <v-expansion-panels> -->
            <v-expansion-panel v-if="addAppointmet">
              <v-expansion-panel-title>
                Appointment {{ this.appointmentCount + 1 }}
              </v-expansion-panel-title>
              <v-expansion-panel-text class="no-padding">
                <v-row no-gutters>
                  <v-col cols="12" class="d-flex align-center">
                    <strong class="mr-2 mb-3">Select appointment type:</strong>
                    <v-select
                      :items="appointmentTypes"
                      variant="solo"
                      dense
                      class="ma-0 pa-0"
                      v-model="slectedAppinmentType"
                    ></v-select>
                  </v-col>

                  <v-col
                    cols="12"
                    class="pa-0 ma-0"
                    v-if="slectedAppinmentType == 'Accompanied'"
                  >
                    <div
                      style="
                        border-radius: 5px;
                        background-color: #e6e8eb;
                        padding: 10px;
                      "
                    >
                      <v-row no-gutters>
                        <v-col cols="12" md="5">
                          <v-checkbox
                            label="Appointment Date/time"
                            color="red-darken-3"
                            dense
                            v-model="isDateSet"
                            class="ma-0 pa-0"
                          ></v-checkbox>
                        </v-col>

                        <v-col
                          cols="12"
                          md="4"
                          class="d-flex align-center mt-n4"
                        >
                          <input
                            type="date"
                            v-model="eventData.startDate"
                            class="rounded-lg pa-2"
                            style="
                              width: 180px;
                              height: 40px;
                              border: none;
                              outline: none;
                              box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                              margin: 5px;
                            "
                          />
                        </v-col>

                        <v-col
                          cols="12"
                          md="3"
                          class="d-flex align-center mt-n4"
                        >
                          <input
                            type="time"
                            v-model="eventData.startTime"
                            class="rounded-lg pa-2"
                            style="
                              width: 130px;
                              height: 40px;
                              border: none;
                              outline: none;
                              box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                              margin: 5px;
                            "
                          />
                        </v-col>
                      </v-row>

                      <!-- Reduce space between checkboxes -->
                      <v-row no-gutters class="ma-0 pa-0 mt-n10">
                        <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
                          <v-checkbox
                            label="Seller available"
                            color="red-darken-3"
                            hide-details
                            dense
                            v-model="isLandlordAvaliable"
                            class="ma-0 pa-0"
                          ></v-checkbox>

                          <v-checkbox
                            label="Buyer available"
                            color="red-darken-3"
                            dense
                            hide-details
                            v-model="isTenantAvailable"
                            class="ma-0 pa-0 mt-n4"
                          ></v-checkbox>
                        </v-col>
                      </v-row>

                      <v-row no-gutters class="ml-2 mr-2">
                        <v-col cols="12" md="6">
                          <v-combobox
                            v-model="selectedOfficer"
                            :items="officerList"
                            density="compact"
                            variant="solo"
                            dense
                            item-value="staffId"
                            item-title="displayText"
                          ></v-combobox>
                          <!--                  
                                            <v-select :items="officerList" variant="solo" dense
                                            item-value="staffId"
                                            item-title="displayText"
                                                v-model="selectedOfficer" class="ma-0 pa-0"></v-select> -->
                        </v-col>

                        <v-col cols="12" md="6" class="mt-n2">
                          <v-checkbox
                            label="Field Officer available"
                            color="red-darken-3"
                            dense
                            v-model="isFieldOfficerAvailable"
                            class="ma-0 pa-0"
                          ></v-checkbox>
                        </v-col>
                      </v-row>
                      <v-row no-gutters class="ml-2 mr-2 mt-n4">
                        <v-col cols="12" md="2">
                          <p>Keys:</p>
                        </v-col>
                        <v-col cols="12" md="3" class="ml-n10 mt-n4">
                          <v-checkbox
                            label="With Us"
                            color="red-darken-3"
                            dense
                            v-model="isKeyWithUs"
                            class="ma-0 pa-0"
                          ></v-checkbox>
                        </v-col>
                        <v-col cols="12" md="5" class="ml-n5 mt-n4">
                          <v-checkbox
                            label="With the Seller"
                            color="red-darken-3"
                            dense
                            v-model="isKeyWithLandlord"
                            class="ma-0 pa-0"
                          ></v-checkbox>
                        </v-col>
                      </v-row>
                      <v-col cols="12" class="d-flex justify-center mt-n7">
                        <!-- <v-btn class="ma-1" @click="openBuyerAppointmant=true">
                                    Create Appoinment
                                </v-btn> -->

                        <BuyerAppointmentPopUp
                          :calendarList="calendarList"
                          :propertyDetailObj="propertyDetailObj"
                          @appointment-create-clicked="handleCreate"
                          ref="childRef"
                          :dialogVisible="openBuyerAppointmant"
                          :appointmentDetails="{
                            date: eventData.startDate,
                            time: eventData.startTime,
                            officer: selectedOfficer,
                            buyer: selectedBuyer,
                            type: slectedAppinmentType,
                            isDateSet: isDateSet,
                            isFieldOfficerAvailable: isFieldOfficerAvailable,
                            isTenantAvailable: isTenantAvailable,
                            isLandlordAvaliable: isLandlordAvaliable,
                          }"
                        >
                        </BuyerAppointmentPopUp>
                      </v-col>
                    </div>
                  </v-col>

                  <v-col
                    cols="12"
                    class="pa-0 ma-0"
                    v-if="slectedAppinmentType == 'Unaccompanied'"
                  >
                    <div
                      style="
                        border-radius: 5px;
                        background-color: #e6e8eb;
                        padding: 10px;
                      "
                    >
                      <!-- Reduce space between checkboxes -->
                      <v-row no-gutters>
                        <v-col cols="12" md="4">
                          <v-checkbox
                            label="Buyer Name"
                            color="red-darken-3"
                            dense
                            v-model="isTenantNameChecked"
                            class="ma-0 pa-0"
                          ></v-checkbox>
                        </v-col>
                        <v-col cols="12" md="8">
                          <!-- <v-text-field label="Label"  variant="solo" class="rounded-lg pa-2" ></v-text-field> -->
                          <input
                            type="text"
                            class="rounded-lg pa-2"
                            variant="solo"
                            style="min-width: 300px"
                            placeholder="Buyer Name"
                            v-model="tenantName"
                          />
                        </v-col>
                      </v-row>
                      <v-row no-gutters class="mt-n6">
                        <v-col cols="12" md="4">
                          <v-checkbox
                            label="Buyer NIC"
                            color="red-darken-3"
                            dense
                            v-model="isTenantNICChecked"
                            class="ma-0 pa-0"
                          ></v-checkbox>
                        </v-col>
                        <v-col cols="12" md="8">
                          <!-- <v-text-field label="Label"  variant="solo" class="rounded-lg pa-2" ></v-text-field> -->
                          <input
                            type="text"
                            class="rounded-lg pa-2"
                            variant="solo"
                            placeholder="Buyer NIC"
                            v-model="tenantNIC"
                          />
                        </v-col>
                      </v-row>
                      <v-row no-gutters class="mt-n7">
                        <v-col cols="12" md="4">
                          <v-checkbox
                            label="Vehicle Number"
                            color="red-darken-3"
                            dense
                            v-model="isVehicleNumberChecked"
                            class="ma-0 pa-0"
                          ></v-checkbox>
                        </v-col>
                        <v-col cols="12" md="8">
                          <!-- <v-text-field label="Label"  variant="solo" class="rounded-lg pa-2" ></v-text-field> -->
                          <input
                            type="text"
                            class="rounded-lg pa-2"
                            variant="solo"
                            placeholder="Vehicle Number"
                            v-model="vehicleNumber"
                          />
                        </v-col>
                      </v-row>

                      <v-row no-gutters class="mt-n6">
                        <v-col cols="12" md="4" class="mt-n1">
                          <v-checkbox
                            label="Seller Informed"
                            color="red-darken-3"
                            dense
                            v-model="isLandlordInformed"
                            class="ma-0 pa-0"
                          ></v-checkbox>
                        </v-col>

                        <v-col
                          cols="12"
                          md="4"
                          class="d-flex align-center mt-n8"
                        >
                          <input
                            type="date"
                            v-model="eventData.startDate"
                            class="rounded-lg pa-2"
                            style="
                              width: 180px;
                              height: 40px;
                              border: none;
                              outline: none;
                              box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                              margin: 5px;
                            "
                          />
                        </v-col>

                        <v-col
                          cols="12"
                          md="3"
                          class="d-flex align-center mt-n10 ml-n1"
                        >
                          <input
                            type="time"
                            v-model="eventData.startTime"
                            class="rounded-lg pa-2"
                            style="
                              width: 130px;
                              height: 40px;
                              border: none;
                              outline: none;
                              box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                              margin: 5px;
                            "
                          />
                        </v-col>
                      </v-row>

                      <v-row no-gutters class="mt-n5">
                        <v-col cols="12" md="4">
                          <v-checkbox
                            label="Buyer Informed"
                            color="red-darken-3"
                            dense
                            v-model="isTenantInformed"
                            class="ma-0 pa-0"
                          ></v-checkbox>
                        </v-col>
                        <v-col cols="12" md="6">
                          <!-- <v-text-field label="Label"  variant="solo" class="rounded-lg pa-2" ></v-text-field> -->
                          <input
                            type="text"
                            class="rounded-lg pa-2"
                            variant="solo"
                            placeholder="Seller contact number"
                            v-model="tenantInformed"
                          />
                        </v-col>
                      </v-row>

                      <v-col cols="12" class="d-flex justify-center mt-n10">
                        <BuyerAppointmentPopUp
                          :calendarList="calendarList"
                          :propertyDetailObj="propertyDetailObj"
                          @appointment-create-clicked="handleCreate"
                          ref="childRef"
                          :dialogVisible="openBuyerAppointmant"
                          :appointmentDetails="{
                            date: eventData.startDate,
                            time: eventData.startTime,
                            officer: selectedOfficer,
                            buyer: selectedBuyer,
                            type: slectedAppinmentType,
                            tenantInformed: tenantInformed,
                            isTenantInformed: isTenantInformed,
                            isLandlordInformed: isLandlordInformed,
                            vehicleNumber: vehicleNumber,
                            isVehicleNumberChecked: isVehicleNumberChecked,
                            tenantNIC: tenantNIC,
                            isTenantNICChecked: isTenantNICChecked,
                            tenantName: tenantName,
                            isTenantNameChecked: isTenantNameChecked,
                          }"
                        >
                        </BuyerAppointmentPopUp>
                      </v-col>
                    </div>
                  </v-col>
                </v-row>
              </v-expansion-panel-text>
            </v-expansion-panel>
          </v-expansion-panels>
        </v-card-text>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="showPreMarketingPopup"
      scrollable
      persistent
      :overlay="false"
      height="90vh"
      width="60vw"
      transition="dialog-transition"
    >
      <v-card>
        <v-card-title class="text-h5">
          <v-col>
            <v-row>
              <span> Pre Marketing Documents Checklist </span>
              <v-spacer></v-spacer>
              <v-btn
                icon
                @click="
                  showCloseConfirmation(
                    entryPopupTypesEnums.PRE_MARKETING_CHECKLIST
                  )
                "
              >
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
          </v-col>
        </v-card-title>
        <v-card-text>
          <v-row class="rowContainerWrapper">
            <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="this.preMarketingChecklistData.copyOfTitleDeed"
                  class="ma-0 pa-0"
                ></v-checkbox>
                Copy of the Title Deed Or Bimsaviya certificate
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="this.preMarketingChecklistData.titleReport"
                  class="ma-0 pa-0"
                ></v-checkbox>
                Title Report (If Available)
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="this.preMarketingChecklistData.copyOfSurveyPlan"
                  class="ma-0 pa-0"
                ></v-checkbox>
                Copy of Survey Plan/ Blocking out Plan - Approved by Local
                Authority
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="
                    this.preMarketingChecklistData.streetLineCertififcate
                  "
                  class="ma-0 pa-0"
                ></v-checkbox>
                Street/Building Line Certificate (obtained within 3 months)
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="this.preMarketingChecklistData.nonVestingCertificate"
                  class="ma-0 pa-0"
                ></v-checkbox>
                Non-vesting Certificate (obtained within 3 months)
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="this.preMarketingChecklistData.ownershipCertificate"
                  class="ma-0 pa-0"
                ></v-checkbox>
                Ownership Certificate (obtained within 3 months)
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="
                    this.preMarketingChecklistData.copyOfLastAssessmentNotice
                  "
                  class="ma-0 pa-0"
                ></v-checkbox>
                Copy of Last Assessment Notice
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="
                    this.preMarketingChecklistData
                      .copyOfLastAssessmentRatesPaidReceipt
                  "
                  class="ma-0 pa-0"
                ></v-checkbox>
                Copy of Last Assessment Rates Paid Receipt
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="
                    this.preMarketingChecklistData
                      .copiesOfAnyPreviousDeedsPertainingToProperty
                  "
                  class="ma-0 pa-0"
                ></v-checkbox>
                Copies of any Previous Deeds /Case records/ Plans pertaining to
                the property (covering 30 years)
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
                v-if="
                  this.propertyDetailObj.propertyClass == 'HOUSE' ||
                  this.propertyDetailObj.propertyClass == 'APARTMENT'
                "
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="
                    this.preMarketingChecklistData.copyOfApprovedCondominiumPlan
                  "
                  class="ma-0 pa-0"
                ></v-checkbox>
                {{
                  this.propertyDetailObj.propertyClass == "HOUSE"
                    ? "Copy of the Approved Building Plan"
                    : "Copy of Approved Condominium Plan / Layout Plan"
                }}
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
                v-if="this.propertyDetailObj.propertyClass == 'APARTMENT'"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="
                    this.preMarketingChecklistData
                      .copyOfCondominiumDeedOfDeclaration
                  "
                  class="ma-0 pa-0"
                ></v-checkbox>
                Copy of Condominium Deed of Declaration
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
                v-if="this.propertyDetailObj.propertyClass == 'APARTMENT'"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="
                    this.preMarketingChecklistData
                      .condominiumManagementAuthorityCertificate
                  "
                  class="ma-0 pa-0"
                ></v-checkbox>
                Condominium Management Authority Certificate
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
                v-if="this.propertyDetailObj.propertyClass == 'HOUSE'"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="
                    this.preMarketingChecklistData.copyOfCertificateOfConformity
                  "
                  class="ma-0 pa-0"
                ></v-checkbox>
                Copy of Certificate of Conformity (COC)
              </v-row>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper py-2">
            Additional Clearances (Only if Applicable)
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="this.preMarketingChecklistData.zoningApprovals"
                  class="ma-0 pa-0"
                ></v-checkbox>
                Zoning Approvals
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="this.preMarketingChecklistData.udaClearances"
                  class="ma-0 pa-0"
                ></v-checkbox>
                UDA Clearances
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="this.preMarketingChecklistData.nbroImplications"
                  class="ma-0 pa-0"
                ></v-checkbox>
                NBRO Implications
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="this.preMarketingChecklistData.rdaClearances"
                  class="ma-0 pa-0"
                ></v-checkbox>
                RDA Clearances
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="
                    this.preMarketingChecklistData.drainageLineClearances
                  "
                  class="ma-0 pa-0"
                ></v-checkbox>
                Drainage/ Sewerage Line Clearances
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="this.preMarketingChecklistData.ppc"
                  class="ma-0 pa-0"
                ></v-checkbox>
                PPC
              </v-row>
            </v-col>
          </v-row>
          <v-row no-gutters style="display: flex; justify-content: flex-end">
            {{
              "Last Updated: " +
              formatDate(
                preMarketingChecklist?.updatedAt !== 0
                  ? preMarketingChecklist?.updatedAt
                  : preMarketingChecklist?.createdAt
              )
            }}
            <v-col cols="12" class="d-flex justify-center">
              <v-btn
                class="ma-1"
                @click="
                  updateWorklow(
                    'preMarketingChecklist',
                    preMarketingChecklist?.id
                  )
                "
              >
                Save Changes
              </v-btn>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="showOfferPopup"
      scrollable
      persistent
      :overlay="false"
      height="90vh"
      width="60vw"
      transition="dialog-transition"
    >
      <v-card>
        <v-card-title class="text-h5">
          <v-col>
            <v-row>
              <span>
                1. Offer Sheets and Written Confirmation of Offer Acceptance
              </span>
              <v-spacer></v-spacer>
              <v-btn
                icon
                @click="showCloseConfirmation(entryPopupTypesEnums.OFFER_POPUP)"
              >
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
          </v-col>
        </v-card-title>
        <v-card-text>
          <v-expansion-panels>
            <v-expansion-panel
              v-for="(offer, index) in buyerOffers"
              :key="index"
              class="ma-0"
            >
              <v-expansion-panel-title>
                Offer {{ index + 1 }} - {{ formatedDate(offer.createdAt) }}
              </v-expansion-panel-title>
              <v-expansion-panel-text>
                <v-radio-group
                  color="red-darken-3"
                  v-model="offer.data.responseStatus"
                  density="compact"
                  hide-details
                >
                  <v-radio
                    label="Responded"
                    value="Responded"
                    class="ma-0 pa-0"
                  ></v-radio>
                  <v-radio
                    label="Declined"
                    value="Declined"
                    class="ma-0 pa-0"
                  ></v-radio>
                </v-radio-group>

                <div
                  style="
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    justify-content: center;
                  "
                  v-if="offer.data.responseStatus == 'Responded'"
                >
                  <!-- <v-icon size="60"> mdi-upload </v-icon>
                  <p>Drag and drop files here</p> -->
                  <div v-if="!offer.data.responseDoc">
                    <v-btn
                      variant="outlined"
                      style="background-color: white"
                      @click="selectFiles(index)"
                      >Upload PDF</v-btn
                    >
                    <!-- <input
                      :ref="`fileInputAddDocument_${index}`"
                      type="file"
                      style="display: none"
                      @change="onFileChange($event, offer)"
                    /> -->
                    <input
                      :ref="(el) => (fileInputs[index] = el)"
                      type="file"
                      style="display: none"
                      @change="onFileChange($event, offer, index)"
                    />
                  </div>
                  <div v-else>
                    <v-btn
                      variant="outlined"
                      style="background-color: white"
                      @click="viewDocument(offer.data.responseDoc)"
                      >View</v-btn
                    >
                    <v-btn
                      rounded
                      variant="outlined"
                      :color="primaryColor"
                      width="100px"
                      @click.stop="
                        openDeleteConfirmationDialog(
                          offer.data.responseDoc,
                          offer,
                          index
                        )
                      "
                      >Delete</v-btn
                    >
                  </div>
                </div>
                <!-- <v-row no-gutters class="ma-0 pa-0 mt-n2">
                      <v-col cols="12">
                        <v-checkbox
                          label="Offer  and info Sheet sent and client responded"
                          hide-details
                          v-model="offer.data.offerInfoSheetResponded"
                          color="red-darken-3"
                          density="compact"
                          class="ma-0 pa-0 mt-n3"
                        ></v-checkbox>
                      </v-col>
                    </v-row>
                    <v-row no-gutters class="ma-0 pa-0 mt-n2">
                      <v-col cols="12">
                        <v-checkbox
                          label="Client declined to submit an offer"
                          hide-details
                          color="red-darken-3"
                          density="compact"
                          class="ma-0 pa-0 mt-n5"
                          v-model="offer.data.clientDeclinedOffer"
                        ></v-checkbox>
                      </v-col>
                    </v-row> -->
                <v-row no-gutters class="ma-0 pa-0">
                  <v-label>completeness of the offer sheet</v-label>

                  <v-col cols="12">
                    <!-- <v-checkbox
                      label="Occupation / professional background"
                      color="red-darken-3"
                      hide-details
                      density="compact"
                      class="ma-0 pa-0 mt-n3"
                      v-model="offer.data.offerBackground"
                    ></v-checkbox> -->
                    <div style="display: flex; align-items: center; gap: 5px">
                      <!-- <v-checkbox
                        label="Referees"
                        color="red-darken-3"
                        hide-details
                        density="compact"
                        class="ma-0 pa-0"
                        v-model="offer.data.offerReferees"
                      ></v-checkbox>
                      <v-select
                        v-if="offer.data.offerReferees"
                        :items="[1, 2]"
                        variant="solo"
                        hide-details
                        density="compact"
                        style="max-width: 100px !important"
                        class="ma-0 pa-0"
                        v-model="offer.data.offerRefereesCount"
                      ></v-select> -->

                        <v-checkbox
                        label="Personal details - Name/Address/Contact Details"
                        color="red-darken-3"
                        hide-details
                        density="compact"
                        class="ma-0 pa-0"
                        v-model="offer.data.personalDetails "
                      ></v-checkbox>
                   
                    
                    </div>
                         <v-checkbox
                        label="Offer"
                        color="red-darken-3"
                        hide-details
                        density="compact"
                        class="ma-0 pa-0"
                        v-model="offer.data.offer"
                      ></v-checkbox>

                    <!-- <v-checkbox
                      label="Current Seller"
                      color="red-darken-3"
                      hide-details
                      density="compact"
                      class="ma-0 pa-0 mt-n2"
                      v-model="offer.data.offerCurrentLandlord"
                    ></v-checkbox> -->
                    <!-- <v-radio-group
                          color="red-darken-3"
                          v-model="offer.data.currentLandlordInfoOfTenant"
                        >
                          <v-radio
                            label="Provided"
                            value="Provided"
                            class="ma-0 pa-0 mt-n1"
                          ></v-radio>
                          <v-radio
                            label="Not applicable"
                            value="Not applicable"
                            class="ma-0 pa-0 mt-n3"
                          ></v-radio>
                        </v-radio-group> -->
                  </v-col>
                </v-row>
                <v-expansion-panels
                  expand
                  focusable
                  style="width: 100%; padding: 0px; margin: 0px"
                >
                  <v-expansion-panel>
                    <v-expansion-panel-title>
                      Offer Details:
                    </v-expansion-panel-title>
                    <v-expansion-panel-text>
                      <v-row no-gutters class="ma-0 pa-0">
                        <v-col cols="12">
                          <v-checkbox
                            label="Share Offer with Seller"
                            color="red-darken-3"
                            density="compact"
                            class="ma-0 pa-0"
                            v-model="offer.data.shareOfferwithLandlord"
                          ></v-checkbox>
                        </v-col>
                      </v-row>

                      <v-row no-gutters class="ma-0 pa-0">
                        <v-label>Received Feedback from Seller </v-label>
                        <v-col cols="12">
                          <v-radio-group
                            color="red-darken-3"
                            v-model="offer.data.receivedFeedback"
                            density="compact"
                            hide-details
                          >
                            <v-radio
                              label="Agreed"
                              value="Agreed"
                              class="ma-0 pa-0"
                              density="compact"
                              hide-details
                            ></v-radio>
                            <v-radio
                              label="Disagreed"
                              value="Disagreed"
                              class="ma-0 pa-0"
                              density="compact"
                              hide-details
                            ></v-radio>
                            <v-radio
                              label="Negotiable"
                              value="Negotiable"
                              class="ma-0 pa-0"
                              density="compact"
                              hide-details
                            ></v-radio>
                          </v-radio-group>
                        </v-col>
                      </v-row>
                      <v-expansion-panels
                        expand
                        focusable
                        v-model="offerRemarksPanal"
                      >
                        <v-expansion-panel>
                          <v-expansion-panel-title>
                            Negotiate Terms Checklist(Seller’s Remarks):
                          </v-expansion-panel-title>
                          <v-expansion-panel-text>
                            <p class="ma-1">
                              Based on the Seller’s feedback, please check the
                              items that require nogotiation.
                            </p>
                            <v-row no-gutters class="ma-0 pa-0">
                              <v-col cols="12" md="18" class="d-flex">
                                <div>
                                  <v-checkbox
                                    label="Price"
                                    color="red-darken-3"
                                    density="compact"
                                    hide-details
                                    v-model="offer.data.isPriceCheckedLR"
                                    class="ma-0 pa-0 mr-2"
                                  ></v-checkbox>
                                </div>

                                <div>
                                  <v-text-field
                                    v-model="offer.data.priceLRFormatted"
                                    class="pa-0"
                                    style="width: 150px; height: 30px"
                                    hide-details
                                    density="compact"
                                    variant="outlined"
                                    v-on:keypress="
                                      blockFirstZero($event, 'priceLR', offer)
                                    "
                                    @input="onInput($event, 'priceLR', offer)"
                                  ></v-text-field>
                                </div>
                              </v-col>
                            </v-row>
                            <v-row no-gutters class="ma-0 pa-0">
                              <v-checkbox
                                label="Sale Terms"
                                color="red-darken-3"
                                v-model="offer.data.IsSaleTermCheckedLR"
                                density="compact"
                                hide-details
                                class="ma-0 pa-0"
                              ></v-checkbox>

                              <v-textarea
                                variant="outlined"
                                density="compact"
                                hide-details
                                placeholder="Sale Terms"
                                v-model="offer.data.saleTermsLR"
                                class="ml-2"
                                auto-grow
                              >
                              </v-textarea>
                            </v-row>
                            <v-row no-gutters class="ma-0 pa-0">
                              <v-col cols="12" md="18" class="d-flex">
                                <div>
                                  <!-- <v-checkbox
                                    label="Security Deposit"
                                    color="red-darken-3"
                                    density="compact"
                                    hide-details
                                    v-model="offer.data.IsSecurityDepositLR"
                                    class="ma-0 pa-0 mr-2"
                                  ></v-checkbox> -->
                                </div>

                                <!-- <div>
                                  <v-text-field
                                    v-model="
                                      offer.data.securityDepositLRFormatted
                                    "
                                    class="pa-0"
                                    style="width: 150px; height: 30px"
                                    hide-details
                                    density="compact"
                                    variant="outlined"
                                    v-on:keypress="
                                      blockFirstZero(
                                        $event,
                                        'securityDepositLR',
                                        offer
                                      )
                                    "
                                    @input="
                                      onInput(
                                        $event,
                                        'securityDepositLR',
                                        offer
                                      )
                                    "
                                  ></v-text-field>
                                </div> -->
                              </v-col>
                            </v-row>
                            <v-row no-gutters class="ma-0 pa-0">
                              <v-col cols="12" md="10" class="d-flex">
                                <div>
                                  <v-checkbox
                                    label="Settlement date"
                                    color="red-darken-3"
                                    density="compact"
                                    hide-details
                                    v-model="offer.data.IsdateOfSalesLR"
                                    class="ma-0 pa-0 mr-2"
                                  ></v-checkbox>
                                </div>
                                <!-- </v-col>
                                  <v-col cols="12" md="4" class="ml-1"> -->
                                <div>
                                  <input
                                    type="date"
                                    v-model="offer.data.dateOfSalesLR"
                                    class="rounded-lg pa-2"
                                    style="
                                      width: 150px;
                                      height: 50px;
                                      border: none;
                                      outline: none;
                                      box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                                    "
                                    density="compact"
                                  />
                                </div>

                               
                              </v-col>
                            </v-row>

                              <v-row no-gutters class="ma-0 pa-0">
                              <v-col cols="12" md="10" class="d-flex">
                                <div>
                                  <v-checkbox
                                    label="Lawyer"
                                    color="red-darken-3"
                                    density="compact"
                                    hide-details
                                    v-model="offer.data.isLawyerLR"
                                    class="ma-0 pa-0 mr-2"
                                  ></v-checkbox>
                                </div>
                                <!-- </v-col>
                                  <v-col cols="12" md="4" class="ml-1"> -->
                            
                                    <div>
                                  <v-text-field
                                    v-model="offer.data.LawyerLR"
                                    class="pa-0"
                                    style="width: 150px; height: 30px"
                                    hide-details
                                    density="compact"
                                    variant="outlined"
                                
                                  ></v-text-field>
                                </div>

                               
                              </v-col>
                            </v-row>
                            
                              <v-row no-gutters class="ma-0 pa-0">
                              <v-col cols="12" md="10" class="d-flex">
                                <div>
                                  <v-checkbox
                                    label="Bank"
                                    color="red-darken-3"
                                    density="compact"
                                    hide-details
                                    v-model="offer.data.isBankLR"
                                    class="ma-0 pa-0 mr-2"
                                  ></v-checkbox>
                                </div>
                                <!-- </v-col>
                                  <v-col cols="12" md="4" class="ml-1"> -->
                            
                                    <div>
                                  <v-text-field
                                    v-model="offer.data.BankLR"
                                    class="pa-0"
                                    style="width: 150px; height: 30px"
                                    hide-details
                                    density="compact"
                                    variant="outlined"
                                
                                  ></v-text-field>
                                </div>

                               
                              </v-col>
                            </v-row>
                            <v-row no-gutters class="ma-0 pa-0">
                              <v-radio-group
                                color="red-darken-3"
                                v-model="offer.data.termsStatusLR"
                                :disabled="isLRDisabled(index)"
                              >
                                <v-radio
                                  label="Terms agreed by Buyer"
                                  value="Terms agreed by Buyer"
                                  class="ma-0 pa-0"
                                ></v-radio>
                                <v-radio
                                  label="Offer withdrawn"
                                  value="Offer withdrawn"
                                  class="ma-0 pa-0"
                                ></v-radio>
                                <v-radio
                                  label="Counter offer Forwarded to Buyer"
                                  value="Counter offer Forwarded to Buyer"
                                  class="ma-0 pa-0"
                                ></v-radio>
                              </v-radio-group>
                            </v-row>
                            <v-row no-gutters class="ma-0 pa-0">
                              <v-col cols="12" md="18" class="d-flex">
                                <div>
                                  <v-checkbox
                                    label="Buyer or seller agree to the last proposed Counter Offer by the counterpart"
                                    color="red-darken-3"
                                    density="compact"
                                    hide-details
                                    v-model="
                                      offer.data.isAgreedToCounterOfferLR
                                    "
                                    class="ma-0 pa-0 mr-2"
                                  ></v-checkbox>
                                </div>
                              </v-col>
                            </v-row>
                          </v-expansion-panel-text>
                        </v-expansion-panel>
                        <v-expansion-panel>
                          <v-expansion-panel-title>
                            Negotiate Terms Checklist(Buyer’s Remarks):
                          </v-expansion-panel-title>
                          <v-expansion-panel-text>
                            <p class="ma-1">
                              Based on the Buyer’s feedback, please check the
                              items that require nogotiation.
                            </p>
                            <v-row no-gutters class="ma-0 pa-0">
                              <v-col cols="12" md="18" class="d-flex">
                                <div>
                                  <v-checkbox
                                    label="Price"
                                    color="red-darken-3"
                                    density="compact"
                                    hide-details
                                    v-model="offer.data.isPriceCheckedTR"
                                    class="ma-0 pa-0 mr-2"
                                  ></v-checkbox>
                                </div>

                                <div>
                                  <v-text-field
                                    v-model="offer.data.priceTRFormatted"
                                    class="pa-0"
                                    style="width: 150px; height: 30px"
                                    hide-details
                                    density="compact"
                                    variant="outlined"
                                    v-on:keypress="
                                      blockFirstZero($event, 'priceTR', offer)
                                    "
                                    @input="onInput($event, 'priceTR', offer)"
                                  ></v-text-field>
                                </div>
                              </v-col>
                            </v-row>
                            <v-row no-gutters class="ma-0 pa-0">
                              <v-checkbox
                                label="Sale Terms"
                                color="red-darken-3"
                                v-model="offer.data.IsSaleTermCheckedTR"
                                density="compact"
                                hide-details
                                class="ma-0 pa-0"
                              ></v-checkbox>

                              <v-textarea
                                variant="outlined"
                                density="compact"
                                hide-details
                                placeholder="Sale Terms"
                                v-model="offer.data.saleTermsTR"
                                class="ml-2"
                                auto-grow
                              >
                              </v-textarea>
                            </v-row>
                            <v-row no-gutters class="ma-0 pa-0">
                              <v-col cols="12" md="18" class="d-flex">
                                <!-- <div>
                                  <v-checkbox
                                    label="Security Deposit"
                                    color="red-darken-3"
                                    density="compact"
                                    hide-details
                                    v-model="offer.data.IsSecurityDepositTR"
                                    class="ma-0 pa-0 mr-2"
                                  ></v-checkbox>
                                </div> -->

                                <!-- <div>
                                  <v-text-field
                                    v-model="
                                      offer.data.securityDepositTRFormatted
                                    "
                                    class="pa-0"
                                    style="width: 150px; height: 30px"
                                    hide-details
                                    density="compact"
                                    variant="outlined"
                                    v-on:keypress="
                                      blockFirstZero(
                                        $event,
                                        'securityDepositTR',
                                        offer
                                      )
                                    "
                                    @input="
                                      onInput(
                                        $event,
                                        'securityDepositTR',
                                        offer
                                      )
                                    "
                                  ></v-text-field>
                                </div> -->
                              </v-col>
                            </v-row>
                            <v-row no-gutters class="ma-0 pa-0">
                              <v-col cols="12" md="10" class="d-flex">
                                <div>
                                  <v-checkbox
                                    label="Settlement date"
                                    color="red-darken-3"
                                    density="compact"
                                    hide-details
                                    v-model="offer.data.IsdateOfSalesTR"
                                    class="ma-0 pa-0 mr-2"
                                  ></v-checkbox>
                                </div>
                                <!-- </v-col>
                                  <v-col cols="12" md="4" class="ml-1"> -->
                                <div>
                                  <input
                                    type="date"
                                    v-model="offer.data.dateOfSalesTR"
                                    class="rounded-lg pa-2"
                                    style="
                                      width: 150px;
                                      height: 50px;
                                      border: none;
                                      outline: none;
                                      box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                                    "
                                    density="compact"
                                  />
                                </div>
                              </v-col>
                            </v-row>
                         

                              <v-row no-gutters class="ma-0 pa-0">
                              <v-col cols="12" md="10" class="d-flex">
                                <div>
                                  <v-checkbox
                                    label="Lawyer"
                                    color="red-darken-3"
                                    density="compact"
                                    hide-details
                                    v-model="offer.data.isLawyerTR"
                                    class="ma-0 pa-0 mr-2"
                                  ></v-checkbox>
                                </div>
                                <!-- </v-col>
                                  <v-col cols="12" md="4" class="ml-1"> -->
                            
                                    <div>
                                  <v-text-field
                                    v-model="offer.data.LawyerTR"
                                    class="pa-0"
                                    style="width: 150px; height: 30px"
                                    hide-details
                                    density="compact"
                                    variant="outlined"
                                
                                  ></v-text-field>
                                </div>

                               
                              </v-col>
                            </v-row>
                          

                              <v-row no-gutters class="ma-0 pa-0">
                              <v-col cols="12" md="10" class="d-flex">
                                <div>
                                  <v-checkbox
                                    label="Bank"
                                    color="red-darken-3"
                                    density="compact"
                                    hide-details
                                    v-model="offer.data.isBankTR"
                                    class="ma-0 pa-0 mr-2"
                                  ></v-checkbox>
                                </div>
                                <!-- </v-col>
                                  <v-col cols="12" md="4" class="ml-1"> -->
                            
                                    <div>
                                  <v-text-field
                                    v-model="offer.data.BankTR"
                                    class="pa-0"
                                    style="width: 150px; height: 30px"
                                    hide-details
                                    density="compact"
                                    variant="outlined"
                                
                                  ></v-text-field>
                                </div>

                               
                              </v-col>
                            </v-row>
                            <v-row no-gutters class="ma-0 pa-0">
                              <v-radio-group
                                color="red-darken-3"
                                v-model="offer.data.termsStatusTR"
                                :disabled="isTRDisabled(index)"
                              >
                                <v-radio
                                  label="Terms agreed by Seller"
                                  value="Terms agreed by Seller"
                                  class="ma-0 pa-0"
                                ></v-radio>
                                <v-radio
                                  label="Offer withdrawn"
                                  value="Offer withdrawn"
                                  class="ma-0 pa-0"
                                ></v-radio>
                                <v-radio
                                  label="Counter offer Forwarded to Seller"
                                  value="Counter offer Forwarded to Seller"
                                  class="ma-0 pa-0"
                                ></v-radio>
                              </v-radio-group>
                            </v-row>
                            <v-row no-gutters class="ma-0 pa-0">
                              <v-col cols="12" md="18" class="d-flex">
                                <div>
                                  <v-checkbox
                                    label="Buyer or seller agree to the last proposed Counter Offer by the counterpart"
                                    color="red-darken-3"
                                    density="compact"
                                    hide-details
                                    v-model="
                                      offer.data.isAgreedToCounterOfferTR
                                    "
                                    class="ma-0 pa-0 mr-2"
                                  ></v-checkbox>
                                </div>
                              </v-col>
                            </v-row>
                          </v-expansion-panel-text>
                        </v-expansion-panel>
                      </v-expansion-panels>
                    </v-expansion-panel-text>
                  </v-expansion-panel>
                </v-expansion-panels>

                <v-row
                  no-gutters
                  style="display: flex; justify-content: flex-end"
                >
                  {{
                    "Last Updated: " +
                    formatDate(
                      offer?.updatedAt !== 0
                        ? offer?.updatedAt
                        : offer?.createdAt
                    )
                  }}
                  <v-col cols="12" class="d-flex justify-center">
                    <v-btn class="ma-1" @click="updateOfferSheet(offer, index)">
                      Save Changes
                    </v-btn>
                  </v-col>
                </v-row>
              </v-expansion-panel-text>
            </v-expansion-panel>
          </v-expansion-panels>
        </v-card-text>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="showAppointmentOfAttorneysPopup"
      scrollable
      persistent
      :overlay="false"
      height="90vh"
      width="60vw"
      transition="dialog-transition"
    >
      <v-card>
        <v-card-title class="text-h5">
          <v-col>
            <v-row>
              <span> 2. Appointment of Attorneys </span>
              <v-spacer></v-spacer>
              <v-btn
                icon
                @click="
                  showCloseConfirmation(
                    entryPopupTypesEnums.APPOINTMENT_OF_ATTORNEYS_POPUP
                  )
                "
              >
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
          </v-col>
        </v-card-title>
        <v-card-text>
          <AppointmentOfAttorneys
            :pid="propertyDetailObj.pid"
            :buyerId="selectedBuyer.buyerId"
            :sellerId="propertyDetailObj.sellerId"
            @close-panel="closeConfirmation"
            ref="attorneyAppointmentRef"
            @data-loaded="setTempEntryObject"
          />
        </v-card-text>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="showDocumentsPopup"
      scrollable
      persistent
      :overlay="false"
      height="90vh"
      width="60vw"
      transition="dialog-transition"
    >
      <v-card>
        <v-card-title class="text-h5">
          <v-col>
            <v-row>
              <span> 3. Documents </span>
              <v-spacer></v-spacer>
              <v-btn
                icon
                @click="
                  showCloseConfirmation(entryPopupTypesEnums.DOCUMENTS_POPUP)
                "
              >
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
          </v-col>
        </v-card-title>
        <v-card-text>
          <DocumentsPopup
            :pid="propertyDetailObj.pid"
            :buyerId="selectedBuyer.buyerId"
            :sellerId="propertyDetailObj.sellerId"
            :pClass="propertyDetailObj.propertyClass"
            :documents="propertyDetailObj.documents"
            @close-panel="closeConfirmation"
            ref="docementsRef"
            @data-loaded="setTempEntryObject"
          />
        </v-card-text>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="showTitleSearchPopup"
      scrollable
      persistent
      :overlay="false"
      height="90vh"
      width="60vw"
      transition="dialog-transition"
    >
      <v-card>
        <v-card-title class="text-h5">
          <v-col>
            <v-row>
              <span> 4. Title Search and Legal Due Diligence </span>
              <v-spacer></v-spacer>
              <v-btn
                icon
                @click="
                  showCloseConfirmation(entryPopupTypesEnums.TITLE_SEARCH)
                "
              >
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
          </v-col>
        </v-card-title>
        <v-card-text>
          <TitleSearch
            :pid="propertyDetailObj.pid"
            :buyerId="selectedBuyer.buyerId"
            :sellerId="propertyDetailObj.sellerId"
            @close-panel="closeConfirmation"
            ref="titleSearchRef"
            @data-loaded="setTempEntryObject"
          />
        </v-card-text>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="showReceivingFeedbackPopup"
      scrollable
      persistent
      :overlay="false"
      height="90vh"
      width="60vw"
      transition="dialog-transition"
    >
      <v-card>
        <v-card-title class="text-h5">
          <v-col>
            <v-row style="display: flex; justify-content: space-between">
              <div
                style="
                  display: flex;
                  white-space: normal;
                  word-break: break-word;
                "
              >
                5. Receiving Feedback of Title from the Notary/Lending
                Institution (list of possible issues)
              </div>
              <v-btn
                icon
                @click="
                  showCloseConfirmation(entryPopupTypesEnums.RECEIVING_FEEDBACK)
                "
              >
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
          </v-col>
        </v-card-title>
        <v-card-text>
          <ReceivingFeedback
            :pid="propertyDetailObj.pid"
            :buyerId="selectedBuyer.buyerId"
            :sellerId="propertyDetailObj.sellerId"
            @close-panel="closeConfirmation"
            ref="receivingFeedbackRef"
            @data-loaded="setTempEntryObject"
          />
        </v-card-text>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="showAdditionalFollowupPopup"
      scrollable
      persistent
      :overlay="false"
      height="90vh"
      width="60vw"
      transition="dialog-transition"
    >
      <v-card>
        <v-card-title class="text-h5">
          <v-col>
            <v-row style="display: flex; justify-content: space-between">
              <div
                style="
                  display: flex;
                  white-space: normal;
                  word-break: break-word;
                "
              >
                6. Additional Follow Ups -Mortgage related
              </div>
              <v-btn
                icon
                @click="
                  showCloseConfirmation(
                    entryPopupTypesEnums.ADDITIONAL_FOLLOWUP
                  )
                "
              >
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
          </v-col>
        </v-card-title>
        <v-card-text>
          <AdditionalFollowup
            :pid="propertyDetailObj.pid"
            :buyerId="selectedBuyer.buyerId"
            :sellerId="propertyDetailObj.sellerId"
            @close-panel="closeConfirmation"
            ref="additonalFollowupRef"
            @data-loaded="setTempEntryObject"
          />
        </v-card-text>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="showSalesAndPurchasesPopup"
      scrollable
      persistent
      :overlay="false"
      height="90vh"
      width="60vw"
      transition="dialog-transition"
    >
      <v-card>
        <v-card-title class="text-h5">
          <v-col>
            <v-row style="display: flex; justify-content: space-between">
              <div
                style="
                  display: flex;
                  white-space: normal;
                  word-break: break-word;
                "
              >
                7. Sale and Purchase Agreement (SPA)
              </div>
              <v-btn
                icon
                @click="
                  showCloseConfirmation(
                    entryPopupTypesEnums.SALES_AND_PURCHASES
                  )
                "
              >
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
          </v-col>
        </v-card-title>
        <v-card-text>
          <SalesAndPurchaseAgreement
            :pid="propertyDetailObj.pid"
            :buyerId="selectedBuyer.buyerId"
            :sellerId="propertyDetailObj.sellerId"
            @close-panel="closeConfirmation"
            ref="salesAndPurchasesRef"
            @data-loaded="setTempEntryObject"
          />
        </v-card-text>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="showFinalArrangementPopup"
      scrollable
      persistent
      :overlay="false"
      height="90vh"
      width="60vw"
      transition="dialog-transition"
    >
      <v-card>
        <v-card-title class="text-h5">
          <v-col>
            <v-row style="display: flex; justify-content: space-between">
              <div
                style="
                  display: flex;
                  white-space: normal;
                  word-break: break-word;
                "
              >
                8. Transaction Finalisation
              </div>
              <v-btn
                icon
                @click="
                  showCloseConfirmation(entryPopupTypesEnums.FINAL_ARRANGEMENTS)
                "
              >
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
          </v-col>
        </v-card-title>
        <v-card-text>
          <FinalArrangement
            :pid="propertyDetailObj.pid"
            :buyerId="selectedBuyer.buyerId"
            :sellerId="propertyDetailObj.sellerId"
            @close-panel="showFinalArrangementPopup = false"
            ref="finalArrangementRef"
            @data-loaded="setTempEntryObject"
          />
        </v-card-text>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="showPostTransactionFlollowUpPopup"
      scrollable
      persistent
      :overlay="false"
      height="90vh"
      width="60vw"
      transition="dialog-transition"
    >
      <v-card>
        <v-card-title class="text-h5">
          <v-col>
            <v-row style="display: flex; justify-content: space-between">
              <div
                style="
                  display: flex;
                  white-space: normal;
                  word-break: break-word;
                "
              >
                9. Post Transaction Followup
              </div>
              <v-btn
                icon
                @click="
                  showCloseConfirmation(
                    entryPopupTypesEnums.POST_TRANSACTION_FOLLWUP
                  )
                "
              >
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
          </v-col>
        </v-card-title>
        <v-card-text>
          <PostTransactionFlollowUp
            :pid="propertyDetailObj.pid"
            :buyerId="selectedBuyer.buyerId"
            :sellerId="propertyDetailObj.sellerId"
            @close-panel="showPostTransactionFlollowUpPopup = false"
            ref="postTransactionFlollowUpRef"
            @data-loaded="setTempEntryObject"
          />
        </v-card-text>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="showRemovingAdvertisementPopup"
      scrollable
      persistent
      :overlay="false"
      height="90vh"
      width="60vw"
      transition="dialog-transition"
    >
      <v-card>
        <v-card-title class="text-h5">
          <v-col>
            <v-row style="display: flex; justify-content: space-between">
              <div
                style="
                  display: flex;
                  white-space: normal;
                  word-break: break-word;
                "
              >
                10. Removing Advertisements
              </div>
              <v-btn
                icon
                @click="
                  showCloseConfirmation(
                    entryPopupTypesEnums.REMOVING_ADVERTISEMENTS
                  )
                "
              >
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
          </v-col>
        </v-card-title>
        <v-card-text>
          <RemovingAdvertisement
            :pid="propertyDetailObj.pid"
            :buyerId="selectedBuyer.buyerId"
            :sellerId="propertyDetailObj.sellerId"
            @close-panel="showRemovingAdvertisementPopup = false"
            ref="removingAdvertisementRef"
            @data-loaded="setTempEntryObject"
          />
        </v-card-text>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="showBrokerFeeSettlementPopup"
      scrollable
      persistent
      :overlay="false"
      height="90vh"
      width="60vw"
      transition="dialog-transition"
    >
      <v-card>
        <v-card-title class="text-h5">
          <v-col>
            <v-row style="display: flex; justify-content: space-between">
              <div
                style="
                  display: flex;
                  white-space: normal;
                  word-break: break-word;
                "
              >
                11. Broker Fee Settlement
              </div>
              <v-btn
                icon
                @click="
                  showCloseConfirmation(
                    entryPopupTypesEnums.BROKER_FEE_SETTLEMENT
                  )
                "
              >
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
          </v-col>
        </v-card-title>
        <v-card-text>
          <BrokerFeeSettlement
            :pid="propertyDetailObj.pid"
            :buyerId="selectedBuyer.buyerId"
            :sellerId="propertyDetailObj.sellerId"
            @close-panel="showBrokerFeeSettlementPopup = false"
            ref="brokerFeeSettlementRef"
            @data-loaded="setTempEntryObject"
          />
        </v-card-text>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="showCloseConfirmationPopup"
      persistent
      :overlay="false"
      max-width="500px"
      transition="dialog-transition"
    >
      <v-card>
        <v-card-title class="text-h5">
          <v-col>
            <v-row>
              <span>Close Confirmation</span>
              <v-spacer></v-spacer>
              <v-btn icon @click="showCloseConfirmationPopup = false">
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
          </v-col>
        </v-card-title>
        <v-card-text>
          Are you sure you want to close this without saving changes?
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="showCloseConfirmationPopup = false"
            >Cancel</v-btn
          >
          <v-btn color="error" @click="closeConfirmation()">Close</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <ClauseSelectPopupNew
      v-model="showAgreementClauseSelectPopupNew"
      :selectedBuyer="selectedBuyer"
      :selectedProperty="propertyDetailObj"
      :id="salesAndPurchasesAgreementId"
      :key="salesAndPurchasesAgreementId"
      docType="SELL"
      @closed="
        () => {
          loadWorkflow('salesAndPurchasesWorkflow');
        }
      "
    />
    <LoadingComponent :loadingText="'Please Wait...'" :loading="loading" />
    <PdfViewerDialog
      :title="'View PDF'"
      :viewItem="viewItem"
      :showDialog="showPdfDialog"
      @close-dialog="closePdfDialog"
    />
    <ImageViewerDialog
      :title="'View Image'"
      :viewItem="viewItem"
      :showDialog="showImageDialog"
      @close-dialog="closeImageDialog"
    />
    <v-dialog
      v-model="showDeleteConfirmationDialog"
      persistent
      :overlay="false"
      max-width="500px"
      transition="dialog-transition"
    >
      <v-card>
        <v-card-title class="text-h5">
          <v-col>
            <v-row>
              <span>Delete Document</span>
              <v-spacer></v-spacer>
              <v-btn icon @click="closeDeleteConfirmationDialog">
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
          </v-col>
        </v-card-title>
        <v-card-text>
          Are you sure you want to delete this document and save changes?
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="closeDeleteConfirmationDialog"
            >Cancel</v-btn
          >
          <v-btn color="error" @click="deleteDocument(selectedDocument)"
            >Yes</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";

import CommonFunctions from "@/commons/CommonFunctions";
import BuyerAppointmentPopUp from "./BuyerAppointmentPopUp.vue";
import AppointmentOfAttorneys from "./SellWorkflowComponents/AppointmentOfAttorneys.vue";
import DocumentsPopup from "./SellWorkflowComponents/DocumentsPopup.vue";
import TitleSearch from "./SellWorkflowComponents/TitleSearch.vue";
import ReceivingFeedback from "./SellWorkflowComponents/ReceivingFeedback.vue";
import AdditionalFollowup from "./SellWorkflowComponents/AdditionalFollowup.vue";
import SalesAndPurchaseAgreement from "./SellWorkflowComponents/SalesAndPurchaseAgreement.vue";
import FinalArrangement from "./SellWorkflowComponents/FinalArrangement.vue";
import PostTransactionFlollowUp from "./SellWorkflowComponents/PostTransactionFlollowUp.vue";
import RemovingAdvertisement from "./SellWorkflowComponents/RemovingAdvertisement.vue";
import BrokerFeeSettlement from "./SellWorkflowComponents/BrokerFeeSettlement.vue";
// import InventoryCreatePopup from "./popups/InventoryCreatePopup.vue";
// import InventoryViewPopup from "./popups/InventoryViewPopup.vue";
// import complianceChecklist from "./complianceChecklist.vue";

import ClauseSelectPopupNew from "./popups/ClauseSelectPopupNew.vue";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";
import PdfViewerDialog from "@/components/mediaViewers/PdfViewerDialog.vue";
import ImageViewerDialog from "@/components/mediaViewers/ImageViewerDialog.vue";

// import PostTransactionFollowup from "./postTransactionFollowup.vue";
// import PropertyReservation from "./PropertyReservation.vue";
// import FinalizingTransaction from "./FinalizingTransaction.vue";
import {
  WorkFlowEnums,
  RichTextEditorEnums,
  UserRoleEnums,
  CommonEnums,
  PropertyTypeEnums,
} from "@/commons/enums";
import { mapActions, mapGetters } from "vuex";
import AddOffer from "./AddOffer.vue";
// import RichTextEditorPopup from "./popups/RichTextEditorPopup.vue";

// import InvoicePopup from "./popups/InvoicePopup.vue";

export default {
  components: {
    BuyerAppointmentPopUp,
    AppointmentOfAttorneys,
    DocumentsPopup,
    TitleSearch,
    ReceivingFeedback,
    AdditionalFollowup,
    SalesAndPurchaseAgreement,
    FinalArrangement,
    PostTransactionFlollowUp,
    RemovingAdvertisement,
    BrokerFeeSettlement,

    // InventoryCreatePopup,
    AddOffer,
    // InventoryViewPopup,
    // RichTextEditorPopup,
    // complianceChecklist,

    // PostTransactionFollowup,
    ClauseSelectPopupNew,
    LoadingComponent,
    PdfViewerDialog,
    ImageViewerDialog,
    // InvoicePopup,
    // PropertyReservation,
    // FinalizingTransaction,
  },
  data() {
    return {
      WorkFlowEnums,
      RichTextEditorEnums,
      UserRoleEnums,
      primaryColor: ColorVariables.mainTxtColor,

      showInventryPopup: false,
      showInventryViewPopup: false,
      securityDepositLR: null,
      securityDepositLRFormatted: null,
      securityDepositTR: null,
      securityDepositTRFormatted: null,

      legalAgreementId: null,
      legalAgreementWorkflow: null,
      legalAgreement: null,

      salesAndPurchasesAgreementId: null,
      salesAndPurchasesWorkflow: null,
      salesAndPurchasesAgreement: null,

      showAgreementClauseSelectPopupNew: false,
      showInvoicePopup: false,
      legalAgreementObject: {
        preparedBy: null,
        panelNotaryName: null,
        sharedWithLandlord: false,
        landLordAgreed: false,
        sharedWithTenant: false,
        tenantAgreed: false,
      },
      invoiceWorkflow: null,
      invoiceId: null,
      invoiceDocument: null,
      showRichTextEditorPopup: false,
      showRichTextEditorPopupEdit: false,
      showRichTextEditorInvoicePopup: false,
      showRichTextEditorInvoicePopupEdit: false,
      openBuyerAppointmant: false,
      openLeaseAgreementAppointmant: false,
      isDateSet: false,
      isLandlordAvaliable: false,
      isTenantAvailable: false,
      isFieldOfficerAvailable: false,
      fieldOfficer: null,
      isKeyWithUs: false,
      isKeyWithLandlord: false,
      isTenantNameChecked: false,
      tenantName: null,
      isTenantNICChecked: false,
      tenantNIC: null,
      vehicleNumber: null,
      isLandlordInformed: false,
      inventoryWorkflow: {
        data: {
          sharedWithlandLord: false,
          landLordApproved: false,
          deliveredToLandlord: false,
        },
      },
      inventoryItems: [],
      inventoryWorkflowId: null,
      appointmetStatus: null,
      isAccompaniedLandlordMobile: false,
      isUnaccompaniedLandlordMobile: false,
      tenantInformed: null,
      isVehicleNumberChecked: false,
      isTenantInformed: false,
      landlordContact: null,
      buyerAppoinments: [],
      appointmentCount: null,
      addAppointmet: false,
      appointmentTypes: ["Accompanied", "Unaccompanied"],
      slectedAppinmentType: null,
      preMarketingChecklist: {},
      preMarketingChecklistData: {
        copyOfTitleDeed: false,
        titleReport: false,
        copyOfSurveyPlan: false,
        streetLineCertififcate: false,
        nonVestingCertificate: false,
        ownershipCertificate: false,
        copyOfLastAssessmentNotice: false,
        copyOfLastAssessmentRatesPaidReceipt: false,
        copiesOfAnyPreviousDeedsPertainingToProperty: false,
        copyOfApprovedCondominiumPlan: false,
        copyOfCondominiumDeedOfDeclaration: false,
        condominiumManagementAuthorityCertificate: false,
        copyOfCertificateOfConformity: false,
        zoningApprovals: false,
        udaClearances: false,
        nbroImplications: false,
        rdaClearances: false,
        drainageLineClearances: false,
        ppc: false,
      },
      offerList: ["offer1", "offer2"],
      templates: ["Template 1", "Template 2"],
      offerCount: null,
      eventData: {
        startDate: "",
        startTime: "",
      },
      officerList: ["officer 1", "officer 2"],
      selectedOfficer: null,
      openPanel: null,
      offerPanel: null,
      openPanelTenant: null,
      openAppointmetPanal: null,
      openleaseASChecklistPanal: null,
      openLeaseAgreementPreparation: null,
      openEmailContent: null,
      openLeaseAgreement: null,
      openTransactionCoordination: null,
      openTransactionObservations: null,
      leaseAgreementStatusChecklist: null,
      openPostTransactionFollowup: null,
      openInvoice: null,
      inventoryPanal: null,
      addpanal: null,
      tenantVettingList: [],
      Employeeverify: {
        IsTenantvettingapproved: false,
        companyStatus: null,
        landlordVerification: null,
        referralCheck: null,
        financialReview: null,
        boardResolution: null,
        form01: null,
        form15: null,
        form20: null,
        Articles: null,
        BRC: null,
      },
      leaseAgreeementStatus: {
        isLandlordAgreed: false,
        isTenantAgreed: false,
        isRequestAdvancePaymentfromTenant: false,
      },
      leaseAgreemetStatusList: [],
      buyerOffers: [],
      initBuyerOffers: [],
      transactionList: [],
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
      depositLR: null,
      depositTR: null,
      showSellerMsg: false,
      showBuyerMsg: false,
      openPropertyReservation: null,
      offerRemarksPanal: null,

      showAppointmentPopup: false,
      showPreMarketingPopup: false,
      showOfferPopup: false,
      showAppointmentOfAttorneysPopup: false,
      showDocumentsPopup: false,
      showTitleSearchPopup: false,
      showReceivingFeedbackPopup: false,
      showAdditionalFollowupPopup: false,
      showSalesAndPurchasesPopup: false,
      showFinalArrangementPopup: false,
      showPostTransactionFlollowUpPopup: false,
      showRemovingAdvertisementPopup: false,
      showBrokerFeeSettlementPopup: false,

      showCloseConfirmationPopup: false,

      entryPopupTypesEnums: Object.freeze({
        APPOINTMENT_POPUP: "APPOINTMENT_POPUP",
        PRE_MARKETING_CHECKLIST: "PRE_MARKETING_CHECKLIST",
        OFFER_POPUP: "OFFER_POPUP",
        APPOINTMENT_OF_ATTORNEYS_POPUP: "APPOINTMENT_OF_ATTORNEYS_POPUP",
        DOCUMENTS_POPUP: "DOCUMENTS_POPUP",
        TITLE_SEARCH: "TITLE_SEARCH",
        RECEIVING_FEEDBACK: "RECEIVING_FEEDBACK",
        ADDITIONAL_FOLLOWUP: "ADDITIONAL_FOLLOWUP",
        SALES_AND_PURCHASES: "SALES_AND_PURCHASES",
        FINAL_ARRANGEMENTS: "FINAL_ARRANGEMENTS",
        POST_TRANSACTION_FOLLWUP: "POST_TRANSACTION_FOLLWUP",
        REMOVING_ADVERTISEMENTS: "REMOVING_ADVERTISEMENTS",
        BROKER_FEE_SETTLEMENT: "BROKER_FEE_SETTLEMENT",
      }),

      currentPopupType: null,
      tempEntryObject: null,
      addOfferKey: 0,
      loading: false,
      viewItem: null,
      showImageDialog: false,
      showPdfDialog: false,
      fileInputs: [],
      showDeleteConfirmationDialog: false,
      selectedDocument: null,
      selectedOffer: null,
      selectedIndex: null,
    };
  },
  props: {
    dialogVisible: Boolean,
    propertyDetailObj: Object,
    calendarList: Array,
    selectedBuyer: Object,
  },

  mounted() {
    this.getStaffList();
    if (this.selectedBuyer) {
      this.clearDocument();
      this.getWorkFlows("appointment");
      this.getWorkFlows("preMarketingChecklist");
      this.getWorkFlows("offerSheet");
      this.loadWorkflow("salesAndPurchasesWorkflow");
      this.getWorkFlows("tenantVetting");
      this.loadWorkflow(WorkFlowEnums.INVENTORY);
      this.loadWorkflow(WorkFlowEnums.LEGAL_AGREEMENT);
      this.loadWorkflow(WorkFlowEnums.INVOICE_DOCUMENT);
      this.loadWorkflow("transactionCoordination");
      this.getWorkFlows("leaseAgreemetStatus");

      if (
        this.propertyDetailObj.propertyClass == "HOUSE" &&
        this.propertyDetailObj.keyIsAvailable
      ) {
        this.isKeyWithUs = true;
        this.isKeyWithLandlord = false;
      } else {
        this.isKeyWithUs = false;
        this.isKeyWithLandlord = false;
      }

      // this.getDetails();
    }
    EventBus.on(
      "appointment-create-clicked",
      this.handleLeaseAgreementAppointmentCreate
    );
    // this.offerCount = this.offerList.length ? this.offerList.length : 0;
  },
  beforeUnmount() {
    EventBus.off(
      "appointment-create-clicked",
      this.handleLeaseAgreementAppointmentCreate
    );
  },
  watch: {
    selectedBuyer: {
      handler(newValue, oldValue) {
        if (newValue !== oldValue && (oldValue != null || newValue != null)) {
          this.clearDocument();
          this.getWorkFlows("appointment");
          this.getWorkFlows("preMarketingChecklist");
          this.getWorkFlows("offerSheet");
          this.loadWorkflow("salesAndPurchasesWorkflow");
          this.getWorkFlows("tenantVetting");
          this.loadWorkflow(WorkFlowEnums.INVENTORY);
          this.loadWorkflow(WorkFlowEnums.LEGAL_AGREEMENT);
          this.loadWorkflow(WorkFlowEnums.INVOICE_DOCUMENT);
          this.loadWorkflow("transactionCoordination");
          this.getWorkFlows("leaseAgreemetStatus");

          // this.getDetails();
        }
      },
      deep: true,
    },
    offerRemarksPanal: {
      handler(newValue, oldValue) {
        console.log("OFFER_REMARKS_PANAL", newValue, oldValue);
      },
    },
  },

  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },

  methods: {
    clearDocument() {
      //    this.openLeaseAgreementAppointmant=null;
      // this.openBuyerAppointmant=null;
      this.openPanel = null;
      this.offerPanel = null;
      this.openPanelTenant = null;
      //   this.openAppointmetPanal=null;

      this.openLeaseAgreementPreparation = null;
      this.openTransactionCoordination = null;
      this.openLeaseAgreement = null;
      this.openEmailContent = null;
      this.openPropertyReservation = null;
      this.openPostTransactionFollowup = null;
      this.inventoryPanal = null;
      this.buyerOffers = [];
      this.selectedOfficer = null;
      this.slectedAppinmentType = null;
      this.buyerAppoinments = [];
      this.addAppointmet = false;
      this.clearAddBuyer();
    },
    ...mapActions(["setProcessing"]),
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },

    updateInventoryWorkflowId(inventoryWorkflowId) {
      this.inventoryWorkflowId = inventoryWorkflowId;
    },
    addBuyerAppointment() {
      this.openPanel = 1;
      console.log(this.calendarList);
      // this.appointmentCount++;
      this.showEntryPopup(this.entryPopupTypesEnums.APPOINTMENT_POPUP);
      this.addAppointmet = true;
    },
    formatedDate(date) {
      return CommonFunctions.getReadableDate(date);
    },
    formatedTime(time) {
      return CommonFunctions.getReadableTime(time);
    },

    handleCreate(eventData) {
      eventData.accompaniedInfo = {};
      eventData.unaccompaniedInfo = {};
      eventData.unaccompaniedInfo.landlordInformed = {};

      eventData.pid = this.propertyDetailObj.pid;
      eventData.sellerId = this.propertyDetailObj.sellerId;
      eventData.buyerId = this.selectedBuyer.buyerId;
      eventData.title = this.formattedAppointmentTitle();

      eventData.appointmentType = this.slectedAppinmentType;
      eventData.accompaniedInfo.isDateSet = this.isDateSet;
      eventData.accompaniedInfo.isLandlordAvaliable = this.isLandlordAvaliable;
      eventData.accompaniedInfo.isTenantAvailable = this.isTenantAvailable;
      eventData.accompaniedInfo.isFieldOfficerAvailable =
        this.isFieldOfficerAvailable;
      eventData.accompaniedInfo.fieldOfficer = this.selectedOfficer;
      eventData.accompaniedInfo.isKeyWithUs = this.isKeyWithUs;
      eventData.accompaniedInfo.isKeyWithLandlord = this.isKeyWithLandlord;

      eventData.accompaniedInfo.isAccompaniedLandlordMobile =
        this.isAccompaniedLandlordMobile;

      eventData.unaccompaniedInfo.tenantName = this.tenantName;
      eventData.unaccompaniedInfo.isTenantNameChecked =
        this.isTenantNameChecked;
      eventData.unaccompaniedInfo.isTenantNICChecked = this.isTenantNICChecked;

      eventData.unaccompaniedInfo.tenantNIC = this.tenantNIC;
      eventData.unaccompaniedInfo.vehicleNumber = this.vehicleNumber;
      eventData.unaccompaniedInfo.isVehicleNumberChecked =
        this.isVehicleNumberChecked;
      // eventData.unaccompaniedInfo.landlordInformed.startTime= `${eventData.startDate}T${eventData.startTime}:00`;
      eventData.unaccompaniedInfo.landlordContact = this.landlordContact;
      eventData.unaccompaniedInfo.isTenantInformed = this.isTenantInformed;
      eventData.unaccompaniedInfo.tenantInformed = this.tenantInformed;
      eventData.unaccompaniedInfo.isLandlordInformed = this.isLandlordInformed;
      eventData.unaccompaniedInfo.isUnaccompaniedLandlordMobile =
        this.isUnaccompaniedLandlordMobile;

      eventData.isLandlordTenantsContactsChecked =
        this.isLandlordTenantsContactsChecked;
      eventData.isPropertyRefIdChecked = this.isPropertyRefIdChecked;
      eventData.isGooglePinChecked = this.isGooglePinChecked;
      eventData.landlordConfirmedViaEmail = this.landlordConfirmedViaEmail;
      eventData.tenantConfirmedViaEmail = this.tenantConfirmedViaEmail;
      eventData.fieldOfficerConfirmedViaEmai =
        this.fieldOfficerConfirmedViaEmai;
      eventData.fieldOfficerConfirmedViaMobile =
        this.fieldOfficerConfirmedViaMobile;
      eventData.appointmetStatus = this.appointmetStatus;
      eventData.landlordConfirmedViaMobile = this.landlordConfirmedViaMobile;
      eventData.tenantConfirmedViaMobile = this.tenantConfirmedViaMobile;

      console.log("handleCreate");
      console.log(eventData);

      this.$emit("buyer-appointment-create-clicked", eventData);
    },
    handleLeaseAgreementCreate(eventData) {
      eventData.pid = this.propertyDetailObj.pid;
      eventData.sellerId = this.propertyDetailObj.sellerId;
      eventData.buyerId = this.selectedBuyer.buyerId;
      eventData.appointmentType = "leaseAgreementAppointment";
      this.transactionDetails.startTime = eventData.startTime;
      this.transactionDetails.endTime = eventData.endTime;
      this.transactionDetails.date = eventData.startDate;
      this.transactionDetails.title = eventData.title;
      this.transactionDetails.description = eventData.description;
      this.transactionDetails.inviteesList = eventData.inviteesList;
      this.transactionDetails.appointmentType = "leaseAgreementAppointment";
      // let dataObj = {
      //   transactionDetails: this.transactionDetails,
      //   isSharedConfirmationEmail: false,
      //   isPaymentCollected: false,
      //   paymentCollectedAmount: 0,
      //   paymentCollectedDate: null,
      //   isInvoicesGenerated: false,
      //   isCommissionAgreementDetailsShared: false,
      //   isLandlordPaymentDone: false,
      //   isPostTransactionFollowupDone: false,
      //   lesserEmailWithTags: null,
      //   lesserEmailText: null,
      //   lesseeEmailWithTags: null,
      //   lesseeEmailText: null,
      // };
      // eventData.dataObj = dataObj;
      if (
        eventData.requestObj.locationLatitude &&
        eventData.requestObj.locationLongitude
      ) {
        this.transactionDetails.venue = `https://www.google.com/maps?q=${eventData.requestObj.locationLatitude},${eventData.requestObj.locationLongitude}`;
      } else {
        this.transactionDetails.venue = "";
      }
      console.log(this.transactionDetails);
      this.$emit("lease-agreement-appointment-create-clicked", eventData);
      console.log("Event data", eventData);
    },
    handleLeaseAgreementAppointmentCreate(eventData) {
      eventData.pid = this.propertyDetailObj.pid;
      eventData.sellerId = this.propertyDetailObj.sellerId;
      eventData.buyerId = this.selectedBuyer.buyerId;
      this.$emit("lease-agreement-appointment-create-clicked", eventData);
    },
    resetForm() {
      this.showAppointmentPopup = false;
      this.currentPopupType = null;
      this.tempEntryObject = null;
      this.$refs.childRef.resetForm();
    },
    updateAppoinment(appointment) {
      const getOptions = (appointment) => {
        const baseData = {
          pid: this.propertyDetailObj.pid,
          buyerId: this.selectedBuyer.buyerId,
          sellerId: this.propertyDetailObj.sellerId,
          id: appointment.id,
          name: "appointment",
          data: {
            summary: appointment.data.summary,
            description: appointment.data.description,
            startTime: appointment.data.startTime,
            endTime: appointment.data.endTime,
            location: appointment.data.endTime,
            attendees: appointment.data.attendees,
            type: appointment.data.type,
            isLandlordTenantsContactsChecked:
              appointment.data.isLandlordTenantsContactsChecked,
            isPropertyRefIdChecked: appointment.data.isPropertyRefIdChecked,
            isGooglePinChecked: appointment.data.isGooglePinChecked,
            landlordConfirmedViaEmail:
              appointment.data.landlordConfirmedViaEmail,
            tenantConfirmedViaEmail: appointment.data.tenantConfirmedViaEmail,
            fieldOfficerConfirmedViaEmail:
              appointment.data.fieldOfficerConfirmedViaEmail,
            fieldOfficerConfirmedViaMobile:
              appointment.data.fieldOfficerConfirmedViaMobile,
            landlordConfirmedViaMobile:
              appointment.data.landlordConfirmedViaMobile,
            appointmetStatus: appointment.data.appointmetStatus || null,
            tenantConfirmedViaMobile: appointment.data.tenantConfirmedViaMobile,
          },
        };

        if (appointment.data.type === "Accompanied") {
          baseData.data.accompaniedInfo = {
            isDateSet: appointment.data.accompaniedInfo?.isDateSet || false,
            isLandlordAvaliable:
              appointment.data.accompaniedInfo?.isLandlordAvaliable || false,
            isTenantAvailable:
              appointment.data.accompaniedInfo?.isTenantAvailable || false,
            isFieldOfficerAvailable:
              appointment.data.accompaniedInfo?.isFieldOfficerAvailable ||
              false,
            fieldOfficer:
              appointment.data.accompaniedInfo?.fieldOfficer || null,
            isKeyWithUs: appointment.data.accompaniedInfo?.isKeyWithUs || false,
            isKeyWithLandlord:
              appointment.data.accompaniedInfo?.isKeyWithLandlord || false,
            isAccompaniedLandlordMobile:
              appointment.data.accompaniedInfo?.isAccompaniedLandlordMobile ||
              null,
          };
        } else {
          baseData.data.unaccompaniedInfo = {
            tenantName: appointment.data.unaccompaniedInfo?.tenantName || "",
            isTenantNameChecked:
              appointment.data.unaccompaniedInfo?.isTenantNameChecked || false,
            tenantNIC: appointment.data.unaccompaniedInfo?.tenantNIC || "",
            isTenantNICChecked:
              appointment.data.unaccompaniedInfo?.isTenantNICChecked || false,
            vehicleNumber:
              appointment.data.unaccompaniedInfo?.vehicleNumber || "",
            isVehicleNumberChecked:
              appointment.data.unaccompaniedInfo?.isVehicleNumberChecked ||
              false,
            isLandlordInformed:
              appointment.data.unaccompaniedInfo?.isLandlordInformed || false,
            isTenantInformed:
              appointment.data.unaccompaniedInfo?.isTenantInformed || false,
            tenantInformed:
              appointment.data.unaccompaniedInfo?.tenantInformed || false,
            isUnaccompaniedLandlordMobile:
              appointment.data.unaccompaniedInfo
                ?.isUnaccompaniedLandlordMobile || null,
          };
        }

        return { data: baseData };
      };

      const options = getOptions(appointment);

      Service.AddAppointmentEvent(
        options,
        (response) => {
          console.log("createDBEntrey");
          console.log(response);

          EventBus.emit("showToast", {
            type: "success",
            message: `Saved Changes`,
            toastId: "00001",
          });
          this.getWorkFlows("appointment", { setTempEntryObject: true });
          this.showAppointmentPopup = false;
          this.closePanal();
        },
        (error) => {
          console.log("createDBEntreyError");
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00001",
          });
        }
      );
    },
    closePanal() {
      // if (this.openPanel === index) {
      this.openPanel = null; // Close only if it's the currently open one
      //   }
      console.log("cloase panal");
    },
    closeTransactionPanal() {
      this.openTransactionCoordination = null;
    },

    getWorkFlows(workFlowType, { setTempEntryObject = false } = {}) {
      this.setProcessing(true);
      const options = {
        data: {
          pid: this.propertyDetailObj.pid,
          buyerId: this.selectedBuyer.buyerId,
          sellerId: this.propertyDetailObj.sellerId,
          name: workFlowType,
        },
      };

      Service.getBuyerAppointments(
        options,
        (response) => {
          if (workFlowType === "appointment") {
            this.buyerAppoinments = response.data;
            this.appointmentCount = this.buyerAppoinments.length
              ? this.buyerAppoinments.length
              : 0;
            // console.log("TRANSACTIONList----", response.data);
            // this.transactionList = response.data;
            if (setTempEntryObject) {
              this.tempEntryObject = this.buyerAppoinments;
            }
          } else if (workFlowType === "offerSheet") {
            this.buyerOffers = response.data;
            this.initBuyerOffers = structuredClone(response.data);
            this.buyerOffers.forEach((element) => {
              element.data.securityDepositLRFormatted = this.formatProperties(
                element.data.securityDepositLR
              );
              element.data.securityDepositTRFormatted = this.formatProperties(
                element.data.securityDepositTR
              );
            });
            this.offerCount = this.buyerOffers.length
              ? this.buyerOffers.length
              : 0;
            if (setTempEntryObject) {
              this.tempEntryObject = this.buyerOffers;
            }
          } else if (workFlowType === "preMarketingChecklist") {
            if (response.data.length > 0) {
              this.preMarketingChecklist = response.data[0];
              this.preMarketingChecklistData = response.data[0].data;
              if (setTempEntryObject) {
                this.tempEntryObject = this.preMarketingChecklist;
              }
            } else {
              this.preMarketingChecklist = {};
              this.tempEntryObject = null;
              this.preMarketingChecklistData = {
                copyOfTitleDeed: false,
                titleReport: false,
                copyOfSurveyPlan: false,
                streetLineCertififcate: false,
                nonVestingCertificate: false,
                ownershipCertificate: false,
                copyOfLastAssessmentNotice: false,
                copyOfLastAssessmentRatesPaidReceipt: false,
                copiesOfAnyPreviousDeedsPertainingToProperty: false,
                copyOfApprovedCondominiumPlan: false,
                copyOfCondominiumDeedOfDeclaration: false,
                condominiumManagementAuthorityCertificate: false,
                copyOfCertificateOfConformity: false,
                zoningApprovals: false,
                udaClearances: false,
                nbroImplications: false,
                rdaClearances: false,
                drainageLineClearances: false,
                ppc: false,
              };
            }
          } else if (workFlowType === "leaseAgreemetStatus") {
            this.leaseAgreemetStatusList = response.data;
            console.log("leaseAgreemetStatus", this.leaseAgreemetStatusList);
            this.setLeaseAgreemetStatus();
          }
          this.setProcessing(false);
        },
        (error) => {
          console.log(error);
          this.setProcessing(false);
        }
      );
    },
    clearAddBuyer() {
      this.addAppointmet = false;

      this.isDateSet = false;
      this.isLandlordAvaliable = false;
      this.isTenantAvailable = false;
      this.isFieldOfficerAvailable = false;
      this.fieldOfficer = null;
      if (
        this.propertyDetailObj.propertyClass == "HOUSE" &&
        this.propertyDetailObj.keyIsAvailable
      ) {
        this.isKeyWithUs = true;
        this.isKeyWithLandlord = false;
      } else {
        this.isKeyWithUs = false;
        this.isKeyWithLandlord = false;
      }
      this.isTenantNameChecked = false;
      this.tenantName = this.selectedBuyer.displayText
        ? this.selectedBuyer.displayText.split("-")[0].trim()
        : null;
      this.isTenantNICChecked = false;
      this.tenantNIC = this.selectedBuyer.idNumber
        ? this.selectedBuyer.idNumber
        : null;
      this.vehicleNumber = null;
      this.isLandlordInformed = false;

      this.tenantInformed = null;
      this.isVehicleNumberChecked = false;
      this.isTenantInformed = false;
      this.landlordContact = null;
      this.selectedOfficer = null;
      this.slectedAppinmentType = null;
      (this.eventData.startDate = ""), (this.eventData.startTime = "");
    },
    clearTransactionPopup() {
      this.openLeaseAgreementAppointmant = false;
    },
    getStaffList() {
      const options = {
        data: {},
      };
      Service.getFieldOfficersList(
        options,

        (response) => {
          this.officerList = response.data.map((staff) => ({
            satffId: staff.staffId, // Ensure this matches the correct field for the unique ID
            staffEmails: staff.emails,
            displayText: `${staff.salutation}${staff.fullName} - ${staff.mobileNumber}`, // Combine full name and mobile number
          }));
        },
        (error) => {
          console.log(error);
        }
      );
    },
    formattedAppointmentTitle() {
      const type = this.slectedAppinmentType;
      const formattedType = type
        ? type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
        : "";
      const officer = this.selectedOfficer
        ? "/ " + this.selectedOfficer.displayText
        : "";

      const title = `${formattedType}-${this.propertyDetailObj.propertyId} / 
            ${this.propertyDetailObj.sellerName} / 
            ${this.selectedBuyer.displayText} 
            ${officer}`;

      return title;
    },
    getDetails() {
      this.getDetailLists("tenantVetting");
    },
    saveTenantVettingChecklist() {
      if (this.tenantVettingList.length > 0) {
        this.updateTenantVetting("tenantVetting", this.tenantVettingList[0].id);
      } else {
        this.saveTenantVetting("tenantVetting");
      }
    },

    getDetailLists(detailType) {
      this.setProcessing(true);
      const options = {
        data: {
          pid: this.propertyDetailObj.pid,
          buyerId: this.selectedBuyer.buyerId,
          sellerId: this.propertyDetailObj.sellerId,
          name: detailType,
        },
      };

      Service.getBuyerAppointments(
        options,
        (response) => {
          if (detailType === "appointment") {
            this.buyerAppoinments = response.data;
            this.appointmentCount = this.buyerAppoinments.length
              ? this.buyerAppoinments.length
              : 0;
          } else if (detailType === "tenantVetting") {
            this.tenantVettingList = response.data;
            this.setTenantVetting();
          }
          this.setProcessing(false);
        },
        (error) => {
          this.setProcessing(false);
          console.log(error);
        }
      );
    },

    saveTenantVetting(detailType) {
      const options = {
        data: {
          pid: this.propertyDetailObj.pid,
          buyerId: this.selectedBuyer.buyerId,
          sellerId: this.propertyDetailObj.sellerId,
          name: detailType,
          data: {
            IsTenantvettingapproved:
              this.Employeeverify.IsTenantvettingapproved,
            companyStatus: this.Employeeverify.companyStatus,
            landlordVerification: this.Employeeverify.landlordVerification,
            referralCheck: this.Employeeverify.referralCheck,
            financialReview: this.Employeeverify.financialReview,
            boardResolution: this.Employeeverify.boardResolution,
            form01: this.Employeeverify.form01,
            form15: this.Employeeverify.form15,
            form20: this.Employeeverify.form20,
            Articles: this.Employeeverify.Articles,
            BRC: this.Employeeverify.BRC,
          },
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
          this.openPanelTenant = null;
          this.getWorkFlows(detailType);
        },
        (error) => {
          console.log(error);
        }
      );
    },
    updateTenantVetting(detailType, id) {
      const options = {
        data: {
          id: id,
          pid: this.propertyDetailObj.pid,
          buyerId: this.selectedBuyer.buyerId,
          sellerId: this.propertyDetailObj.sellerId,
          name: detailType,
          data: {
            IsTenantvettingapproved:
              this.Employeeverify.IsTenantvettingapproved,
            companyStatus: this.Employeeverify.companyStatus,
            landlordVerification: this.Employeeverify.landlordVerification,
            referralCheck: this.Employeeverify.referralCheck,
            financialReview: this.Employeeverify.financialReview,
            boardResolution: this.Employeeverify.boardResolution,
            form01: this.Employeeverify.form01,
            form15: this.Employeeverify.form15,
            form20: this.Employeeverify.form20,
            Articles: this.Employeeverify.Articles,
            BRC: this.Employeeverify.BRC,
          },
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
          this.openPanelTenant = null;
          this.getWorkFlows(detailType);
        },
        (error) => {
          console.log(error);
        }
      );
    },

    setTenantVetting() {
      if (this.tenantVettingList.length > 0) {
        const tenantVetting = this.tenantVettingList[0];
        this.Employeeverify.IsTenantvettingapproved = tenantVetting.data
          .IsTenantvettingapproved
          ? tenantVetting.data.IsTenantvettingapproved
          : false;
        this.Employeeverify.companyStatus = tenantVetting.data.companyStatus
          ? tenantVetting.data.companyStatus
          : "Not Satisfied";
        this.Employeeverify.landlordVerification = tenantVetting.data
          .landlordVerification
          ? tenantVetting.data.landlordVerification
          : "Not Satisfied";
        this.Employeeverify.referralCheck = tenantVetting.data.referralCheck
          ? tenantVetting.data.referralCheck
          : "Not Satisfied";
        this.Employeeverify.financialReview = tenantVetting.data.financialReview
          ? tenantVetting.data.financialReview
          : "Not Satisfied";
        this.Employeeverify.boardResolution = tenantVetting.data.boardResolution
          ? tenantVetting.data.boardResolution
          : "Pending";
        this.Employeeverify.form01 = tenantVetting.data.form01
          ? tenantVetting.data.form01
          : "Pending";
        this.Employeeverify.form15 = tenantVetting.data.form15
          ? tenantVetting.data.form15
          : "Pending";
        this.Employeeverify.form20 = tenantVetting.data.form20
          ? tenantVetting.data.form20
          : "Pending";
        this.Employeeverify.Articles = tenantVetting.data.Articles
          ? tenantVetting.data.Articles
          : "Pending";
        this.Employeeverify.BRC = tenantVetting.data.BRC
          ? tenantVetting.data.BRC
          : "Pending";
        console.log("Employeeverify", this.Employeeverify);
      } else {
        this.Employeeverify.IsTenantvettingapproved = false;
        this.Employeeverify.companyStatus = "Not Satisfied";
        this.Employeeverify.landlordVerification = "Not Satisfied";
        this.Employeeverify.referralCheck = "Not Satisfied";
        this.Employeeverify.financialReview = "Not Satisfied";
        this.Employeeverify.boardResolution = "Pending";
        this.Employeeverify.form01 = "Pending";
        this.Employeeverify.form20 = "Pending";
        this.Employeeverify.form15 = "Pending";
        this.Employeeverify.Articles = "Pending";
        this.Employeeverify.BRC = "Pending";
      }
    },

    saveLeaseAS(detailType) {
      this.setProcessing(true);
      const options = {
        data: {
          pid: this.propertyDetailObj.pid,
          buyerId: this.selectedBuyer.buyerId,
          sellerId: this.propertyDetailObj.sellerId,
          name: detailType,
          data: {
            isLandlordAgreed: this.leaseAgreeementStatus.isLandlordAgreed,
            isTenantAgreed: this.leaseAgreeementStatus.isTenantAgreed,
            isRequestAdvancePaymentfromTenant:
              this.leaseAgreeementStatus.isRequestAdvancePaymentfromTenant,
          },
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
          this.openleaseASChecklistPanal = null;
          this.getWorkFlows(detailType);
          this.setProcessing(false);
        },
        (error) => {
          console.log(error);
        }
      );
    },
    updateLeaseAS(detailType, id) {
      this.setProcessing(true);
      const options = {
        data: {
          id: id,
          pid: this.propertyDetailObj.pid,
          buyerId: this.selectedBuyer.buyerId,
          sellerId: this.propertyDetailObj.sellerId,
          name: detailType,
          data: {
            isLandlordAgreed: this.leaseAgreeementStatus.isLandlordAgreed,
            isTenantAgreed: this.leaseAgreeementStatus.isTenantAgreed,
            isRequestAdvancePaymentfromTenant:
              this.leaseAgreeementStatus.isRequestAdvancePaymentfromTenant,
          },
        },
      };
      console.log(options);
      Service.AddAppointmentEvent(
        options,
        (response) => {
          console.log(response.data);
          EventBus.emit("showToast", {
            type: "success",
            message: `Updated Changes`,
            toastId: "00001",
          });
          this.openleaseASChecklistPanal = null;
          this.getWorkFlows(detailType);
          this.setProcessing(false);
        },
        (error) => {
          console.log(error);
        }
      );
    },
    setLeaseAgreemetStatus() {
      if (this.leaseAgreemetStatusList.length > 0) {
        let leaseASChecklist = this.leaseAgreemetStatusList[0];
        this.leaseAgreeementStatus.isLandlordAgreed = leaseASChecklist.data
          .isLandlordAgreed
          ? leaseASChecklist.data.isLandlordAgreed
          : false;
        this.leaseAgreeementStatus.isTenantAgreed = leaseASChecklist.data
          .isTenantAgreed
          ? leaseASChecklist.data.isTenantAgreed
          : false;
        this.leaseAgreeementStatus.isRequestAdvancePaymentfromTenant =
          leaseASChecklist.data.isRequestAdvancePaymentfromTenant
            ? leaseASChecklist.data.isRequestAdvancePaymentfromTenant
            : false;
      } else {
        this.leaseAgreeementStatus.isLandlordAgreed = false;
        this.leaseAgreeementStatus.isTenantAgreed = false;
        this.leaseAgreeementStatus.isRequestAdvancePaymentfromTenant = false;
      }
    },

    saveLeaseASChecklist() {
      if (this.leaseAgreemetStatusList.length > 0) {
        this.updateLeaseAS(
          "leaseAgreemetStatus",
          this.leaseAgreemetStatusList[0].id
        );
      } else {
        this.saveLeaseAS("leaseAgreemetStatus");
      }
    },

    loadWorkflow(workflowType = WorkFlowEnums.INVENTORY) {
      if (this.propertyDetailObj && this.selectedBuyer) {
        this.setProcessing(true);
        const options = {
          data: {
            pid: this.propertyDetailObj.pid,
            buyerId: this.selectedBuyer.buyerId,
            sellerId: this.propertyDetailObj.sellerId,
            name: workflowType,
          },
        };
        Service.getBuyerAppointments(
          options,
          (response) => {
            console.log("Inventory Items :", response.data);
            if (response.data.length > 0) {
              if (workflowType === WorkFlowEnums.INVENTORY) {
                this.inventoryItems = [];
                this.inventoryWorkflow = {
                  data: {
                    sharedWithlandLord: false,
                    landLordApproved: false,
                    deliveredToLandlord: false,
                  },
                };
                this.inventoryWorkflowId = null;
                this.inventoryWorkflow = response.data[0];
                console.log("INV WORKFLOW", this.inventoryWorkflow);
                if (response.data[0].data.inventoryItems.length > 8) {
                  this.inventoryItems =
                    response.data[0].data.inventoryItems.slice(0, 8);
                } else {
                  this.inventoryItems = response.data[0].data.inventoryItems;
                }
                // this.inventoryItems = response.data[0].data.inventoryItems;
                this.inventoryWorkflowId = response.data[0].id;
                this.getDocumentItems(this.inventoryItems);
              } else if (workflowType === WorkFlowEnums.LEGAL_AGREEMENT) {
                this.legalAgreementWorkflow = response.data[0];
                this.legalAgreementId = this.legalAgreementWorkflow.id;
                console.log("legal agreement", response.data[0]);
                this.legalAgreement = [response.data[0].data.agreementWithTags];
                this.legalAgreementObject = {
                  preparedBy:
                    response.data[0].data.preparedBy != null
                      ? response.data[0].data.preparedBy
                      : false,
                  panelNotaryName:
                    response.data[0].data.panelNotaryName != null
                      ? response.data[0].data.panelNotaryName
                      : null,
                  sharedWithLandlord:
                    response.data[0].data.sharedWithLandlord != null
                      ? response.data[0].data.sharedWithLandlord
                      : false,
                  landLordAgreed:
                    response.data[0].data.landLordAgreed != null
                      ? response.data[0].data.landLordAgreed
                      : false,
                  sharedWithTenant:
                    response.data[0].data.sharedWithTenant != null
                      ? response.data[0].data.sharedWithTenant
                      : false,
                  tenantAgreed:
                    response.data[0].data.tenantAgreed != null
                      ? response.data[0].data.tenantAgreed
                      : false,
                };
              } else if (workflowType === "transactionCoordination") {
                this.transactionList = response.data;
              } else if (workflowType === WorkFlowEnums.INVOICE_DOCUMENT) {
                this.invoiceWorkflow = response.data[0];
                this.invoiceId = this.invoiceWorkflow.id;
                console.log("invoice", response.data[0]);
                this.invoiceDocument = [
                  response.data[0].data.agreementWithTags,
                ];
              } else if (workflowType === "salesAndPurchasesWorkflow") {
                this.salesAndPurchasesWorkflow = response.data[0];
                this.salesAndPurchasesAgreementId =
                  this.salesAndPurchasesWorkflow.id;
                console.log("Sales And Purchases agreement", response.data[0]);
                this.salesAndPurchasesAgreement = [
                  response.data[0].data.agreementWithTags,
                ];
              }
            } else {
              if (workflowType === WorkFlowEnums.INVENTORY) {
                this.inventoryItems = [];
                this.inventoryWorkflow = {
                  data: {
                    sharedWithlandLord: false,
                    landLordApproved: false,
                    deliveredToLandlord: false,
                  },
                };
                this.inventoryWorkflowId = null;
              } else if (workflowType === WorkFlowEnums.LEGAL_AGREEMENT) {
                this.legalAgreementWorkflow = null;
                this.legalAgreementId = null;
                this.legalAgreement = null;
                this.legalAgreementObject = {
                  preparedBy: null,
                  panelNotaryName: null,
                  sharedWithLandlord: false,
                  landLordAgreed: false,
                  sharedWithTenant: false,
                  tenantAgreed: false,
                };
                console.log("Legal Agreement Items :" + response.data);
              } else if (workflowType === "transactionCoordination") {
                this.transactionList = [];
              } else if (workflowType === WorkFlowEnums.INVOICE_DOCUMENT) {
                this.invoiceWorkflow = null;
                this.invoiceId = null;
                this.invoiceDocument = null;
              }
            }

            this.setProcessing(false);
          },
          (error) => {
            console.log(error);
            this.setProcessing(false);
          }
        );
      }
    },

    saveWorkflow(id, workflowType = WorkFlowEnums.INVENTORY, data = {}) {
      this.setProcessing(true);

      const options = {
        data: {
          id: id,
          pid: this.propertyDetailObj.pid,
          buyerId: this.selectedBuyer.buyerId,
          sellerId: this.propertyDetailObj.sellerId,
          name: workflowType,
          data: data,
        },
      };

      Service.AddAppointmentEvent(
        options,
        (response) => {
          if (workflowType === WorkFlowEnums.INVENTORY) {
            this.inventoryWorkflow = response.data;
            if (response.data.inventoryItems.length > 8) {
              this.inventoryItems = response.data.inventoryItems.slice(0, 8);
            } else {
              this.inventoryItems = response.data.inventoryItems;
            }
            this.inventoryWorkflowId = response.data.id;
            this.inventoryPanal = null;
          } else if (workflowType === WorkFlowEnums.LEGAL_AGREEMENT) {
            this.legalAgreementWorkflow = response.data;
            this.legalAgreement = [response.data.data.agreementWithTags];
            this.legalAgreementObject = {
              preparedBy: response.data.data.preparedBy,
              panelNotaryName: response.data.data.panelNotaryName,
              sharedWithLandlord: response.data.data.sharedWithLandlord,
              landLordAgreed: response.data.data.landLordAgreed,
              sharedWithTenant: response.data.data.sharedWithTenant,
              tenantAgreed: response.data.data.tenantAgreed,
            };
            this.openLeaseAgreement = null;
          }
          this.setProcessing(false);
        },
        (error) => {
          console.log(error);
          this.setProcessing(false);
        }
      );
    },

    deleteWorkflow(id, workflowType = WorkFlowEnums.INVENTORY) {
      const options = {
        id: id,
        data: {},
      };
      Service.deleteWorkflow(
        options,
        (response) => {
          console.log("deleteWorkflow", response.data);
          if (workflowType === WorkFlowEnums.INVENTORY) {
            this.inventoryItems = [];
          } else if (workflowType === WorkFlowEnums.LEGAL_AGREEMENT) {
            this.loadWorkflow(WorkFlowEnums.LEGAL_AGREEMENT);
          }
        },
        (error) => {
          console.log(error);
        }
      );
    },

    getWithCommas(data, currencyType = "LKR") {
      return CommonFunctions.numberWithCommas(data, currencyType);
    },

    getDocumentItems(items) {
      var tempArr = [];
      if (items && items.length > 0) {
        tempArr = items;
        tempArr.forEach((element) => {
          const options = {
            isThumb: true,
            id: element.image.documentId,
          };
          element.image.url =
            Service.getMedia(options) + "&random=" + Math.random();
        });
      }

      this.inventoryItems = tempArr;
    },

    saveAgreement(agreementWithTags, agreementText) {
      console.log("saveAgreement", agreementText);

      this.saveWorkflow(
        this.legalAgreementWorkflow ? this.legalAgreementWorkflow.id : null,
        WorkFlowEnums.LEGAL_AGREEMENT,
        {
          agreementWithTags: agreementWithTags,
          agreementText: agreementText,
          preparedBy: this.legalAgreementObject.preparedBy,
          panelNotaryName: this.legalAgreementObject.panelNotaryName,
          sharedWithLandlord: this.legalAgreementObject.sharedWithLandlord,
          landLordAgreed: this.legalAgreementObject.landLordAgreed,
          sharedWithTenant: this.legalAgreementObject.sharedWithTenant,
          tenantAgreed: this.legalAgreementObject.tenantAgreed,
        }
      );

      // if (this.propertyDetailObj && this.selectedBuyer) {
      //     const options = {
      //         data: {
      //             id: this.legalAgreementWorkflow.id,
      //             pid: this.propertyDetailObj.pid,
      //             buyerId: this.selectedBuyer.buyerId,
      //             sellerId: this.propertyDetailObj.sellerId,
      //             name: WorkFlowEnums.LEGAL_AGREEMENT,
      //             data: {
      //                 agreementWithTags:agreementWithTags,
      //                 agreementText: agreementText,
      //                 sharedWithLandlord: this.legalAgreementObject.sharedWithLandlord,
      //                 landLordAgreed: this.legalAgreementObject.landLordAgreed,
      //                 sharedWithTenant: this.legalAgreementObject.sharedWithTenant,
      //             }
      //         }
      //     };
      //     Service.AddAppointmentEvent(
      //         options,
      //         (res) => {
      //             this.setProcessing(false);
      //             this.loadWorkflow(WorkFlowEnums.LEGAL_AGREEMENT);
      //             console.log("saveInventory", res.data);
      //         },
      //         (err) => {
      //             this.setProcessing(false);
      //             console.log(err);
      //         }
      //     )
      // }
    },

    saveAgreementDetails() {
      this.saveWorkflow(
        this.legalAgreementWorkflow.id,
        WorkFlowEnums.LEGAL_AGREEMENT,
        {
          agreementWithTags: this.legalAgreementWorkflow.data.agreementWithTags,
          agreementText: this.legalAgreementWorkflow.data.agreementText,
          preparedBy: this.legalAgreementObject.preparedBy,
          panelNotaryName: this.legalAgreementObject.panelNotaryName,
          sharedWithLandlord: this.legalAgreementObject.sharedWithLandlord,
          landLordAgreed: this.legalAgreementObject.landLordAgreed,
          sharedWithTenant: this.legalAgreementObject.sharedWithTenant,
          tenantAgreed: this.legalAgreementObject.tenantAgreed,
        }
      );
    },

    getCommon(next) {
      this.setProcessing(true);
      const options = {
        data: {
          type: CommonEnums.AGREEMENT_CLAUSE,
        },
      };
      Service.getCommonWithGated(
        options,
        (res) => {
          if (res.data && res.data.length > 0) {
            const propertyClass = this.propertyDetailObj.propertyClass;
            console.log("propertyClass", propertyClass, res.data);
            if (propertyClass === PropertyTypeEnums.APARTMENT) {
              const legalAgreementPicked = res.data.find(
                (item) => item.name === PropertyTypeEnums.APARTMENT
              );
              this.legalAgreement = [legalAgreementPicked.value.content];
            } else if (
              propertyClass === PropertyTypeEnums.COMMERCIAL_PROPERTY
            ) {
              const legalAgreementPicked = res.data.find(
                (item) => item.name === PropertyTypeEnums.COMMERCIAL_PROPERTY
              );
              this.legalAgreement = [legalAgreementPicked.value.content];
            } else if (propertyClass === PropertyTypeEnums.LAND) {
              const legalAgreementPicked = res.data.find(
                (item) => item.name === PropertyTypeEnums.LAND
              );
              this.legalAgreement = [legalAgreementPicked.value.content];
            } else if (propertyClass === PropertyTypeEnums.HOUSE) {
              const legalAgreementPicked = res.data.find(
                (item) => item.name === PropertyTypeEnums.HOUSE
              );
              this.legalAgreement = [legalAgreementPicked.value.content];
            }

            if (next) {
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

    updateOfferSheet(offer, index, docStatus) {
      const options = {
        data: offer,
      };
      Service.AddAppointmentEvent(
        options,
        (response) => {
          EventBus.emit("showToast", {
            type: "success",
            message: `Updated Changes`,
            toastId: "00001",
          });
          this.offerPanel = null;
          console.log(response);
          const time = Math.floor(new Date().getTime() / 1000);

          // Format landlord remarks
          const offerName = `Offer ${index + 1} - ${this.formatedDate(
            offer.createdAt
          )}`;

          const landlordChecklist = `
Seller's Remarks:
- Price: ${
            offer.data.isPriceCheckedLR
              ? offer.data.priceLRFormatted
                ? offer.data.priceLRFormatted
                : "Not specified"
              : "Not specified"
          }
- Sale Terms: ${
            offer.data.IsSaleTermCheckedLR
              ? offer.data.saleTermsLR
                ? offer.data.saleTermsLR
                : "Not specified"
              : "Not specified"
          }
- Security Deposit: ${
            offer.data.IsSecurityDepositLR
              ? offer.data.securityDepositLRFormatted
                ? offer.data.securityDepositLRFormatted
                : "Not specified"
              : "Not specified"
          }
- Settlement date: ${
            offer.data.IsdateOfSalesLR
              ? offer.data.dateOfSalesLR
                ? offer.data.dateOfSalesLR
                : "Not specified"
              : "Not specified"
          }
- Bank: ${
            offer.data.isBankLR
              ? offer.data.BankLR
                ? offer.data.BankLR
                : "Not specified"
              : "Not specified"
          }
- Lawyer: ${
            offer.data.isLawyerLR
              ? offer.data.LawyerLR
                ? offer.data.LawyerLR
                : "Not specified"
              : "Not specified"
          }
- Status: ${offer.data.termsStatusLR || "Not specified"}
 ${
   offer.data.isAgreedToCounterOfferLR
     ? "- Buyer or seller agree to the last proposed Counter Offer by the counterpart"
     : ""
 }
`;

          // Format tenant remarks
          const tenantChecklist = `
Buyer's Remarks:
- Price: ${
            offer.data.isPriceCheckedTR
              ? offer.data.priceTRFormatted
                ? offer.data.priceTRFormatted
                : "Not specified"
              : "Not specified"
          }
- Sale Terms: ${
            offer.data.IsSaleTermCheckedTR
              ? offer.data.saleTermsTR
                ? offer.data.saleTermsTR
                : "Not specified"
              : "Not specified"
          }
- Security Deposit: ${
            offer.data.IsSecurityDepositTR
              ? offer.data.securityDepositTRFormatted
                ? offer.data.securityDepositTRFormatted
                : "Not specified"
              : "Not specified"
          }
- Settlement date: ${
            offer.data.IsdateOfSalesTR
              ? offer.data.dateOfSalesTR
                ? offer.data.dateOfSalesTR
                : "Not specified"
              : "Not specified"
          }
- Bank: ${
            offer.data.isBankTR
              ? offer.data.BankTR
                ? offer.data.BankTR
                : "Not specified"
              : "Not specified"
          }
- Lawyer: ${
            offer.data.isLawyerTR
              ? offer.data.LawyerTR
                ? offer.data.LawyerTR
                : "Not specified"
              : "Not specified"
          }
- Status: ${offer.data.termsStatusTR || "Not specified"}
 ${
   offer.data.isAgreedToCounterOfferTR
     ? "- Buyer or seller agree to the last proposed Counter Offer by the counterpart"
     : ""
 }
`;
          var type = "Offer sheet updated";
          // var comment = null;
          var commentSections = [];
          var initOffer = this.initBuyerOffers[index];
          console.log("OFFER_COMPARISON", offer, initOffer);
          // Build up comment sections dynamically

          // 1️⃣ Offer Response Section
          if (
            offer.data.responseStatus !== initOffer.data.responseStatus ||
            offer.data.responseDoc?.documentId !==
              initOffer.data.responseDoc?.documentId
          ) {
            // Only push if initOffer fields are NOT null/undefined OR there is a real value in offer
            if (
              initOffer.data.responseStatus != null ||
              initOffer.data.responseDoc?.documentId != null ||
              offer.data.responseStatus != null ||
              offer.data.responseDoc?.documentId != null
            ) {
              const offerResponse = `
-Offer response status: ${
                offer.data.responseStatus !== initOffer.data.responseStatus
                  ? `${initOffer.data.responseStatus || "not specified"} -> ${
                      offer.data.responseStatus || "not specified"
                    }`
                  : offer.data.responseStatus || "not specified"
              }
-Offer response document: ${
                offer.data.responseDoc?.documentId !==
                initOffer.data.responseDoc?.documentId
                  ? `${
                      docStatus
                        ? docStatus
                        : offer.data.responseDoc
                        ? "Uploaded"
                        : "not Uploaded"
                    }`
                  : offer.data.responseDoc?.documentId
                  ? `${docStatus ? docStatus : "Uploaded"}`
                  : "not Uploaded"
              }
`;
              commentSections.push(offerResponse);
            }
          }

          // 2️⃣ Offer Completedness Section
          if (
            offer.data.offerBackground !== initOffer.data.offerBackground ||
            offer.data.offerReferees !== initOffer.data.offerReferees ||
            offer.data.offerRefereesCount !==
              initOffer.data.offerRefereesCount ||
            offer.data.offerCurrentLandlord !==
              initOffer.data.offerCurrentLandlord ||
               offer.data.personalDetails !== initOffer.data.personalDetails||
            offer.data.offer !== initOffer.data.offer
          ) {
            if (
              initOffer.data.offerBackground != null ||
              initOffer.data.offerReferees != null ||
              initOffer.data.offerRefereesCount != null ||
              initOffer.data.offerCurrentLandlord != null ||
              offer.data.offerBackground != null ||
              offer.data.offerReferees != null ||
              offer.data.offerRefereesCount != null ||
              offer.data.offerCurrentLandlord != null || 
              offer.data.offer!= null ||
              offer.data.personalDetails!= null
            ) {
              const offerCompletedness = `-Personal details - Name/Address/Contact Details: ${
                offer.data.personalDetails !== initOffer.data.personalDetails
                  ? `${initOffer.data.personalDetails ? "Yes" : "No"} -> ${
                      offer.data.personalDetails ? "Yes" : "No"
                    }`
                  : offer.data.personalDetails
                  ? "Yes"
                  : "No"
              }
-Occupation/ Professional background: ${
                offer.data.offer !== initOffer.data.offer
                  ? `${initOffer.data.offer ? "Yes" : "No"} -> ${
                      offer.data.offer ? "Yes" : "No"
                    }`
                  : offer.data.offer
                  ? "Yes"
                  : "No"
              }

-Current Seller: ${
                offer.data.offerCurrentLandlord !==
                initOffer.data.offerCurrentLandlord
                  ? `${initOffer.data.offerCurrentLandlord ? "Yes" : "No"} -> ${
                      offer.data.offerCurrentLandlord ? "Yes" : "No"
                    }`
                  : offer.data.offerCurrentLandlord
                  ? "Yes"
                  : "No"
              }
`;
              commentSections.push(offerCompletedness);
            }
          }

          // 3️⃣ Offer Details Section
          if (
            offer.data.shareOfferwithLandlord !==
              initOffer.data.shareOfferwithLandlord ||
            offer.data.receivedFeedback !== initOffer.data.receivedFeedback
          ) {
            if (
              initOffer.data.shareOfferwithLandlord != null ||
              initOffer.data.receivedFeedback != null ||
              offer.data.shareOfferwithLandlord != null ||
              offer.data.receivedFeedback != null
            ) {
              const offerDetails = `
-Share Offer with seller: ${
                offer.data.shareOfferwithLandlord !==
                initOffer.data.shareOfferwithLandlord
                  ? `${
                      initOffer.data.shareOfferwithLandlord ? "Yes" : "No"
                    } -> ${offer.data.shareOfferwithLandlord ? "Yes" : "No"}`
                  : offer.data.shareOfferwithLandlord
                  ? "Yes"
                  : "No"
              }
-Received feedback from the seller: ${
                offer.data.receivedFeedback !== initOffer.data.receivedFeedback
                  ? `${initOffer.data.receivedFeedback || "not specified"} -> ${
                      offer.data.receivedFeedback || "not specified"
                    }`
                  : offer.data.receivedFeedback || "not specified"
              }
`;
              commentSections.push(offerDetails);
            }
          }

          // ✅ Finally, if we have any changes, combine and send once
          if (commentSections.length > 0) {
            const comment =
              offerName + "\n" + commentSections.join("\n") + "\n";

            console.log("COMMENT___", commentSections, comment);
            console.log("COM ENTRY", type, offerName, comment, time);

            this.createCommunicationTrail(type, comment, time);
          }
          if (
            offer.data.isPriceCheckedLR !== initOffer.data.isPriceCheckedLR ||
            offer.data.priceLRFormatted !== initOffer.data.priceLRFormatted ||
            offer.data.IsSaleTermCheckedLR !==
              initOffer.data.IsSaleTermCheckedLR ||
            offer.data.saleTermsLR !== initOffer.data.saleTermsLR ||
            offer.data.IsSecurityDepositLR !==
              initOffer.data.IsSecurityDepositLR ||
            offer.data.securityDepositLRFormatted !==
              initOffer.data.securityDepositLRFormatted ||
            offer.data.IsdateOfSalesLR !== initOffer.data.IsdateOfSalesLR ||
            offer.data.termsStatusLR !== initOffer.data.termsStatusLR ||
            offer.data.isAgreedToCounterOfferLR !==
              initOffer.data.isAgreedToCounterOfferLR
          ) {
            console.log("OFFER COMPARISON CHANGES", initOffer.data);
            if (
              offer.data.isPriceCheckedLR != null ||
              offer.data.priceLRFormatted != null ||
              offer.data.IsSaleTermCheckedLR != null ||
              offer.data.saleTermsLR != null ||
              offer.data.IsSecurityDepositLR != null ||
              offer.data.securityDepositLRFormatted != null ||
              offer.data.IsdateOfSalesLR != null ||
              offer.data.termsStatusLR != null ||
              offer.data.isAgreedToCounterOfferLR != null
            ) {
              console.log("OFFER DATA NOT NULL", offer.data);

              type = "Negotiate terms Updated";
              const comment = offerName + "\n" + landlordChecklist + "\n";
              this.createCommunicationTrail(type, comment, time);
            }
          }
          if (
            offer.data.isPriceCheckedTR !== initOffer.data.isPriceCheckedTR ||
            offer.data.priceTRFormatted !== initOffer.data.priceTRFormatted ||
            offer.data.IsSaleTermCheckedTR !==
              initOffer.data.IsSaleTermCheckedTR ||
            offer.data.saleTermsTR !== initOffer.data.saleTermsTR ||
            offer.data.IsSecurityDepositTR !==
              initOffer.data.IsSecurityDepositTR ||
            offer.data.securityDepositTRFormatted !==
              initOffer.data.securityDepositTRFormatted ||
            offer.data.IsdateOfSalesTR !== initOffer.data.IsdateOfSalesTR ||
            offer.data.termsStatusTR !== initOffer.data.termsStatusTR ||
            offer.data.isAgreedToCounterOfferTR !==
              initOffer.data.isAgreedToCounterOfferTR
          ) {
            console.log("OFFER COMPARISON CHANGES", initOffer.data);
            if (
              offer.data.isPriceCheckedTR != null ||
              offer.data.priceTRFormatted != null ||
              offer.data.IsSaleTermCheckedTR != null ||
              offer.data.saleTermsTR != null ||
              offer.data.IsSecurityDepositTR != null ||
              offer.data.securityDepositTRFormatted != null ||
              offer.data.IsdateOfSalesTR != null ||
              offer.data.termsStatusTR != null ||
              offer.data.isAgreedToCounterOfferTR != null
            ) {
              console.log("OFFER DATA NOT NULL", offer.data);
              type = "Negotiate terms Updated";
              const comment = offerName + "\n" + tenantChecklist + "\n";
              this.createCommunicationTrail(type, comment, time);
            }
          }
          // if (this.offerRemarksPanal && this.offerRemarksPanal == 0) {
          //   comment = offerName + "\n" + landlordChecklist;
          // } else if (this.offerRemarksPanal && this.offerRemarksPanal == 1) {
          //   comment = offerName + "\n" + tenantChecklist;
          // }

          // This is for confirmation dialog

          this.getWorkFlows("offerSheet", { setTempEntryObject: true });
          // this.showOfferPopup = false;
        },
        (error) => {
          console.log(error);
        }
      );
    },
    createCommunicationTrail(type, comment, time) {
      this.setProcessing(true);
      const options = {
        data: {
          propertyId: this.propertyDetailObj.pid,
          type: "Buyer",
          ownerId: this.selectedBuyer.buyerId,
          ownerName: this.selectedBuyer.displayText
            ? this.selectedBuyer.displayText.split("-")[0].trim()
            : null,
          action: type,
          comment: comment,
          actionAt: time,
          attachments: [],
        },
      };
      console.log(options.data);
      this.setProcessing(false);

      Service.createCommunicationTrail(
        options,
        (response) => {
          console.log(response);
          this.setProcessing(false);
          EventBus.emit("offer-sheet-negotiate-terms-updated");
        },
        (error) => {
          console.log(error);
          EventBus.emit("showToast", {
            type: "error",
            message: error.response.data.fault.description,
            toastId: "00002",
          });
          this.setProcessing(false);
        }
      );
    },

    handleLAPTab() {
      this.openEmailContent = null;
    },

    onInput(event, propertyKey, offer) {
      let input = event.target.value.replace(/[^0-9.]/g, "");

      // Remove leading zero (unless decimal)
      // if (
      //   input.length > 1 &&
      //   input.startsWith("0") &&
      //   !input.startsWith("0.")
      // ) {
      //   input = input.slice(1);
      // }
      if (input.length > 1 && input.startsWith("0")) {
        input = input.slice(1);
      }

      // Split into integer & decimal parts
      let [integer, decimal] = input.split(".");

      // Add commas to integer part
      if (integer) {
        integer = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      }

      console.log("INTEGER____", integer, offer);
      // Limit decimal to 2 places
      if (decimal) {
        decimal = decimal.substring(0, 2);
      }

      // Update displayed value (with commas)

      // Store raw number in data model (without commas)
      this.buyerOffers.find((item) => item.id === offer.id).data[
        propertyKey + "Formatted"
      ] = decimal ? `${integer}.${decimal}` : integer;
      this.buyerOffers.find((item) => item.id === offer.id).data[propertyKey] =
        parseFloat(input) || 0;
      let rawValue = parseFloat(input.replace(/,/g, ""));
      if (!isNaN(rawValue)) {
        if (propertyKey === "offer.data.securityDepositLR") {
          offer.data.securityDepositLR = rawValue || 0;
        } else if (propertyKey === "offer.data.securityDepositTR") {
          offer.data.securityDepositTR = rawValue || 0;
        }
      }
    },

    blockFirstZero(event, propertyKey, offer) {
      if (
        this.buyerOffers.find((item) => item.id === offer.id).data[
          propertyKey + "Formatted"
        ] &&
        this.buyerOffers.find((item) => item.id === offer.id).data[
          propertyKey + "Formatted"
        ].length === 0 &&
        event.key === "0"
      ) {
        event.preventDefault();
      }
    },
    formatProperties(value) {
      if (value == 0) return "";
      else return Math.round(value).toLocaleString("en-US");
    },

    // forceFormatUpdate(index) {
    //   // Ensures commas reappear after blur
    //   const rawValue = this.buyerOffers[index].data.securityDepositLR;
    //   this.securityDepositLR = this.formatWithCommas(rawValue);
    // },

    // formatWithCommas(value) {
    //   // Reuse your formatting logic for blur
    //   const num = parseFloat(value) || 0;
    //   const parts = num.toString().split(".");
    //   parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    //   return parts.join(".");
    // },
    exportPDF() {
      const options = {
        data: {
          pid: this.propertyDetailObj.pid,
          buyerId: this.selectedBuyer.buyerId,
        },
      };
      Service.exportReport(
        options,
        (response) => {
          console.log(this.propertyDetailObj);
          // response.data is now a proper Blob
          const blob = new Blob([response.data], { type: "application/pdf" });

          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = this.propertyDetailObj.propertyId + "_Inventory.pdf";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url); // Clean up
        },
        (error) => {
          console.log(error);
        }
      );
    },
    openLeaseAgreementClausePopup() {
      this.showAgreementClauseSelectPopupNew = true;
    },
    closeLeaseAgreementClausePopup() {
      this.showAgreementClauseSelectPopupNew = false;
    },
    openInvoicePopup() {
      this.showInvoicePopup = true;
    },
    closeInvoicePopup() {
      this.showInvoicePopup = false;
    },
    handleSaveAgreement(agreementWithTags, agreementText) {
      console.log("saveAgreementBody", agreementWithTags, agreementText);
      this.setProcessing(true);
      if (
        this.legalAgreementWorkflow &&
        this.propertyDetailObj &&
        this.selectedBuyer
      ) {
        const options = {
          data: {
            id: this.legalAgreementWorkflow.id,
            pid: this.propertyDetailObj.pid,
            buyerId: this.selectedBuyer.buyerId,
            sellerId: this.propertyDetailObj.sellerId,
            name: WorkFlowEnums.LEGAL_AGREEMENT,
            data: {
              agreementWithTags: agreementWithTags,
              agreementText: agreementText,
            },
          },
        };
        Service.AddAppointmentEvent(
          options,
          (res) => {
            res;
            this.setProcessing(false);
            this.loadWorkflow(WorkFlowEnums.LEGAL_AGREEMENT);
          },
          (err) => {
            this.setProcessing(false);
            console.log(err);
          }
        );
      }
    },
    handleSaveInvoice(agreementWithTags, agreementText) {
      console.log("saveInvoiceBody", agreementWithTags, agreementText);
      this.setProcessing(true);
      if (
        this.invoiceWorkflow &&
        this.propertyDetailObj &&
        this.selectedBuyer
      ) {
        const options = {
          data: {
            id: this.invoiceWorkflow.id,
            pid: this.propertyDetailObj.pid,
            buyerId: this.selectedBuyer.buyerId,
            sellerId: this.propertyDetailObj.sellerId,
            name: WorkFlowEnums.INVOICE_DOCUMENT,
            data: {
              agreementWithTags: agreementWithTags,
              agreementText: agreementText,
            },
          },
        };
        Service.AddAppointmentEvent(
          options,
          (res) => {
            res;
            this.setProcessing(false);
            this.loadWorkflow(WorkFlowEnums.INVOICE_DOCUMENT);
          },
          (err) => {
            this.setProcessing(false);
            console.log(err);
          }
        );
      }
    },
    showSellerMsgDialog() {
      this.showSellerMsg = !this.showSellerMsg;
    },
    showBuyerMsgDialog() {
      this.showBuyerMsg = !this.showBuyerMsg;
    },
    onDecimalPercentageInput(index, field, event) {
      let val = parseFloat(event.target.value);

      if (isNaN(val)) val = 0;
      if (val < 0) val = 0;
      if (val > 100) val = 100;

      // Round to 2 decimal places if needed
      this.buyerOffers[index].data[field] = Math.round(val * 100) / 100;
    },
    isTRDisabled(index) {
      const item = this.buyerOffers?.[index];
      return item?.data?.termsStatusLR === "Terms agreed";
    },
    isLRDisabled(index) {
      const item = this.buyerOffers?.[index];
      return item?.data?.termsStatusTR === "Terms agreed";
    },
    formatDate(epoch) {
      if (!epoch) return "-";
      const date = new Date(epoch * 1000); // multiply by 1000 here
      return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(date);
    },
    showEntryPopup(type) {
      this.currentPopupType = type;
      switch (type) {
        case this.entryPopupTypesEnums.APPOINTMENT_POPUP:
          this.tempEntryObject = JSON.parse(
            JSON.stringify(this.buyerAppoinments)
          );
          console.log("tempEntryObject", this.tempEntryObject);
          this.showAppointmentPopup = true;
          break;
        case this.entryPopupTypesEnums.PRE_MARKETING_CHECKLIST:
          this.tempEntryObject = JSON.parse(
            JSON.stringify(this.preMarketingChecklist)
          );
          console.log("tempEntryObject", this.tempEntryObject);
          this.showPreMarketingPopup = true;
          break;
        case this.entryPopupTypesEnums.OFFER_POPUP:
          this.tempEntryObject = JSON.parse(JSON.stringify(this.buyerOffers));
          this.showOfferPopup = true;
          break;
        case this.entryPopupTypesEnums.APPOINTMENT_OF_ATTORNEYS_POPUP:
          this.showAppointmentOfAttorneysPopup = true;
          break;
        case this.entryPopupTypesEnums.DOCUMENTS_POPUP:
          this.showDocumentsPopup = true;
          break;
        case this.entryPopupTypesEnums.TITLE_SEARCH:
          this.showTitleSearchPopup = true;
          break;
        case this.entryPopupTypesEnums.RECEIVING_FEEDBACK:
          this.showReceivingFeedbackPopup = true;
          break;
        case this.entryPopupTypesEnums.ADDITIONAL_FOLLOWUP:
          this.showAdditionalFollowupPopup = true;
          break;
        case this.entryPopupTypesEnums.SALES_AND_PURCHASES:
          this.showSalesAndPurchasesPopup = true;
          break;
        case this.entryPopupTypesEnums.FINAL_ARRANGEMENTS:
          this.showFinalArrangementPopup = true;
          break;
        case this.entryPopupTypesEnums.POST_TRANSACTION_FOLLWUP:
          this.showPostTransactionFlollowUpPopup = true;
          break;
        case this.entryPopupTypesEnums.REMOVING_ADVERTISEMENTS:
          this.showRemovingAdvertisementPopup = true;
          break;
        case this.entryPopupTypesEnums.BROKER_FEE_SETTLEMENT:
          this.showBrokerFeeSettlementPopup = true;
          break;
        default:
          break;
      }
    },
    showCloseConfirmation(type) {
      this.currentPopupType = type;

      switch (type) {
        case this.entryPopupTypesEnums.APPOINTMENT_POPUP:
          if (
            JSON.stringify(this.tempEntryObject) ===
            JSON.stringify(this.buyerAppoinments)
          ) {
            this.showAppointmentPopup = false;
            this.currentPopupType = null;
            this.tempEntryObject = null;
            return;
          } else {
            this.showCloseConfirmationPopup = true;
          }
          break;

        case this.entryPopupTypesEnums.PRE_MARKETING_CHECKLIST:
          if (
            JSON.stringify(this.tempEntryObject) ===
            JSON.stringify(this.preMarketingChecklist)
          ) {
            if (
              JSON.stringify(this.tempEntryObject) === "{}" &&
              Object.values(this.preMarketingChecklistData).some(
                (value) => value === true
              )
            ) {
              console.log("tempEntryObject", this.tempEntryObject);
              console.log(
                "preMarketingChecklistData",
                Object.values(this.preMarketingChecklistData).some(
                  (value) => value === true
                )
              );
              this.showCloseConfirmationPopup = true;
            } else {
              this.showPreMarketingPopup = false;
              this.currentPopupType = null;
              this.tempEntryObject = null;
              return;
            }
          } else {
            console.log(
              "tempEntryObject",
              JSON.stringify(this.tempEntryObject)
            );
            console.log("preMarketingChecklist", this.preMarketingChecklist);
            this.showCloseConfirmationPopup = true;
          }

          break;
        // case this.entryPopupTypesEnums.PRE_MARKETING_CHECKLIST:
        //   if (JSON.stringify(this.tempEntryObject) === '{}') {
        //     if (
        //       JSON.stringify(this.tempEntryObject) ===
        //       JSON.stringify(this.preMarketingChecklist)
        //     ) {
        //       if (
        //         Object.values(this.preMarketingChecklistData).some(
        //           (value) => value === true
        //         )
        //       ) {
        //         console.log("tempEntryObject", this.tempEntryObject);
        //         console.log(
        //           "preMarketingChecklistData",
        //           Object.values(this.preMarketingChecklistData).some(
        //             (value) => value === true
        //           )
        //         );
        //         this.showCloseConfirmationPopup = true;
        //       } else {
        //         console.log("tempEntryObject", this.tempEntryObject);
        //         console.log(
        //           "preMarketingChecklist",
        //           Object.values(this.preMarketingChecklistData).some(
        //             (value) => value === true
        //           )
        //         );
        //         this.showPreMarketingPopup = false;
        //         this.currentPopupType = null;
        //         this.tempEntryObject = null;
        //         return;
        //       }
        //     }
        //   } else {
        //     console.log("tempEntryObject", JSON.stringify(this.tempEntryObject));
        //     console.log("preMarketingChecklist", this.preMarketingChecklist);
        //     this.showCloseConfirmationPopup = true;
        //   }

        //   break;

        case this.entryPopupTypesEnums.OFFER_POPUP:
          if (
            JSON.stringify(this.tempEntryObject) ===
            JSON.stringify(this.buyerOffers)
          ) {
            this.showOfferPopup = false;
            this.currentPopupType = null;
            this.tempEntryObject = null;
            return;
          } else {
            this.showCloseConfirmationPopup = true;
          }
          break;

        case this.entryPopupTypesEnums.APPOINTMENT_OF_ATTORNEYS_POPUP:
          if (
            JSON.stringify(this.tempEntryObject) ===
            JSON.stringify(this.$refs.attorneyAppointmentRef.dataObj)
          ) {
            this.showAppointmentOfAttorneysPopup = false;
            this.currentPopupType = null;
            this.tempEntryObject = null;
            return;
          } else {
            this.showCloseConfirmationPopup = true;
          }
          break;

        case this.entryPopupTypesEnums.DOCUMENTS_POPUP:
          if (
            JSON.stringify(this.tempEntryObject) ===
            JSON.stringify(this.$refs.docementsRef.dataObj)
          ) {
            this.showDocumentsPopup = false;
            this.currentPopupType = null;
            this.tempEntryObject = null;
            return;
          } else {
            this.showCloseConfirmationPopup = true;
          }
          break;

        case this.entryPopupTypesEnums.TITLE_SEARCH:
          if (
            JSON.stringify(this.tempEntryObject) ===
            JSON.stringify(this.$refs.titleSearchRef.dataObj)
          ) {
            this.showTitleSearchPopup = false;
            this.currentPopupType = null;
            this.tempEntryObject = null;
            return;
          } else {
            this.showCloseConfirmationPopup = true;
          }
          break;

        case this.entryPopupTypesEnums.RECEIVING_FEEDBACK:
          if (
            JSON.stringify(this.tempEntryObject) ===
            JSON.stringify(this.$refs.receivingFeedbackRef.dataObj)
          ) {
            this.showReceivingFeedbackPopup = false;
            this.currentPopupType = null;
            this.tempEntryObject = null;
            return;
          } else {
            this.showCloseConfirmationPopup = true;
          }
          break;

        case this.entryPopupTypesEnums.ADDITIONAL_FOLLOWUP:
          if (
            JSON.stringify(this.tempEntryObject) ===
            JSON.stringify(this.$refs.additonalFollowupRef.dataObj)
          ) {
            this.showAdditionalFollowupPopup = false;
            this.currentPopupType = null;
            this.tempEntryObject = null;
            return;
          } else {
            this.showCloseConfirmationPopup = true;
          }
          break;

        case this.entryPopupTypesEnums.SALES_AND_PURCHASES:
          if (
            JSON.stringify(this.tempEntryObject) ===
            JSON.stringify(this.$refs.salesAndPurchasesRef.dataObj)
          ) {
            this.showSalesAndPurchasesPopup = false;
            this.currentPopupType = null;
            this.tempEntryObject = null;
            return;
          } else {
            this.showCloseConfirmationPopup = true;
          }
          break;

        case this.entryPopupTypesEnums.FINAL_ARRANGEMENTS:
          if (
            JSON.stringify(this.tempEntryObject) ===
            JSON.stringify(this.$refs.finalArrangementRef.dataObj)
          ) {
            this.showFinalArrangementPopup = false;
            this.currentPopupType = null;
            this.tempEntryObject = null;
            return;
          } else {
            this.showCloseConfirmationPopup = true;
          }
          break;
        case this.entryPopupTypesEnums.POST_TRANSACTION_FOLLWUP:
          if (
            JSON.stringify(this.tempEntryObject) ===
            JSON.stringify(this.$refs.postTransactionFlollowUpRef.dataObj)
          ) {
            this.showPostTransactionFlollowUpPopup = false;
            this.currentPopupType = null;
            this.tempEntryObject = null;
            return;
          } else {
            this.showCloseConfirmationPopup = true;
          }
          break;
        case this.entryPopupTypesEnums.REMOVING_ADVERTISEMENTS:
          if (
            JSON.stringify(this.tempEntryObject) ===
            JSON.stringify(this.$refs.removingAdvertisementRef.dataObj)
          ) {
            this.showRemovingAdvertisementPopup = false;
            this.currentPopupType = null;
            this.tempEntryObject = null;
            return;
          } else {
            this.showCloseConfirmationPopup = true;
          }
          break;
        case this.entryPopupTypesEnums.BROKER_FEE_SETTLEMENT:
          if (
            JSON.stringify(this.tempEntryObject) ===
            JSON.stringify(this.$refs.brokerFeeSettlementRef.dataObj)
          ) {
            this.showBrokerFeeSettlementPopup = false;
            this.currentPopupType = null;
            this.tempEntryObject = null;
            return;
          } else {
            this.showCloseConfirmationPopup = true;
          }
          break;
        default:
          break;
      }
    },
    closeConfirmation() {
      switch (this.currentPopupType) {
        case this.entryPopupTypesEnums.APPOINTMENT_POPUP:
          this.buyerAppoinments = JSON.parse(
            JSON.stringify(this.tempEntryObject)
          );
          this.addAppointmet = false;
          this.showAppointmentPopup = false;
          break;
        case this.entryPopupTypesEnums.PRE_MARKETING_CHECKLIST:
          if (JSON.stringify(this.tempEntryObject) === "{}") {
            this.preMarketingChecklist = {};
            this.preMarketingChecklistData = {
              copyOfTitleDeed: false,
              titleReport: false,
              copyOfSurveyPlan: false,
              streetLineCertififcate: false,
              nonVestingCertificate: false,
              ownershipCertificate: false,
              copyOfLastAssessmentNotice: false,
              copyOfLastAssessmentRatesPaidReceipt: false,
              copiesOfAnyPreviousDeedsPertainingToProperty: false,
              copyOfApprovedCondominiumPlan: false,
              copyOfCondominiumDeedOfDeclaration: false,
              condominiumManagementAuthorityCertificate: false,
              copyOfCertificateOfConformity: false,
              zoningApprovals: false,
              udaClearances: false,
              nbroImplications: false,
              rdaClearances: false,
              drainageLineClearances: false,
              ppc: false,
            };
          } else {
            this.preMarketingChecklist = JSON.parse(
              JSON.stringify(this.tempEntryObject)
            );
            this.preMarketingChecklistData = this.preMarketingChecklist.data;
          }

          this.showPreMarketingPopup = false;
          break;
        case this.entryPopupTypesEnums.OFFER_POPUP:
          this.buyerOffers = JSON.parse(JSON.stringify(this.tempEntryObject));
          this.showOfferPopup = false;
          break;
        case this.entryPopupTypesEnums.APPOINTMENT_OF_ATTORNEYS_POPUP:
          this.showAppointmentOfAttorneysPopup = false;
          break;
        case this.entryPopupTypesEnums.DOCUMENTS_POPUP:
          this.showDocumentsPopup = false;
          break;
        case this.entryPopupTypesEnums.TITLE_SEARCH:
          this.showTitleSearchPopup = false;
          break;
        case this.entryPopupTypesEnums.RECEIVING_FEEDBACK:
          this.showReceivingFeedbackPopup = false;
          break;
        case this.entryPopupTypesEnums.ADDITIONAL_FOLLOWUP:
          this.showAdditionalFollowupPopup = false;
          break;
        case this.entryPopupTypesEnums.SALES_AND_PURCHASES:
          this.showSalesAndPurchasesPopup = false;
          break;
        case this.entryPopupTypesEnums.FINAL_ARRANGEMENTS:
          this.showFinalArrangementPopup = false;
          break;
        case this.entryPopupTypesEnums.POST_TRANSACTION_FOLLWUP:
          this.showPostTransactionFlollowUpPopup = false;
          break;
        case this.entryPopupTypesEnums.REMOVING_ADVERTISEMENTS:
          this.showRemovingAdvertisementPopup = false;
          break;
        case this.entryPopupTypesEnums.BROKER_FEE_SETTLEMENT:
          this.showBrokerFeeSettlementPopup = false;
          break;
        default:
          break;
      }

      this.currentPopupType = null;
      this.tempEntryObject = null;
      this.showCloseConfirmationPopup = false;
    },
    updateWorklow(detailType, id) {
      const data = {
        pid: this.propertyDetailObj.pid,
        buyerId: this.selectedBuyer.buyerId,
        sellerId: this.propertyDetailObj.sellerId,
        name: detailType,
        data: this.preMarketingChecklistData,
      };
      if (id) {
        data.id = id;
      }
      const options = {
        data,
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
          this.openPanelTenant = null;
          this.getWorkFlows(detailType, { setTempEntryObject: true });
          this.showPreMarketingPopup = false;
        },
        (error) => {
          console.log(error);
        }
      );
    },
    setTempEntryObject(value) {
      console.log("setTempEntryObject", value);
      this.tempEntryObject = JSON.parse(JSON.stringify(value));
    },
    getCommunicationTrailsCount() {
      this.$emit("get-Tratil-count");
    },
    getOfferSheetTamplate() {
      this.addOfferKey++;
    },
    selectFiles(index) {
      const input = this.fileInputs[index];
      console.log("Selected input:", input);

      if (input && input.click) input.click();
      else console.warn("File input not found for index", index);
    },
    async onFileChange(e, offer, index) {
      console.log("FIle Upload");
      if (!e?.target?.files?.length) return;

      this.loading = true;
      const element = e.target.files[0];

      const reader = new FileReader();
      reader.onload = () => {
        if (CommonFunctions.isAllowedMediaType(element, "PROPERTY_DOCUMENT")) {
          const mediaType = element.type.startsWith("image/")
            ? "image"
            : element.type === "application/pdf"
            ? "pdf"
            : "unknown";

          this.createDocument(element, offer, index, mediaType);
        } else {
          this.Alert.error(
            "Only support for ( image/png, image/jpg, image/jpeg, image/webp, application/pdf )",
            true
          );
        }

        this.loading = false;
      };

      reader.readAsDataURL(element);

      // Reset only the input that triggered the event
      e.target.value = null;
    },
    viewDocument(item) {
      console.log(item);
      this.viewItem = item;
      const options = {
        isThumb: true,
        id: this.viewItem.documentId,
      };
      const optionsOriginal = {
        isThumb: false,
        id: this.viewItem.documentId,
      };
      this.viewItem.documentUrl = this.viewItem.received
        ? Service.getMedia(options) + "&random=" + Math.random()
        : "";
      this.viewItem.documentUrlOriginal = this.viewItem.received
        ? Service.getMedia(optionsOriginal) + "&random=" + Math.random()
        : "";
      if (item.mediaType == "image") {
        this.showImageDialog = true;
      } else if (item.mediaType == "pdf") {
        this.showPdfDialog = true;
      }
    },
    closeImageDialog() {
      this.showImageDialog = false;
      this.viewItem = null;
    },
    closePdfDialog() {
      this.showPdfDialog = false;
      this.viewItem = null;
    },
    getMediaType(file) {
      return CommonFunctions.getMediaType(file);
    },
    createDocument(file, offer, index) {
      this.loading = true;
      let formData = new FormData();
      formData.append("referenceId", this.propertyDetailObj.pid);
      formData.append("name", "Offer Response - " + offer.id);
      formData.append("description", "");
      if (file) {
        formData.append("file", file);
        formData.append("mediaType", this.getMediaType(file));
      }
      formData.append("type", this.getDocumentType(this.propertyDetailObj));

      const options = {
        data: formData,
      };
      Service.createDocument(
        options,
        (response) => {
          console.log(response);
          if (response.status === 200) {
            this.Alert.success("Document added successfully!", false);
            offer.data.responseDoc = response.data;
            this.updateOfferSheet(offer, index, "Document Uploaded");
          }
          this.loading = false;
        },
        (error) => {
          this.loading = false;
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    getDocumentType(detailObj) {
      return CommonFunctions.getDocumentType(detailObj);
    },
    openDeleteConfirmationDialog(item, offer, index) {
      this.selectedDocument = item;
      this.selectedOffer = offer;
      this.selectedIndex = index;
      this.showDeleteConfirmationDialog = true;
    },
    closeDeleteConfirmationDialog() {
      this.selectedDocument = null;
      this.selectedOffer = null;
      this.showDeleteConfirmationDialog = false;
    },
    deleteDocument(document) {
      this.loading = true;
      const options = {
        id: document.documentId,
        data: {},
      };

      Service.deleteDocument(
        options,
        (res) => {
          if (res.status == 204) {
            this.Alert.success("Document deleted successfully!", false);
            const offer = this.buyerOffers.find(
              (x) => x.id === this.selectedOffer.id
            );
            if (offer) {
              offer.data.responseDoc = null;
            }
            this.loading = false;
            this.updateOfferSheet(
              this.selectedOffer,
              this.selectedIndex,
              "Document Deleted"
            );
            this.closeDeleteConfirmationDialog();
          }
        },
        (err) => {
          console.log(err);
          this.loading = false;
          this.closeDeleteConfirmationDialog();
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
  },
};
</script>
<style scoped>
.custom-panel {
  padding: 0 !important;
  /* Removes default padding */
  margin: 0 !important;
  /* Removes default margin */
}

.v-expansion-panel-text {
  min-height: auto !important;
  max-height: auto !important;
}

input {
  background-color: white;
}
</style>
