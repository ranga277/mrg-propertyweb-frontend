<template>
  <div class="content-wrap" style="background-color: white">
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
              @click="goToAgentsPage"
            >
              <v-icon style="color: #001d5a; font-weight: bold">
                mdi-chevron-left
              </v-icon>
            </v-btn>
            <div
              style="font-size: 30px; font-weight: bold"
              class="main-txt-color-class"
            >
              Agents > Add New Agent
            </div>
          </div>
        </div>
      </v-col>
    </v-row>
    <v-row
      class="rowContainerWrapper content-section"
      style="display: flex; flex-direction: column; flex: 1"
    >
      <v-col
        cols="12"
        class="colContainerWrapper"
        style="flex: 1 0 auto; height: 100px; overflow-y: auto"
      >
        <!-- <v-container class="fill-height"> -->
        <v-row justify="center">
          <v-col class="colContainerWrapper">
            <v-row>
              <v-col cols="6">
                <div
                  style="
                    font-size: 20px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                  "
                >
                  Name
                  <div style="color: red">*</div>
                </div>
                <div class="mb-10">
                  <v-text-field
                    v-model="name"
                    type="text"
                    label="First Name Last Name"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder=""
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </div>
                <div
                  style="
                    font-size: 20px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                  "
                >
                  Mobile Number
                  <div style="color: red">*</div>
                </div>
                <div class="mb-10">
                  <v-text-field
                    v-model="mobileNumber"
                    type="number"
                    label="Mobile Number"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder=""
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </div>
                <div
                  style="
                    font-size: 20px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                  "
                >
                  NIC/Passport Number
                  <div style="color: red">*</div>
                </div>
                <div>
                  <v-text-field
                    v-model="nicPassportNumber"
                    type="text"
                    label="NIC/Passport Number"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder=""
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </div>
              </v-col>
              <v-col cols="6">
                <div
                  style="
                    font-size: 20px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                  "
                >
                  Email
                  <div style="color: red">*</div>
                </div>
                <div class="mb-10">
                  <v-text-field
                    v-model="email"
                    type="text"
                    label="Email"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder=""
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </div>
                <div
                  style="
                    font-size: 20px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                  "
                >
                  WhatsApp Number
                  <div style="color: red">*</div>
                </div>
                <div class="mb-10">
                  <v-text-field
                    v-model="whatsAppNumber"
                    type="number"
                    label="WhatsApp Number"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder=""
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </div>
                <div
                  style="
                    font-size: 20px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                  "
                >
                  Address
                  <div style="color: red">*</div>
                </div>
                <div>
                  <v-text-field
                    v-model="address"
                    type="text"
                    label="Address"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder=""
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </div>
              </v-col>
            </v-row>
            <v-row>
              <v-col cols="3">
                <div
                  style="
                    font-size: 20px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                  "
                >
                  Allocated Areas
                  <div style="color: red">*</div>
                </div>
                <v-btn
                  color="white"
                  class="active-button pl-8 pr-8 ma-1"
                  @click="openAddAllocatedAreasDialog"
                  ><v-icon class="mr-3">mdi-plus-box</v-icon>Add</v-btn
                >
              </v-col>
              <v-col cols="9">
                <div
                  class="pa-3"
                  style="
                    border: gray solid 1px;
                    border-radius: 7px;
                    height: 100px;
                  "
                >
                  <v-chip
                    class="mr-1"
                    v-for="(item, idx) in allocatedAreasArray"
                    :key="idx"
                  >
                    {{ item.area }}
                  </v-chip>
                </div>
                <!-- <v-textarea label="Allocated areas displayed as labels here" type="text" variant="outlined"
                  density="compact" persistent-counter placeholder="" bg-color="white" hide-details></v-textarea> -->
              </v-col>
            </v-row>
            <v-row>
              <v-col cols="3">
                <div
                  style="
                    font-size: 20px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                  "
                >
                  Property Class
                  <div style="color: red">*</div>
                </div>
              </v-col>
              <v-col cols="9">
                <div class="mb-10">
                  <v-text-field
                    type="text"
                    label="Houses/ Apartments/ etc"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder=""
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </div>
              </v-col>
            </v-row>
            <v-row>
              <v-col cols="3">
                <div
                  style="
                    font-size: 20px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                  "
                >
                  Transaction Type
                  <div style="color: red">*</div>
                </div>
              </v-col>
              <v-col cols="9">
                <div class="mb-10">
                  <v-text-field
                    type="text"
                    label="Rent/ Sell"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder=""
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </div>
              </v-col>
            </v-row>
            <v-row>
              <v-col cols="3">
                <div
                  style="
                    font-size: 20px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                  "
                >
                  Documents
                  <div style="color: red">*</div>
                </div>
                <v-btn color="white" class="active-button pl-8 pr-8 ma-1"
                  ><v-icon class="mr-3">mdi-plus-box</v-icon>Add</v-btn
                >
              </v-col>
              <v-col cols="9">
                <v-textarea
                  label="Uploaded docs displayed here"
                  type="text"
                  variant="outlined"
                  density="compact"
                  persistent-counter
                  placeholder=""
                  bg-color="white"
                  hide-details
                ></v-textarea>
              </v-col>
            </v-row>
            <v-row
              class="rowContainerWrapper d-flex align-center justify-center pt-2"
              style="flex: 0"
            >
              <v-btn
                @click="createAgent()"
                color="white"
                class="active-button pl-8 pr-8 ma-2"
                >Create Agent</v-btn
              >
            </v-row>
          </v-col>
        </v-row>
        <!-- </v-container> -->
      </v-col>
    </v-row>
    <v-dialog v-model="showAllocaredAreasDialog" max-width="900">
      <v-card class="pa-2" style="border-radius: 5px">
        <v-row
          style="
            display: flex;
            justify-content: space-between;
            border-bottom: 1px solid #dbdcde;
          "
          class="rowContainerWrapper"
        >
          <v-card-title style="font-weight: bold">Allocate Area</v-card-title>
          <v-spacer></v-spacer>
          <v-icon style="color: #0b2f74" @click="closeAddAllocatedAreasDialog"
            >mdi-close</v-icon
          >
        </v-row>
        <v-row class="px-4">
          <v-col>
            <div style="font-weight: bold; margin-bottom: 10px">
              Can set up to 10 pins
            </div>
            <div>Radius</div>
            <div class="my-2">
              <v-text-field
                hide-details
                density="compact"
                variant="outlined"
              ></v-text-field>
            </div>

            <div>Select Location</div>

            <div>
              <div
                style="
                  border: 1px dotted rgba(11, 47, 116, 1);
                  height: 450px;
                  width: 100%;
                  border-radius: 10px;
                  background-color: rgba(228, 238, 255, 1);
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  flex-direction: column;
                "
              >
                <v-icon>mdi-navigation</v-icon>
                <div style="align-content: center">| WORLD MAP |</div>
              </div>
            </div>

            <div class="pt-3" style="text-align: center">
              <v-row
                class="rowContainerWrapper d-flex align-center justify-center"
                style="flex: 0"
              >
                <v-btn color="white" class="warning-button pl-8 pr-8 mx-2">
                  Reset
                </v-btn>
                <v-btn color="white" class="active-button pl-8 pr-8 mx-2">
                  Create
                </v-btn>
              </v-row>
            </div>
          </v-col>
        </v-row>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "../../commons/EventBus";

export default {
  data() {
    return {
      showAllocaredAreasDialog: false,

      allocatedDistrict: "",
      allocatedCity: "",
      allocatedArea: "",

      name: "",
      mobileNumber: "",
      email: "",
      whatsAppNumber: "",
      address: "",
      nicPassportNumber: "",
      allocatedAreasArray: [],
      documents: [],
    };
  },
  methods: {
    goToAgentsPage() {
      this.$router.push("/agents");
    },
    openAddAllocatedAreasDialog() {
      this.showAllocaredAreasDialog = true;
    },
    closeAddAllocatedAreasDialog() {
      this.showAllocaredAreasDialog = false;
    },
    addAllocatedArea() {
      const area = {
        district: this.allocatedDistrict,
        city: this.allocatedCity,
        area: this.allocatedArea,
      };

      this.allocatedAreasArray.push(area);

      this.allocatedDistrict = "";
      this.allocatedCity = "";
      this.allocatedArea = "";

      this.closeAddAllocatedAreasDialog();
    },
    createAgent() {
      const options = {
        data: {
          fullName: this.name,
          mobileNumber: this.mobileNumber,
          whatsAppNumber: this.whatsAppNumber,
          email: this.email,
          address: this.address,
          idNumber: this.nicPassportNumber,
          allocateAreas: this.allocatedAreasArray,
          documents: [
            {
              documentId: "31a4f76f-3b66-4a55-baf2-4329fbaf22d0",
            },
          ],
        },
      };

      Service.createAgent(
        options,
        (response) => {
          response;
          this.$router.push("/agents");
        },
        (error) => {
          console.log(error);
          EventBus.emit("showToast", {
            type: "error",
            message: error.response.data.fault.description,
            toastId: "00002",
          });
        }
      );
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
