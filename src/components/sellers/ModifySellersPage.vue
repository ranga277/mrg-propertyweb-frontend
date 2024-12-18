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
                <!-- <v-btn
                  class="mr-2 main-border-color-class"
                  icon
                  style="border-radius: 15px; background-color: transparent"
                  
                >
                  
                </v-btn> -->
                <v-icon
                  class="mr-3 pa-4 main-txt-color-class main-border-color-class"
                  @click="goToSellersPage"
                  size="30"
                  style="border-radius: 8px"
                >
                  mdi-chevron-left
                </v-icon>
                <div
                  style="font-size: 23px; font-weight: bold"
                  class="main-txt-color-class"
                >
                  {{
                    $route.params.id != "x" ? "Update Seller" : "Add New Seller"
                  }}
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
            style="font-weight: bold; font-size: 16px"
          >
            <v-col class="px-3 py-0">
              <v-row
                class="rowContainerWrapper main-v-card-border-color-class"
                style="border-radius: 10px; background-color: white;"
              >
                <v-col cols="12" class="pb-0">
                  <div class="pb-2" style="display: flex; gap: 5px">
                    Name
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    placeholder="First Name Last Name"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    v-model="sellerName"
                    hide-details
                  ></v-text-field>
                </v-col>
                <v-col cols="6" class="pb-0">
                  <div class="pb-2" style="display: flex; gap: 5px">
                    Primary Contact Number
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    placeholder="Primary Contact"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    v-model="primaryContact"
                    hide-details
                  ></v-text-field>
                </v-col>
                <v-col cols="6" class="pb-0">
                  <div class="pb-2" style="display: flex; gap: 5px">
                    Whatsapp Number
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    v-model="whatsAppNumber"
                    placeholder="Whatsapp Number"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </v-col>
                <v-col cols="6" class="pb-0">
                  <div
                    class="pb-2"
                    style="
                      display: flex;
                      justify-content: space-between;
                      align-items: center;
                    "
                  >
                    <div>Other Numbers</div>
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
                      :append-inner-icon="
                        contactNumbers.length > 1 ? 'mdi-close' : ''
                      "
                      @click:append-inner="clearContactNumbers(index)"
                    ></v-text-field>
                  </div>
                </v-col>
                <v-col cols="6" class="pb-0">
                  <div class="pb-2" style="display: flex; gap: 5px">
                    Email
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    v-model="email"
                    placeholder="Email"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </v-col>
                <v-col cols="6" class="pb-0">
                  <div class="pb-2">Seller's Overseas Number</div>
                  <v-text-field
                    v-model="ownersOverseasNumber"
                    placeholder="Overseas Number"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </v-col>
                <v-col cols="6" class="pb-0">
                  <div class="pb-2">Second Email</div>
                  <v-text-field
                    v-model="secondEmail"
                    placeholder="Second Email"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </v-col>
                <v-col cols="12" class="pb-0">
                  <div class="pb-2" style="display: flex; gap: 5px">
                    Address
                    <div style="color: red">*</div>
                  </div>
                  <v-textarea
                    v-model="ownersAddress"
                    placeholder="Address"
                    density="compact"
                    rows="2"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-textarea>
                </v-col>
                <v-col cols="4" class="pb-0">
                  <div class="pb-2" style="display: flex; gap: 5px">
                    City
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    v-model="city"
                    placeholder="City"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </v-col>
                <v-col cols="4" class="pb-0">
                  <div class="pb-2" style="display: flex; gap: 5px">
                    Country
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    v-model="country"
                    placeholder="Country"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </v-col>
                <v-col cols="4" class="pb-0">
                  <div class="pb-2" style="display: flex; gap: 5px">
                    NIC / Passport Number
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    v-model="idNumber"
                    placeholder="NIC / Passport Number"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </v-col>
                <v-col cols="7" class="pb-0">
                  <div
                    style="
                      display: flex;
                      justify-content: space-between;
                      flex-wrap: wrap;
                      gap: 3%;
                    "
                  >
                    <div class="pb-2" style="display: flex; gap: 5px">
                      Method of Contact
                      <div style="color: red">*</div>
                    </div>
                    <div>
                      <!-- <span class="d-flex align-center"
                        ><v-checkbox
                          v-model="directContact"
                          hide-details
                          density="compact"
                        ></v-checkbox>
                        Direct Contact</span
                      > -->
                      <v-radio-group
                        v-model="directContact"
                        inline
                        hide-details
                        density="compact"
                        :color="primaryColor"
                        @update:modelValue="methodOfContactChanged"
                      >
                        <v-radio
                          label="Direct Contact"
                          :value="true"
                          class="mr-3"
                        ></v-radio>
                        <v-radio
                          label="Through an Advertisement"
                          :value="false"
                        ></v-radio>
                      </v-radio-group>
                    </div>
                  </div>
                </v-col>
                <v-col cols="7" v-if="directContact" class="pb-3">
                  <div class="pb-2" style="display: flex; gap: 5px">
                    Remark
                    <div style="color: red">*</div>
                  </div>
                  <v-textarea
                    placeholder="Remark"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    v-model="remark"
                    hide-details
                    rows="2"
                  ></v-textarea>
                </v-col>

                <v-col cols="6" v-if="!directContact" class="pb-0">
                  <div class="pb-2" style="display: flex; gap: 5px">
                    Date of Advertsement
                    <div style="color: red">*</div>
                  </div>
                  <v-date-input
                    placeholder="Date of Advertsement"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    :color="primaryColor"
                    v-model="dateOfAdvertisement"
                    prepend-icon=""
                    :hide-actions="true"
                    append-inner-icon="$calendar"
                    hide-details
                  ></v-date-input>
                </v-col>
                <v-col cols="6" v-if="!directContact" class="pb-0">
                  <div class="pb-2" style="display: flex; gap: 5px">
                    Type
                    <div style="color: red">*</div>
                  </div>
                  <v-select
                    v-model="sourceType"
                    :items="['source']"
                    placeholder="Select the source of advertisement"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-select>
                </v-col>
                <v-col cols="7" v-if="!directContact" class="pb-3">
                  <div class="pb-2" style="display: flex; gap: 5px">
                    Note
                    <!-- <div style="color: red">*</div> -->
                  </div>
                  <v-textarea
                    placeholder="Note"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    v-model="note"
                    hide-details
                    rows="2"
                  ></v-textarea>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper px-3 pt-3 pb-1">
            <v-col
              cols="12"
              class="main-v-card-border-color-class"
              style="border-radius: 10px; background-color: white;"
            >
              <div
                style="font-size: 18px; font-weight: bold"
                class="secondary-txt-color mb-2"
              >
                Related Documents
              </div>
              <div
                class="pb-2"
                style="
                  display: flex;
                  gap: 5px;
                  font-weight: bold;
                  font-size: 16px;
                "
              >
                NIC
                <div style="color: red">*</div>
              </div>
              <div
                style="
                  display: flex;
                  flex-wrap: wrap;
                  align-items: center;
                  gap: 5%;
                "
              >
                <div
                  style="
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                  "
                >
                  <input
                    type="file"
                    ref="nicFrontUpload"
                    accept="image/*"
                    style="display: none"
                    @change="
                      (event) =>
                        handleFileUpload(
                          event,
                          'FRONT',
                          Object.keys(nicFrontObj).length > 0
                            ? 'REPLACE'
                            : 'UPLOAD'
                        )
                    "
                  />
                  <v-img
                    class="main-v-card-border-color-class"
                    style="border-radius: 10px; position: relative"
                    :src="
                      nicFrontObj.documentUrl ? nicFrontObj.documentUrl : ''
                    "
                    lazy-src="@/assets/placeholder.png"
                    height="200"
                    width="200"
                    background-color="white"
                  >
                    <div
                      v-if="Object.keys(nicFrontObj).length > 0"
                      class="pa-1"
                      style="
                        background-color: #b12721de;
                        position: absolute;
                        top: 3%;
                        right: 3%;
                        border-radius: 50%;
                      "
                    >
                      <v-icon size="30" @click="removeFront" :color="'white'"
                        >mdi-close</v-icon
                      >
                    </div>
                  </v-img>
                  <v-btn
                    class="mt-3"
                    style="
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      cursor: pointer;
                    "
                    variant="outlined"
                    :color="btnColor"
                    @click="$refs.nicFrontUpload.click()"
                  >
                    <div style="text-align: center">
                      <v-icon> mdi-upload </v-icon>
                      {{
                        Object.keys(nicFrontObj).length > 0
                          ? "Replace Front"
                          : "Upload Front"
                      }}
                    </div>
                  </v-btn>
                </div>
                <div
                  style="
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                  "
                >
                  <input
                    type="file"
                    ref="nicBackUpload"
                    accept="image/*"
                    style="display: none"
                    @change="
                      (event) =>
                        handleFileUpload(
                          event,
                          'BACK',
                          Object.keys(nicBackObj).length > 0
                            ? 'REPLACE'
                            : 'UPLOAD'
                        )
                    "
                  />
                  <v-img
                    class="main-v-card-border-color-class"
                    style="border-radius: 10px; position: relative"
                    :src="nicBackObj.documentUrl ? nicBackObj.documentUrl : ''"
                    lazy-src="@/assets/placeholder.png"
                    height="200"
                    width="200"
                    background-color="white"
                  >
                    <div
                      v-if="Object.keys(nicBackObj).length > 0"
                      class="pa-1"
                      style="
                        background-color: #b12721de;
                        position: absolute;
                        top: 3%;
                        right: 3%;
                        border-radius: 50%;
                      "
                    >
                      <v-icon @click="removeBack" size="30" :color="'white'"
                        >mdi-close</v-icon
                      >
                    </div>
                  </v-img>
                  <v-btn
                    class="mt-3"
                    style="
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      cursor: pointer;
                    "
                    :color="btnColor"
                    variant="outlined"
                    @click="$refs.nicBackUpload.click()"
                  >
                    <div style="text-align: center">
                      <v-icon> mdi-upload </v-icon>
                      {{
                        Object.keys(nicBackObj).length > 0
                          ? "Replace Back"
                          : "Upload Back"
                      }}
                    </div>
                  </v-btn>
                </div>
              </div>
            </v-col>
          </v-row>
        </div>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center py-3 list-wrapper-background-color"
          style="flex: 0"
        >
          <v-btn
            @click="actionButtonClicked"
            :color="primaryColor"
            variant="outlined"
            style="font-weight: bold"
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
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import { mapActions } from "vuex";
import CommonFunctions from "@/commons/CommonFunctions";

export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      sellerName: "",
      dateOfAdvertisement: null,
      primaryContact: "",
      contactNumbers: [null],
      whatsAppNumber: "",
      email: "",
      ownersAddress: "",
      ownersOverseasNumber: "",
      secondEmail: "",
      sourceType: null,
      note: "",
      remark: "",
      directContact: true,
      documents: [],
      nicFrontObj: {},
      nicBackObj: {},
      city: "",
      country: "",
      idNumber: "",
    };
  },
  created() {
    if (this.$route.params.id != "x") {
      this.getSeller(this.$route.params.id);
    }
  },
  methods: {
    ...mapActions(["setProcessing"]),
    methodOfContactChanged() {
      if (this.directContact) {
        this.note = "";
        this.sourceType = null;
        this.dateOfAdvertisement = null;
      } else {
        this.remark = "";
      }
    },
    clearContactNumbers(index) {
      this.contactNumbers.splice(index, 1);
    },
    isOtherContactsValuesEmpty() {
      var returnVal = false;
      for (let index = 0; index < this.contactNumbers.length; index++) {
        const element = this.contactNumbers[index];
        if (element) returnVal = false;
        else {
          returnVal = true;
          break;
        }
      }
      return returnVal;
    },
    addOtherContacts() {
      if (this.isOtherContactsValuesEmpty() == false) {
        this.contactNumbers.push(null);
      } else {
        this.Alert.info(
          "Fill Existing other contacts text box to add new",
          false
        );
      }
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
          this.sellerName = res.data.fullName;
          this.primaryContact = res.data.primaryContactNumber;
          this.whatsAppNumber = res.data.whatsAppNumber;
          this.contactNumbers = res.data.otherContactNumbers;
          this.email = res.data.email;
          this.ownersAddress = res.data.address;
          this.sourceType =
            res.data.sourceType == "null" ? null : res.data.sourceType;
          this.dateOfAdvertisement =
            res.data.dateOfAdvertisement != 0
              ? new Date(res.data.dateOfAdvertisement)
              : null;
          this.ownersOverseasNumber = res.data.overseasNumber;
          this.secondEmail = res.data.secondEmail;
          this.directContact = res.data.directContact;
          this.note = res.data.note;
          this.remark = res.data.remark;
          this.city = res.data.city;
          this.country = res.data.country;
          this.idNumber = res.data.idNumber;
          if (res.data.documents.length > 0) {
            res.data.documents.forEach((element) => {
              const options = {
                isThumb: true,
                id: element.documentId,
              };
              element.documentUrl =
                Service.getMedia(options) + "&random=" + Math.random();
              if (element.name == "Seller NIC Front") {
                this.nicFrontObj = element;
              } else if (element.name == "Seller NIC Back") {
                this.nicBackObj = element;
              }
            });
          }
          this.documents = res.data.documents;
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
          directContact: this.directContact,
          note: this.note,
          remark: this.remark,
          city: this.city,
          country: this.country,
          idNumber: this.idNumber,
          documents: this.documents,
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
      this.setProcessing(true);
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
          directContact: this.directContact,
          note: this.note,
          city: this.city,
          country: this.country,
          idNumber: this.idNumber,
          remark: this.remark,
          documents: this.documents,
        },
      };

      Service.createSeller(
        options,
        (response) => {
          this.$router.push("/sellers/" + response.data.sellerId);
          this.resetData();
          this.setProcessing(false);
        },
        (error) => {
          console.log("error", error);
          EventBus.emit("showToast", {
            type: "error",
            message: error.response.data.fault.description,
            toastId: "00002",
          });
          this.setProcessing(false);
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
      this.dateOfAdvertisement = null;
      this.contactNumbers = [null];
      this.whatsAppNumber = "";
      this.email = "";
      this.ownersAddress = "";
      this.ownersOverseasNumber = "";
      this.secondEmail = "";
      this.sourceType = "";
      this.city = "";
      this.country = "";
      this.idNumber = "";
      this.documents = [];
      this.primaryContact = "";
      this.directContact = true;
      this.note = "";
      this.remark = "";
      this.nicFrontObj = {};
      this.nicBackObj = {};
    },
    goToSellersPage() {
      if (this.$route.params.id != "x") {
        this.$router.push("/sellers/" + this.$route.params.id);
      } else {
        this.$router.push("/sellers");
      }
    },
    handleFileUpload(e, side, type) {
      var files = e.target.files || e.dataTransfer.files;

      if (!files.length) return;
      const element = files[0];
      const reader = new FileReader();
      reader.onload = () => {
        if (CommonFunctions.isAllowedMediaType(element, "IMAGE_DOCUMENT")) {
          if (type == "UPLOAD") this.uploadImage(element, side);
          else if (type == "REPLACE") this.replaceImage(element, side);
        } else {
          this.Alert.error(
            "Only support for ( image/png, image/jpg, image/jpeg )",
            true
          );
        }
      };
      reader.readAsDataURL(element);
      if (side == "FRONT") this.$refs.nicFrontUpload.value = null;
      else if (side == "BACK") this.$refs.nicBackUpload.value = null;
    },
    getMediaType(file) {
      return CommonFunctions.getMediaType(file);
    },
    uploadImage(image, side) {
      this.setProcessing(true);
      let formData = new FormData();
      formData.append(
        "name",
        side == "FRONT" ? "Seller NIC Front" : "Seller NIC Back"
      );
      formData.append(
        "description",
        side == "FRONT" ? "Seller NIC Front" : "Seller NIC Back"
      );
      if (image) {
        formData.append("file", image);
        formData.append("mediaType", this.getMediaType(image));
      }
      formData.append("type", "NIC");
      const options = {
        data: formData,
      };
      Service.createDocument(
        options,
        (response) => {
          if (response.status === 200) {
            var obj = response.data;
            const options = {
              isThumb: true,
              id: response.data.documentId,
            };
            obj.documentUrl =
              Service.getMedia(options) + "&random=" + Math.random();
            if (side == "FRONT") this.nicFrontObj = obj;
            else this.nicBackObj = obj;
            this.documents.push(obj);
            this.setProcessing(false);
            obj = {};
          }
        },
        (error) => {
          this.setProcessing(false);
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    replaceImage(image, side) {
      this.setProcessing(true);
      let formData = new FormData();
      formData.append(
        "name",
        side == "FRONT" ? "Seller NIC Front" : "Seller NIC Back"
      );
      formData.append(
        "description",
        side == "FRONT" ? "Seller NIC Front" : "Seller NIC Back"
      );
      if (image) {
        formData.append("file", image);
        formData.append("mediaType", this.getMediaType(image));
      }
      formData.append("type", "NIC");
      const options = {
        data: formData,
        id:
          side == "FRONT"
            ? this.nicFrontObj.documentId
            : this.nicBackObj.documentId,
      };
      Service.uploadForExistDocument(
        options,
        (response) => {
          if (response.status === 200) {
            var obj = response.data;
            const options = {
              isThumb: true,
              id: response.data.documentId,
            };
            obj.documentUrl =
              Service.getMedia(options) + "&random=" + Math.random();
            if (side == "FRONT") this.nicFrontObj = obj;
            else this.nicBackObj = obj;
            var index = this.documents.findIndex(
              (x) => x.documentId == options.id
            );
            if (index != -1) {
              this.documents[index].documentUrl = obj.documentUrl;
            }
            this.setProcessing(false);
            obj = {};
          }
        },
        (error) => {
          this.setProcessing(false);
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    removeBack() {
      this.nicBackObj = {};
      this.$refs.nicBackUpload.value = null;
    },
    removeFront() {
      this.nicFrontObj = {};
      this.$refs.nicFrontUpload.value = null;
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