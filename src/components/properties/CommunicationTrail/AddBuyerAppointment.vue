<template>
    <div>


        <v-btn class="ma-1" @click="addBuyerAppointment()" v-if="!addAppointmet">
            <v-icon start class="bg-grey rounded-lg">mdi-plus</v-icon>
            Appointment
        </v-btn>

        <v-container v-for="appointment, index in buyerAppoinments" :key="index" class="ma-0">
            <v-expansion-panels>
                <v-expansion-panel>
                    <v-expansion-panel-title>
                        Apponinment {{ index + 1 }}
                    </v-expansion-panel-title>
                    <v-expansion-panel-text>
                        <v-row no-gutters>
                            <v-col cols="12" class="d-flex align-center">
                                <strong class="mr-2 mb-3">Select appointment type: {{ appointment.data.type }}</strong>
                                
                            </v-col>

                            <v-col cols="12" class="pa-0 ma-0" v-if="appointment.data.type == 'Accompanied'">
                                <div style="border-radius: 5px; background-color:#E6E8EB; padding: 10px;">
                                    <v-row no-gutters>
                                        <v-col cols="12" md="5">
                                           
                                            <v-checkbox label="Appointment Date/time" color="red-darken-3" dense
                                            v-model="appointment.data.accompaniedInfo.isDateSet"
                                            readonly
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                        <v-col cols="12" md="4" class="d-flex align-center">

                                            <input type="date" :value="formatedDate(appointment.data.startTime)" class="rounded-lg pa-2"
                                            readonly
                                                style="
                      width: 130px;
                      height: 40px;
                      border: none;
                      outline: none;
                      box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                      margin: 5px;
                    
                     
                     
                    " />
                                        </v-col>

                                        <v-col cols="12" md="3" class="d-flex align-center">
                                            <input type="text" :value="formatedTime(appointment.data.startTime)" class="rounded-lg pa-2"
                                            readonly
                                                style="
                      width: 80px;
                      height: 40px;
                      border: none;
                      outline: none;
                      box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                      margin: 5px;
                    
                     
                    " />
                                        </v-col>
                                    </v-row>

                                    <!-- Reduce space between checkboxes -->
                                    <v-row no-gutters>
                                        <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
                                            <v-checkbox label="Landlord available" color="red-darken-3" dense
                                            v-model="appointment.data.accompaniedInfo.isLandlordAvaliable"
                                            readonly
                                                class="ma-0 pa-0"></v-checkbox>
                                            <v-checkbox label="Tenant available" color="red-darken-3" dense
                                            v-model="appointment.data.accompaniedInfo.isTenantAvailable"
                                            readonly
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>
                                    </v-row>

                                    <v-row no-gutters class="ml-2 mr-2">
                                        <v-col cols="12" md="6">
                                            <v-select :value="appointment.data.accompaniedInfo.fieldOfficer.name" variant="solo" dense
                                            readonly
                                                class="ma-0 pa-0"></v-select>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-checkbox label="Field Officer available" color="red-darken-3" dense
                                               v-model="appointment.data.accompaniedInfo.isFieldOfficerAvailable"
                                               readonly
                                              
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>
                                        <v-col cols="12" md="2">
                                            <p>Keys:</p>
                                        </v-col>
                                        <v-col cols="12" md="3">
                                            <v-checkbox label="With Us" color="red-darken-3" dense
                                            v-model="appointment.data.accompaniedInfo.isKeyWithUs"
                                            readonly
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>
                                        <v-col cols="12" md="5">
                                            <v-checkbox label="With the Landlord" color="red-darken-3" dense
                                              v-model="appointment.data.accompaniedInfo.isKeyWithLandlord"
                                              readonly
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>
                                    </v-row>
                                </div>
                            </v-col>
                            <v-col cols="12" class="pa-0 ma-0" v-if="appointment.data.type =='Unaccompanied'">
                                <div style="border-radius: 5px; background-color:#E6E8EB; padding: 10px;">


                                    <!-- Reduce space between checkboxes -->
                                    <v-row no-gutters>
                                        <v-col cols="12" md="4">
                                            <v-checkbox label="Tenant Name" color="red-darken-3" dense
                                            v-model="appointment.data.unaccompaniedInfo.isTenantNameChecked"
                                            readonly
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>
                                        <v-col cols="12" md="8">
                                            <!-- <v-text-field label="Label"  variant="solo" class="rounded-lg pa-2" ></v-text-field> -->
                                            <input type="text" class="rounded-lg pa-2" variant="solo" 
                                            v-model="appointment.data.unaccompaniedInfo.tenantName"
                                            readonly
                                            
                                            />
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12" md="4">
                                            <v-checkbox label="Tenant NIC" color="red-darken-3" dense
                                            v-model="appointment.data.unaccompaniedInfo.isTenantNICChecked"
                                            readonly
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>
                                        <v-col cols="12" md="8">
                                            <!-- <v-text-field label="Label"  variant="solo" class="rounded-lg pa-2" ></v-text-field> -->
                                            <input type="text" class="rounded-lg pa-2" variant="solo"
                                            v-model="appointment.data.unaccompaniedInfo.tenantNIC"
                                            readonly />
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12" md="4">
                                            <v-checkbox label="Vehicle Number" color="red-darken-3" dense
                                            v-model="appointment.data.unaccompaniedInfo.isVehicleNumberChecked"
                                            readonly
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>
                                        <v-col cols="12" md="8">
                                            <!-- <v-text-field label="Label"  variant="solo" class="rounded-lg pa-2" ></v-text-field> -->
                                            <input type="text" class="rounded-lg pa-2" variant="solo"
                                            v-model="appointment.data.unaccompaniedInfo.vehicleNumber"
                                            readonly />
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12" md="5">
                                            <v-checkbox label="Landlord Informed" color="red-darken-3" dense
                                            v-model="appointment.data.unaccompaniedInfo.isLandlordInformed"
                                            readonly
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                        <v-col cols="12" md="4" class="d-flex align-center">
                                            <input type="date" :value="formatedDate(appointment.data.unaccompaniedInfo.landlordInformed.startTime)" class="rounded-lg pa-2"
                                           
                                            readonly
                                                style="
                      width: 130px;
                      height: 40px;
                      border: none;
                      outline: none;
                      box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                      margin: 5px;
                     
                    " />
                                        </v-col>

                                        <v-col cols="12" md="3" class="d-flex align-center">
                                            <input type="text" :value="formatedTime(appointment.data.unaccompaniedInfo.landlordInformed.startTime)" class="rounded-lg pa-2"
                                            readonly
                                                style="
                      width: 100px;
                      height: 40px;
                      border: none;
                      outline: none;
                      box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                      margin: 5px;
                     
                    " />
                                        </v-col>
                                    </v-row>

                                    <v-row no-gutters>
                                        <v-col cols="12" md="4">
                                            <v-checkbox label="Tenant Informed" color="red-darken-3" dense
                                                 readonly
                                            v-model="appointment.data.unaccompaniedInfo.isTenantInformed"
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <!-- <v-text-field label="Label"  variant="solo" class="rounded-lg pa-2" ></v-text-field> -->
                                            <input type="text" class="rounded-lg pa-2" variant="solo"
                                            readonly
                                            v-model="appointment.data.unaccompaniedInfo.landlordContact" />

                                        </v-col>
                                        <v-col cols="12" md="2">

                                            <a href="url">Location </a>
                                        </v-col>
                                    </v-row>



                                </div>
                            </v-col>
                            <v-col cols="12" class="pa-0 ma-0">

                                <div style="border-radius: 5px;  padding: 10px;">
                                    <p>Calendar event general note</p>
                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Landlord and Tenants telephone numbers"
                                             v-model="appointment.data.isLandlordTenantsContactsChecked"
                                             readonly
                                                color="red-darken-3" dense class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Property ref ID" color="red-darken-3" dense
                                            v-model="appointment.data.isPropertyRefIdChecked"
                                            readonly
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Google Pin" color="red-darken-3" dense
                                            v-model="appointment.data.isGooglePinChecked"
                                            readonly
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>
                                    <p>Confirm Appointment via email</p>
                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Landlord" color="red-darken-3" dense
                                            v-model="appointment.data.landlordConfirmedViaEmail"
                                            readonly
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Tenant" color="red-darken-3" dense
                                            v-model="appointment.data.tenantConfirmedViaEmail"
                                            readonly
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Field Officer" color="red-darken-3" dense
                                            v-model="appointment.data.fieldOfficerConfirmedViaEmai"
                                            readonly
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>


                                    <p>Confirm Appointment via text/cal</p>

                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Landlord" color="red-darken-3" dense
                                            v-model="appointment.data.landlordConfirmedViaMobile"
                                            readonly
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Tenant" color="red-darken-3" dense
                                            v-model="appointment.data.tenantConfirmedViaMobile"
                                            readonly
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Field Officer" color="red-darken-3" dense
                                            v-model="appointment.data.fieldOfficerConfirmedViaMobile"
                                            readonly
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>
                                </div>

                            </v-col>
                        </v-row>
                    </v-expansion-panel-text>
                </v-expansion-panel>
            </v-expansion-panels>
        </v-container>
        <v-container class="ma-0" v-if="addAppointmet">
        <!-- <v-container class="ma-0"> -->
            <v-expansion-panels>
                <v-expansion-panel>
                    <v-expansion-panel-title>
                        Apponinment {{ this.appointmentCouut }}
                    </v-expansion-panel-title>
                    <v-expansion-panel-text class="no-padding">

                        <v-row no-gutters>
                            <v-col cols="12" class="d-flex align-center">
                                <strong class="mr-2 mb-3">Select appointment type:</strong>
                                <v-select :items="appointmentTypes" variant="solo" dense class="ma-0 pa-0"
                                    v-model="slectedAppinmentType"></v-select>
                            </v-col>

                            <v-col cols="12" class="pa-0 ma-0" v-if="slectedAppinmentType == 'Accompanied'">
                                <div style="border-radius: 5px; background-color:#E6E8EB; padding: 10px;">
                                    <v-row no-gutters>
                                        <v-col cols="12" md="5">
                                            <v-checkbox label="Appointment Date/time" color="red-darken-3" dense 
                                            v-model="isDateSet" 
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                        <v-col cols="12" md="4" class="d-flex align-center">
                                            <input type="date" v-model="eventData.startDate" class="rounded-lg pa-2"
                                                style="
                      width: 180px;
                      height: 40px;
                      border: none;
                      outline: none;
                      box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                      margin: 5px;
                    
                     
                     
                    " />
                                        </v-col>

                                        <v-col cols="12" md="3" class="d-flex align-center">
                                            <input type="time" v-model="eventData.startTime" class="rounded-lg pa-2"
                                                style="
                      width: 130px;
                      height: 40px;
                      border: none;
                      outline: none;
                      box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                      margin: 5px;
                    
                     
                    " />
                                        </v-col>
                                    </v-row>

                                    <!-- Reduce space between checkboxes -->
                                    <v-row no-gutters>
                                        <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
                                            <v-checkbox label="Landlord available" color="red-darken-3" dense 
                                            v-model="isLandlordAvaliable"
                                                class="ma-0 pa-0"></v-checkbox>
                                            <v-checkbox label="Tenant available" color="red-darken-3" dense
                                            v-model="isTenantAvailabl" 
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>
                                    </v-row>

                                    <v-row no-gutters class="ml-2 mr-2">
                                        <v-col cols="12" md="6">
                                            <v-select :items="officerList" variant="solo" dense
                                              v-model="selectedOfficer"  class="ma-0 pa-0"></v-select>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-checkbox label="Field Officer available" color="red-darken-3" dense
                                            v-mpdel="isFieldOfficerAvailable"
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>
                                        <v-col cols="12" md="2">
                                            <p>Keys:</p>
                                        </v-col>
                                        <v-col cols="12" md="3">
                                            <v-checkbox label="With Us" color="red-darken-3" dense
                                            v-mpdel="isKeyWithUs"
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>
                                        <v-col cols="12" md="5">
                                           
                                            <v-checkbox label="With the Landlord" color="red-darken-3" dense
                                             v-mpdel="isKeyWithLandlord"
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>
                                    </v-row>
                                    <v-col cols="12" class="d-flex justify-center">
                                <!-- <v-btn class="ma-1" @click="openBuyerAppointmant=true">
                                    Create Appoinment
                                </v-btn> -->
                               
                
                
               
                                <BuyerAppointmentPopUp  
                                 :calanderList="calanderList"
                                 :propertyDetailObj="propertyDetailObj"
                                  @appointment-create-clicked="handleCreate"
                                  
                ref="childRef"
               
               :dialogVisible="openBuyerAppointmant"
              :appointmentDetails="{ date: eventData.startDate, time: eventData.startTime, officer: selectedOfficer , buyer: selectedBuyer , type:slectedAppinmentType}"
              
             ></BuyerAppointmentPopUp>
                            </v-col>
                                </div>
                            </v-col>
                  
                            <v-col cols="12" class="pa-0 ma-0" v-if="slectedAppinmentType == 'Unaccompanied'">
                                <div style="border-radius: 5px; background-color:#E6E8EB; padding: 10px;">


                                    <!-- Reduce space between checkboxes -->
                                    <v-row no-gutters>
                                        <v-col cols="12" md="4">
                                            <v-checkbox label="Tenant Name" color="red-darken-3" dense
                                            v-model="isTenantNameChecked"
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>
                                        <v-col cols="12" md="8">
                                            <!-- <v-text-field label="Label"  variant="solo" class="rounded-lg pa-2" ></v-text-field> -->
                                            <input type="text" class="rounded-lg pa-2" variant="solo"  v-model="tenantName" />
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12" md="4">
                                            <v-checkbox label="Tenant NIC" color="red-darken-3" dense
                                            v-model="isTenantNICChecked"
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>
                                        <v-col cols="12" md="8">
                                            <!-- <v-text-field label="Label"  variant="solo" class="rounded-lg pa-2" ></v-text-field> -->
                                            <input type="text" class="rounded-lg pa-2" variant="solo" v-modle="tenantNIC" />
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12" md="4">
                                            <v-checkbox label="Vehicle Number" color="red-darken-3" dense
                                            v-modle="isVehicleNumberChecked"
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>
                                        <v-col cols="12" md="8">
                                            <!-- <v-text-field label="Label"  variant="solo" class="rounded-lg pa-2" ></v-text-field> -->
                                            <input type="text" class="rounded-lg pa-2" variant="solo"  v-model="vehicleNumber"/>
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12" md="5">
                                            <v-checkbox label="Landlord Informed" color="red-darken-3" dense
                                            v-model="isTenantInformed"
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                        <v-col cols="12" md="4" class="d-flex align-center">
                                            <input type="date" v-model="eventData.startDate" class="rounded-lg pa-2"
                                                style="
                      width: 180px;
                      height: 40px;
                      border: none;
                      outline: none;
                      box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                      margin: 5px;
                     
                    " />
                                        </v-col>

                                        <v-col cols="12" md="3" class="d-flex align-center">
                                            <input type="time" v-model="eventData.startTime" class="rounded-lg pa-2"
                                                style="
                      width: 130px;
                      height: 40px;
                      border: none;
                      outline: none;
                      box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                      margin: 5px;
                     
                    " />
                                        </v-col>
                                    </v-row>

                                    <v-row no-gutters>
                                        <v-col cols="12" md="4">
                                            <v-checkbox label="Tenant Informed" color="red-darken-3" dense
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <!-- <v-text-field label="Label"  variant="solo" class="rounded-lg pa-2" ></v-text-field> -->
                                            <input type="text" class="rounded-lg pa-2" variant="solo" />
                                        </v-col>
                                        <v-col cols="12" md="2">

                                            <a href="url">Location </a>
                                        </v-col>
                                    </v-row>

                                    <v-col cols="12" class="d-flex justify-center">
                                        <BuyerAppointmentPopUp  
                                 :calanderList="calanderList"
                                 :propertyDetailObj="propertyDetailObj"
                                  @appointment-create-clicked="handleCreate"
                                  
                ref="childRef"
               
               :dialogVisible="openBuyerAppointmant"
              :appointmentDetails="{ date: eventData.startDate, time: eventData.startTime, officer: selectedOfficer , buyer: selectedBuyer , type:slectedAppinmentType}"
              
             ></BuyerAppointmentPopUp>
                            </v-col>

                                </div>
                            </v-col>
                            <v-col cols="12" class="pa-0 ma-0">

                                <div style="border-radius: 5px;  padding: 10px;">
                                    <p>Calendar event general note</p>
                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Landlord and Tenants telephone numbers"
                                                color="red-darken-3" dense class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Property ref ID" color="red-darken-3" dense
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Google Pin" color="red-darken-3" dense
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>
                                    <p>Confirm Appointment via email</p>
                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Landlord" color="red-darken-3" dense
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Tenant" color="red-darken-3" dense
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Field Officer" color="red-darken-3" dense
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>


                                    <p>Confirm Appointment via text/cal</p>

                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Landlord" color="red-darken-3" dense
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Tenant" color="red-darken-3" dense
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>
                                    <v-row no-gutters>
                                        <v-col cols="12">
                                            <v-checkbox label="Field Officer" color="red-darken-3" dense
                                                class="ma-0 pa-0"></v-checkbox>
                                        </v-col>

                                    </v-row>
                                </div>

                            </v-col>
                        </v-row>


                    </v-expansion-panel-text>

                </v-expansion-panel>
            </v-expansion-panels>
        </v-container>
        <v-container>
            <v-expansion-panels>
                <v-expansion-panel>
                    <v-expansion-panel-title>
                        Tenant Vetting Checklist
                    </v-expansion-panel-title>
                    <v-expansion-panel-text>
                        <v-row no-gutters>
                            <v-col cols="12">
                                <v-checkbox label="Employee verification" color="red-darken-3" dense
                                    class="ma-0 pa-0"></v-checkbox>
                            </v-col>

                        </v-row>
                        <v-row no-gutters>
                            <v-label>Employee or Company Status</v-label>
                            <v-col cols="12">

                                <v-radio-group color="red-darken-3">
                                    <v-radio label="Satisfied" value="Satisfied"></v-radio>
                                    <v-radio label="Not Satisfied" value="Not Satisfied"></v-radio>
                                    <v-radio label="Radio Three" value="Not applicable"></v-radio>
                                </v-radio-group>
                            </v-col>

                        </v-row>
                        <v-row no-gutters>
                            <v-label>Current Landlord Verification</v-label>
                            <v-col cols="12">

                                <v-radio-group color="red-darken-3">
                                    <v-radio label="Satisfied" value="Satisfied"></v-radio>
                                    <v-radio label="Not Satisfied" value="Not Satisfied"></v-radio>
                                    <v-radio label="Radio Three" value="Not applicable"></v-radio>
                                </v-radio-group>
                            </v-col>

                        </v-row>
                        <v-row no-gutters>
                            <v-label>Referral Check</v-label>
                            <v-col cols="12">

                                <v-radio-group color="red-darken-3">
                                    <v-radio label="Satisfied" value="Satisfied"></v-radio>
                                    <v-radio label="Not Satisfied" value="Not Satisfied"></v-radio>
                                    <v-radio label="Radio Three" value="Not applicable"></v-radio>
                                </v-radio-group>
                            </v-col>

                        </v-row>
                        <p>Corporate Tenant</p>
                        <v-row no-gutters>
                            <v-col cols="12" md="2">
                                <v-label>Form 15:</v-label>
                            </v-col>
                            <v-col cols="12" md="9">
                                <v-radio-group class="d-inline-flex" color="red-darken-3" row.>
                                    <v-radio label="Pending" value="Pending"></v-radio>
                                    <v-radio label="Completed" value="Completed"></v-radio>
                                </v-radio-group>
                            </v-col>
                        </v-row>
                        <v-row no-gutters>
                            <v-col cols="12" md="2">
                                <v-label>Form 01:</v-label>
                            </v-col>
                            <v-col cols="12" md="9">
                                <v-radio-group class="d-inline-flex" color="red-darken-3" row>
                                    <v-radio label="Pending" value="Pending"></v-radio>
                                    <v-radio label="Completed" value="Completed"></v-radio>
                                </v-radio-group>
                            </v-col>
                        </v-row>
                        <v-row no-gutters>
                            <v-col cols="12" md="2">
                                <v-label>Form 20:</v-label>
                            </v-col>
                            <v-col cols="12" md="9">
                                <v-radio-group class="d-inline-flex" color="red-darken-3" row>
                                    <v-radio label="Pending" value="Pending"></v-radio>
                                    <v-radio label="Completed" value="Completed"></v-radio>
                                </v-radio-group>
                            </v-col>
                        </v-row>
                        <v-row no-gutters>
                            <v-col cols="12" md="3">
                                <v-label>Board Resolution:</v-label>
                            </v-col>
                            <v-col cols="12" md="9">
                                <v-radio-group class="d-inline-flex" color="red-darken-3" row>
                                    <v-radio label="Pending" value="Pending"></v-radio>
                                    <v-radio label="Completed" value="Completed"></v-radio>
                                </v-radio-group>
                            </v-col>
                        </v-row>
                        <v-row no-gutters>
                            <v-col cols="12" md="2">
                                <v-label>Articles:</v-label>
                            </v-col>
                            <v-col cols="12" md="9">
                                <v-radio-group class="d-inline-flex" color="red-darken-3" row>
                                    <v-radio label="Pending" value="Pending"></v-radio>
                                    <v-radio label="Completed" value="Completed"></v-radio>
                                </v-radio-group>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col cols="12" class="d-flex justify-center">
                                <v-btn class="ma-1">
                                    Save Changes
                                </v-btn>
                            </v-col>

                        </v-row>




                    </v-expansion-panel-text>
                </v-expansion-panel>
            </v-expansion-panels>

        </v-container>


        <v-row>
            <v-row>
                <v-col cols="12">Offer Sheet
                    <v-btn class="ml-1">
                        <v-icon start class="bg-grey rounded-lg">mdi-plus</v-icon>
                        Offer Sheet
                    </v-btn>

                </v-col>


            </v-row>

            <v-container v-for="offer, index in offerList" :key="index" class="ma-0">
                <v-expansion-panels>
                    <v-expansion-panel>
                        <v-expansion-panel-title>
                            Offer {{ index + 1 }}
                        </v-expansion-panel-title>
                        <v-expansion-panel-text>
                            <p>Here are the details inside the dropdown.</p>
                            <ul>
                                <li>Detail 1</li>
                                <li>Detail 2</li>
                                <li>Detail 3</li>
                            </ul>
                        </v-expansion-panel-text>
                    </v-expansion-panel>
                </v-expansion-panels>
            </v-container>

            <v-container class="ma-0">
                <v-expansion-panels>
                    <v-expansion-panel>
                        <v-expansion-panel-title>
                            Offer {{ this.offerCount }}
                        </v-expansion-panel-title>
                        <v-expansion-panel-text>
                            <v-row no-gutters>
                                <v-col cols="12">
                                    <v-checkbox label="Offer  and info Sheet sent and client responded"
                                        color="red-darken-3" dense class="ma-0 pa-0"></v-checkbox>
                                </v-col>

                            </v-row>
                            <v-row no-gutters>
                                <v-col cols="12">
                                    <v-checkbox label="Client declined to submit an offer" color="red-darken-3" dense
                                        class="ma-0 pa-0"></v-checkbox>
                                </v-col>

                            </v-row>
                            <v-row no-gutters>
                                <v-label>Current landlord information of this tenant</v-label>
                                <v-col cols="12">

                                    <v-radio-group color="red-darken-3">
                                        <v-radio label="Provided" value="Provided"></v-radio>
                                        <v-radio label="Not applicable" value="Not applicable"></v-radio>

                                    </v-radio-group>
                                </v-col>

                            </v-row>


                        </v-expansion-panel-text>
                    </v-expansion-panel>
                </v-expansion-panels>

                <v-container>



                    <v-expansion-panels>
                        <v-expansion-panel>
                            <v-expansion-panel-title>
                                Buyer Offer Details:
                            </v-expansion-panel-title>
                            <v-expansion-panel-text>
                                <v-row no-gutters>
                                    <v-col cols="12">
                                        <v-checkbox label="Share Offer with Landlord" color="red-darken-3" dense
                                            class="ma-0 pa-0"></v-checkbox>
                                    </v-col>

                                </v-row>

                                <v-row no-gutters>
                                    <v-label>Received Feedback from Landlord </v-label>
                                    <v-col cols="12">

                                        <v-radio-group color="red-darken-3">
                                            <v-radio label="Agreed" value="Agreed"></v-radio>
                                            <v-radio label="Disagreed" value="Disagreed"></v-radio>

                                        </v-radio-group>
                                    </v-col>

                                </v-row>
                                <v-expansion-panels>
                                    <v-expansion-panel>
                                        <v-expansion-panel-title>
                                            Negotiate Terms Checklist (Based on Tenants Remarks):
                                        </v-expansion-panel-title>
                                        <v-expansion-panel-text>
                                            <v-row no-gutters>
                                                <v-col cols="12" md="6">
                                                    <v-checkbox label="Payment Frequency" color="red-darken-3" dense
                                                        class="ma-0 pa-0"></v-checkbox>
                                                </v-col>
                                                <v-col cols="12" md="6">
                                                    <v-textarea rows="1" variant="solo" auto-grow></v-textarea>
                                                </v-col>
                                            </v-row>
                                            <v-row no-gutters>
                                                <v-col cols="12" md="6">
                                                    <v-checkbox label="Periodic Rent Increment" color="red-darken-3"
                                                        dense class="ma-0 pa-0"></v-checkbox>
                                                </v-col>
                                                <v-col cols="12" md="6">
                                                    <v-textarea rows="1" variant="solo" auto-grow></v-textarea>
                                                </v-col>
                                            </v-row>
                                            <v-row no-gutters>
                                                <v-col cols="12" md="6">
                                                    <v-checkbox label="Rental Term/ Lease Duration" color="red-darken-3"
                                                        dense class="ma-0 pa-0"></v-checkbox>
                                                </v-col>
                                                <v-col cols="12" md="6">
                                                    <v-textarea rows="1" variant="solo" auto-grow></v-textarea>
                                                </v-col>
                                            </v-row>
                                            <v-row no-gutters>
                                                <v-col cols="12" md="6">
                                                    <v-checkbox label="Rent in Advance and the Method of Deduction"
                                                        color="red-darken-3" dense class="ma-0 pa-0"></v-checkbox>
                                                </v-col>
                                                <v-col cols="12" md="6">
                                                    <v-textarea rows="1" variant="solo" auto-grow></v-textarea>
                                                </v-col>
                                            </v-row>
                                            <v-row no-gutters>
                                                <v-col cols="12" md="6">
                                                    <v-checkbox label="Security Deposit" dense
                                                        class="ma-0 pa-0"></v-checkbox>
                                                </v-col>
                                                <v-col cols="12" md="6">
                                                    <v-textarea rows="1" variant="solo" auto-grow></v-textarea>
                                                </v-col>
                                            </v-row>
                                            <v-row no-gutters>
                                                <v-col cols="12" md="6">
                                                    <v-checkbox label="Date of Commencement" color="red-darken-3" dense
                                                        class="ma-0 pa-0"></v-checkbox>
                                                </v-col>
                                                <v-col cols="12" md="6">
                                                    <v-textarea rows="1" style="padding:0 px;" variant="solo"
                                                        auto-grow></v-textarea>
                                                </v-col>
                                            </v-row>
                                        </v-expansion-panel-text>
                                    </v-expansion-panel>
                                </v-expansion-panels>


                            </v-expansion-panel-text>
                        </v-expansion-panel>
                    </v-expansion-panels>
                </v-container>
            </v-container>
            <v-container class="ma-0">
                <v-expansion-panels>
                    <v-expansion-panel>
                        <v-expansion-panel-title>
                            Lease Agreement Status Checklist
                        </v-expansion-panel-title>
                        <v-expansion-panel-text>
                            <v-row no-gutters>
                                <v-col cols="12">
                                    <v-checkbox label="Lease Agreement Status Checklist" color="red-darken-3" dense
                                        class="ma-0 pa-0"></v-checkbox>
                                </v-col>

                            </v-row>
                            <v-row no-gutters>
                                <v-col cols="12">
                                    <v-checkbox label="Tenant Agreed" color="red-darken-3" dense
                                        class="ma-0 pa-0"></v-checkbox>
                                </v-col>

                            </v-row>
                            <v-row no-gutters>
                                <v-col cols="12">
                                    <v-checkbox label="Request Advance Payment from Tenant" color="red-darken-3" dense
                                        class="ma-0 pa-0"></v-checkbox>
                                </v-col>

                            </v-row>
                            <v-row no-gutters>
                                <v-col cols="12">
                                    <v-checkbox label="Collect first month rent to landlord account from tenant"
                                        color="red-darken-3" dense class="ma-0 pa-0"></v-checkbox>
                                </v-col>

                            </v-row>
                            <p>Agreement Template:</p>
                            <v-row v-for="template ,index in templates" :key="index">
                                <v-col>{{ template }} 
                                    <v-btn class="ma-1">
                                        Copy email
                                </v-btn>
                                <v-btn class="ma-1">
                                    View email
                                </v-btn>
                                </v-col>
                            </v-row>
                        </v-expansion-panel-text>
                    </v-expansion-panel>
                </v-expansion-panels>
            </v-container>

        </v-row>

        <!-- <BuyerAppointmentPopUp  v-if="openBuyerAppointmant"
                :calanderList="calanderList"
                :dialogVisible="openBuyerAppointmant"
                :propertyDetailObj="propertyDetailObj"
                @appointment-create-clicked="handleCreate"
                ref="childRef"
              ></BuyerAppointmentPopUp> -->
             



    </div>
</template>
<script>
import { DateTime } from "luxon";
import CommonFunctions from "@/commons/CommonFunctions";
import BuyerAppointmentPopUp from "./BuyerAppointmentPopUp.vue";
export default {

    components: {
        BuyerAppointmentPopUp,

    },
    data() {
        return {
            openBuyerAppointmant: false,
            isDateSet:false,
            isLandlordAvaliable:false,
            isTenantAvailabl:false,
            isFieldOfficerAvailable:false,           
            fieldOfficer:null,
            isKeyWithUs:false,
            isKeyWithLandlord:false,
            buyerAppoinments: [{
    "pid": "05644d17-3f20-45ec-9f7a-46392e30590b",
    "buyerId": "a02ef9fe-c4dc-404a-9850-7da3fb28bb47",
    "sellerId": "4a01a001-1297-45b7-b069-5fa16f721c9c",
    "id": "",
    "name": "appointment",
    "data": {
        "summary": "test appointment",
        "description": "460cbb41-74a4-4646-a420-840be4bff986:test appointment ",
        "startTime": 1741338614,
        "endTime": 174538614,
        "location": "https://maps.google.com/?q=7.660832121220075,81.17554755859376",
        "attendees": [
            {
                "email": "mrana@ou.ac.lk"
            },
            {
                "email": "madu92rana@gmail.com"
            }
        ],
        "type": "Unaccompanied",
        "accompaniedInfo": {
            "isDateSet": true,
            "isLandlordAvaliable": true,
            "isTenantAvailable": false,
            "isFieldOfficerAvailable": true,
            "fieldOfficer": {
                "id": "9387836663",
                "name": "Kalum"
            },
            "isKeyWithUs": true,
            "isKeyWithLandlord": false
        },
        "unaccompaniedInfo": {
            "tenantName": "Pasindu",
            "isTenantNameChecked": true,
            "tenantNIC": "72976255244V",
            "isTenantNICChecked": true,
            "vehicleNumber": "KH-97534",
            "isVehicleNumberChecked": true,
            "isLandlordInformed": true,
            "landlordInformed":{
                  "startTime": 1741338614,                  
                  "endTime":1741538614

            },
            "landlordContact": "0775343634",
            "isTenantInformed": false
        },
        "isLandlordTenantsContactsChecked": false,
        "isPropertyRefIdChecked": true,
        "isGooglePinChecked": false,
        "landlordConfirmedViaEmail": true,
        "tenantConfirmedViaEmail": false,
        "fieldOfficerConfirmedViaEmail": false,
        "fieldOfficerConfirmedViaMobile": true,
        "landlordConfirmedViaMobile": false,
        "tenantConfirmedViaMobile": false
    }
}, "Apponinment 2", "Apponinment 3"],
            appointmentCouut: null,
            addAppointmet: false,
            appointmentTypes: ["Accompanied", "Unaccompanied"],
            slectedAppinmentType: null,
            offerList: ["offer1", "offer2"],
            templates:["Template 1" , "Template 2"],
            offerCount: null,
            eventData: {
                startDate: DateTime.now()
                    .setZone("Asia/Colombo")
                    .toFormat("yyyy-MM-dd"),
                startTime: DateTime.now().setZone("Asia/Colombo").toFormat("HH:mm"),
            },
            officerList:["officer 1", "officer 2"],
            selectedOfficer:null,
        }
        
    },
    props: {
    dialogVisible: Boolean,
    propertyDetailObj:Object,
    calanderList: Array,
    selectedBuyer:Object,
  },
 
    mounted() {
        this.appointmentCouut = this.buyerAppoinments.length ? this.buyerAppoinments.length : 0;
        this.offerCount = this.offerList.length ? this.offerList.length : 0;

    },

    methods: {
        addBuyerAppointment() {
           console.log(this.calanderList)
            this.appointmentCouut++
            this.addAppointmet = true;
        },
        formatedDate(date){
            return CommonFunctions.getReadableDate(date);
        },
        formatedTime(time){
            return CommonFunctions.getReadableTime(time);
        },
       
        handleCreate(eventData){
           
        eventData.accompaniedInfo = {};
        eventData.unaccompaniedInfo={};
        eventData.unaccompaniedInfo.landlordInformed={};


            eventData.pid=this.propertyDetailObj.pid;
            eventData.sellerId=this.propertyDetailObj.sellerId;
            eventData.buyerId=this.selectedBuyer.buyerId;
            eventData.appointmentType=this.slectedAppinmentType;
            eventData.accompaniedInfo.isDateSet=this.isDateSet;
            eventData.accompaniedInfo.isLandlordAvaliable=this.isLandlordAvaliable;
            eventData.accompaniedInfo.isTenantAvailable=this.isTenantAvailable;
            eventData.accompaniedInfo.isFieldOfficerAvailable=this.isFieldOfficerAvailable;
            eventData.accompaniedInfo.fieldOfficer=this.fieldOfficer;
            eventData.accompaniedInfo.isKeyWithUs=this.isKeyWithUs;
            eventData.accompaniedInfo.isKeyWithLandlord=this.isKeyWithLandlord;

            eventData.unaccompaniedInfo.tenantName=this.tenantName;
            eventData.unaccompaniedInfo.isTenantNameChecked=this.isTenantNameChecked;
            eventData.unaccompaniedInfo.isTenantNICChecked=this.isTenantNICChecked;            
            eventData.unaccompaniedInfo.tenantNIC=this.tenantNIC;
            eventData.unaccompaniedInfo.vehicleNumber=this.vehicleNumber;
            eventData.unaccompaniedInfo.isVehicleNumberChecked=this.isVehicleNumberChecked;
            // eventData.unaccompaniedInfo.landlordInformed.startTime= `${eventData.startDate}T${eventData.startTime}:00`;           
            eventData.unaccompaniedInfo.landlordContact=this.landlordContact;
            eventData.unaccompaniedInfo.isTenantInformed=this.isTenantInformed;
      

        eventData.isLandlordTenantsContactsChecked=this.isLandlordTenantsContactsChecked;
        eventData.isPropertyRefIdChecked=this.isPropertyRefIdChecked;
        eventData.isGooglePinChecked=this.isGooglePinChecked;
        eventData.landlordConfirmedViaEmail=this.landlordConfirmedViaEmail;
        eventData.tenantConfirmedViaEmail=this.tenantConfirmedViaEmail;
        eventData.fieldOfficerConfirmedViaEmai=this.fieldOfficerConfirmedViaEmai;
        eventData.fieldOfficerConfirmedViaMobile=this.fieldOfficerConfirmedViaMobile;
        eventData.landlordConfirmedViaMobile=this.landlordConfirmedViaMobile;
        eventData.tenantConfirmedViaMobile=this.tenantConfirmedViaMobile;
        console.log("handleCreate");
        console.log(eventData);

        this.$emit("buyer-appointment-create-clicked", eventData);
         

            
            
  



        },

    
    }


}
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