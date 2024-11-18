<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper">
      <v-col cols="12" class="colContainerWrapper pa-0">
        <v-row class="rowContainerWrapper" style="flex: 0">
          <v-col cols="12" class="colContainerWrapper px-3 pb-0">
            <div
              style="
                display: flex;
                justify-content: space-between;
                align-items: center;
              "
            >
              <div style="display: flex; align-items: center">
                <v-btn
                  class="mr-2 main-border-color-class"
                  icon
                  style="border-radius: 15px; background-color: transparent"
                  @click="goToSellersPage"
                >
                  <v-icon style="color: #001d5a; font-weight: bold">
                    mdi-chevron-left
                  </v-icon>
                </v-btn>
                <div
                  style="font-size: 30px; font-weight: bold"
                  class="main-txt-color-class"
                >
                  Sellers > Add New Seller
                </div>
              </div>
            </div>
          </v-col>
        </v-row>
        <div
          style="height: 100px; overflow-y: auto; flex: 1 0 auto"
          class="my-2"
        >
          <v-row
            class="rowContainerWrapper secondary-txt-color"
            style="font-weight: bold; font-size: 18px"
          >
            <v-col class="pa-0">
              <!-- <v-row class="rowContainerWrapper">
                <v-col style="display: flex; align-items: center">
                  <v-icon size="60" class="mr-2">
                    mdi-account-circle-outline
                  </v-icon>
                  <div style="font-weight: bold">
                    Seller Personal Information
                  </div>
                </v-col>
                <v-col
                  style="
                    display: flex;
                    flex-direction: column;
                    justify-content: end;
                    font-weight: bold;
                  "
                  >Source</v-col
                >
              </v-row> -->
              <v-row class="rowContainerWrapper">
                <v-col>
                  <div class="pb-2" style="display: flex; gap: 5px">
                    Name
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    class="pb-2"
                    placeholder="Seller Name"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    v-model="sellerName"
                    hide-details
                  ></v-text-field>
                  <div class="d-flex align-center">
                    <span class="d-flex align-center"
                      ><v-checkbox
                        v-model="directContact"
                        hide-details
                        density="compact"
                      ></v-checkbox>
                      Direct Contact *</span
                    >
                  </div>
                </v-col>
                <v-col>
                  <div v-if="!directContact">
                    <div class="pb-2">Date of Advertsement *</div>
                    <v-date-input
                      placeholder="Date of Advertsement"
                      density="compact"
                      variant="outlined"
                      bg-color="white"
                      v-model="dateOfAdvertisement"
                      prepend-icon=""
                      append-inner-icon="$calendar"
                      hide-details
                    ></v-date-input>
                  </div>
                  <div v-else>
                    <div class="pb-2">Note *</div>
                    <v-text-field
                      placeholder="Note"
                      density="compact"
                      variant="outlined"
                      bg-color="white"
                      v-model="note"
                      hide-details
                    ></v-text-field>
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
                  <div
                    class="pb-2"
                    style="
                      display: flex;
                      justify-content: space-between;
                      align-items: center;
                    "
                  >
                    <div>Contact Numbers</div>
                    <v-icon
                      color="primary"
                      style="cursor: pointer"
                      @click="addOtherContacts"
                      >mdi-plus</v-icon
                    >
                  </div>
                  <div v-for="(item, index) in contactNumbers" :key="index">
                    <v-text-field
                      class="mb-2"
                      :placeholder="'Contact Number ' + (index + 1)"
                      density="compact"
                      variant="outlined"
                      v-model="contactNumbers[index]"
                      bg-color="white"
                      hide-details
                      clearable
                      @click:clear="clearContactNumbers(index)"
                    ></v-text-field>
                  </div>
                </v-col>
                <v-col>
                  <div v-if="!directContact" class="pb-2">Type *</div>
                  <v-select
                    v-if="!directContact"
                    v-model="sourceType"
                    :items="['source']"
                    placeholder="Type"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-select>
                </v-col>
              </v-row>
              <v-row class="rowContainerWrapper">
                <v-col>
                  <div class="pb-2">Primary Contact Number *</div>
                  <v-text-field
                    placeholder="Primary Contact"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    v-model="primaryContact"
                    hide-details
                  ></v-text-field>
                </v-col>
                <v-col></v-col>
              </v-row>
              <v-row class="rowContainerWrapper">
                <v-col cols="6">
                  <div class="pb-2">Whatsapp Number *</div>
                  <v-text-field
                    v-model="whatsAppNumber"
                    placeholder="Whatsapp Number"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                  <div class="py-2">Email Address *</div>
                  <v-text-field
                    v-model="email"
                    placeholder="Email Address"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                  <div class="py-2">Owner's Address</div>
                  <v-text-field
                    v-model="ownersAddress"
                    placeholder="Owner's Address"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                  <div class="py-2">Owner's Overseas Number</div>
                  <v-text-field
                    v-model="ownersOverseasNumber"
                    placeholder="Owner's Overseas Number"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                  <div class="py-2">Second Email</div>
                  <v-text-field
                    v-model="secondEmail"
                    placeholder="Second Email"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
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
          <v-row
            class="rowContainerWrapper px-3"
            style="font-size: 18px; font-weight: bold"
          >
            NIC*
          </v-row>
          <v-row class="rowContainerWrapper px-3">
            <div>
              <v-col class="pa-0">
                <input
                  type="file"
                  ref="nicFrontUpload"
                  accept="image/*"
                  style="display: none"
                  @change="(event) => handelFileUpload(event, 'FRONT')"
                />
                <v-btn
                  v-if="nicFrontUrl == ''"
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                  "
                  @click="$refs.nicFrontUpload.click()"
                >
                  <div style="text-align: center">
                    <v-icon> mdi-upload </v-icon>
                    Front
                  </div>
                </v-btn>
                <v-img v-else :src="nicFrontUrl" height="200" width="200">
                </v-img>
              </v-col>
            </div>
            <div class="ml-2">
              <v-col class="pa-0">
                <input
                  type="file"
                  ref="nicBackUpload"
                  accept="image/*"
                  style="display: none"
                  @change="(event) => handelFileUpload(event, 'BACK')"
                />
                <v-btn
                  v-if="nicFrontUrl == ''"
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                  "
                  @click="$refs.nicBackUpload.click()"
                >
                  <div style="text-align: center">
                    <v-icon> mdi-upload </v-icon>
                    Back
                  </div>
                </v-btn>
                <v-img v-else :src="nicBackUrl" height="200" width="200">
                </v-img>
              </v-col>
            </div>
          </v-row>
          <v-row class="rowContainerWrapper px-3">
            <v-icon color="primary" class="mr-2" style="cursor: pointer"
              >mdi-plus</v-icon
            >
            <div style="color: #1867c0; cursor: pointer">
              Add multiple owners
            </div>
          </v-row>
        </div>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center pt-2"
          style="flex: 0"
        >
          <v-btn
            @click="actionButtonClicked"
            color="white"
            class="active-button pl-8 pr-8 ma-2"
            >{{
              $route.params.id != "x" ? "Update Seller" : "Create Seller"
            }}</v-btn
          >
        </v-row>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "../../commons/EventBus";
import { mapActions } from "vuex";

export default {
  data() {
    return {
      sellerName: "",
      dateOfAdvertisement: null,
      primaryContact: "",
      contactNumbers: [null],
      whatsAppNumber: "",
      email: "",
      ownersAddress: "",
      ownersOverseasNumber: "",
      secondEmail: "",
      sourceType: "",

      note: "",
      remark: "",
      directContact: true,
      documents: [],
      nicFrontUrl: "",
      nicBackUrl: "",
    };
  },
  created() {
    if (this.$route.params.id != "x") {
      this.getSeller(this.$route.params.id);
    }
  },
  methods: {
    ...mapActions(["setProcessing"]),
    clearContactNumbers(index) {
      this.contactNumbers.splice(index, 1);
    },
    addOtherContacts() {
      this.contactNumbers.push(null);
    },
    getSeller(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getSeller(
        options,
        (res) => {
          console.log(res.data);
          this.sellerName = res.data.fullName;
          this.primaryContact = res.data.primaryContactNumber;
          this.whatsAppNumber = res.data.whatsAppNumber;
          this.contactNumbers = res.data.otherContactNumbers;
          this.email = res.data.email;
          this.ownersAddress = res.data.address;
          this.sourceType = res.data.sourceType;
          this.dateOfAdvertisement = new Date(res.data.dateOfAdvertisement);
          this.ownersOverseasNumber = res.data.overseasNumber;
          this.secondEmail = res.data.secondEmail;
          this.directContact = res.data.directContact;
          this.note = res.data.note;
          this.remark = res.data.remark;
          // documents: [
          //   {
          //     documentId: "31a4f76f-3b66-4a55-baf2-4329fbaf22d0",
          //   },
          // ],
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    updateSeller() {
      this.setProcessing(true);
      const dateEpoch = new Date(this.dateOfAdvertisement).getTime();
      const contactNumbers = this.contactNumbers.filter((x) => x != null);
      const options = {
        data: {
          sellerId: this.$route.params.id,
          fullName: this.sellerName,
          primaryContactNumber: this.primaryContact,
          whatsAppNumber: this.whatsAppNumber,
          otherContactNumbers: contactNumbers ?? [],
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
              documentId: "31a4f76f-3b66-4a55-baf2-4329fbaf22d0",
            },
          ],
        },
      };

      Service.updateSeller(
        options,
        (res) => {
          console.log(res.data);
          this.Alert.success("Seller updated!", true);
          this.setProcessing(false);
          this.$router.push("/sellers/" + this.$route.params.id);
          this.resetData();
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    createSeller() {
      const dateEpoch = new Date(this.dateOfAdvertisement).getTime();
      const contactNumbers = this.contactNumbers.filter((x) => x != null);

      const options = {
        data: {
          fullName: this.sellerName,
          primaryContactNumber: this.primaryContact,
          whatsAppNumber: this.whatsAppNumber,
          otherContactNumbers: contactNumbers ?? [],
          email: this.email,
          address: this.ownersAddress,
          sourceType: this.sourceType,
          dateOfAdvertisement: dateEpoch,
          overseasNumber: this.ownersOverseasNumber,
          secondEmail: this.secondEmail,
          directContact: true,
          note: this.note,
          remark: this.remark,
          // documents: [
          //   {
          //     documentId: "31a4f76f-3b66-4a55-baf2-4329fbaf22d0",
          //   },
          // ],
        },
      };

      Service.createSeller(
        options,
        (response) => {
          this.resetData();

          this.$router.push("/sellers");
          console.log(response);
        },
        (error) => {
          console.log("error", error);
          EventBus.emit("showToast", {
            type: "error",
            message: error.response.data.fault.description,
            toastId: "00002",
          });
        }
      );
    },
    actionButtonClicked() {
      if (this.$route.params.id != "x") {
        this.updateSeller();
      } else {
        this.createSeller();
      }
    },

    resetData() {
      this.sellerName = "";
      this.dateOfAdvertisement = "";
      this.contactNumbers = [];
      this.whatsAppNumber = "";
      this.email = "";
      this.ownersAddress = "";
      this.ownersOverseasNumber = "";
      this.secondEmail = "";
      this.sourceType = "";
    },
    goToSellersPage() {
      if (this.$route.params.id != "x") {
        this.$router.push("/sellers/" + this.$route.params.id);
      } else {
        this.$router.push("/sellers");
      }
    },
    handelFileUpload(e, side) {
      var files = e.target.files || e.dataTransfer.files;

      if (!files.length) return;

      if (side == "FRONT") {
        this.documents.push(files);
        const src = URL.createObjectURL(files);
        this.nicFrontUrl = src;
      }
      if (side == "BACK") {
        this.documents.push(files);
        const src = URL.createObjectURL(files);
        this.nicBackUrl = src;
      }
    },
  },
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