<template>
  <div>
    <v-btn color="#B12721" @click="copyText">Copy Property Details</v-btn>
    <v-btn
      color="#B12721"
      @click="editPropertyDialog = true"
      class="ml-1"
      :disabled="!canUpdate"
      >Add USPs/Features</v-btn
    >
    <v-card
      v-for="(value, key) in newPropertyDetailObj"
      :key="key"
      class="my-0 py-0"
      flat
    >
      <v-card-text
        v-if="
          !isEmptyValue(value) &&
          !isHiddenKey(key) &&
          (Array.isArray(value) || typeof value === 'object')
        "
        style="display: flex; flex-direction: row; flex: 1 0 auto"
        class="my-0 py-0"
      >
        <v-col cols="12" v-if="hasAnySelected(key, value)">
          <span v-if="!(key == 'data')">{{ formatKey(key) }}</span>
          <div v-if="Array.isArray(value)">
            <span v-if="value.length == 0">: ---</span>
            <div v-for="(item, index) in value" :key="index" class="pl-2">
              <!-- <strong>•</strong> -->
              <v-row v-if="typeof item === 'object'" class="my-1">
                <v-col cols="12" v-if="item.selected && item.selected === true">
                  <pre>• {{ formatValue(item.name) }}</pre>
                </v-col>
                <v-col cols="5" v-if="item.distance">
                  <pre>• {{ formatValue(item.name) }}    </pre>
                </v-col>
                <v-col cols="7" v-if="item.distance">
                  <pre>{{ formatValue(item.distance) }}km</pre>
                </v-col>
              </v-row>
              <span v-else>• {{ item }}</span>
            </div>

            <div v-if="key == 'floors'">
              <div
                v-for="(item, index) in value"
                :key="index"
                class="pl-0 pb-2"
              >
                <pre style="text-decoration: underline">
• {{ formatValue(item.name) }}</pre
                >
                <!-- <strong>•</strong> -->
                <div v-for="(val, key) in item" :key="key">
                  <v-row
                    v-if="!isEmptyValue(val) && !isHiddenKey(key)"
                    class="pl-1 pb-2"
                  >
                    <v-col cols="5">
                      <span>{{ formatKey(formatValue(key)) }} </span>
                    </v-col>
                    <v-col cols="7">
                      <pre>: {{ formatValue(val) }}</pre>
                    </v-col>
                  </v-row>
                </div>
              </div>
            </div>
          </div>
          <div
            v-else-if="
              typeof value === 'object' && !(Object.keys(value).length === 0)
            "
          >
            <span v-if="Object.keys(value).length === 0">: ---</span>
            <div v-for="(val, key) in value" :key="key">
              <v-row v-if="!isEmptyValue(val) && !isHiddenKey(key)">
                <v-col cols="5">
                  <pre>{{ formatKey(formatValue(key)) }} </pre>
                </v-col>
                <v-col cols="12" v-if="typeof val === 'object'">
                  <v-row v-for="(item, index) in val" :key="index" class="pl-2">
                    <v-col cols="5">
                      <pre>{{ formatValue(item.name) }}  </pre>
                    </v-col>
                    <v-col cols="7">
                      <pre>: {{ formatValue(item.description) }}</pre>
                    </v-col>
                  </v-row>
                </v-col>
                <v-col cols="7" v-else>
                  <pre>: {{ formatValue(val) }}</pre>
                </v-col>
              </v-row>
            </div>
          </div>
        </v-col>
      </v-card-text>
      <v-card-text
        v-if="
          !isEmptyValue(value) &&
          !isHiddenKey(key) &&
          !(Array.isArray(value) || typeof value === 'object')
        "
        style="display: flex; flex-direction: row; flex: 1 0 auto"
        class="my-0 py-0"
      >
        <v-col cols="5"
          ><span>{{ formatKey(key) }}</span></v-col
        >
        <v-col cols="7">
          <div>: {{ value ? value : "---" }}</div>
        </v-col>
      </v-card-text>
    </v-card>
  </div>
  <v-dialog
    :retain-focus="false"
    v-model="editPropertyDialog"
    persistent
    max-width="1200px"
  >
    <v-card>
      <v-toolbar color="primaryColor" density="compact" :flat="true">
        <v-toolbar-title>Add USPs/Features</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon="mdi-close" @click="closeEditPropertyDialog"></v-btn>
        <!-- <v-icon size="25"  @click="cancel">mdi-close</v-icon> -->
      </v-toolbar>
      <v-card-text class="mt-4 pb-0">
        <v-form ref="addItemRef">
          <v-container>
            <div>Unique Selling Proposition (USP)</div>
            <v-textarea
              type="text"
              v-model="tempUniqueSellingProposition"
              placeholder=""
              density="compact"
              rows="2"
              variant="outlined"
              bg-color="white"
              hide-details
            ></v-textarea>
          </v-container>
          <v-container>
            <div>Technical &amp; Branded Features</div>
            <v-textarea
              type="text"
              v-model="tempTechnicalBrandedFeatures"
              placeholder=""
              density="compact"
              rows="2"
              variant="outlined"
              bg-color="white"
              hide-details
            ></v-textarea>
          </v-container>
          <v-container>
            <div>Aesthetic &amp; Design Features</div>
            <v-textarea
              type="text"
              v-model="tempAestheticDesignFeatures"
              placeholder=""
              density="compact"
              rows="2"
              variant="outlined"
              bg-color="white"
              hide-details
            ></v-textarea>
          </v-container>
          <v-container>
            <div>Inspection Arrangements</div>
            <v-textarea
              type="text"
              v-model="tempInspectionArrangements"
              placeholder=""
              density="compact"
              rows="2"
              variant="outlined"
              bg-color="white"
              hide-details
            ></v-textarea>
          </v-container>
        </v-form>
      </v-card-text>

      <v-card-actions class="px-9 pb-4 mt-5">
        <v-btn
          color="#B12721"
          width="200px"
          class="px-4"
          variant="outlined"
          rounded
          @click="cancelEditPropertyDialog"
        >
          Cancel
        </v-btn>
        <v-spacer></v-spacer>
        <v-btn
          color="#B12721"
          class="px-4"
          width="200px"
          variant="flat"
          rounded
          @click="editProperty"
        >
          Add
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
<script>
import Service from "@/services/api.service";
import { PropertyTypeEnums } from "@/commons/enums";
import { mapActions } from "vuex";
import EventBus from "@/commons/EventBus";

export default {
  data() {
    return {
      hideName: true,
      editPropertyDialog: false,
      tempUniqueSellingProposition: "",
      tempTechnicalBrandedFeatures: "",
      tempAestheticDesignFeatures: "",
      tempInspectionArrangements: "",
      newPropertyDetailObj: {},
      //localPropertyData: {},
    };
  },
  props: {
    propertyDetailObj: Object,
    canUpdate: Boolean,
  },
  created() {
    this.newPropertyDetailObj = { ...this.propertyDetailObj };
    this.tempUniqueSellingProposition =
      this.newPropertyDetailObj.uniqueSellingProposition;
    this.tempTechnicalBrandedFeatures =
      this.newPropertyDetailObj.technicalBrandedFeatures;
    this.tempAestheticDesignFeatures =
      this.newPropertyDetailObj.aestheticDesignFeatures;
    this.tempInspectionArrangements =
      this.newPropertyDetailObj.inspectionArrangements;
  },
  methods: {
    ...mapActions(["setProcessing"]),
    formatValue(val) {
      if (typeof val === "object") {
        return JSON.stringify(val, null, 2);
      }
      return val;
    },
    convertToReadableText(obj, indent = "") {
      let output = "";
      this.hideName = true;

      if (Array.isArray(obj)) {
        obj.forEach((item, index) => {
          if (typeof item === "object" && item !== null) {
            output += `${indent}${index + 1}.${this.convertToReadableText(
              item,
              indent + "  "
            )}`;
          } else {
            output += `${indent}${index + 1}. ${item}\n`;
          }
        });

        return output;
      }

      for (const key in obj) {
        const value = obj[key];
        console.log("Value", value);
        if (Array.isArray(value)) {
          this.hideName = false;
          if (value.length > 0 && typeof value[0] === "object") {
            if (
              key === "landmarks" ||
              key === "towns" ||
              key === "busStops" ||
              key === "railwayStations" ||
              key === "metroStations"
            ) {
              output += `${indent}${this.formatKey(
                key
              )}:\n${this.convertToReadableText(value, indent + "  ")}`;
              continue;
            }

            if (key === "floors") {
              output += `${indent}${this.formatKey(
                key
              )}:\n${this.convertToReadableText(value, indent + "  ")}`;
              continue;
            }

            // Array of objects — selected only
            const names = value
              .filter((item) => item.selected)
              .map((item) => item.name || JSON.stringify(item))
              .join(", ");
            if (!this.isHiddenKey(key) && this.hasAnySelected(key, value)) {
              output += `${indent}${this.formatKey(key)}: ${names}\n`;
            }
          } else {
            // Regular array
            if (value.length > 0) {
              output += `${indent}${this.formatKey(key)}: ${value.join(
                ", "
              )}\n`;
            }
          }
        } else if (
          //Data and sell/rent information
          typeof value === "object" &&
          (value !== null || value) &&
          !this.isEmptyValue(value)
        ) {
          for (const key in value) {
            const val = value[key];
            if (Array.isArray(val)) {
              output += `${indent}${this.formatKey(key)}:\n`;
              val.forEach((item, index) => {
                if (typeof item === "object" && item !== null) {
                  output += `${indent}${item.name}: ${item.description}\n`;
                } else {
                  output += `${indent}${index + 1}. ${item}\n`;
                }
              });

              return output;
            }
          }
          output += `${indent}${this.formatKey(
            key
          )}:\n${this.convertToReadableText(value, indent + "  ")}`;

          // output += `${indent}${this.formatKey(
          //   key
          // )}:\n${this.convertToReadableText(value, indent + "  ")}`;
        } else {
          // "key": "value" pairs
          if (
            value &&
            !this.isEmptyValue(value) &&
            key != "paymentStatus" &&
            !this.isHiddenKey(key) &&
            !(!this.hideName && key == "name")
          ) {
            output += `${indent}${this.formatKey(key)}: ${value}\n`;
          }
        }
      }

      return output;
    },

    copyText() {
      const text = this.convertToReadableText(this.newPropertyDetailObj);
      navigator.clipboard.writeText(text).then(() => {
        //alert("Copied!");
        this.Alert.success("Copied!", true);
      });
    },
    formatKey(key) {
      const result = key.replace(/([A-Z])/g, " $1").toLowerCase();
      switch (key) {
        case "towns":
          return "Nearest towns";

        case "busStops":
          return "Nearest bus stops";

        case "railwayStations":
          return "Nearest railway stations";

        case "metroStations":
          return "Nearest metro stations";

        case "noOfACs":
          return "No. of A/Cs";

        case "ground":
          return "Ground Type";

        case "promotionItems":
          return "Other Data";

        case "uniqueSellingProposition":
          return "Unique Selling Proposition (USP)";

        case "technicalBrandedFeatures":
          return "Technical & Branded Features";

        case "aestheticDesignFeatures":
          return "Aesthetic & Design Features";

        case "inspectionArrangements":
          return "Inspection Arrangements";

        default:
          return result.charAt(0).toUpperCase() + result.slice(1);
      }
    },
    isEmptyValue(val) {
      return (
        val === undefined ||
        val === null ||
        val === "" ||
        !val ||
        val == 0 ||
        (Array.isArray(val) && val.length === 0) ||
        (typeof val === "object" &&
          !Array.isArray(val) &&
          Object.keys(val).length === 0)
      );
    },
    isHiddenKey(key) {
      const hiddenKeys = new Set([
        "projectId",
        "attachedPhotos",
        "attachedVideos",
        "inspectionPersonName",
        "inspectionPersonContact",
        "pid",
        "sellerId",
        "sellerName",
        "sellerMobile",
        "sellerSalutation",
        "rentAgentId",
        "rentAgentName",
        "rentAgentSalutation",
        "rentAgetMobile",
        "sellAgentId",
        "sellAgentId",
        "sellAgentName",
        "sellAgentSalutation",
        "sellAgentMobile",
        "previewImageUrl",
        "locationLatitude",
        "locationLongitude",
        "createdAt",
        "createdBy",
        "updatedAt",
        "documents",
        "paymentStatus",
        "status",
        "commissionAgreementStatus",
        "propertyInspectionStatus",
        "commissionAgreementInformedMethod",
        "promotionalTargetBudget",
        "promotionDeadline",
        "locationVerified",
        "recommended",
        "sourceType",
        "salutation",
        "contactNumber",
        "sourceData",
        "invoiceFee"
      ]);

      return hiddenKeys.has(key);
    },
    hasAnySelected(key, array) {
      if (
        key == "livingAndCommonAreas" ||
        key == "bedroomsAndBathrooms" ||
        key == "kitchenAndDining" ||
        key == "laundryAndStorage" ||
        key == "staffAndServiceQuarters" ||
        key == "securityAndSafety" ||
        key == "utilityAndTechnology" ||
        key == "additionalFeatures" ||
        key == "outdoorAndInfrastructure"
      ) {
        return (
          Array.isArray(array) && array.some((item) => item.selected === true)
        );
      } else {
        return true;
      }
    },
    editProperty() {
      this.newPropertyDetailObj.uniqueSellingProposition =
        this.tempUniqueSellingProposition;
      this.newPropertyDetailObj.technicalBrandedFeatures =
        this.tempTechnicalBrandedFeatures;
      this.newPropertyDetailObj.aestheticDesignFeatures =
        this.tempAestheticDesignFeatures;
      this.newPropertyDetailObj.inspectionArrangements =
        this.tempInspectionArrangements;
      if (
        this.newPropertyDetailObj.propertyClass == PropertyTypeEnums.APARTMENT
      ) {
        this.updateApartment(this.newPropertyDetailObj);
      } else if (
        this.newPropertyDetailObj.propertyClass == PropertyTypeEnums.HOUSE
      ) {
        this.updateHouse(this.newPropertyDetailObj);
      } else if (
        this.newPropertyDetailObj.propertyClass == PropertyTypeEnums.LAND
      ) {
        this.updateLand(this.newPropertyDetailObj);
      }
      //here need to add update requests for types as well
      this.setProcessing(false);
      this.closeEditPropertyDialog();
    },
    updateApartment(requestObj) {
      const options = {
        data: requestObj,
      };

      Service.updateApartment(
        options,
        (res) => {
          this.newPropertyDetailObj = res.data;
          this.$emit("property-data-edited", res.data);
          EventBus.emit("property-data-edited", res.data);
          this.getProperty();
        },
        (err) => {
          console.log(err);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    updateHouse(requestObj) {
      const options = {
        data: requestObj,
      };

      Service.updateHouse(
        options,
        (res) => {
          this.newPropertyDetailObj = res.data;
          this.$emit("property-data-edited", res.data);
          EventBus.emit("property-data-edited", res.data);
          this.getProperty();
        },
        (err) => {
          console.log(err);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    updateLand(requestObj) {
      const options = {
        data: requestObj,
      };

      Service.updateLand(
        options,
        (res) => {
          this.newPropertyDetailObj = res.data;
          this.$emit("property-data-edited", res.data);
          EventBus.emit("property-data-edited", res.data);
          this.getProperty();
        },
        (err) => {
          console.log(err);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },

    closeEditPropertyDialog() {
      this.editPropertyDialog = false;
      this.tempUniqueSellingProposition =
        this.newPropertyDetailObj.uniqueSellingProposition;
      this.tempTechnicalBrandedFeatures =
        this.newPropertyDetailObj.technicalBrandedFeatures;
      this.tempAestheticDesignFeatures =
        this.newPropertyDetailObj.aestheticDesignFeatures;
      this.tempInspectionArrangements =
        this.newPropertyDetailObj.inspectionArrangements;
    },
    cancelEditPropertyDialog() {
      this.editPropertyDialog = false;
      this.tempUniqueSellingProposition =
        this.newPropertyDetailObj.uniqueSellingProposition;
      this.tempTechnicalBrandedFeatures =
        this.newPropertyDetailObj.technicalBrandedFeatures;
      this.tempAestheticDesignFeatures =
        this.newPropertyDetailObj.aestheticDesignFeatures;
      this.tempInspectionArrangements =
        this.newPropertyDetailObj.inspectionArrangements;
    },
  },
};
</script>
