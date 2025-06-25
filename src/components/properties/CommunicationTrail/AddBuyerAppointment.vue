<template>
  <div>
    <v-row no-gutters>
      <v-container class="ma-0 pa-0 mt-3 mb-3">
        <v-expansion-panels
          expand
          focusable
          :disabled="!selectedBuyer"
          v-model="openPanel"
        >
          <v-expansion-panel>
            <v-expansion-panel-title>
              1. Appointments

              <v-btn
                class="ma-1 mt-n2 mb-n1 ml-3"
                @click="addBuyerAppointment()"
                v-if="!addAppointmet"
              >
                <v-icon start class="bg-grey rounded-lg">mdi-plus</v-icon>
                Appointment
              </v-btn>
            </v-expansion-panel-title>
            <v-expansion-panel-text>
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
                          >Select appointment type:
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
                                v-model="
                                  appointment.data.accompaniedInfo.isDateSet
                                "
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
                                :value="
                                  formatedDate(appointment.data.startTime)
                                "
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
                                :value="
                                  formatedTime(appointment.data.startTime)
                                "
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
                            <v-col
                              cols="12"
                              class="d-flex flex-column ma-0 pa-0"
                            >
                              <v-checkbox
                                label="Landlord available"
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
                                label="Tenant available"
                                color="red-darken-3"
                                dense
                                hide-details
                                v-model="
                                  appointment.data.accompaniedInfo
                                    .isTenantAvailable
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
                                label="With the Landlord"
                                color="red-darken-3"
                                dense
                                hide-details
                                v-model="
                                  appointment.data.accompaniedInfo
                                    .isKeyWithLandlord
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
                                  appointment.data.unaccompaniedInfo
                                    .vehicleNumber
                                "
                                readonly
                              />
                            </v-col>
                          </v-row>
                          <v-row no-gutters>
                            <v-col cols="12" md="4" class="mt-n2">
                              <v-checkbox
                                label="Landlord Informed"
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
                                :value="
                                  formatedDate(appointment.data.startTime)
                                "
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
                                :value="
                                  formatedTime(appointment.data.startTime)
                                "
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
                                label="Tenant Informed"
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
                                  appointment.data.unaccompaniedInfo
                                    .tenantInformed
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
                            @click="showAppointmentDescription()"
                            v-if="appointment.data.description"
                            :style="{ border: '2px solid ' + primaryColor }"
                          >
                            Show/Hide Description
                          </v-btn>
                        </v-row>

                        <div
                          v-if="showAppointmentDescriptionDialog"
                          v-html="appointment.data.description"
                          style="
                            padding: 2px;
                            white-space: normal;
                            background-color: rgba(245, 245, 245);
                          "
                        ></div>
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
                      <v-col
                        cols="12"
                        
                        class="mt-3 ml-2 mb-n7"
                      >
                        <p>Confirmed Appointment via text/whatsapp</p>

                        <v-row no-gutters class="mt-n3">
                          <v-col cols="12">
                            <v-checkbox
                              label="Landlord"
                              color="red-darken-3"
                              dense
                              v-model="
                                appointment.data.landlordConfirmedViaMobile
                              "
                              class="ma-0 pa-0"
                              hide-details
                            ></v-checkbox>
                          </v-col>
                        </v-row>
                        <v-row no-gutters class="mt-n5">
                          <v-col cols="12">
                            <v-checkbox
                              label="Tenant"
                              color="red-darken-3"
                              dense
                              v-model="
                                appointment.data.tenantConfirmedViaMobile
                              "
                              class="ma-0 pa-0"
                              hide-details
                            ></v-checkbox>
                          </v-col>
                        </v-row>
                        <v-row no-gutters class="mt-n5" v-if="appointment.data.type == 'Accompanied'">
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
                          v-model="
                            appointment.data.appointmetStatus
                          "
                        >
                          <v-radio
                            label="Inspection Completed"
                            value="Inspection Completed"
                            class="ma-0 pa-0 mt-n1"
                          ></v-radio>
                          <v-radio
                            label="Inspection Rescheduled"
                            value="Inspection Rescheduled"
                            class="ma-0 pa-0 mt-n3"
                          ></v-radio>
                          <v-radio
                            label="Inspection Cancel"
                            value="Inspection Cancel"
                            class="ma-0 pa-0 mt-n3"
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
                        <strong class="mr-2 mb-3"
                          >Select appointment type:</strong
                        >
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
                            <v-col
                              cols="12"
                              class="d-flex flex-column ma-0 pa-0"
                            >
                              <v-checkbox
                                label="Landlord available"
                                color="red-darken-3"
                                hide-details
                                dense
                                v-model="isLandlordAvaliable"
                                class="ma-0 pa-0"
                              ></v-checkbox>

                              <v-checkbox
                                label="Tenant available"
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
                                label="With the Landlord"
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
                                label="Tenant Name"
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
                                placeholder="Tenant Name"
                                v-model="tenantName"
                              />
                            </v-col>
                          </v-row>
                          <v-row no-gutters class="mt-n6">
                            <v-col cols="12" md="4">
                              <v-checkbox
                                label="Tenant NIC"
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
                                placeholder="Tenant NIC"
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
                                label="Landlord Informed"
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
                                label="Tenant Informed"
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
                                placeholder="Landlord contact number"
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
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-container>

      <v-container class="ma-0 pa-0 mb-3">
        <v-expansion-panels
          expand
          focusable
          :disabled="!selectedBuyer"
          v-model="offerPanel"
        >
          <v-expansion-panel class="ma-0">
            <v-expansion-panel-title>
             2. Offer Sheets
              <div class="ma-1 mt-n2 mb-n1 ml-3">
                <AddOffer
                  :propertyDetailObj="propertyDetailObj"
                  :buyer="selectedBuyer"
                  @get-offers="getWorkFlows('offerSheet')"
                >
                </AddOffer>
              </div>
            </v-expansion-panel-title>
            <v-expansion-panel-text>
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
                    >
                      <v-radio
                        label="Responded"
                        value="Responded"
                        class="ma-0 pa-0 mt-n1"
                      ></v-radio>
                      <v-radio
                        label="Declined"
                        value="Declined"
                        class="ma-0 pa-0 mt-n3"
                      ></v-radio>
                    </v-radio-group>
                    <!-- <v-row no-gutters class="ma-0 pa-0 mt-n2">
                      <v-col cols="12">
                        <v-checkbox
                          label="Offer  and info Sheet sent and client responded"
                          hide-details
                          v-model="offer.data.offerInfoSheetResponded"
                          color="red-darken-3"
                          dense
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
                          dense
                          class="ma-0 pa-0 mt-n5"
                          v-model="offer.data.clientDeclinedOffer"
                        ></v-checkbox>
                      </v-col>
                    </v-row> -->
                    <v-row no-gutters class="ma-0 pa-0 mt-n2">
                      <v-label>completeness of the offer sheet</v-label>

                      <v-col cols="12">
                        <v-checkbox
                          label="Occupation / professional background"
                          color="red-darken-3"
                          hide-details
                          dense
                          class="ma-0 pa-0 mt-n3"
                          v-model="offer.data.offerBackground"
                        ></v-checkbox>
                        <v-checkbox
                          label="Referees"
                          color="red-darken-3"
                          hide-details
                          dense
                          class="ma-0 pa-0 mt-n3"
                          v-model="offer.data.offerReferees"
                        ></v-checkbox>
                        <v-checkbox
                          label="Current landload"
                          color="red-darken-3"
                          hide-details
                          dense
                          class="ma-0 pa-0 mt-n3"
                          v-model="offer.data.offerCurrentLandlord"
                        ></v-checkbox>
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
                          Buyer Offer Details:
                        </v-expansion-panel-title>
                        <v-expansion-panel-text>
                          <v-row no-gutters class="ma-0 pa-0 mt-n2">
                            <v-col cols="12">
                              <v-checkbox
                                label="Share Offer with Landlord"
                                color="red-darken-3"
                                dense
                                class="ma-0 pa-0 mt-n3"
                                v-model="offer.data.shareOfferwithLandlord"
                              ></v-checkbox>
                            </v-col>
                          </v-row>

                          <v-row no-gutters class="ma-0 pa-0 mt-n7">
                            <v-label>Received Feedback from Landlord </v-label>
                            <v-col cols="12">
                              <v-radio-group
                                color="red-darken-3"
                                v-model="offer.data.receivedFeedback"
                              >
                                <v-radio
                                  label="Agreed"
                                  value="Agreed"
                                  class="ma-0 pa-0 mt-n1"
                                ></v-radio>
                                <v-radio
                                  label="Disagreed"
                                  value="Disagreed"
                                  class="ma-0 pa-0 mt-n3"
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
                                Negotiate Terms Checklist(Landlord’s Remarks):
                              </v-expansion-panel-title>
                              <v-expansion-panel-text>
                                <p class="ma-1">
                                  Based on the Landlord’s feedback, please check
                                  the items that require nogotiation.
                                </p>
                                <v-row no-gutters class="ma-0 pa-0 mt-n3">
                                  <v-col cols="12" md="18" class="d-flex">
                                    <div>
                                      <v-checkbox
                                        label="Payment Frequency"
                                        color="red-darken-3"
                                        dense
                                        hide-details
                                        v-model="
                                          offer.data.IsPaymentFrequencyLR
                                        "
                                        class="ma-0 pa-0 mr-2"
                                      ></v-checkbox>
                                    </div>

                                    <div>
                                      <v-combobox
                                        v-model="offer.data.paymentFrequencyLR"
                                        class="mt-2 pa-0"
                                        :items="[
                                          'Monthly',
                                          'Quarterly',
                                          'Yearly',
                                        ]"
                                        style="width: 150px; height: 30px"
                                        hide-details
                                        density="compact"
                                        variant="outlined"
                                      ></v-combobox>
                                    </div>
                                  </v-col>
                                </v-row>
                                <v-row no-gutters class="ma-0 pa-0 mt-n4">
                                  <v-col cols="12" md="12">
                                    <v-checkbox
                                      label="Periodic Rent Increment"
                                      color="red-darken-3"
                                      v-model="
                                        offer.data.IsperiodicRentIncrementLR
                                      "
                                      dense
                                      class="ma-0 pa-0"
                                    ></v-checkbox>
                                  </v-col>
                                  <v-col
                                    cols="12"
                                    md="12"
                                    class="d-flex ml-5 mt-n7"
                                  >
                                    <div class="d-flex">
                                      <div class="d-flex">
                                        <v-text-field
                                          v-model="offer.data.precentageValueLR"
                                          type="number"
                                          density="compact"
                                          variant="outlined"
                                          hide-details
                                          :min="0"
                                          :max="100"
                                          style="
                                            width: 90px !important;
                                            max-height: 10px !important;
                                            padding: 0px;
                                          "
                                          @input="
                                            onDecimalPercentageInput(
                                              index,
                                              'precentageValueLR',
                                              $event
                                            )
                                          "
                                        />
                                      </div>
                                      <p style="color: gray" class="ma-3">%</p>

                                      <div class="d-flex">
                                        <v-text-field
                                          dense
                                          variant="outlined"
                                          auto-grow
                                          density="compact"
                                          style="
                                            width: 80px !important;
                                            max-height: 10px !important;
                                            padding: 0px;
                                          "
                                          hide-details
                                          v-model="
                                            offer.data
                                              .periodicRentIncrementPrecentageLR
                                          "
                                          type="number"
                                          @input="
                                            offer.data.periodicRentIncrementPrecentageLR =
                                              offer.data.periodicRentIncrementPrecentageLR
                                                .replace(/\D/g, '')
                                                .slice(0, 2)
                                          "
                                        >
                                        </v-text-field>
                                      </div>
                                    </div>
                                    <p style="color: gray" class="ma-3">
                                      Yearly
                                    </p>

                                    <!-- </v-col>
                                  <v-col cols="12" md="7" class="d-flex ml-10 " > -->
                                    <!-- <div class="d-flex">
                                      <p style="color: gray" class="ma-3">
                                        Frequency:
                                      </p>

                                      <div>
                                        <v-combobox
                                          v-model="
                                            offer.data
                                              .periodicRentIncrementFrequencyLR
                                          "
                                          :items="[
                                            'Monthly',
                                            'Quarterly',
                                            'Yearly',
                                          ]"
                                          style="width: 140px"
                                          hide-details
                                          density="compact"
                                          variant="solo"
                                        ></v-combobox>
                                      </div>
                                    </div> -->
                                  </v-col>
                                </v-row>
                                <v-row no-gutters class="ma-0 pa-0">
                                  <v-col cols="12" md="12" class="d-flex">
                                    <div>
                                      <v-checkbox
                                        label="Rental Term/ Lease Duration"
                                        color="red-darken-3"
                                        dense
                                        hide-details
                                        class="ma-0 pa-0 mr-2"
                                        v-model="offer.data.IsRentalTermLR"
                                      ></v-checkbox>
                                      <!-- </v-col>
                                  <v-col cols="12" md="4" class="mt-1 ml-n4"> -->
                                    </div>
                                    <div
                                      style="display: flex; align-items: center"
                                    >
                                      <v-text-field
                                        class="mr-1"
                                        variant="solo"
                                        auto-grow
                                        density="compact"
                                        hide-details
                                        style="width: 80px"
                                        v-model="offer.data.rentalTermLR"
                                        type="number"
                                        @input="
                                          offer.data.rentalTermLR =
                                            offer.data.rentalTermLR
                                              .replace(/\D/g, '')
                                              .slice(0, 3)
                                        "
                                      >
                                      </v-text-field>
                                      <span>Month(s)</span>
                                    </div>
                                  </v-col>
                                </v-row>
                                <v-row no-gutters class="ma-0 pa-0">
                                  <v-col cols="12" md="12" class="d-flex">
                                    <div>
                                      <v-checkbox
                                        label="Rent in Advance "
                                        color="red-darken-3"
                                        type="number"
                                        hide-details
                                        dense
                                        class="ma-0 pa-0"
                                        v-model="
                                          offer.data.IsRentInAdvanceMethodLR
                                        "
                                      ></v-checkbox>
                                      <!-- </v-col>
                                  <v-col cols="12" md="6" class="mt-1 "> -->
                                    </div>
                                    <div
                                      style="display: flex; align-items: center"
                                    >
                                      <v-text-field
                                        variant="solo"
                                        auto-grow
                                        hide-details
                                        density="compact"
                                        style="width: 80px"
                                        class="ml-2 mr-1"
                                        v-model="
                                          offer.data.rentInAdvanceMethodLR
                                        "
                                        type="number"
                                        @input="
                                          offer.data.rentInAdvanceMethodLR =
                                            offer.data.rentInAdvanceMethodLR
                                              .replace(/\D/g, '')
                                              .slice(0, 3)
                                        "
                                      >
                                      </v-text-field>
                                      <span>Month(s)</span>
                                    </div>
                                    <v-text-field
                                      variant="solo"
                                      auto-grow
                                      density="compact"
                                      hide-details
                                      placeholder="Comment"
                                      class="ml-2"
                                      v-model="
                                        offer.data.rentInAdvanceCommentLR
                                      "
                                      type="text"
                                    >
                                    </v-text-field>
                                  </v-col>
                                </v-row>
                                <v-row no-gutters class="ma-0 pa-0">
                                  <v-col cols="12" md="10" class="d-flex">
                                    <div>
                                      <v-checkbox
                                        label="Security Deposit Rs."
                                        color="red-darken-3"
                                        dense
                                        hide-details
                                        v-model="offer.data.IsSecurityDepositLR"
                                        class="ma-0 pa-0"
                                      ></v-checkbox>
                                      <!-- </v-col>
                                  <v-col cols="12" md="6" class="ml-n6"> -->
                                    </div>
                                    <div>
                                      <v-text-field
                                        style="width: 180px"
                                        class="ma-0 pa-0 pl-2"
                                        v-model="
                                          offer.data.securityDepositLRFormatted
                                        "
                                        density="compact"
                                        hide-details
                                        variant="solo"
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
                                      >
                                      </v-text-field>
                                    </div>
                                  </v-col>
                                </v-row>
                                <v-row no-gutters class="ma-0 pa-0 mt-n3">
                                  <v-col cols="12" md="12" class="d-flex">
                                    <div>
                                      <v-checkbox
                                        label="Date of Commencement"
                                        color="red-darken-3"
                                        dense
                                        hide-details
                                        v-model="
                                          offer.data.IsdateOfCommencementLR
                                        "
                                        class="ma-0 pa-0 mr-2"
                                      ></v-checkbox>
                                    </div>
                                    <!-- </v-col>
                                  <v-col cols="12" md="4" class="ml-1"> -->
                                    <div>
                                      <input
                                        type="date"
                                        v-model="
                                          offer.data.dateOfCommencementLR
                                        "
                                        class="rounded-lg pa-2"
                                        style="
                                          width: 150px;
                                          height: 50px;
                                          border: none;
                                          outline: none;
                                          box-shadow: 2px 2px 5px
                                            rgba(0, 0, 0, 0.2);
                                        "
                                        density="compact"
                                      />
                                    </div>
                                  </v-col>
                                  <v-radio-group
                                    color="red-darken-3"
                                    v-model="offer.data.termsStatusLR"
                                    :disabled="isLRDisabled(index)"
                                  >
                                    <v-radio
                                      label="Terms agreed"
                                      value="Terms agreed"
                                      class="ma-0 pa-0 mt-n1"
                                    ></v-radio>
                                    <v-radio
                                      label="Offer withdrawn"
                                      value="Offer withdrawn"
                                      class="ma-0 pa-0 mt-n3"
                                    ></v-radio>
                                  </v-radio-group>
                                </v-row>
                              </v-expansion-panel-text>
                            </v-expansion-panel>
                            <v-expansion-panel>
                              <v-expansion-panel-title>
                                Negotiate Terms Checklist(Tenants Remarks):
                              </v-expansion-panel-title>
                              <v-expansion-panel-text>
                                <p class="ma-1">
                                  Based on the Tenant’s feedback, please check
                                  the items that require nogotiation.
                                </p>
                                <v-row no-gutters class="ma-0 pa-0 mt-n3">
                                  <v-col cols="12" md="18" class="d-flex">
                                    <div>
                                      <v-checkbox
                                        label="Payment Frequency"
                                        color="red-darken-3"
                                        dense
                                        hide-details
                                        v-model="
                                          offer.data.IsPaymentFrequencyTR
                                        "
                                        class="ma-0 pa-0 mr-2"
                                      ></v-checkbox>
                                    </div>

                                    <div>
                                      <v-combobox
                                        v-model="offer.data.paymentFrequencyTR"
                                        class="mt-2 pa-0"
                                        :items="[
                                          'Monthly',
                                          'Quarterly',
                                          'Yearly',
                                        ]"
                                        style="width: 150px; height: 30px"
                                        hide-details
                                        density="compact"
                                        variant="outlined"
                                      ></v-combobox>
                                    </div>
                                  </v-col>
                                </v-row>
                                <v-row no-gutters class="ma-0 pa-0 mt-n4">
                                  <v-col cols="12" md="12">
                                    <v-checkbox
                                      label="Periodic Rent Increment"
                                      color="red-darken-3"
                                      v-model="
                                        offer.data.IsperiodicRentIncrementTR
                                      "
                                      dense
                                      class="ma-0 pa-0"
                                    ></v-checkbox>
                                  </v-col>
                                  <v-col
                                    cols="12"
                                    md="12"
                                    class="d-flex ml-5 mt-n7"
                                  >
                                    <div class="d-flex">
                                      <div class="d-flex">
                                        <v-text-field
                                          v-model="offer.data.precentageValueTR"
                                          type="number"
                                          density="compact"
                                          variant="outlined"
                                          hide-details
                                          :min="0"
                                          :max="100"
                                          style="
                                            width: 90px !important;
                                            max-height: 10px !important;
                                            padding: 0px;
                                          "
                                          @input="
                                            onDecimalPercentageInput(
                                              index,
                                              'precentageValueTR',
                                              $event
                                            )
                                          "
                                        />
                                      </div>
                                      <p style="color: gray" class="ma-3">%</p>

                                      <div class="d-flex">
                                        <v-text-field
                                          dense
                                          variant="outlined"
                                          auto-grow
                                          density="compact"
                                          style="
                                            width: 80px !important;
                                            max-height: 10px !important;
                                            padding: 0px;
                                          "
                                          hide-details
                                          v-model="
                                            offer.data
                                              .periodicRentIncrementPrecentageTR
                                          "
                                          type="number"
                                          @input="
                                            offer.data.periodicRentIncrementPrecentageTR =
                                              offer.data.periodicRentIncrementPrecentageTR
                                                .replace(/\D/g, '')
                                                .slice(0, 2)
                                          "
                                        >
                                        </v-text-field>
                                      </div>
                                    </div>
                                    <p style="color: gray" class="ma-3">
                                      Yearly
                                    </p>

                                    <!-- </v-col>
                                  <v-col cols="12" md="7" class="d-flex ml-10 " > -->
                                    <!-- <div class="d-flex">
                                      <p style="color: gray" class="ma-3">
                                        Frequency:
                                      </p>

                                      <div>
                                        <v-combobox
                                          v-model="
                                            offer.data
                                              .periodicRentIncrementFrequencyTR
                                          "
                                          :items="[
                                            'Monthly',
                                            'Quarterly',
                                            'Yearly',
                                          ]"
                                          style="width: 140px"
                                          hide-details
                                          density="compact"
                                          variant="solo"
                                        ></v-combobox>
                                      </div>
                                    </div> -->
                                  </v-col>
                                </v-row>
                                <v-row no-gutters class="ma-0 pa-0">
                                  <v-col cols="12" md="12" class="d-flex">
                                    <div>
                                      <v-checkbox
                                        label="Rental Term/ Lease Duration"
                                        color="red-darken-3"
                                        dense
                                        hide-details
                                        class="ma-0 pa-0 mr-2"
                                        v-model="offer.data.IsRentalTermTR"
                                      ></v-checkbox>

                                      <!-- </v-col>
                                  <v-col cols="12" md="4" class="mt-1 ml-n4"> -->
                                    </div>
                                    <div
                                      style="display: flex; align-items: center"
                                    >
                                      <v-text-field
                                        class="mr-1"
                                        variant="solo"
                                        auto-grow
                                        density="compact"
                                        hide-details
                                        style="width: 80px"
                                        v-model="offer.data.rentalTermTR"
                                        type="number"
                                        @input="
                                          offer.data.rentalTermtR =
                                            offer.data.rentalTermLR
                                              .replace(/\D/g, '')
                                              .slice(0, 3)
                                        "
                                      >
                                      </v-text-field>
                                      <span>Month(s)</span>
                                    </div>
                                  </v-col>
                                </v-row>
                                <v-row no-gutters class="ma-0 pa-0">
                                  <v-col cols="12" md="12" class="d-flex">
                                    <div>
                                      <v-checkbox
                                        label="Rent in Advance "
                                        color="red-darken-3"
                                        type="number"
                                        hide-details
                                        dense
                                        class="ma-0 pa-0"
                                        v-model="
                                          offer.data.IsRentInAdvanceMethodTR
                                        "
                                      ></v-checkbox>
                                      <!-- </v-col>
                                  <v-col cols="12" md="6" class="mt-1 "> -->
                                    </div>
                                    <div
                                      style="display: flex; align-items: center"
                                    >
                                      <v-text-field
                                        variant="solo"
                                        auto-grow
                                        density="compact"
                                        hide-details
                                        style="width: 80px"
                                        class="ml-2 mr-1"
                                        v-model="
                                          offer.data.rentInAdvanceMethodTR
                                        "
                                        type="number"
                                        @input="
                                          offer.data.rentInAdvanceMethodTR =
                                            offer.data.rentInAdvanceMethodTR
                                              .replace(/\D/g, '')
                                              .slice(0, 3)
                                        "
                                      >
                                      </v-text-field>
                                      <span>Month(s)</span>
                                    </div>
                                    <v-text-field
                                      variant="solo"
                                      auto-grow
                                      density="compact"
                                      placeholder="Comment"
                                      hide-details
                                      class="ml-2"
                                      v-model="
                                        offer.data.rentInAdvanceCommentTR
                                      "
                                      type="text"
                                    >
                                    </v-text-field>
                                  </v-col>
                                </v-row>
                                <v-row no-gutters class="ma-0 pa-0">
                                  <v-col cols="12" md="10" class="d-flex">
                                    <div>
                                      <v-checkbox
                                        label="Security Deposit Rs."
                                        color="red-darken-3"
                                        dense
                                        hide-details
                                        v-model="offer.data.IsSecurityDepositTR"
                                        class="ma-0 pa-0"
                                      ></v-checkbox>
                                      <!-- </v-col>
                                  <v-col cols="12" md="6" class="ml-n6"> -->
                                    </div>
                                    <div>
                                      <v-text-field
                                        style="width: 180px"
                                        class="ma-0 pa-0 pl-2"
                                        v-model="
                                          offer.data.securityDepositTRFormatted
                                        "
                                        density="compact"
                                        hide-details
                                        variant="solo"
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
                                      >
                                      </v-text-field>
                                    </div>
                                  </v-col>
                                </v-row>
                                <v-row no-gutters class="ma-0 pa-0 mt-n3">
                                  <v-col cols="12" md="12" class="d-flex">
                                    <div>
                                      <v-checkbox
                                        label="Date of Commencement"
                                        color="red-darken-3"
                                        dense
                                        hide-details
                                        v-model="
                                          offer.data.IsdateOfCommencementTR
                                        "
                                        class="ma-0 pa-0 mr-2"
                                      ></v-checkbox>
                                    </div>
                                    <!-- </v-col>
                                  <v-col cols="12" md="4" class="ml-1"> -->
                                    <div>
                                      <input
                                        type="date"
                                        v-model="
                                          offer.data.dateOfCommencementTR
                                        "
                                        class="rounded-lg pa-2"
                                        style="
                                          width: 150px;
                                          height: 50px;
                                          border: none;
                                          outline: none;
                                          box-shadow: 2px 2px 5px
                                            rgba(0, 0, 0, 0.2);
                                        "
                                        density="compact"
                                      />
                                    </div>
                                  </v-col>
                                  <v-radio-group
                                    color="red-darken-3"
                                    v-model="offer.data.termsStatusTR"
                                    :disabled="isTRDisabled(index)"
                                  >
                                    <v-radio
                                      label="Terms agreed"
                                      value="Terms agreed"
                                      class="ma-0 pa-0 mt-n1"
                                    ></v-radio>
                                    <v-radio
                                      label="Offer withdrawn"
                                      value="Offer withdrawn"
                                      class="ma-0 pa-0 mt-n3"
                                    ></v-radio>
                                  </v-radio-group>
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
                        <v-btn
                          class="ma-1"
                          @click="updateOfferSheet(offer, index)"
                        >
                          Save Changes
                        </v-btn>
                      </v-col>
                    </v-row>
                  </v-expansion-panel-text>
                </v-expansion-panel>
              </v-expansion-panels>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-container>

      <v-container class="ma-0 pa-0 mb-3">
        <v-expansion-panels
          v-model="openPanelTenant"
          :disabled="!selectedBuyer"
          expand
          focusable
        >
          <v-expansion-panel>
            <v-expansion-panel-title>
              3. Tenant Vetting Checklist
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <!-- <v-row no-gutters>
                            <v-col cols="12"> 
                                <v-checkbox label="Employee verification" color="red-darken-3" dense hide-details
                                    v-model="Employeeverify.isEmployeeverify" class="ma-0 pa-0"></v-checkbox>
                            </v-col>
                        </v-row> -->
              <v-row no-gutters>
                <v-label>Employee / Occupation / Business verification</v-label>
                <v-col cols="12">
                  <v-radio-group
                    color="red-darken-3"
                    v-model="Employeeverify.companyStatus"
                    hide-details
                  >
                    <v-radio
                      label="Not Satisfied"
                      value="Not Satisfied"
                    ></v-radio>
                    <v-radio
                      class="mt-n3"
                      label="Not applicable"
                      value="Not applicable"
                    ></v-radio>
                    <v-radio
                      class="mt-n3"
                      label="Satisfied"
                      value="Satisfied"
                    ></v-radio>
                  </v-radio-group>
                </v-col>
              </v-row>
              <v-row
                no-gutters
                v-if="
                  buyerOffers.length &&
                  buyerOffers[buyerOffers.length - 1].data.offerCurrentLandlord
                "
              >
                <v-label>Current Landlord Vetting</v-label>
                <v-col cols="12">
                  <v-radio-group
                    color="red-darken-3"
                    v-model="Employeeverify.landlordVerification"
                    hide-details
                  >
                    <v-radio
                      label="Not Satisfied"
                      value="Not Satisfied"
                    ></v-radio>
                    <v-radio
                      class="mt-n3"
                      label="Not applicable"
                      value="Not applicable"
                    ></v-radio>
                    <v-radio
                      class="mt-n3"
                      label="Satisfied"
                      value="Satisfied"
                    ></v-radio>
                  </v-radio-group>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-label>Referral Check</v-label>
                <v-col cols="12">
                  <v-radio-group
                    color="red-darken-3"
                    v-model="Employeeverify.referralCheck"
                    hide-details
                  >
                    <v-radio
                      label="Not Satisfied"
                      value="Not Satisfied"
                    ></v-radio>
                    <v-radio
                      class="mt-n3"
                      label="Not applicable"
                      value="Not applicable"
                    ></v-radio>
                    <v-radio
                      class="mt-n3"
                      label="Satisfied"
                      value="Satisfied"
                    ></v-radio>
                  </v-radio-group>
                </v-col>
              </v-row>

              <v-row no-gutters>
                <v-label>Financial Review</v-label>
                <v-col cols="12">
                  <v-radio-group
                    color="red-darken-3"
                    v-model="Employeeverify.financialReview"
                    hide-details
                  >
                    <v-radio
                      label="Not Satisfied"
                      value="Not Satisfied"
                    ></v-radio>
                    <v-radio
                      class="mt-n3"
                      label="Not applicable"
                      value="Not applicable"
                    ></v-radio>
                    <v-radio
                      class="mt-n3"
                      label="Satisfied"
                      value="Satisfied"
                    ></v-radio>
                  </v-radio-group>
                </v-col>
              </v-row>
              <p>Corporate Tenant</p>
              <v-row no-gutters class="mt-2">
                <v-col cols="12" md="2">
                  <v-label>BRC:</v-label>
                </v-col>
                <v-col cols="12" md="9" class="ml-n9 mt-n2">
                  <v-radio-group
                    class="d-inline-flex"
                    color="red-darken-3"
                    hide-details
                    v-model="Employeeverify.BRC"
                    inline
                  >
                    <v-radio label="Pending" value="Pending"></v-radio>
                    <v-radio label="Completed" value="Completed"></v-radio>
                  </v-radio-group>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col cols="12" md="2">
                  <v-label>Form 01:</v-label>
                </v-col>
                <v-col cols="12" md="9" class="ml-n9 mt-n2">
                  <v-radio-group
                    class="d-inline-flex"
                    color="red-darken-3"
                    hide-details
                    v-model="Employeeverify.form01"
                    inline
                  >
                    <v-radio label="Pending" value="Pending"></v-radio>
                    <v-radio label="Completed" value="Completed"></v-radio>
                  </v-radio-group>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col cols="12" md="2">
                  <v-label>Form 20:</v-label>
                </v-col>
                <v-col cols="12" md="9" class="ml-n9 mt-n2">
                  <v-radio-group
                    class="d-inline-flex"
                    color="red-darken-3"
                    hide-details
                    v-model="Employeeverify.form20"
                    inline
                  >
                    <v-radio label="Pending" value="Pending"></v-radio>
                    <v-radio label="Completed" value="Completed"></v-radio>
                  </v-radio-group>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col cols="12" md="2">
                  <v-label>Form 15:</v-label>
                </v-col>
                <v-col cols="12" md="9" class="ml-n9 mt-n2">
                  <v-radio-group
                    class="d-inline-flex"
                    color="red-darken-3"
                    hide-details
                    v-model="Employeeverify.form15"
                    inline
                  >
                    <v-radio label="Pending" value="Pending"></v-radio>
                    <v-radio label="Completed" value="Completed"></v-radio>
                  </v-radio-group>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col cols="12" md="2">
                  <v-label>Articles:</v-label>
                </v-col>
                <v-col cols="12" md="9" class="ml-n9 mt-n2">
                  <v-radio-group
                    class="d-inline-flex"
                    color="red-darken-3"
                    hide-details
                    v-model="Employeeverify.Articles"
                    inline
                  >
                    <v-radio label="Pending" value="Pending"></v-radio>
                    <v-radio label="Completed" value="Completed"></v-radio>
                  </v-radio-group>
                </v-col>
              </v-row>

              <v-row no-gutters>
                <v-col cols="12" md="3">
                  <v-label>Board Resolution:</v-label>
                </v-col>
                <v-col cols="12" md="9" class="ml-n6 mt-n2">
                  <v-radio-group
                    class="d-inline-flex"
                    color="red-darken-3"
                    hide-details
                    v-model="Employeeverify.boardResolution"
                    inline
                  >
                    <v-radio label="Pending" value="Pending"></v-radio>
                    <v-radio label="Completed" value="Completed"></v-radio>
                  </v-radio-group>
                </v-col>
              </v-row>

              <v-row no-gutters>
                <v-col cols="12" class="mt-n4 ml-n2">
                  <v-checkbox
                    label="Tenant vetting approved by Landlord"
                    color="red-darken-3"
                    dense
                    hide-details
                    v-model="Employeeverify.IsTenantvettingapproved"
                    class="ma-0 pa-0"
                  ></v-checkbox>
                </v-col>
              </v-row>
              <v-row style="display: flex; justify-content: flex-end">
                {{
                  "Last Updated: " +
                  formatDate(
                    tenantVettingList[0]?.updatedAt !== 0
                      ? tenantVettingList[0]?.updatedAt
                      : tenantVettingList[0]?.createdAt
                  )
                }}
                <v-col cols="12" class="d-flex justify-center">
                  <v-btn class="ma-1" @click="saveTenantVettingChecklist()">
                    Save Changes
                  </v-btn>
                </v-col>
              </v-row>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-container>
      <v-container class="ma-0 pa-0 mb-3">
        <v-expansion-panels
          expand
          focusable
          :disabled="!selectedBuyer"
          v-model="openPropertyReservation"
        >
          <v-expansion-panel>
            <v-expansion-panel-title>
              4. Reservation of Property
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <PropertyReservation
                :pid="propertyDetailObj.pid"
                :buyerId="selectedBuyer.buyerId"
                :sellerId="propertyDetailObj.sellerId"
                @close-panel="closePanal"
              />
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-container>
      <v-container class="ma-0 pa-0 mb-3">
        <v-expansion-panels
          expand
          focusable
          v-model="inventoryPanal"
          :disabled="!selectedBuyer"
        >
          <v-expansion-panel>
            <v-expansion-panel-title>
              5. Inventory

              <v-btn
                :disabled="
                  selectedBuyer === null ||
                  selectedBuyer === undefined ||
                  propertyDetailObj === null ||
                  propertyDetailObj === undefined
                "
                class="ml-3 ma-1 mt-n2 mb-n1"
                @click="showInventryPopup = true"
              >
                <v-icon variant="flat" start class="bg-grey rounded-lg"
                  >mdi-plus</v-icon
                >
                Inventory
              </v-btn>
              <!-- <v-btn variant="flat" icon="mdi-refresh" @click="loadInventoryWorkflow()"  :disabled="(selectedBuyer === null || selectedBuyer === undefined) || (propertyDetailObj === null || propertyDetailObj === undefined)"></v-btn> -->
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <v-col>
                <v-row>
                  <v-col>
                    <v-row align="center">
                      <v-col>
                        <!-- <v-btn variant="flat" icon="mdi-refresh" @click="loadInventoryWorkflow()"  :disabled="(selectedBuyer === null || selectedBuyer === undefined) || (propertyDetailObj === null || propertyDetailObj === undefined)"></v-btn> -->
                      </v-col>
                      <v-btn
                        variant="text"
                        class="ml-1"
                        density="compact"
                        :disabled="
                          selectedBuyer === null ||
                          selectedBuyer === undefined ||
                          propertyDetailObj === null ||
                          propertyDetailObj === undefined
                        "
                        @click="exportPDF"
                      >
                        <span style="text-decoration: underline; color: blue">
                          Export PDF
                        </span>
                      </v-btn>
                    </v-row>

                    <v-row>
                      <!-- <v-btn variant="outlined"  :disabled="(selectedBuyer === null || selectedBuyer === undefined) || (propertyDetailObj === null || propertyDetailObj === undefined)">
                                                Delete Changes
                                            </v-btn> -->
                    </v-row>
                  </v-col>
                </v-row>
                <v-row>
                  <template
                    v-for="(item, index) in inventoryItems"
                    :key="index"
                  >
                    <v-col cols="3" no-gutters class="ma-0 pa-0">
                      <v-card
                        class="ma-0 pa-0"
                        style="border-radius: 0px; height: 100%"
                      >
                        <v-row no-gutters>
                          <v-card-text>
                            <v-row no-gutters>
                              <v-col no-gutters>
                                <v-row class="d-flex justify-center">
                                  <div
                                    style="
                                      height: 100px;
                                      width: 100px;
                                      border-radius: 15px;
                                    "
                                    class="main-v-card-border-color-class"
                                  >
                                    <template
                                      v-if="
                                        item.image.url &&
                                        item.image.url.length > 0
                                      "
                                    >
                                      <v-img
                                        style="
                                          position: relative;
                                          overflow: hidden;
                                          border-radius: 10px;
                                        "
                                        :src="item.image.url"
                                        lazy-src="@/assets/placeholder.png"
                                        max-height="100"
                                        min-width="25"
                                        cover
                                      />
                                    </template>
                                    <v-img
                                      v-else
                                      class="my-3 mx-0"
                                      style="
                                        position: relative;
                                        overflow: hidden;
                                      "
                                      max-height="100"
                                      lazy-src="@/assets/placeholder.png"
                                      min-width="25"
                                      cover
                                    />
                                  </div>
                                </v-row>
                                <v-row class="d-flex justify-center">
                                  {{ item.image.imageId }}
                                  <!-- {{ item.name }}  -->
                                </v-row>
                              </v-col>
                            </v-row>
                          </v-card-text>
                        </v-row>
                      </v-card>
                    </v-col>
                  </template>
                </v-row>

                <v-row>
                  <v-col class="d-flex justify-end">
                    <v-btn
                      class="ma-1"
                      variant="outlined"
                      @click="showInventryViewPopup = true"
                      :disabled="
                        selectedBuyer === null ||
                        selectedBuyer === undefined ||
                        propertyDetailObj === null ||
                        propertyDetailObj === undefined
                      "
                    >
                      View More
                    </v-btn>
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-checkbox
                    hide-details
                    density="compact"
                    color="red-darken-3"
                    label="Draft inventory shared with landlord"
                    v-model="inventoryWorkflow.data.sharedWithlandLord"
                  ></v-checkbox>
                </v-row>
                <v-row no-gutters>
                  <v-checkbox
                    hide-details
                    density="compact"
                    color="red-darken-3"
                    label="Landload approved inventory"
                    v-model="inventoryWorkflow.data.landLordApproved"
                  ></v-checkbox>
                </v-row>
                <v-row no-gutters>
                  <v-checkbox
                    hide-details
                    density="compact"
                    color="red-darken-3"
                    label="Inventory printed and delivered to Landload"
                    v-model="inventoryWorkflow.data.deliveredToLandlord"
                  ></v-checkbox>
                </v-row>
              </v-col>
              <v-row style="display: flex; justify-content: flex-end">
                {{
                  "Last Updated: " +
                  formatDate(
                    inventoryWorkflow?.updatedAt !== 0
                      ? inventoryWorkflow?.updatedAt
                      : inventoryWorkflow?.createdAt
                  )
                }}
                <v-col cols="12" class="d-flex justify-center">
                  <v-btn
                    class="ma-1"
                    @click="
                      saveWorkflow(
                        inventoryWorkflow.id,
                        WorkFlowEnums.INVENTORY,
                        inventoryWorkflow.data
                      )
                    "
                  >
                    Save Changes
                  </v-btn>
                </v-col>
              </v-row>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-container>

      <!-- <v-container  class="ma-0 mt-n6" >
                <v-expansion-panels v-model="openleaseASChecklistPanal" :disabled="!selectedBuyer" expand focusable>
                    <v-expansion-panel>
                        <v-expansion-panel-title>
                            Lease Agreement Status Checklist
                        </v-expansion-panel-title>
                        <v-expansion-panel-text>
                            <v-row no-gutters>
                                <v-col cols="12">
                                    <v-checkbox label="Landlord Agreed" color="red-darken-3" dense hide-details
                                    v-model="leaseAgreeementStatus.isLandlordAgreed"
                                        class="ma-0 pa-0 mt-n4"></v-checkbox>
                                </v-col>
                            </v-row>
                            <v-row no-gutters>
                                <v-col cols="12">
                                    <v-checkbox label="Tenant Agreed" color="red-darken-3" dense hide-details
                                        v-model="leaseAgreeementStatus.isTenantAgreed"
                                        class="ma-0 pa-0 mt-n6"></v-checkbox>
                                </v-col>
                            </v-row>
                            <v-row no-gutters>
                                <v-col cols="12">
                                    <v-checkbox label="Request Advance Payment from Tenant" color="red-darken-3" dense hide-details
                                        v-model="leaseAgreeementStatus.isRequestAdvancePaymentfromTenant"
                                        class="ma-0 pa-0 mt-n6"></v-checkbox>
                                </v-col>
                            </v-row>
                         
                     
                            <v-row>
                            <v-col cols="12" class="d-flex justify-center" >
                                <v-btn class="ma-1" @click="saveLeaseASChecklist()">
                                    Save Changes
                                </v-btn>
                            </v-col>
                        </v-row>
                        </v-expansion-panel-text>
                    </v-expansion-panel>
                </v-expansion-panels>
            </v-container> -->

      <!-- <v-container class="ma-0 pa-0 mb-3">
        <v-expansion-panels
          expand
          focusable
          :disabled="!selectedBuyer"
          v-model="openLeaseAgreementPreparation"
        >
          <v-expansion-panel>
            <v-expansion-panel-title>
              Lease Agreement Preparation By
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <LeaseAgreementPreparedBy
                :pid="propertyDetailObj.pid"
                :buyerId="selectedBuyer.buyerId"
                :sellerId="propertyDetailObj.sellerId"
              />
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-container> -->

      <v-container class="ma-0 pa-0 mb-3">
        <v-expansion-panels
          expand
          focusable
          v-model="openLeaseAgreement"
          :disabled="!selectedBuyer"
        >
          <v-expansion-panel>
            <v-expansion-panel-title>
              <span> 6. Lease Agreement</span>
              <v-btn
                class="ma-1 mt-n2 mb-n1 ml-3"
                @click="openLeaseAgreementClausePopup"
              >
                <v-icon variant="flat" start class="bg-grey rounded-lg"
                  >mdi-plus</v-icon
                >
                Lease Agreement
              </v-btn>
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <v-col>
                <!-- <v-row>
                                        <v-btn icon flat @click="loadWorkflow(WorkFlowEnums.LEGAL_AGREEMENT)">
                                            <v-icon>
                                                mdi-refresh
                                            </v-icon>
                                        </v-btn>
                                    </v-row> -->
                <v-row
                  no-gutters
                  v-if="
                    legalAgreementWorkflow &&
                    legalAgreement &&
                    legalAgreement.length > 0
                  "
                >
                  Lease agreement prepared by:
                 
                </v-row>
                <v-radio-group
                  v-if="
                    legalAgreementWorkflow &&
                    legalAgreement &&
                    legalAgreement.length > 0
                  "
                  v-model="legalAgreementObject.preparedBy"
                  inline
                  hide-details
                  density="compact"
                  style="display: flex; justify-content: flex-start"
                  :color="primaryColor"
                >
                  <div style="display: flex; gap: 10px">
                    <v-radio
                      label="Landlord Notary"
                      value="Landlord Notary"
                    ></v-radio>
                    <v-radio
                      label="Panel Notary"
                      value="Panel Notary"
                    ></v-radio>
                  </div>
                </v-radio-group>
                <v-text-field
                  v-if="legalAgreementObject.preparedBy === 'Panel Notary'"
                  class="ma-0 pa-0 pt-2"
                  v-model="legalAgreementObject.panelNotaryName"
                  density="compact"
                  placeholder="Panel notary name"
                  hide-details
                  variant="outlined"
                >
                </v-text-field>
                <v-row
                  no-gutters
                  v-if="
                    legalAgreementWorkflow &&
                    legalAgreement &&
                    legalAgreement.length > 0
                  "
                >
                  <!--   -->
                  <v-col cols="8">
                    <v-row align="center" justify="center" no-gutters>
                      <v-img
                        class="my-3 mx-0"
                        style="position: relative; overflow: hidden"
                        width="100"
                        height="100"
                        lazy-src="@/assets/img/documentthumbnail.png"
                        src="@/assets/img/documentthumbnail.png"
                      />
                    </v-row>
                    <v-row align="center" justify="center" no-gutters>
                      <!-- <v-btn>
                                                    Copy Agreement
                                                </v-btn> -->
                      <v-btn
                        class="ml-2"
                        @click="showRichTextEditorPopup = true"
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
                        View Agreement
                      </v-btn>
                      <v-btn
                        class="ml-2"
                        @click="showRichTextEditorPopupEdit = true"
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
                        Edit Agreement
                      </v-btn>
                        <v-btn
                        class="ml-2"
                        @click="downloadPDF"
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
                        Download Agreement
                      </v-btn>
                    </v-row>
                  </v-col>
                </v-row>
                <v-row
                  no-gutters
                  v-if="
                    legalAgreementWorkflow &&
                    legalAgreement &&
                    legalAgreement.length > 0
                  "
                >
                  <v-checkbox
                    hide-details
                    density="compact"
                    color="red-darken-3"
                    label="Shared With Landlord"
                    v-model="legalAgreementObject.sharedWithLandlord"
                    :value="true"
                  ></v-checkbox>
                </v-row>
                <v-row
                  no-gutters
                  v-if="
                    legalAgreementWorkflow &&
                    legalAgreement &&
                    legalAgreement.length > 0
                  "
                >
                  <v-checkbox
                    hide-details
                    density="compact"
                    color="red-darken-3"
                    label="Landlord Agreed"
                    v-model="legalAgreementObject.landLordAgreed"
                    :value="true"
                  ></v-checkbox>
                </v-row>
                <v-row
                  no-gutters
                  v-if="
                    legalAgreementWorkflow &&
                    legalAgreement &&
                    legalAgreement.length > 0
                  "
                >
                  <v-checkbox
                    hide-details
                    density="compact"
                    color="red-darken-3"
                    label="Shared With Tenent"
                    v-model="legalAgreementObject.sharedWithTenant"
                    :value="true"
                  ></v-checkbox>
                </v-row>
                <v-row
                  no-gutters
                  v-if="
                    legalAgreementWorkflow &&
                    legalAgreement &&
                    legalAgreement.length > 0
                  "
                >
                  <v-checkbox
                    hide-details
                    density="compact"
                    color="red-darken-3"
                    label="Tenant Agreed"
                    v-model="legalAgreementObject.tenantAgreed"
                    :value="true"
                  ></v-checkbox>
                </v-row>
                <v-row
                  v-if="
                    legalAgreementWorkflow &&
                    legalAgreement &&
                    legalAgreement.length > 0
                  "
                  style="display: flex; justify-content: flex-end"
                >
                  {{
                    "Last Updated: " +
                    formatDate(
                      legalAgreementWorkflow?.updatedAt !== 0
                        ? legalAgreementWorkflow?.updatedAt
                        : legalAgreementWorkflow?.createdAt
                    )
                  }}
                  <v-col cols="12" class="d-flex justify-center">
                    <v-btn class="ma-1" @click="saveAgreementDetails()">
                      Save Changes
                    </v-btn>
                  </v-col>
                </v-row>
              </v-col>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-container>
      <v-container class="ma-0 pa-0 mb-3">
        <v-expansion-panels
          expand
          focusable
          :disabled="!selectedBuyer"
          v-model="openEmailContent"
        >
          <v-expansion-panel>
            <v-expansion-panel-title>
              7. Email contain for appointment confirmation
              <!-- <LeaseAgreeementAppoinmentPopup
                v-if="!(transactionList.length > 0)"
                :calendarList="calendarList"
                class="ma-1 mt-n3 mb-n2 ml-2"
                :buyer="selectedBuyer"
                :propertyDetailObj="propertyDetailObj"
                @appointment-create-clicked="handleLeaseAgreementCreate"
                ref="childRef"
                :dialogVisible="openLeaseAgreementAppointmant"
              >
              </LeaseAgreeementAppoinmentPopup> -->
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <complianceChecklist
                :pid="propertyDetailObj.pid"
                :calendarList="calendarList"
                :propertyDetailObj="propertyDetailObj"
                :transactionList="transactionList"
                :buyerId="selectedBuyer.buyerId"
                :buyer="selectedBuyer"
                @appointment-create-clicked="handleLAPTab"
                @close-panel="closePanal"
                :sellerId="propertyDetailObj.sellerId"
                :transactionDetailsObj="transactionDetails"
                ref="childRef"
              />
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-container>
      <!-- <v-container class="ma-0 pa-0 mb-3">
        <v-expansion-panels
          expand
          focusable
          :disabled="!selectedBuyer"
          v-model="leaseAgreementStatusChecklist"
        >
          <v-expansion-panel>
            <v-expansion-panel-title>
              Lease Agreement Status Checklist
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <LeaseAgreementStatusChecklist
                :pid="propertyDetailObj.pid"
                :buyerId="selectedBuyer.buyerId"
                :sellerId="propertyDetailObj.sellerId"
              />
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-container> -->
      <v-container class="ma-0 pa-0 mb-3">
        <v-expansion-panels
          expand
          focusable
          v-model="openInvoice"
          :disabled="!selectedBuyer"
        >
          <v-expansion-panel>
            <v-expansion-panel-title>
              <span>8 .Invoice Preparation</span>
              <v-btn class="ma-1 mt-n2 mb-n1 ml-3" @click="openInvoicePopup">
                <v-icon variant="flat" start class="bg-grey rounded-lg"
                  >mdi-plus</v-icon
                >
                Invoice
              </v-btn>
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <v-col>
                <!-- <v-row>
                                        <v-btn icon flat @click="loadWorkflow(WorkFlowEnums.LEGAL_AGREEMENT)">
                                            <v-icon>
                                                mdi-refresh
                                            </v-icon>
                                        </v-btn>
                                    </v-row> -->

                <v-row
                  no-gutters
                  v-if="
                    invoiceWorkflow &&
                    invoiceDocument &&
                    invoiceDocument.length > 0
                  "
                >
                  <!--   -->
                  <v-col cols="8">
                    <v-row align="center" justify="center" no-gutters>
                      <v-img
                        class="my-3 mx-0"
                        style="position: relative; overflow: hidden"
                        width="100"
                        height="100"
                        lazy-src="@/assets/img/documentthumbnail.png"
                        src="@/assets/img/documentthumbnail.png"
                      />
                    </v-row>
                    <v-row align="center" justify="center" no-gutters>
                      <!-- <v-btn>
                                                    Copy Agreement
                                                </v-btn> -->
                      <v-btn
                        class="ml-2"
                        @click="showRichTextEditorInvoicePopup = true"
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
                        View Invoice
                      </v-btn>
                      <v-btn
                        class="ml-2"
                        @click="showRichTextEditorInvoicePopupEdit = true"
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
                        Edit Invoice
                      </v-btn>
                    </v-row>
                  </v-col>
                </v-row>
              </v-col>
              <v-row style="display: flex; justify-content: flex-end">
                {{
                    "Last Updated: " +
                    formatDate(
                      invoiceWorkflow?.updatedAt !== 0
                        ? invoiceWorkflow?.updatedAt
                        : invoiceWorkflow?.createdAt
                    )
                  }}
              </v-row>
              
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-container>
      <v-container class="ma-0 pa-0 mb-3">
        <v-expansion-panels
          v-model="openTransactionCoordination"
          expand
          focusable
          :disabled="!selectedBuyer"
        >
          <v-expansion-panel value="transactionCoordination">
            <v-expansion-panel-title>
              9. Finalizing the transaction
              <!-- {{  transactionList.length ? transactionList.length : "no list"}} -->
              <!-- <LeaseAgreeementAppoinmentPopup
                v-if="!(transactionList.length > 0)"
                :calendarList="calendarList"
                class="ma-1 mt-n3 mb-n2 ml-2"
                :buyer="selectedBuyer"
                :propertyDetailObj="propertyDetailObj"
                @appointment-create-clicked="handleLeaseAgreementCreate"
                ref="childRef"
                :dialogVisible="openLeaseAgreementAppointmant"
              >
              </LeaseAgreeementAppoinmentPopup> -->
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <!-- {{ transactionDetails }} -->
              <FinalizingTransaction
                :propertyDetailObj="propertyDetailObj"
                :pid="propertyDetailObj.pid"
                :buyerId="selectedBuyer.buyerId"
                @close-panel="closePanal"
                :sellerId="propertyDetailObj.sellerId"
                :transactionDetailsObj="transactionDetails"
              />
              <!-- <LeaseAgreeementAppoinment
                :propertyDetailObj="propertyDetailObj"
                :pid="propertyDetailObj.pid"
                :buyerId="selectedBuyer.buyerId"
                @close-panel="closePanal"
                :sellerId="propertyDetailObj.sellerId"
                :transactionDetailsObj="transactionDetails"
              /> -->
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-container>

      <!-- <v-container class="ma-0 pa-0 mb-3">
        <v-expansion-panels
          expand
          focusable
          :disabled="!selectedBuyer"
          v-model="openTransactionObservations"
        >
          <v-expansion-panel>
            <v-expansion-panel-title>
              Observation during transaction
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <TransactionObservationChecklist
                :pid="propertyDetailObj.pid"
                :buyerId="selectedBuyer.buyerId"
                :sellerId="propertyDetailObj.sellerId"
              />
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-container> -->
      
      <v-container class="ma-0 pa-0 mb-3">
        <v-expansion-panels
          expand
          focusable
          :disabled="!selectedBuyer"
          v-model="openPostTransactionFollowup"
        >
          <v-expansion-panel>
            <v-expansion-panel-title>
              10. Post Transaction Followup
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <PostTransactionFollowup
                :pid="propertyDetailObj.pid"
                :buyerId="selectedBuyer.buyerId"
                :sellerId="propertyDetailObj.sellerId"
                :sellerName="propertyDetailObj.sellerName"
                :buyerName="
                  selectedBuyer.displayText
                    ? selectedBuyer.displayText.split('-')[0].trim()
                    : null
                "
                @close-panel="closePanal"
              />
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-container>

      <!-- <v-container class="ma-0 mb-3">
                <v-expansion-panels expand focusable>
                    <v-expansion-panel>
                        <v-expansion-panel-title>
                            Transaction Cordination 
                        </v-expansion-panel-title>
                        <v-expansion-panel-text>
                            <v-container>
                                <v-col>
                                    <v-row>
                                        <v-col>
                                            <v-row>
                                                Email Template for Appointment: 
                                            </v-row>
                                            <v-row>
                                                <v-col align="center">
                                                    <v-img 
                                                    class="my-3 mx-0" 
                                                    style="position: relative; overflow: hidden" 
                                                    max-height="300" max-width="150"
                                                    lazy-src="@/assets/placeholder.png"   cover />
                                                    <span>
                                                        Lesser's Email
                                                    </span>
                                                    <div class="d-flex justify-space-between align-center">
                                                        <v-btn>Copy Email</v-btn>
                                                        <v-btn>View Email</v-btn>
                                                    </div>
                                                </v-col>
                                                <v-col align="center" class="mt-1">
                                                    <v-img 
                                                    class="my-3 mx-0" 
                                                    style="position: relative; overflow: hidden" 
                                                    max-height="300" max-width="150"
                                                    lazy-src="@/assets/placeholder.png" cover />
                                                    <span>
                                                        Lessesee's Email
                                                    </span>
                                                    <div class="d-flex justify-space-between align-center">
                                                        <v-btn>Copy Email</v-btn>
                                                        <v-btn>View Email</v-btn>
                                                    </div>
                                                </v-col>
                                            </v-row>
                                        </v-col>
                                    </v-row>
                                   <v-row>
                                        <v-col>
                                            <v-row align="center">
                                                <v-col no-gutters>
                                                    <div class="d-flex align-center">
                                                        <v-checkbox hide-details density="compact"></v-checkbox>
                                                        <div>Bimsara shared the transaction confirmation email</div>
                                                    </div>
                                                </v-col>
                                            </v-row>
                                            <v-row align="center">
                                                <v-col no-gutters>
                                                    <div class="d-flex">
                                                        <v-checkbox hide-details density="compact"></v-checkbox>
                                                        <div class="d-flex align-center">
                                                            <span>
                                                                Payment Collected
                                                            </span>
                                                            <div class="d-flex align-center">
                                                                <span>
                                                                    Amount
                                                                </span> 
                                                                <v-text-field
                                                                    hide-details
                                                                    class="ml-1"
                                                                    density="compact"
                                                                    placeholder="Amount"
                                                                    variant="outlined"
                                                                    min-width="100"
                                                                ></v-text-field>
                                                            </div>
                                                            <div class="d-flex align-center">
                                                                <span>
                                                                    Set Date
                                                                </span> 
                                                                <v-text-field
                                                                    class="ml-1"
                                                                    hide-details
                                                                    density="compact"
                                                                    placeholder="Date"
                                                                    variant="outlined"
                                                                    min-width="100"
                                                                ></v-text-field>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </v-col>
                                            </v-row>
                                            <v-row align="center">
                                                <v-col no-gutters>
                                                    <div class="d-flex align-center">
                                                        <v-checkbox hide-details density="compact"></v-checkbox>
                                                        <div>Invoices generated</div>
                                                    </div>
                                                </v-col>
                                            </v-row>
                                            <v-row class="d-flex align-center ">
                                                
                                                <v-col no-gutters>
                                                    <div class="d-flex align-center">
                                                        <v-checkbox hide-details density="compact"></v-checkbox>
                                                        <div class="d-flex align-center"><span>Commission Agreement details shared by Bimsara</span> <v-btn>Invoice Details</v-btn> </div>
                                                    </div>
                                                </v-col>
                                            </v-row>
                                            <v-row align="center">
                                                <v-col no-gutters>
                                                    <div class="d-flex align-center">
                                                        <v-checkbox hide-details density="compact"></v-checkbox>
                                                        <div>Landlord commission payment done</div>
                                                    </div>
                                                </v-col>
                                            </v-row>
                                            <v-row align="center">
                                                <v-col no-gutters>
                                                    <div class="d-flex align-center">
                                                        <v-checkbox hide-details density="compact"></v-checkbox>
                                                        <div>Buyer commission payment done</div>
                                                    </div>
                                                </v-col>
                                            </v-row>
                                        
                                        </v-col>
                                   </v-row>
                                </v-col>
                            </v-container>
                        </v-expansion-panel-text>
                    </v-expansion-panel>
                </v-expansion-panels>
            </v-container> -->
    </v-row>

    <!-- <BuyerAppointmentPopUp  v-if="openBuyerAppointmant"
                :calendarList="calendarList"
                :dialogVisible="openBuyerAppointmant"
                :propertyDetailObj="propertyDetailObj"
                @appointment-create-clicked="handleCreate"
                ref="childRef"
              ></BuyerAppointmentPopUp> -->

    <InventoryCreatePopup
      v-model="showInventryPopup"
      :selectedBuyer="selectedBuyer"
      :selectedProperty="propertyDetailObj"
      :inventoryWorkflowId="inventoryWorkflowId"
      @update-inventoryWorkflowId="updateInventoryWorkflowId"
      @closed="
        () => {
          loadWorkflow(WorkFlowEnums.INVENTORY);
        }
      "
    />

    <InventoryViewPopup
      v-model="showInventryViewPopup"
      :selectedBuyer="selectedBuyer"
      :selectedProperty="propertyDetailObj"
      :inventoryWorkflowId="inventoryWorkflowId"
    />

    <ClauseSelectPopupNew
      v-model="showAgreementClauseSelectPopupNew"
      :selectedBuyer="selectedBuyer"
      :selectedProperty="propertyDetailObj"
      :id="legalAgreementId"
      @closed="
        () => {
          loadWorkflow(WorkFlowEnums.LEGAL_AGREEMENT);
        }
      "
    />

    <InvoicePopup
      v-model="showInvoicePopup"
      :selectedBuyer="selectedBuyer"
      :selectedProperty="propertyDetailObj"
      :id="invoiceId"
      @closed="
        () => {
          loadWorkflow(WorkFlowEnums.INVOICE_DOCUMENT);
        }
      "
    />

    <RichTextEditorPopup
      v-model="showRichTextEditorPopup"
      :documentType="RichTextEditorEnums.DOCUMENT_VIEW"
      :items="legalAgreement"
      :readOnlyEditor="true"
    />
    <RichTextEditorPopup
      v-model="showRichTextEditorPopupEdit"
      :documentType="RichTextEditorEnums.DOCUMENT_VIEW"
      :items="legalAgreement"
      @save="handleSaveAgreement"
    />
    <RichTextEditorPopup
      v-model="showRichTextEditorInvoicePopup"
      :documentType="RichTextEditorEnums.DOCUMENT_VIEW"
      :items="invoiceDocument"
      :readOnlyEditor="true"
    />
    <RichTextEditorPopup
      v-model="showRichTextEditorInvoicePopupEdit"
      :documentType="RichTextEditorEnums.DOCUMENT_VIEW"
      :items="invoiceDocument"
      @save="handleSaveInvoice"
    />
  </div>
</template>
<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";

import CommonFunctions from "@/commons/CommonFunctions";
import BuyerAppointmentPopUp from "./BuyerAppointmentPopUp.vue";
import InventoryCreatePopup from "./popups/InventoryCreatePopup.vue";
import InventoryViewPopup from "./popups/InventoryViewPopup.vue";
import complianceChecklist from "./complianceChecklist.vue";
//import TransactionObservationChecklist from "./TransactionObservationChecklist.vue";
import ClauseSelectPopupNew from "./popups/ClauseSelectPopupNew.vue";
// import LeaseAgreementStatusChecklist from "./LeaseAgreementStatusChecklist.vue";
// import LeaseAgreementPreparedBy from "./LeaseAgreementPreparedBy.vue";
import PostTransactionFollowup from "./postTransactionFollowup.vue";
import PropertyReservation from "./PropertyReservation.vue";
import FinalizingTransaction from "./FinalizingTransaction.vue";
import {
  WorkFlowEnums,
  RichTextEditorEnums,
  UserRoleEnums,
  CommonEnums,
  PropertyTypeEnums,
} from "@/commons/enums";
import { mapActions, mapGetters } from "vuex";
import AddOffer from "./AddOffer.vue";
import RichTextEditorPopup from "./popups/RichTextEditorPopup.vue";
//import LeaseAgreeementAppoinment from "./LeaseAgreeementAppoinment.vue";
//import LeaseAgreeementAppoinmentPopup from "./LeaseAgreeementAppoinmentPopup.vue";
import InvoicePopup from "./popups/InvoicePopup.vue";
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default {
  components: {
    BuyerAppointmentPopUp,
    InventoryCreatePopup,
    AddOffer,
    InventoryViewPopup,
    RichTextEditorPopup,
    complianceChecklist,
    // LeaseAgreementStatusChecklist,
    // LeaseAgreementPreparedBy,
    //LeaseAgreeementAppoinment,
    //LeaseAgreeementAppoinmentPopup,
    //TransactionObservationChecklist,
    PostTransactionFollowup,
    ClauseSelectPopupNew,
    InvoicePopup,
    PropertyReservation,
    FinalizingTransaction,
  },
  data() {
    return {
      WorkFlowEnums,
      RichTextEditorEnums,
      UserRoleEnums,
      primaryColor: ColorVariables.mainTxtColor,

      showInventryPopup: false,
      showInventryViewPopup: false,
      // securityDepositLR: null,
      // securityDepositLRFormatted: null,
      // securityDepositTR: null,
      // securityDepositTRFormatted: null,

      legalAgreementId: null,
      legalAgreementWorkflow: null,
      legalAgreement: null,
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
      showAppointmentDescriptionDialog: false,
      openPropertyReservation: null,
      offerRemarksPanal: null,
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
      this.getWorkFlows("offerSheet");
      this.getWorkFlows("tenantVetting");
      this.loadWorkflow(WorkFlowEnums.INVENTORY);
      this.loadWorkflow(WorkFlowEnums.LEGAL_AGREEMENT);
      this.loadWorkflow(WorkFlowEnums.INVOICE_DOCUMENT);
      this.loadWorkflow("transactionCoordination");
      this.getWorkFlows("leaseAgreemetStatus");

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
          this.getWorkFlows("offerSheet");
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
    // offerRemarksPanal: {
    //   handler(newValue, oldValue) {
    //     console.log("OFFER_REMARKS_PANAL",newValue, oldValue);
    //   }
    // }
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
            appointmetStatus:
              appointment.data.appointmetStatus || null,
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
          this.getWorkFlows("appointment");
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

    getWorkFlows(workFlowType) {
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
          } else if (workFlowType === "offerSheet") {
            this.buyerOffers = response.data;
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
          } else if (workFlowType === "tenantVetting") {
            this.tenantVettingList = response.data;
            console.log("tenantVetting", this.tenantVettingList);
            this.setTenantVetting();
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
      this.isKeyWithUs = false;
      this.isKeyWithLandlord = false;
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
      Service.getStaffList(
        options,

        (response) => {
          this.officerList = response.data.map((staff) => ({
            satffId: staff.staffId, // Ensure this matches the correct field for the unique ID
            staffEmails: staff.emails,
            displayText: `${staff.fullName} - ${staff.mobileNumber}`, // Combine full name and mobile number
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

    updateOfferSheet(offer, index) {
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
          const type = "Negotiate terms updated";
          const time = Math.floor(new Date().getTime() / 1000);

          // Format landlord remarks
          const offerName = `Offer ${index + 1} - ${this.formatedDate(
            offer.createdAt
          )}`;
          const landlordChecklist = `
Landlord's Remarks:
- Payment Frequency: ${
            offer.data.IsPaymentFrequencyLR
              ? offer.data.paymentFrequencyLR
                ? offer.data.paymentFrequencyLR
                : "Not specified"
              : "Not specified"
          }
- Periodic Rent Increment: ${
            offer.data.IsperiodicRentIncrementLR
              ? offer.data.precentageValueLR !== undefined &&
                offer.data.periodicRentIncrementPrecentageLR !== undefined
                ? `${offer.data.precentageValueLR}% ${offer.data.periodicRentIncrementPrecentageLR} yearly`
                : "Not specified"
              : "Not specified"
          }
- Rental Term/ Lease Duration: ${
            offer.data.IsRentalTermLR
              ? offer.data.rentalTermLR
                ? `${offer.data.rentalTermLR} Month(s)`
                : "Not specified"
              : "Not specified"
          }
- Rent in Advance: ${
            offer.data.IsRentInAdvanceMethodLR
              ? offer.data.rentInAdvanceMethodLR
                ? `${offer.data.rentInAdvanceMethodLR} Month(s), Comment: ${
                    offer.data.rentInAdvanceCommentLR || "None"
                  }`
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
- Date of Commencement: ${
            offer.data.IsdateOfCommencementLR
              ? offer.data.dateOfCommencementLR
                ? offer.data.dateOfCommencementLR
                : "Not specified"
              : "Not specified"
          }
- Status: ${offer.data.termsStatusLR || "Not specified"}
`;

          // Format tenant remarks
          const tenantChecklist = `
Tenant's Remarks:
- Payment Frequency: ${
            offer.data.IsPaymentFrequencyTR
              ? offer.data.paymentFrequencyTR
                ? offer.data.paymentFrequencyTR
                : "Not specified"
              : "Not specified"
          }
- Periodic Rent Increment: ${
            offer.data.IsperiodicRentIncrementTR
              ? offer.data.precentageValueTR !== undefined &&
                offer.data.periodicRentIncrementPrecentageTR !== undefined
                ? `${offer.data.precentageValueTR}% ${offer.data.periodicRentIncrementPrecentageTR} yearly`
                : "Not specified"
              : "Not specified"
          }
- Rental Term/ Lease Duration: ${
            offer.data.IsRentalTermTR
              ? offer.data.rentalTermTR
                ? `${offer.data.rentalTermTR} Month(s)`
                : "Not specified"
              : "Not specified"
          }
- Rent in Advance: ${
            offer.data.IsRentInAdvanceMethodTR
              ? offer.data.rentInAdvanceMethodTR
                ? `${offer.data.rentInAdvanceMethodTR} Month(s), Comment: ${
                    offer.data.rentInAdvanceCommentTR || "None"
                  }`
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
- Date of Commencement: ${
            offer.data.IsdateOfCommencementTR
              ? offer.data.dateOfCommencementTR
                ? offer.data.dateOfCommencementTR
                : "Not specified"
              : "Not specified"
          }
- Status: ${offer.data.termsStatusTR || "Not specified"}
`;
          var comment = null;
          if (this.offerRemarksPanal == 0) {
            comment = offerName + "\n" + landlordChecklist;
          } else if (this.offerRemarksPanal == 1) {
            comment = offerName + "\n" + tenantChecklist;
          }

          // Save the comment
          console.log("COM ENTRY", type, offerName, comment, time);
          this.createCommunicationTrail(type, comment, time);
          this.getWorkFlows("offerSheet");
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
      // let rawValue = parseFloat(input.replace(/,/g, ""));
      // if (!isNaN(rawValue)) {

      //   if (propertyKey === "offer.data.securityDepositLR") {
      //     offer.data.securityDepositLR = rawValue || 0;
      //   } else if (propertyKey === "offer.data.securityDepositTR") {
      //     offer.data.securityDepositTR = rawValue || 0;
      //   }
      // }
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
    downloadPDF() {


const fullHtmlString = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Lease Agreement</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f5f5f5;
      margin: 0;
      padding: 40px;
    }
    #pdf-content {
      background-color: white;
      padding: 40px;
      width: 800px;
      margin: auto;
      box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
      line-height: 1.6;
      color: #333;
    }
    h3 {
      text-transform: uppercase;
      color: #333;
    }
    ol[type="a"] {
      margin-top: 20px;
      padding-left: 20px;
    }
    ol li {
      margin-bottom: 15px;
      text-align: justify;
    }
  </style>
</head>
<body>
  <div id="pdf-content">
    ${this.legalAgreement}
  </div>
</body>
</html>
`;

 
// const htmlContent = `<div id="pdf-content">${this.$refs.qeditor.getHTML()}</div>`;

const container = document.createElement('div'); // ✅ real DOM element
container.innerHTML = fullHtmlString;
container.style.position = 'absolute';
container.style.left = '-9999px';
container.style.width = '800px'; // optional: set a fixed width for better layout

document.body.appendChild(container);

const content = container.querySelector('#pdf-content');

html2canvas(content, {
  scale: 2,
  useCORS: true,
  letterRendering: 1,
  allowTaint: false,
  backgroundColor: '#ffffff'
}).then((canvas) => {
  const pdf = new jsPDF('p', 'mm', 'legal');
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = pdfWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  let heightLeft = imgHeight;

  const topMargin = 15;
  const bottomMargin = 30; // Larger bottom margin to avoid cutting text
  const availableHeight = pdfHeight - topMargin - bottomMargin;

  let position = 0;

  while (heightLeft > 0) {
    // Use slightly less than available height to avoid cutting lines
    const safeHeight = availableHeight * 0.95; // Use 95% of available space
    const remainingHeight = Math.min(heightLeft, safeHeight);

    const sourceY = position * (canvas.height / imgHeight);
    const sourceHeight = remainingHeight * (canvas.height / imgHeight);

    const pageCanvas = document.createElement("canvas");
    pageCanvas.width = canvas.width;
    pageCanvas.height = sourceHeight;

    const ctx = pageCanvas.getContext("2d");
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
    
    ctx.drawImage(
      canvas,
      0, sourceY, canvas.width, sourceHeight,
      0, 0, canvas.width, sourceHeight
    );

    const pageData = pageCanvas.toDataURL("image/png", 0.95);
    pdf.addImage(pageData, 'PNG', 0, topMargin, imgWidth, remainingHeight);

    heightLeft -= remainingHeight;
    position += remainingHeight;
    
    if (heightLeft > 0) {
      pdf.addPage();
    }
  }

  pdf.save("lease_agreement.pdf");
  document.body.removeChild(container);
});




},

    showAppointmentDescription() {
      this.showAppointmentDescriptionDialog =
        !this.showAppointmentDescriptionDialog;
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
      if (!epoch) return "N/A";
      const date = new Date(epoch * 1000); // multiply by 1000 here
      return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(date);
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
