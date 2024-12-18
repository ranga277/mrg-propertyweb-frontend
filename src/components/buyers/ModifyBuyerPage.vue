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
              @click="goToBuyersPage"
              size="30"
              style="border-radius: 8px"
            >
              mdi-chevron-left
            </v-icon>
            <div
              style="font-size: 23px; font-weight: bold"
              class="main-txt-color-class"
            >
              {{ $route.params.id != "x" ? "Update Buyer" : "Add New Buyer" }}
            </div>
          </div>
        </div>
      </v-col>
    </v-row>
    <div style="height: 100px; overflow-y: auto; flex: 1 0 auto" class="my-2">
      <v-row
        class="rowContainerWrapper secondary-txt-color"
        style="font-weight: bold; font-size: 16px"
      >
        <v-col class="px-3 py-0">
          <v-row
            class="rowContainerWrapper main-v-card-border-color-class"
            style="border-radius: 10px;background-color: white;"
          >
            <v-col cols="12" class="pb-0">
              <div class="pb-2" style="display: flex; gap: 5px">
                Name
                <div style="color: red">*</div>
              </div>
              <v-text-field
                v-model="fullName"
                type="text"
                variant="outlined"
                density="compact"
                persistent-counter
                placeholder="First Name Last Name"
                bg-color="white"
                hide-details
              ></v-text-field>
            </v-col>
            <v-col cols="4" class="pb-0">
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
            <v-col cols="4" class="pb-0">
              <div class="pb-2">Mobile Number</div>
              <v-text-field
                v-model="mobileNumber"
                type="number"
                variant="outlined"
                density="compact"
                persistent-counter
                placeholder="Mobile Number"
                bg-color="white"
                hide-details
              ></v-text-field>
            </v-col>
            <v-col cols="4" class="pb-0">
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
            <v-col cols="12" class="pb-0">
              <div class="pb-2" style="display: flex; gap: 5px">
                Address
                <div style="color: red">*</div>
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
            <v-col cols="4" class="pb-3">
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
            </v-col>
            <v-col cols="4" class="pb-3">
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
            style="display: flex; gap: 5px; font-weight: bold; font-size: 16px"
          >
            NIC
            <div style="color: red">*</div>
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
                      Object.keys(nicFrontObj).length > 0 ? 'REPLACE' : 'UPLOAD'
                    )
                "
              />
              <v-img
                class="main-v-card-border-color-class"
                style="border-radius: 10px; position: relative"
                :src="nicFrontObj.documentUrl ? nicFrontObj.documentUrl : ''"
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
                      Object.keys(nicBackObj).length > 0 ? 'REPLACE' : 'UPLOAD'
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
        >{{ $route.params.id != "x" ? "Update Buyer" : "Create Buyer" }}</v-btn
      >
    </v-row>
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "../../commons/EventBus";
import { mapActions } from "vuex";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import CommonFunctions from "@/commons/CommonFunctions";

export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      fullName: "",
      mobileNumber: "",
      whatsAppNumber: "",
      email: "",
      address: "",
      city: "",
      country: "",
      nicFrontObj: {},
      nicBackObj: {},
      idNumber: "",
      documents: [],
    };
  },
  components: {},
  created() {
    if (this.$route.params.id != "x") {
      this.getBuyer(this.$route.params.id);
    }
  },
  methods: {
    ...mapActions(["setProcessing"]),
    getBuyer(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getBuyer(
        options,
        (res) => {
          this.fullName = res.data.fullName;
          this.whatsAppNumber = res.data.whatsAppNumber;
          this.email = res.data.email;
          this.address = res.data.address;
          this.mobileNumber = res.data.mobileNumber;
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
              if (element.name == "Buyer NIC Front") {
                this.nicFrontObj = element;
              } else if (element.name == "Buyer NIC Back") {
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
    goToBuyersPage() {
      if (this.$route.params.id != "x") {
        this.$router.push("/buyers/" + this.$route.params.id);
      } else {
        this.$router.push("/buyers");
      }
    },
    createBuyer() {
      this.setProcessing(true);
      const options = {
        data: {
          fullName: this.fullName,
          mobileNumber: this.mobileNumber,
          whatsAppNumber: this.whatsAppNumber,
          email: this.email,
          address: this.address,
          city: this.city,
          country: this.country,
          idNumber: this.idNumber,
          documents: this.documents,
        },
      };

      Service.createBuyer(
        options,
        (response) => {
          this.$router.push("/buyers/" + response.data.buyerId);
          this.resetData();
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
    },
    updateBuyer() {
      this.setProcessing(true);
      const options = {
        data: {
          buyerId: this.$route.params.id,
          fullName: this.fullName,
          mobileNumber: this.mobileNumber,
          whatsAppNumber: this.whatsAppNumber,
          email: this.email,
          address: this.address,
          city: this.city,
          country: this.country,
          idNumber: this.idNumber,
          documents: this.documents,
        },
      };

      Service.updateBuyer(
        options,
        (response) => {
          this.$router.push("/buyers/" + response.data.buyerId);
          this.resetData();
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
    },
    actionButtonClicked() {
      if (this.$route.params.id != "x") {
        this.updateBuyer();
      } else {
        this.createBuyer();
      }
    },
    resetData() {
      this.fullName = "";
      this.whatsAppNumber = "";
      this.email = "";
      this.address = "";
      this.mobileNumber = "";
      this.city = "";
      this.country = "";
      this.idNumber = "";
      this.documents = [];
      this.nicFrontObj = {};
      this.nicBackObj = {};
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
        side == "FRONT" ? "Buyer NIC Front" : "Buyer NIC Back"
      );
      formData.append(
        "description",
        side == "FRONT" ? "Buyer NIC Front" : "Buyer NIC Back"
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
        side == "FRONT" ? "Buyer NIC Front" : "Buyer NIC Back"
      );
      formData.append(
        "description",
        side == "FRONT" ? "Buyer NIC Front" : "Buyer NIC Back"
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
.active-button {
  background-color: white !important;
  color: #0b2f74 !important;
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

.not-active-button {
  background-color: #b2b2b7 !important;
  color: white !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}
</style>
