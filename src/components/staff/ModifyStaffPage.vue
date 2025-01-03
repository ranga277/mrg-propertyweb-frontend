<template>
  <div class="content-wrap">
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
            <v-icon
              class="mr-3 pa-4 main-txt-color-class main-border-color-class"
              @click="goToStaffPage"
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
                $route.params.id != "x"
                  ? "Update Staff Member"
                  : "Add New Staff Member"
              }}
            </div>
          </div>
        </div>
      </v-col>
    </v-row>
    <v-row class="mb-5 rowContainerWrapper" style="flex: 0">
      <v-spacer></v-spacer>
      <v-tabs
        v-model="tabValue"
        :items="tabs"
        :color="primaryColor"
        style="background-color: white; border-radius: 10px"
      >
        <template v-slot:tab="{ item }">
          <v-tab
            :value="item.value"
            @click="tabValueChanged(item.value)"
            :disabled="item.disabled"
          >
            <div class="d-flex flex-column" style="font-weight: bold">
              <span>{{ item.name }}</span>
            </div>
          </v-tab>
        </template>
      </v-tabs>
      <v-spacer></v-spacer>
    </v-row>
    <div style="height: 100px; overflow-y: auto; flex: 1 0 auto" class="my-2">
      <v-row
        class="rowContainerWrapper secondary-txt-color"
        style="font-weight: bold; font-size: 16px"
      >
        <v-col class="px-3 py-0">
          <v-form ref="formStaff">
            <v-row
              class="rowContainerWrapper main-v-card-border-color-class"
              style="border-radius: 10px; background-color: white"
            >
              <v-col cols="12" class="pb-0">
                <div class="pb-2" style="display: flex; gap: 5px">
                  Name
                  <div style="color: red">*</div>
                </div>
                <v-text-field
                  class="custom-error-field"
                  v-model="fullName"
                  type="text"
                  variant="outlined"
                  density="compact"
                  persistent-counter
                  placeholder="First Name Last Name"
                  bg-color="white"
                  hide-details
                  :rules="requiredRule"
                  required
                ></v-text-field>
              </v-col>
              <v-col cols="6" class="pb-0">
                <div class="pb-2" style="display: flex; gap: 5px">
                  Mobile Number
                  <div style="color: red">*</div>
                </div>
                <v-text-field
                  class="custom-error-field"
                  v-model="mobileNumber"
                  type="number"
                  variant="outlined"
                  density="compact"
                  persistent-counter
                  placeholder="Mobile Number"
                  bg-color="white"
                  hide-details
                  :rules="requiredRule"
                  required
                ></v-text-field>
              </v-col>
              <v-col cols="6" class="pb-0">
                <div class="pb-2" style="display: flex; gap: 5px">
                  NIC / Passport Number / Business Registration Number
                  <!-- <div style="color: red">*</div> -->
                </div>
                <div style="display: flex; align-items: center; gap: 5px">
                  <v-radio-group
                    inline
                    hide-details
                    v-model="idType"
                    style="width: min-content"
                    @update:modelValue="idTypeChanged"
                  >
                    <div
                      style="
                        display: flex;
                        gap: 5px;
                        flex-wrap: wrap;
                        align-items: center;
                      "
                      v-for="(item, idx) in idTypes"
                      :key="idx"
                    >
                      <v-radio
                        :color="primaryColor"
                        :value="item"
                        hide-details
                        density="compact"
                      ></v-radio>
                      <div style="font-weight: bold" class="mr-2">
                        {{ item }}
                      </div>
                    </div>
                  </v-radio-group>
                  <v-text-field
                    style="flex: 1 0 auto"
                    v-model="idNumber"
                    :placeholder="'Enter ' + idType"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </div>
              </v-col>
              <v-col cols="6" class="pb-0">
                <div class="pb-2" style="display: flex; gap: 5px">
                  Whatsapp Number
                  <div style="color: red">*</div>
                </div>
                <v-text-field
                  class="custom-error-field"
                  v-model="whatsAppNumber"
                  placeholder="Whatsapp Number"
                  density="compact"
                  variant="outlined"
                  bg-color="white"
                  hide-details
                  :rules="requiredRule"
                  required
                ></v-text-field>
              </v-col>
              <v-col cols="6" class="pb-0">
                <div class="pb-2" style="display: flex; gap: 5px">
                  Email
                  <div style="color: red">*</div>
                </div>
                <v-text-field
                  class="custom-error-field"
                  v-model="email"
                  placeholder="Email"
                  density="compact"
                  variant="outlined"
                  bg-color="white"
                  hide-details
                  type="email"
                  :rules="requiredRule"
                  required
                ></v-text-field>
              </v-col>
              <v-col cols="12" class="pb-0">
                <div class="pb-2" style="display: flex; gap: 5px">
                  Address
                  <!-- <div style="color: red">*</div> -->
                </div>
                <v-textarea
                  v-model="address"
                  placeholder="Address"
                  rows="2"
                  density="compact"
                  variant="outlined"
                  bg-color="white"
                  hide-details
                ></v-textarea>
              </v-col>
              <!-- <v-col cols="4" class="pb-3">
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
            <v-col cols="4" class="pb-3">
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
            </v-col> -->
              <v-col cols="6" class="pb-0">
                <div class="pb-2" style="display: flex; gap: 5px">
                  Sales Division
                  <div style="color: red">*</div>
                </div>
                <v-radio-group
                  class="custom-error-field"
                  inline
                  hide-details
                  v-model="transactionType"
                  :rules="requiredRule"
                  required
                >
                  <div
                    style="
                      display: flex;
                      gap: 5px;
                      flex-wrap: wrap;
                      align-items: center;
                    "
                    v-for="(item, idx) in transactionTypes"
                    :key="idx"
                  >
                    <v-radio
                      :color="primaryColor"
                      :value="item.value"
                      hide-details
                    ></v-radio>
                    {{ item.name }}
                  </div>
                </v-radio-group>
              </v-col>
              <v-col cols="6" class="pb-0">
                <div class="pb-2" style="display: flex; gap: 5px">
                  Property Category
                  <div style="color: red">*</div>
                </div>
                <v-radio-group
                  class="custom-error-field"
                  inline
                  hide-details
                  v-model="propertyClass"
                  :rules="requiredRule"
                  required
                  @update:modelValue="changeCategoryList"
                >
                  <div
                    style="
                      display: flex;
                      gap: 5px;
                      flex-wrap: wrap;
                      align-items: center;
                    "
                    v-for="(item, idx) in propertyClasses"
                    :key="idx"
                  >
                    <v-radio
                      :color="primaryColor"
                      :value="item.value"
                      hide-details
                    ></v-radio>
                    {{ item.name }}
                  </div>
                </v-radio-group>
              </v-col>

              <v-col cols="6" class="pb-0">
                <div class="pb-2" style="display: flex; gap: 5px">
                  Sub Categories
                  <div style="color: red">*</div>
                </div>
                <div
                  style="
                    display: flex;
                    gap: 5px;
                    flex-wrap: wrap;
                    font-size: 15px;
                  "
                >
                  <div
                    v-for="(item, idx) in categoryList"
                    :key="idx"
                    style="
                      display: flex;
                      gap: 10px;
                      align-items: center;
                      width: fit-content;
                    "
                  >
                    <v-checkbox
                      :color="primaryColor"
                      v-model="categories"
                      :value="item.value"
                      hide-details
                      density="compact"
                    ></v-checkbox>
                    <div style="width: 100%">
                      {{ item.name }}
                    </div>
                  </div>
                </div>
              </v-col>
              <v-col cols="12" class="pb-3 pt-5">
                <div
                  style="
                    font-size: 16px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                    gap: 5px;
                  "
                >
                  Allocated Areas
                  <div style="color: red">*</div>
                </div>
                <v-card
                  class="pa-3 mb-3"
                  variant="outlined"
                  color="#cbcbcb"
                  rounded="lg"
                  v-if="allocatedAreasArray.length > 0"
                >
                  <v-data-table
                    density="compact"
                    :headers="headers"
                    :items="allocatedAreasArray"
                    :fixed-header="true"
                    class="custom-table"
                    hide-default-footer
                  >
                    <template v-slot:[`item.cities`]="props">
                      {{ props.item.cities.join(",") }}
                    </template>
                    <template v-slot:[`item.action`]="props">
                      <div
                        v-if="props"
                        style="
                          display: flex;
                          align-items: center;
                          gap: 5%;
                          flex-wrap: wrap;
                        "
                      >
                        <v-btn
                          @click.stop="
                            openAddLocationsDialog('VIEW', props.item)
                          "
                          density="compact"
                          variant="outlined"
                          :color="btnColor"
                          >View</v-btn
                        >
                        <v-btn
                          @click.stop="removeSelectedArea(props.item)"
                          density="compact"
                          variant="outlined"
                          :color="btnColor"
                          >Remove</v-btn
                        >
                      </div>
                    </template>
                  </v-data-table>
                </v-card>

                <div style="display: flex; gap: 1%; align-items: center">
                  <div v-if="allocatedAreasArray.length > 0">Add More</div>
                  <v-btn
                    variant="outlined"
                    style="font-weight: bold"
                    class="main-btn-color-class px-5"
                    @click="openAddLocationsDialog('ADD')"
                    ><v-icon class="mr-3">mdi-plus-box</v-icon>
                    Locations
                  </v-btn>
                </div>
              </v-col>
            </v-row>
          </v-form>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper px-3 pt-3 pb-1">
        <v-col
          cols="12"
          class="main-v-card-border-color-class"
          style="border-radius: 10px; background-color: white"
        >
          <div
            style="font-size: 18px; font-weight: bold"
            class="secondary-txt-color mb-2"
          >
            Related Documents
          </div>
          <div
            class="pb-2"
            style="display: flex; gap: 5px; font-weight: bold; font-size: 16px"
          >
            {{ idType }}
            <!-- <div style="color: red">*</div> -->
          </div>
          <div
            style="display: flex; flex-wrap: wrap; align-items: center; gap: 5%"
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
                      Object.keys(frontObj).length > 0 ? 'REPLACE' : 'UPLOAD'
                    )
                "
              />
              <v-img
                class="main-v-card-border-color-class"
                style="border-radius: 10px; position: relative"
                :src="frontObj.documentUrl ? frontObj.documentUrl : ''"
                lazy-src="@/assets/placeholder.png"
                height="200"
                width="200"
                background-color="white"
              >
                <div
                  v-if="Object.keys(frontObj).length > 0"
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
                    Object.keys(frontObj).length > 0
                      ? idType == "NIC"
                        ? "Replace Front"
                        : "Replace"
                      : idType == "NIC"
                      ? "Upload Front"
                      : "Upload"
                  }}
                </div>
              </v-btn>
            </div>
            <div
              v-if="idType == 'NIC'"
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
                      Object.keys(backObj).length > 0 ? 'REPLACE' : 'UPLOAD'
                    )
                "
              />
              <v-img
                class="main-v-card-border-color-class"
                style="border-radius: 10px; position: relative"
                :src="backObj.documentUrl ? backObj.documentUrl : ''"
                lazy-src="@/assets/placeholder.png"
                height="200"
                width="200"
                background-color="white"
              >
                <div
                  v-if="Object.keys(backObj).length > 0"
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
                    Object.keys(backObj).length > 0
                      ? idType == "NIC"
                        ? "Replace Back"
                        : "Replace"
                      : idType == "NIC"
                      ? "Upload Back"
                      : "Upload"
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
          $route.params.id != "x"
            ? "Update Staff Member"
            : "Create Staff Member"
        }}</v-btn
      >
    </v-row>
    <!-- <SetAcceptableLocation
      :title="'Set Allocated Areas'"
      :locationSelectTopic="'Select Locations'"
      :isRadiusInputAvailable="true"
      :showLoactionsDialog="showLoactionsDialog"
      :locationPinsLimit="1"
      :allocatedAreas="allocatedAreasArray"
      @close-dialog-set-location="closeAddLocationsDialog"
      @set-locations-emitted="setLocationsTriggered"
    /> -->
    <SetAcceptableLocation
      :title="'Set Allocated Areas'"
      :locationSelectTopic="'Select Locations'"
      :isRadiusInputAvailable="true"
      :showLoactionsDialog="showLoactionsDialog"
      :locationPinsLimit="1"
      :selectedLocationObj="selectedLocationObj"
      @close-dialog-set-location="closeAddLocationsDialog"
      @set-locations-emitted="setLocationsTriggered"
    />
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "../../commons/EventBus";
import { mapActions } from "vuex";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import SetAcceptableLocation from "@/components/SetAcceptableLocation.vue";
import { PropertyTypeEnums, StaffTypesEnums } from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";
import SubCategoriesJson from "@/components/defaultJsons/subCategoriesJson.json";

export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      showLoactionsDialog: false,
      fullName: "",
      mobileNumber: "",
      email: "",
      whatsAppNumber: "",
      address: "",
      idNumber: "",
      allocatedAreasArray: [],
      documents: [],
      frontObj: {},
      backObj: {},
      transactionType: "RENT",
      propertyClass: PropertyTypeEnums.APARTMENT,
      categories: [],
      categoryList: [],
      transactionTypes: [
        {
          name: "Rent",
          value: "RENT",
        },
        {
          name: "Sell",
          value: "SELL",
        },
      ],
      propertyClasses: [
        {
          name: "Land",
          value: PropertyTypeEnums.LAND,
        },
        {
          name: "Commercial Property",
          value: PropertyTypeEnums.COMMERCIAL_PROPERTY,
        },
        {
          name: "House",
          value: PropertyTypeEnums.HOUSE,
        },
        {
          name: "Apartment",
          value: PropertyTypeEnums.APARTMENT,
        },
      ],
      tabValue: StaffTypesEnums.BDE,
      tabs: [
        { name: "BDE", value: StaffTypesEnums.BDE, disabled: false },
        {
          name: "Trans Coordinator",
          value: StaffTypesEnums.TRANS_COORDINATOR,
          disabled: true,
        },
      ],
      selectedLocationObj: {},
      headers: [
        { title: "Cities", key: "cities" },
        { title: "Latitude", key: "latitude" },
        { title: "Longitude", key: "longitude" },
        { title: "Radius", key: "radius" },
        { title: "Action", key: "action" },
      ],
      idType: "NIC",
      idTypes: ["NIC", "Passport Number", "BR"],
      requiredRule: [(v) => !!v || "*Required"],
    };
  },
  components: {
    SetAcceptableLocation,
  },
  created() {
    if (this.$route.params.id != "x") {
      this.getStaff(this.$route.params.id);
    }
    this.categoryList = JSON.parse(JSON.stringify(SubCategoriesJson))[
      this.propertyClass
    ];
  },
  methods: {
    ...mapActions(["setProcessing"]),
    idTypeChanged() {
      this.idNumber = "";
      this.documents = [];
      this.frontObj = {};
      this.backObj = {};
    },
    tabValueChanged(value) {
      this.tabValue = value;
    },
    getStaff(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getStaff(
        options,
        (res) => {
          this.fullName = res.data.fullName;
          this.whatsAppNumber = res.data.whatsAppNumber;
          this.email = res.data.email;
          this.address = res.data.address;
          this.mobileNumber = res.data.mobileNumber;
          this.propertyClass = res.data.propertyClass;
          this.transactionType = res.data.transactionType;
          this.idNumber = res.data.idNumber;
          this.idType = res.data.idType;
          this.categories = res.data.categories;
          this.categoryList = JSON.parse(JSON.stringify(SubCategoriesJson))[
            this.propertyClass
          ];
          if (res.data.documents.length > 0) {
            res.data.documents.forEach((element) => {
              const options = {
                isThumb: true,
                id: element.documentId,
              };
              element.documentUrl =
                Service.getMedia(options) + "&random=" + Math.random();
              if (element.name == "Staff NIC Front") {
                this.frontObj = element;
              } else if (element.name == "Staff NIC Back") {
                this.backObj = element;
              } else if (
                element.name == "Staff Passport Number Identification"
              ) {
                this.frontObj = element;
              } else if (element.name == "Staff BR Identification") {
                this.frontObj = element;
              }
            });
          }
          this.documents = res.data.documents;
          this.allocatedAreasArray = [];
          if (res.data.allocateAreas.length > 0) {
            res.data.allocateAreas.forEach((element, index) => {
              element.lat = element.latitude;
              element.lng = element.longitude;
              element.sortIndex = index;
              this.allocatedAreasArray.push(element);
            });
          }
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    actionButtonClicked() {
      if (this.$route.params.id != "x") {
        this.updateStaff();
      } else {
        this.createStaff();
      }
    },
    goToStaffPage() {
      if (this.$route.params.id != "x") {
        this.$router.push("/staff/" + this.$route.params.id);
      } else {
        this.$router.push("/staff");
      }
    },
    openAddLocationsDialog(mode, item) {
      if (mode == "VIEW") this.selectedLocationObj = item;
      else this.selectedLocationObj = {};
      this.showLoactionsDialog = true;
    },
    closeAddLocationsDialog() {
      this.showLoactionsDialog = false;
      this.selectedLocationObj = {};
    },
    removeSelectedArea(item) {
      console.log(item, this.allocatedAreasArray);
      var allocatedAreasArray = JSON.parse(
        JSON.stringify(this.allocatedAreasArray)
      );
      var findIndex = allocatedAreasArray.findIndex(
        (x) => x.sortIndex == item.sortIndex
      );
      if (findIndex != -1) {
        this.allocatedAreasArray.splice(findIndex, 1);
      }
    },
    setLocationsTriggered(item) {
      if (item.locations.length > 0) {
        if (Object.keys(item.selectedLocationObj).length == 0) {
          item.locations.forEach((element) => {
            element.latitude = element.lat;
            element.longitude = element.lng;
            element.sortIndex = this.allocatedAreasArray.length;
            this.allocatedAreasArray.push(element);
          });
        } else {
          item.locations.forEach((element) => {
            element.latitude = element.lat;
            element.longitude = element.lng;
            element.sortIndex = item.selectedLocationObj.sortIndex;
            var findIndex = this.allocatedAreasArray.findIndex(
              (x) => x.sortIndex == item.selectedLocationObj.sortIndex
            );
            if (findIndex != -1) {
              this.allocatedAreasArray[findIndex] = element;
            }
          });
        }
      }
    },
    createStaff() {
      if (
        this.$refs.formStaff.validate() &&
        this.fullName &&
        this.mobileNumber &&
        this.whatsAppNumber &&
        this.email &&
        this.propertyClass &&
        this.transactionType &&
        this.categories.length > 0
      ) {
        if (this.allocatedAreasArray.length > 0) {
          this.setProcessing(true);
          const options = {
            data: {
              type: this.tabValue,
              fullName: this.fullName,
              mobileNumber: this.mobileNumber,
              whatsAppNumber: this.whatsAppNumber,
              email: this.email,
              address: this.address,
              idNumber: this.idNumber,
              idType: this.idType,
              allocateAreas: this.allocatedAreasArray,
              documents: this.documents,
              propertyClass: this.propertyClass,
              transactionType: this.transactionType,
              categories: this.categories,
            },
          };

          Service.createStaff(
            options,
            (response) => {
              this.$router.push("/staff/" + response.data.staffId);
              setTimeout(() => {
                this.resetData();
              }, 1000);
              this.setProcessing(false);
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
        } else {
          this.Alert.warning("Allocated Areas required!", false);
        }
      }
    },
    updateStaff() {
      if (
        this.$refs.formStaff.validate() &&
        this.fullName &&
        this.mobileNumber &&
        this.whatsAppNumber &&
        this.email &&
        this.propertyClass &&
        this.transactionType &&
        this.categories.length > 0
      ) {
        if (this.allocatedAreasArray.length > 0) {
          this.setProcessing(true);
          const options = {
            data: {
              staffId: this.$route.params.id,
              type: this.tabValue,
              fullName: this.fullName,
              mobileNumber: this.mobileNumber,
              whatsAppNumber: this.whatsAppNumber,
              email: this.email,
              address: this.address,
              idNumber: this.idNumber,
              idType: this.idType,
              allocateAreas: this.allocatedAreasArray,
              documents: this.documents,
              propertyClass: this.propertyClass,
              transactionType: this.transactionType,
              categories: this.categories,
            },
          };

          Service.updateStaff(
            options,
            (response) => {
              this.$router.push("/staff/" + response.data.staffId);
              setTimeout(() => {
                this.resetData();
              }, 1000);
              this.setProcessing(false);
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
        } else {
          this.Alert.warning("Allocated Areas required!", false);
        }
      }
    },
    resetData() {
      this.fullName = "";
      this.whatsAppNumber = "";
      this.email = "";
      this.address = "";
      this.mobileNumber = "";
      this.transactionType = "RENT";
      this.propertyClass = PropertyTypeEnums.APARTMENT;
      this.country = "";
      this.idNumber = "";
      this.documents = [];
      this.frontObj = {};
      this.backObj = {};
      this.idType = "NIC";
      this.allocatedAreasArray = [];
      this.tabValue = StaffTypesEnums.BDE;
      this.categories = [];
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
    setNameDecription(side, idType) {
      var returnVal = "";
      switch (idType) {
        case "NIC":
          if (side == "FRONT") returnVal = "Staff NIC Front";
          else returnVal = "Staff NIC Back";
          break;
        case "Passport Number":
          if (side == "FRONT")
            returnVal = "Staff Passport Number Identification";
          break;

        case "BR":
          if (side == "FRONT") returnVal = "Staff BR Identification";
          break;

        default:
          break;
      }
      return returnVal;
    },
    uploadImage(image, side) {
      this.setProcessing(true);
      let formData = new FormData();
      formData.append("name", this.setNameDecription(side, this.idType));
      formData.append("description", this.setNameDecription(side, this.idType));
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
            if (side == "FRONT") this.frontObj = obj;
            else this.backObj = obj;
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
      formData.append("name", this.setNameDecription(side, this.idType));
      formData.append("description", this.setNameDecription(side, this.idType));
      if (image) {
        formData.append("file", image);
        formData.append("mediaType", this.getMediaType(image));
      }
      formData.append("type", "NIC");
      const options = {
        data: formData,
        id:
          side == "FRONT" ? this.frontObj.documentId : this.backObj.documentId,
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
            if (side == "FRONT") this.frontObj = obj;
            else this.backObj = obj;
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
      this.documents = this.documents.filter(
        (x) => x.documentId != this.backObj.documentId
      );
      this.backObj = {};
      this.$refs.nicBackUpload.value = null;
    },
    removeFront() {
      this.documents = this.documents.filter(
        (x) => x.documentId != this.frontObj.documentId
      );
      this.frontObj = {};
      this.$refs.nicFrontUpload.value = null;
    },
    changeCategoryList() {
      this.categoryList = JSON.parse(JSON.stringify(SubCategoriesJson))[
        this.propertyClass
      ];
      this.categories = [];
    },
  },
};
</script>

<style scoped>
.active-button {
  background-color: white !important;
  color: #0b2f74 !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}

.not-active-button {
  background-color: #b2b2b7 !important;
  color: white !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}
.warning-button {
  background-color: white !important;
  color: #aa0011 !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}
</style>

<style lang="scss" scoped>
@import "@/assets/styles/common-scss-variables.scss";

.selectedTab {
  background-color: $main-txt-color !important;
  /* border: 1px solid #0b2f74 !important; */
  border-radius: 10px !important;
  color: white;
}
</style>