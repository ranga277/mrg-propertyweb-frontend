<template>
  <v-expansion-panels v-model="panel" flat tile class="ga-0 pa-0">
    <v-expansion-panel elevation="0">
      <v-expansion-panel-text>
        <template v-slot:default>
          <v-card flat class="rounded-lg pa-0 ma-0" color="white" density="compact">
            <v-container fluid>
              <!-- Row 1 -->
              <v-row v-if="!hasPermission" class="mt-n6">
                <v-radio-group
                  v-model="rentOrSell"
                  inline
                  hide-details
                  density="compact"
                  @change="
                    this.$emit('rent-or-sell-changed', this.rentOrSell),
                      formatNumber
                  "
                >
                  <v-radio label="RENT" value="RENT" hide-details density="compact"></v-radio>
                  <v-radio label="SELL" value="SELL"></v-radio>
                </v-radio-group>
              </v-row>
              <v-row dense class="mt-n6">
                <v-col cols="2" md="2.4">
                  <v-text-field
                    :prefix="getPropertyPrefix"
                    small
                    variant="outlined"
                    density="compact"
                    placeholder="Ref No"
                    bg-color="white"
                    hide-details
                    v-model="refNo"
                    label="Ref No"
                    type="number"
                    @blur="formatNumber"
                    class="compact-form"
                  />
                </v-col>
                <v-col cols="2" md="2.4">
                  <v-text-field
                    variant="outlined"
                    density="compact"
                    placeholder="Seller Phone"
                    bg-color="white"
                    hide-details
                    v-model="filtersData.sellerNo"
                    label="Seller Phone"
                  />
                </v-col>
                <v-col cols="2" md="2.4">
                  <v-text-field
                    variant="outlined"
                    density="compact"
                    placeholder="Seller Name"
                    bg-color="white"
                    hide-details
                    clearable
                    v-model="filtersData.sellerName"
                    label="Seller Name"
                  />
                </v-col>
                <v-col cols="2" md="2.4">
                  <v-combobox
                    variant="outlined"
                    density="compact"
                    placeholder="Location"
                    bg-color="white"
                    hide-details
                    v-model="filtersData.location"
                    :items="locationOptions"
                    label="Location"
                  />
                </v-col>
                <v-col cols="2" md="2.4">
                  <v-date-input
                    label="From"
                    prepend-icon=""
                    variant="outlined"
                    density="compact"
                    hide-details
                    prepend-inner-icon="$calendar"
                    v-model="filtersData.startDate"                  
                  ></v-date-input>
                </v-col>
                <v-col cols="2" md="2.4">
                  <v-date-input
                    label="To"
                    prepend-icon=""
                    variant="outlined"
                    density="compact"
                    hide-details
                    prepend-inner-icon="$calendar"
                    v-model="filtersData.endDate"
                   
                  ></v-date-input>
                </v-col>
              </v-row>

              <!-- Row 2 -->
              <v-row dense class="mt-n1">
                <v-col cols="2" md="2.4">
                  <v-text-field
                    :disabled="tabValue === PropertyTypeEnums.APARTMENT"
                    variant="outlined"
                    density="compact"
                    placeholder="Land Extent Min"
                    bg-color="white"
                    hide-details
                    v-model="filtersData.landExtentMin"
                    label="Land Extent Min"
                    type="number"
                  />
                </v-col>
                <v-col cols="2" md="2.4">
                  <v-text-field
                    :disabled="tabValue === PropertyTypeEnums.APARTMENT"
                    variant="outlined"
                    density="compact"
                    placeholder="Land Extent Max"
                    bg-color="white"
                    hide-details
                    v-model="filtersData.landExtentMax"
                    label="Land Extent Max"
                    type="number"
                  />
                </v-col>
                <v-col cols="2" md="2.4">
                  <v-text-field
                    :disabled="tabValue === PropertyTypeEnums.LAND"
                    variant="outlined"
                    density="compact"
                    placeholder="Area Sqft Min"
                    bg-color="white"
                    hide-details
                    v-model="filtersData.areaSqftMin"
                    label="Area Sqft Min"
                    type="number"
                  />
                </v-col>
                <v-col cols="2" md="2.4">
                  <v-text-field
                    :disabled="tabValue === PropertyTypeEnums.LAND"
                    variant="outlined"
                    density="compact"
                    placeholder="Area Sqft Max"
                    bg-color="white"
                    hide-details
                    v-model="filtersData.areaSqftMax"
                    label="Area Sqft Max"
                    type="number"
                  />
                </v-col>

                <v-col cols="2" md="2.4">
                  <v-text-field
                    variant="outlined"
                    density="compact"
                    placeholder="Price Min"
                    bg-color="white"
                    hide-details
                    v-model="filtersData.priceMin"
                    label="Price Min"
                    type="number"
                  />
                </v-col>
                <v-col cols="2" md="2.4">
                  <v-text-field
                    variant="outlined"
                    density="compact"
                    placeholder="Price Max"
                    bg-color="white"
                    hide-details
                    v-model="filtersData.priceMax"
                    label="Price Max"
                    type="number"
                  />
                </v-col>
              </v-row >

              <v-row class="mt-n1">
                <div
                  style="display: flex; align-items: start; flex-direction: row"
                >
                  <div
                    class="ma-0 pa-0"
                    style="
                      display: flex;
                      align-items: center;
                      justify-content: space-between;
                      flex-direction: row;
                    "
                  >
                    <div  style="font-size: 14px; font-weight: bold">
                      CA Status
                    </div>
                    <v-radio-group
                      color="red-darken-3"
                      inline
                      class="small-radio-labels ma-0 pa-0"
                      style="font-size: 14px"
                      v-model="filtersData.cAStatus"
                      :disabled="filteredStatus === 'REGISTERED'"
                      @update:modelValue="filterStatusValueChanged"
                      hide-details
                      density="compact"
                    >
                      <v-radio label="Sent" value="Sent" class="ma-0 pa-0"></v-radio>
                      <v-radio
                        label="Informed"
                        value="Informed"
                        class="ma-0 pa-0"
                      ></v-radio>
                      <v-radio
                        label="Signed"
                        value="Signed"
                        class="ma-0 pa-0"
                      ></v-radio>
                      <v-radio label="All" value="" class="ma-0 pa-0"></v-radio>
                    </v-radio-group>
                  </div>
                  <div
                    div
                    class="ma-0 pa-0 ml-8"
                    style="
                      display: flex;
                      align-items: center;
                      justify-content: space-between;
                      flex-direction: row;
                    "
                  >
                    <div style="font-size: 14px; font-weight: bold">
                      Inspection
                    </div>
                    <v-radio-group
                      color="red-darken-3"
                      inline
                      class="small-radio-labels"
                      style="font-size: 14px"
                      v-model="filtersData.inspectionStatus"
                      @update:modelValue="filterStatusValueChanged"
                      hide-details
                      density="compact"
                    >
                      <v-radio label="Done" value="Done" class="ma-0 pa-0"></v-radio>
                      <v-radio
                        label="Dispense With"
                        value="Dispense With"
                        class="ma-0 pa-0"
                      ></v-radio>
                      <v-radio
                        label="Required"
                        value="Required"
                        class="ma-0 pa-0"
                      ></v-radio>
                      <v-radio label="All" value="" class="ma-0 pa-0"></v-radio>
                    </v-radio-group>
                  </div>
                </div>
              </v-row>
              <!-- Buttons -->
              <v-row class="mt-2" >
                <v-col>
                  <v-row class="d-flex align-center">
                    Order By :
                     <v-checkbox 
                     label="Status" 
                     v-model="filtersData.orderBy" 
                     multiple 
                     :value="'p.status'" 
                     density="compact" 
                     hide-details></v-checkbox>
                     <v-checkbox label="Source" v-model="filtersData.orderBy" multiple value="p.sourceType" density="compact" hide-details></v-checkbox>
                     <!-- <v-checkbox label="Source" v-model="filtersData.orderBy" multiple :value="$route.query.type === 'HOUSE' ? 'p.status' : 'status'" density="compact" hide-details></v-checkbox> -->
                     <v-checkbox label="Address Town" v-model="filtersData.orderBy" multiple :value="$route.query.type === 'HOUSE' ? 'h.addressTown' : 'LAND' ? 'l.addressTown' : 'au.addressTown'" density="compact" hide-details></v-checkbox>
                     <v-checkbox label="Last Update At" v-model="filtersData.orderBy" multiple value="p.updatedAt desc" density="compact" hide-details></v-checkbox>
                  </v-row>
                </v-col>
                <v-col cols="3" >
                  <v-btn
                    color="#ea0234"
                    variant="text"
                    class="mr-3"
                    @click="
                      refNo = '';
                      $emit('reset');
                    "
                  >
                    <v-icon left style="color: #ea0234" class="pr-2"
                      >mdi-replay</v-icon
                    >
                    Reset
                  </v-btn>
                  <v-btn
                    color="primary"
                    variant="flat"
                    @click="emitFilterData();"
                  >
                    <v-icon left>mdi-check</v-icon> Apply
                  </v-btn>

                </v-col>
              </v-row>
            </v-container>
          </v-card>
        </template>
      </v-expansion-panel-text>
    </v-expansion-panel>
  </v-expansion-panels>
</template>



<script>
import { PropertyTypeEnums, UserRoleEnums } from "@/commons/enums";
import { mapGetters } from "vuex";
import CommonFunctions from "@/commons/CommonFunctions";
export default {
  props: {
    filters: Object,
    locationOptions: Array,
    rentOrSellSelected: String,
    filteredStatus: String,
  },
  data() {
    return {
      rentOrSell: "null",
      PropertyTypeEnums,
      UserRoleEnums,
      panel: [0],
      refNo: null,
      refPrefix: "",
      startDateMenu: false,
      endDateMenu: false,
      filtersData: { ...this.filters },
      tabValue: PropertyTypeEnums.APARTMENT,
    };
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
    getPropertyPrefix() {
      if (!this.rentOrSell || !this.tabValue) return "";

      return this.tabValue === PropertyTypeEnums.LAND &&
        this.rentOrSell == "RENT"
        ? "R" + this.tabValue.charAt(0).toUpperCase()
        : this.rentOrSell == "RENT"
        ? "L" + this.tabValue.charAt(0).toUpperCase()
        : this.rentOrSell.charAt(0).toUpperCase() +
          this.tabValue.charAt(0).toUpperCase();
    },
  },
  created() {
    this.hasPermission = this.checkUserPermissions([
      UserRoleEnums.BDE,
      UserRoleEnums.FRANCHISEE,
    ]);

    this.tabValue = this.hasPermission
      ? this.getUserDetails.propertyClass
      : this.$route.query.type
      ? this.$route.query.type
      : PropertyTypeEnums.APARTMENT;
  },

  mounted() {
    this.rentOrSell =this.rentOrSellSelected;

    // this.rentOrSell = this.hasPermission
    //   ? "SELL"
    //   : this.rentOrSellSelected
    //   ? "RENT"
    //   : "SELL";
    // if (this.filters.refNo) {
    //   this.rentOrSell =
    //     this.filters.refNo.slice(0, 1) === "S" ? "SELL" : "RENT";
    //   this.refPrefix = this.getPropertyPrefix;
    //   this.refNo = this.filters.refNo.slice(-5);
    // }
  },

  watch: {
    filters: {
      deep: true,
      handler(newVal) {
        this.filtersData = { ...newVal };
      },
    },
    rentOrSellSelected(val) {
      this.rentOrSell = val;
    },
    "$route.query.type"(newVal) {
      this.tabValue = newVal;
    },
  },
  methods: {
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    formatNumber() {
      const num = parseInt(this.refNo, 10);
      if (!isNaN(num) && num >= 0 && num <= 99999) {
        this.filtersData.refNo =
          this.getPropertyPrefix + num.toString().padStart(5, "0");
      } else {
        this.filtersData.refNo = "";
      }
    },

    emitFilterData() {
      let sortingOrder = [];
      if(this.$route.query.type === 'HOUSE'){
        sortingOrder = ['p.status','p.sourceType','h.addressTown', 'p.updatedAt desc'];
      } else if(this.$route.query.type === 'LAND'){
        sortingOrder = ['p.status','p.sourceType','l.addressTown','p.updatedAt desc'];
      } else {
        sortingOrder = ['p.status','p.sourceType','au.addressTown','p.updatedAt desc'];
      }
      this.filtersData.orderBy.sort((a, b) => {
        return sortingOrder.indexOf(a) - sortingOrder.indexOf(b);
      });
      this.$emit('apply', this.filtersData)
      
    },
    filterStatusValueChanged(){
       this.$emit('apply', this.filtersData)
    }
  },
};
</script>
<style scoped>
.custom-date-input {
  border: 1px solid #c0c0c0;
  border-radius: 4px;
  padding: 10px 12px;
  height: 40px;
  font-size: 16px;
  background-color: white;
  color: #000;
  width: 100%;
  box-sizing: border-box;
  transition: border-color 0.2s ease-in-out;
  margin-bottom: 1rem; /* or 1rem */
}

.custom-date-input:focus {
  border-color: #1976d2; /* Vuetify primary color */
  outline: none;
}
.v-expansion-panel-text__wrapper {
  padding: 0px 0px 0px 0px !important;
}
compact-form {
            max-width: 900px;
            margin: 20px auto;
            padding: 16px;
            background: white;
            border-radius: 8px;
            box-shadow: 0 3px 15px rgba(0,0,0,0.08);
        }
        .form-title {
            font-size: 18px;
            font-weight: 500;
            color: #1976d2;
            margin-bottom: 16px;
            padding-bottom: 8px;
            border-bottom: 1px solid #e0e0e0;
        }
        .v-input.compact-input {
            font-size: 13px;
        }
        .v-input.compact-input .v-field {
            padding-top: 0;
            padding-bottom: 0;
            min-height: 36px;
        }
        .v-input.compact-input .v-field__input {
            min-height: 36px;
            padding: 0 12px;
        }
        .v-input.compact-input .v-label {
            font-size: 13px;
            top: 8px;
        }
        .v-input.compact-input .v-field--variant-outlined .v-field__outline__start,
        .v-input.compact-input .v-field--variant-outlined .v-field__outline__notch,
        .v-input.compact-input .v-field--variant-outlined .v-field__outline__end {
            border-radius: 6px;
        }
        .search-btn {
            min-height: 36px;
            font-size: 13px;
        }
</style>

<style>
.v-expansion-panel-text__wrapper {
  padding: 0px 0px 0px 0px !important;
}

</style>
