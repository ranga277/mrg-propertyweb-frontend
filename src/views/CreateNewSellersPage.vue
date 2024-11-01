<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper">
      <v-col cols="12" class="colContainerWrapper px-3 pb-0">
        <v-row class="rowContainerWrapper px-2 pb-2" style="
            display: flex;
            flex: 0;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid black;
          ">
          <div class="Header main-txt-color-class">Create Seller</div>
          <div>
            <v-btn class="mr-2" color="error">
              <v-icon class="mr-2"> mdi-close </v-icon>
              Cancel</v-btn>
            <v-btn @click="createSeller()" class="mr-2" color="primary"><v-icon class="mr-2"> mdi-check
              </v-icon>Save</v-btn>
          </div>
        </v-row>
        <div style="
            height: 100px;
            overflow-y: auto;
            flex: 1 0 auto;
          " class="mb-2">
          <v-row class="rowContainerWrapper">
            <v-col>
              <v-row class="rowContainerWrapper">
                <v-col style="display: flex; align-items: center">
                  <v-icon size="60" class="mr-2">
                    mdi-account-circle-outline
                  </v-icon>
                  <div style="font-weight: bold">
                    Seller Personal Information
                  </div>
                </v-col>
                <v-col style="
                    display: flex;
                    flex-direction: column;
                    justify-content: end;
                    font-weight: bold;
                  ">Source</v-col>
              </v-row>
              <v-row class="rowContainerWrapper">
                <v-col>
                  <div class="pb-2">Seller Name *</div>
                  <v-text-field class="pb-2" placeholder="Seller Name" density="compact" variant="outlined" bg-color="white"
                    v-model="sellerName" hide-details></v-text-field>
                  <div class="d-flex align-center">
                    <span class="d-flex align-center"><v-checkbox v-model="directContact" hide-details density="compact" ></v-checkbox> Direct Contact *</span>
                  </div>
                </v-col>
                <v-col>
                  <div v-if="!directContact" >
                    <div class="pb-2">Date of Advertsement *</div>
                    <v-date-input placeholder="Date of Advertsement" density="compact" variant="outlined" bg-color="white"
                      v-model="dateOfAdvertisement" prepend-icon="" append-inner-icon="$calendar"
                      hide-details></v-date-input>
                  </div>
                  <div v-else>
                    <div class="pb-2">Note *</div>
                    <v-text-field placeholder="Note" density="compact" variant="outlined" bg-color="white" v-model="note"
                      hide-details></v-text-field>
                  </div>
                </v-col>
              </v-row>

              <!-- <v-row class="rowContainerWrapper">
                <v-col>
                  
                  
                </v-col>
                <v-col>
                </v-col>
              </v-row> -->
              
              <v-row class="rowContainerWrapper">
                <v-col>
                  <div class="pb-2" style="
                      display: flex;
                      justify-content: space-between;
                      align-items: center;
                    ">
                    <div>Contact Numbers</div>
                    <v-icon color="primary" style="cursor: pointer;">mdi-plus</v-icon>
                  </div>
                  <div v-for="(item, index) in contactNumbers" :key="index">
                    <v-text-field class="mb-2" placeholder="Contact Number 1" density="compact" variant="outlined"
                      v-model="contactNumbers[index]" bg-color="white" hide-details></v-text-field>
                  </div>


                </v-col>
                <v-col>
                  <div v-if="!directContact" class="pb-2">Type *</div>
                  <v-select v-if="!directContact" v-model="sourceType" :items="['source']" placeholder="Type" density="compact" variant="outlined" bg-color="white"
                    hide-details></v-select>
                </v-col>
              </v-row>
              <v-row class="rowContainerWrapper">
                <v-col>
                  <div class="pb-2">Primary Contact Number *</div>
                  <v-text-field placeholder="Primary Contact" density="compact" variant="outlined" bg-color="white"
                    v-model="primaryContact" hide-details></v-text-field>
                </v-col>
                <v-col></v-col>
              </v-row>
              <v-row class="rowContainerWrapper">
                <v-col cols="6">
                  <div class="pb-2">Whatsapp Number *</div>
                  <v-text-field v-model="whatsAppNumber" placeholder="Whatsapp Number" density="compact"
                    variant="outlined" bg-color="white" hide-details></v-text-field>
                  <div class="py-2">Email Address *</div>
                  <v-text-field v-model="email" placeholder="Email Address" density="compact" variant="outlined"
                    bg-color="white" hide-details></v-text-field>
                  <div class="py-2">Owner's Address</div>
                  <v-text-field v-model="ownersAddress" placeholder="Owner's Address" density="compact"
                    variant="outlined" bg-color="white" hide-details></v-text-field>
                  <div class="py-2">Owner's Overseas Number</div>
                  <v-text-field v-model="ownersOverseasNumber" placeholder="Owner's Overseas Number" density="compact" variant="outlined"
                    bg-color="white" hide-details></v-text-field>
                  <div class="py-2">Second Email</div>
                  <v-text-field v-model="secondEmail" placeholder="Second Email" density="compact" variant="outlined" bg-color="white"
                    hide-details></v-text-field>
                  
                </v-col>
                <!-- <v-col class="pt-0" cols="6">
                  <div class="advertisement-note">
                    <div>Note:</div>
                    <div>Advertisement Information:</div>
                    <div>
                      This is used to identify how the franchisee got the
                      seller’s contact
                    </div>
                  </div>
                </v-col> -->
              </v-row>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper px-3">
            <v-icon color="primary" class="mr-2" style="cursor: pointer;">mdi-plus</v-icon>
            <div style="color: #1867c0;cursor: pointer;">Add multiple owners</div>
          </v-row>
        </div>
      </v-col>
    </v-row>
  </div>
</template>

<script>

import Service from '@/services/api.service';
import EventBus from "../commons/EventBus";

export default {
  data() {
    return {
      sellerName: "",
      dateOfAdvertisement: null,
      primaryContact: "",
      contactNumbers: [
        null,
        null
      ],
      whatsAppNumber: "",
      email: "",
      ownersAddress: "",
      ownersOverseasNumber: "",
      secondEmail: "",
      sourceType: "",
      
      note: "",
      remark: "",
      directContact: true,
    };

  },
  methods: {
    createSeller() {

      const dateEpoch = new Date(this.dateOfAdvertisement).getTime();

      const options = {
        data: {
          fullName: this.sellerName,
          primaryContactNumber: this.primaryContact,
          whatsAppNumber: this.whatsAppNumber,
          otherContactNumbers: this.contactNumbers,
          email: this.email,
          address: this.ownersAddress,
          sourceType: this.sourceType,
          dateOfAdvertisement: dateEpoch,
          overseasNumber: this.ownersOverseasNumber,
          secondEmail: this.secondEmail,
          directContact: true,
          note: this.note,
          remark: this.remark,
          documents: [
            {
              documentId:"31a4f76f-3b66-4a55-baf2-4329fbaf22d0",
            }
          ],
        }
      };

      Service.createSeller(
        options,
        (response) => {
          this.resetData();
          
          this.$router.back();
          console.log(response);
        },
        (error) => {
          console.log('error', error);
          EventBus.emit("showToast", {
            type: 'error',
            message: error.response.data.fault.description,
            toastId: '00002',
          })
        }
      )


    },

    resetData(){
      this.sellerName = "";
          this.dateOfAdvertisement = "";
          this.contactNumbers = [];
          this.whatsAppNumber = "";
          this.email = "";
          this.ownersAddress = "";
          this.ownersOverseasNumber = "";
          this.secondEmail = "";
          this.sourceType = "";
         
    }
  }
};
</script>

<style scoped>
.Header {
  font-size: 24px;
  font-weight: bold;
}

.advertisement-note {
  background-color: rgb(252, 200, 69);
  padding: 5px;
}
</style>