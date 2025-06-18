<template>
  <!-- {{ inputObj }} -->
  <v-col cols="12" class="pb-0">
    <div style="font-size: 16px; font-weight: bold; display: flex; gap: 5px">
      Property Sub Catogeries
      <!-- <div style="color: red">*</div> -->
    </div>
    <div style="display: flex; gap: 5px; flex-wrap: wrap; font-size: 15px">
      <div
        v-for="(item, idx) in filterCategoryList(categoryList)"
        :key="idx"
        style="
          display: flex;
          gap: 10px;
          align-items: center;
          width: fit-content;
        "
      >
        <v-checkbox
          :color="primaryBtnColor"
          v-model="inputObj.categories"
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
  <v-col cols="12" class="pb-0">
    <div style="font-size: 16px; font-weight: bold; display: flex; gap: 5px">
      Transaction Type
      <!-- <div style="color: red">*</div> -->
    </div>
    <v-radio-group inline hide-details v-model="inputObj.transactionType">
      <div
        style="display: flex; gap: 5px; flex-wrap: wrap; align-items: center"
        v-for="(item, idx) in filterTransactionType(transactionTypes)"
        :key="idx"
      >
        <v-radio
          :color="primaryBtnColor"
          :value="item.value"
          hide-details
        ></v-radio>
        {{ item.name }}
      </div>
    </v-radio-group>
  </v-col>
  <v-col cols="12" class="pb-0">
    <div
      style="
        font-size: 16px;
        font-weight: bold;
        padding-bottom: 5px;
        display: flex;
        gap: 5px;
      "
    >
      Acceptable Locations
    </div>
    <v-card
      class="pa-3 mb-3"
      variant="outlined"
      color="#cbcbcb"
      rounded="lg"
      v-if="inputObj.acceptableLocations.length > 0"
    >
      <v-data-table
        density="compact"
        :headers="headersLocation"
        :items="inputObj.acceptableLocations"
        :fixed-header="true"
        class="custom-table"
        hide-default-footer
      >
        <template v-slot:[`item.name`]="props">
          <v-text-field
            v-model="props.item.name"
            label="Edit Location"
            variant="underlined"
            density="compact"
            hide-details
            single-line
            dense
          ></v-text-field>
        </template>
        <template v-slot:[`item.cities`]="props">
          {{ props.item.cities.join(",") }}
        </template>
        <template v-slot:[`item.action`]="props">
          <div
            v-if="props"
            style="display: flex; align-items: center; gap: 5%; flex-wrap: wrap"
          >
            <v-btn
              @click.stop="openAddLocationsDialog('VIEW', props.item)"
              icon
              density="compact"
              variant="outlined"
              color="primary"
            >
              <v-icon>mdi-map-marker</v-icon>
            </v-btn>
            <v-btn
              @click.stop="removeSelectedArea(props.item)"
              icon
              density="compact"
              variant="outlined"
              :color="primaryBtnColor"
            >
              <v-icon>mdi-delete</v-icon>
            </v-btn>
          </div>
        </template>
      </v-data-table>
    </v-card>

    <div style="display: flex; gap: 3%; align-items: center">
      <div v-if="inputObj.acceptableLocations.length > 0">Add More</div>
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
  <!-- <v-col cols="12" class="pb-0" >
    <div style="display: flex; gap: 5px; flex-wrap: wrap; align-items: center">
      <v-checkbox
        v-model="inputObj.recommended"
        :color="primaryBtnColor"
        hide-details
        density="compact"
      ></v-checkbox>
      Recommended
    </div>
  </v-col>
  <v-col cols="12" class="pb-0" >
    <div style="display: flex; gap: 5px; flex-wrap: wrap; align-items: center">
      <v-checkbox
        v-model="inputObj.locationVerified"
        :color="primaryBtnColor"
        hide-details
        density="compact"
      ></v-checkbox>
      Location Verified
    </div>
  </v-col> -->
  <v-col cols="12" class="pb-0">
    <div
      style="
        font-size: 16px;
        font-weight: bold;
        display: flex;
        gap: 5px;
        align-items: center;
      "
    >
      <v-checkbox
        v-model="inputObj.landAreaPerchFilter"
        :color="primaryBtnColor"
        hide-details
        density="compact"
        @update:modelValue="landAreaPerchFilterChanged"
      ></v-checkbox>
      Land Extent (perches)
      <!-- <div style="color: red">*</div> -->
    </div>
  </v-col>
  <v-col cols="12" class="pb-0 pt-1">
    <div style="display: grid; grid-template-columns: 1fr 1fr; column-gap: 5%">
      <div>
        <div
          style="font-size: 16px; padding-bottom: 5px; display: flex; gap: 5px"
        >
          Minimum
          <!-- <div style="color: red">*</div> -->
        </div>
        <div style="flex: 1 0 auto">
          <v-text-field
            class="custom-error-field"
            v-model.number="inputObj.landAreaPerchMin"
            type="number"
            min="0"
            variant="outlined"
            density="compact"
            persistent-counter
            placeholder="Number"
            bg-color="white"
            v-on:keypress="isNumberPositive($event)"
            :error="minAreaPerchError"
            :error-messages="minAreaPerchErrorMsg"
            @blur="validateOnBlurAreaPerch"
          ></v-text-field>
        </div>
      </div>
      <div>
        <div
          style="font-size: 16px; padding-bottom: 5px; display: flex; gap: 5px"
        >
          Maximum
          <!-- <div style="color: red">*</div> -->
        </div>
        <div style="flex: 1 0 auto">
          <v-text-field
            class="custom-error-field"
            v-model.number="inputObj.landAreaPerchMax"
            type="number"
            min="0"
            variant="outlined"
            density="compact"
            persistent-counter
            placeholder="Number"
            bg-color="white"
            v-on:keypress="isNumberPositive($event)"
            :error="maxAreaPerchError"
            :error-messages="maxAreaPerchErrorMsg"
            @blur="validateOnBlurAreaPerch"
          ></v-text-field>
        </div>
      </div>
    </div>
  </v-col>
  <v-col cols="12" class="pb-0">
    <div
      style="
        font-size: 16px;
        font-weight: bold;
        display: flex;
        gap: 5px;
        align-items: center;
      "
    >
      <v-checkbox
        v-model="inputObj.budgetFilter"
        :color="primaryBtnColor"
        hide-details
        density="compact"
        @update:modelValue="budgetFilterChanged"
      ></v-checkbox>
      Budget
      <!-- <div style="color: red">*</div> -->
    </div>
  </v-col>
  <!-- <v-col cols="4" class="pb-2 pt-6">
              <v-range-slider
                v-model="sqftArea"
                step="10"
                thumb-label="always"
                :color="primaryBtnColor"
                hide-details
              ></v-range-slider>
            </v-col> -->
  <v-col cols="12" class="pb-0 pt-1">
    <div
      style="display: grid; grid-template-columns: 1fr 1fr; column-gap: 5%"
      class="pb-1"
    >
      <div>
        <div
          style="font-size: 16px; padding-bottom: 5px; display: flex; gap: 5px"
        >
          Expected Budget
          <!-- <div style="color: red">*</div> -->
        </div>
        <div style="flex: 1 0 auto">
          <v-text-field
            v-model="inputObj.expectedBudgetFormatted"
            placeholder="Enter budget"
            variant="outlined"
            density="compact"
            bg-color="white"
            hide-details
            @input="onInput($event, 'expectedBudget')"
            v-on:keypress="blockFirstZero($event, 'expectedBudget')"
            @update:focused="setexpectedBudgetUnfocused"
          ></v-text-field>
        </div>
      </div>
    </div>
    <div style="display: grid; grid-template-columns: 1fr 1fr; column-gap: 5%">
      <div>
        <div
          style="font-size: 16px; padding-bottom: 5px; display: flex; gap: 5px"
        >
          Minimum
          <!-- <div style="color: red">*</div> -->
        </div>
        <div style="flex: 1 0 auto">
          <v-text-field
            class="custom-error-field"
            v-model="inputObj.budgetMinFormatted"
            placeholder="Enter budget min amount"
            variant="outlined"
            density="compact"
            bg-color="white"
            @input="onInput($event, 'budgetMin')"
            v-on:keypress="blockFirstZero($event, 'budgetMin')"
            :error="minPriceError"
            :error-messages="minPriceErrorMsg"
            @blur="validateOnBlur"
          ></v-text-field>
        </div>
      </div>
      <div>
        <div
          style="font-size: 16px; padding-bottom: 5px; display: flex; gap: 5px"
        >
          Maximum
          <!-- <div style="color: red">*</div> -->
        </div>
        <div style="flex: 1 0 auto">
          <v-text-field
            class="custom-error-field"
            v-model="inputObj.budgetMaxFormatted"
            placeholder="Enter budget max amount"
            variant="outlined"
            density="compact"
            bg-color="white"
            @input="onInput($event, 'budgetMax')"
            v-on:keypress="blockFirstZero($event, 'budgetMax')"
            :error="maxPriceError"
            :error-messages="maxPriceErrorMsg"
            @blur="validateOnBlur"
          ></v-text-field>
        </div>
      </div>
    </div>
  </v-col>
  <v-col cols="12" class="pb-0">
    <div style="display: flex; gap: 5px; flex-wrap: wrap; align-items: center">
      <v-checkbox
        v-model="inputObj.approvedSurveyPlan"
        :color="primaryBtnColor"
        hide-details
        density="compact"
      ></v-checkbox>
      <div style="font-weight: bold">Survey plan approved land</div>
    </div>
  </v-col>
  <v-col
    cols="12"
    class="pb-0"
    style="display: flex; align-items: center; gap: 5%"
  >
    <div style="font-size: 16px; font-weight: bold; display: flex; gap: 5px">
      Land Shape
      <!-- <div style="color: red">*</div> -->
    </div>
    <div
      style="
        display: flex;
        gap: 5px;
        flex-direction: column;
        flex-wrap: wrap;
        font-size: 15px;
      "
    >
      <div
        v-for="(item, idx) in landShapeTypes"
        :key="idx"
        style="
          display: flex;
          gap: 10px;
          align-items: center;
          width: fit-content;
        "
      >
        <v-checkbox
          :color="primaryBtnColor"
          v-model="inputObj.landShapes"
          :value="item.name"
          hide-details
          density="compact"
        ></v-checkbox>
        <div style="width: 100%; display: flex; align-items: center; gap: 10px">
          {{ item.name }}
          <span v-html="item.svg" class="mr-2"></span>
        </div>
      </div>
    </div>
  </v-col>
  <v-col cols="12" class="pb-0">
    <div style="display: flex; gap: 5px; flex-wrap: wrap; align-items: center">
      <v-checkbox
        v-model="inputObj.floodRisk"
        :color="primaryBtnColor"
        hide-details
        density="compact"
      ></v-checkbox>
      <div style="font-weight: bold">Flood Risk</div>
    </div>
  </v-col>
  <v-col
    cols="12"
    class="pb-0"
    style="display: flex; align-items: center; gap: 5%"
  >
    <div style="font-size: 16px; font-weight: bold; display: flex; gap: 5px">
      Application
      <!-- <div style="color: red">*</div> -->
    </div>
    <div style="display: flex; gap: 5px; flex-wrap: wrap; font-size: 15px">
      <div
        v-for="(item, idx) in applicationTypes"
        :key="idx"
        style="
          display: flex;
          gap: 10px;
          align-items: center;
          width: fit-content;
        "
      >
        <v-checkbox
          :color="primaryBtnColor"
          v-model="inputObj.application"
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
  <v-col
    cols="12"
    class="pb-0"
    style="display: flex; align-items: center; gap: 5%"
  >
    <div style="font-size: 16px; font-weight: bold; display: flex; gap: 5px">
      Neighbourhood
      <!-- <div style="color: red">*</div> -->
    </div>
    <div style="display: flex; gap: 5px; flex-wrap: wrap; font-size: 15px">
      <div
        v-for="(item, idx) in neighbourhoodTypes"
        :key="idx"
        style="
          display: flex;
          gap: 10px;
          align-items: center;
          width: fit-content;
        "
      >
        <v-checkbox
          :color="primaryBtnColor"
          v-model="inputObj.neighbourhood"
          :value="item"
          hide-details
          density="compact"
        ></v-checkbox>
        <div style="width: 100%">
          {{ item }}
        </div>
      </div>
    </div>
  </v-col>
  <v-col
    cols="12"
    class="pb-0"
    style="display: flex; align-items: center; gap: 5%"
  >
    <div style="font-size: 16px; font-weight: bold; display: flex; gap: 5px">
      Land Direction
      <!-- <div style="color: red">*</div> -->
    </div>
    <div style="display: flex; gap: 5px; flex-wrap: wrap; font-size: 15px">
      <div
        v-for="(item, idx) in directionsTypes"
        :key="idx"
        style="
          display: flex;
          gap: 10px;
          align-items: center;
          width: fit-content;
        "
      >
        <v-checkbox
          :color="primaryBtnColor"
          v-model="inputObj.houseDirection"
          :value="item"
          hide-details
          density="compact"
        ></v-checkbox>
        <div style="width: 100%">
          {{ item }}
        </div>
      </div>
    </div>
  </v-col>
  <v-col
    cols="12"
    class="pb-0"
    style="display: flex; align-items: center; gap: 5%"
  >
    <div style="font-size: 16px; font-weight: bold; display: flex; gap: 5px">
      Noise and Pollution
      <!-- <div style="color: red">*</div> -->
    </div>
    <div style="display: flex; gap: 5px; flex-wrap: wrap; font-size: 15px">
      <div
        v-for="(item, idx) in noiseAndPopulationTypes"
        :key="idx"
        style="
          display: flex;
          gap: 10px;
          align-items: center;
          width: fit-content;
        "
      >
        <v-checkbox
          :color="primaryBtnColor"
          v-model="inputObj.noiseAndPopulation"
          :value="item"
          hide-details
          density="compact"
        ></v-checkbox>
        <div style="width: 100%">
          {{ item }}
        </div>
      </div>
    </div>
  </v-col>
  <v-col
    cols="12"
    class="pb-0"
    style="display: flex; align-items: center; gap: 5%"
  >
    <div style="font-size: 16px; font-weight: bold; display: flex; gap: 5px">
      Level
      <!-- <div style="color: red">*</div> -->
    </div>
    <div style="display: flex; gap: 5px; flex-wrap: wrap; font-size: 15px">
      <div
        v-for="(item, idx) in levelTypes"
        :key="idx"
        style="
          display: flex;
          gap: 10px;
          align-items: center;
          width: fit-content;
        "
      >
        <v-checkbox
          :color="primaryBtnColor"
          v-model="inputObj.level"
          :value="item"
          hide-details
          density="compact"
        ></v-checkbox>
        <div style="width: 100%">
          {{ item }}
        </div>
      </div>
    </div>
  </v-col>

  <v-col
    cols="12"
    class="pb-0"
    style="display: flex; align-items: center; gap: 5%"
  >
    <div style="font-size: 16px; font-weight: bold; display: flex; gap: 5px">
      Views
      <!-- <div style="color: red">*</div> -->
    </div>
    <div
      style="
        display: flex;
        gap: 5px;
        flex-wrap: wrap;
        font-size: 15px;
        width: 100%;
      "
    >
      <v-combobox
        density="compact"
        variant="outlined"
        v-model="inputObj.views"
        hide-details
        multiple
        placeholder="Views"
        :items="['Sea View', 'Mountain View', 'River View', 'Paddy Field View']"
      ></v-combobox>
    </div>
  </v-col>
  <v-col
    cols="12"
    class="pb-0"
    style="display: flex; align-items: center; gap: 5%"
  >
    <div style="font-size: 16px; font-weight: bold; display: flex; gap: 5px">
      Road Condition
      <!-- <div style="color: red">*</div> -->
    </div>
    <div style="display: flex; gap: 5px; flex-wrap: wrap; font-size: 15px">
      <div
        v-for="(item, idx) in roadAccessTypes"
        :key="idx"
        style="
          display: flex;
          gap: 10px;
          align-items: center;
          width: fit-content;
        "
      >
        <v-checkbox
          :color="primaryBtnColor"
          v-model="inputObj.accessRoad"
          :value="item"
          hide-details
          density="compact"
        ></v-checkbox>
        <div style="width: 100%">
          {{ item }}
        </div>
      </div>
    </div>
  </v-col>
  <v-col
    cols="12"
    class="pb-0"
    style="display: flex; align-items: center; gap: 5%"
  >
    <div style="font-size: 16px; font-weight: bold; display: flex; gap: 5px">
      Other
      <!-- <div style="color: red">*</div> -->
    </div>
    <div style="display: flex; gap: 5px; flex-wrap: wrap; font-size: 15px">
      <div
        v-for="(item, idx) in otherTypes"
        :key="idx"
        style="
          display: flex;
          gap: 10px;
          align-items: center;
          width: fit-content;
        "
      >
        <v-checkbox
          :color="primaryBtnColor"
          v-model="inputObj.utilitiesAndInfrastructure"
          :value="item"
          hide-details
          density="compact"
        ></v-checkbox>
        <div style="width: 100%">
          {{ item }}
        </div>
      </div>
    </div>
  </v-col>
  <v-col
    cols="12"
    class="pb-0"
    style="display: flex; align-items: center; gap: 5%"
  >
    <div style="font-size: 16px; font-weight: bold; display: flex; gap: 5px">
      Boundries
      <!-- <div style="color: red">*</div> -->
    </div>
    <div style="display: flex; gap: 5px; flex-wrap: wrap; font-size: 15px">
      <div
        v-for="(item, idx) in boundriesTypes"
        :key="idx"
        style="
          display: flex;
          gap: 10px;
          align-items: center;
          width: fit-content;
        "
      >
        <v-checkbox
          :color="primaryBtnColor"
          v-model="inputObj.boundaries"
          :value="item"
          hide-details
          density="compact"
        ></v-checkbox>
        <div style="width: 100%">
          {{ item }}
        </div>
      </div>
    </div>
  </v-col>
  <v-col
    cols="12"
    class="pb-0"
    style="display: flex; align-items: center; gap: 5%"
  >
    <div style="font-size: 16px; font-weight: bold; display: flex; gap: 5px">
      Soil Condition
      <!-- <div style="color: red">*</div> -->
    </div>
    <div style="display: flex; gap: 5px; flex-wrap: wrap; font-size: 15px">
      <div
        v-for="(item, idx) in soilConditionTypes"
        :key="idx"
        style="
          display: flex;
          gap: 10px;
          align-items: center;
          width: fit-content;
        "
      >
        <v-checkbox
          :color="primaryBtnColor"
          v-model="inputObj.soilCondition"
          :value="item"
          hide-details
          density="compact"
        ></v-checkbox>
        <div style="width: 100%">
          {{ item }}
        </div>
      </div>
    </div>
  </v-col>
  <SetAcceptableLocation
    :title="'Set Acceptable Locations'"
    :locationSelectTopic="'Select Locations'"
    :isRadiusInputAvailable="true"
    :showLoactionsDialog="showLoactionsDialog"
    :locationPinsLimit="1"
    :selectedLocationObj="selectedLocationObj"
    @close-dialog-set-location="closeAddLocationsDialog"
    @set-locations-emitted="setLocationsTriggered"
  />
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import Service from "@/services/api.service";
import SetAcceptableLocation from "@/components/SetAcceptableLocation.vue";
import EventBus from "@/commons/EventBus";
import { PropertyTypeEnums, UserRoleEnums } from "@/commons/enums";
import { mapActions } from "vuex";
import SubCategoriesJson from "@/components/defaultJsons/subCategoriesJson.json";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      primaryBtnColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      inputObj: {},
      showLoactionsDialog: false,
      selectedLocationObj: {},
      apartmentProjectList: [],
      transactionTypes: [
        {
          name: "Rent",
          value: "RENT",
        },
        {
          name: "Buy",
          value: "BUY",
        },
      ],
      neighbourhoodTypes: ["Residential", "Industrial", "Other"],
      noiseAndPopulationTypes: ["Insignificant", "Medium", "High"],
      landShapeTypes: [
        {
          name: "Square",
          svg: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="4" y="4" width="16" height="16" stroke="black" stroke-width="2"/>
          </svg>`,
        },
        {
          name: "Rectangle",
          svg: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="7" width="18" height="10" stroke="black" stroke-width="2"/>
          </svg>`,
        },
        {
          name: "Trapezoid",
          svg: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="6,18 18,18 20,6 4,6" stroke="black" stroke-width="2" fill="none"/>
          </svg>`,
        },
        {
          name: "Parallelogram",
          svg: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="5,18 19,18 14,6 0,6" stroke="black" stroke-width="2" fill="none"/>
          </svg>`,
        },
        {
          name: "Circle",
          svg: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="8" stroke="black" stroke-width="2"/>
          </svg>`,
        },
        {
          name: "Ellipse",
          svg: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="12" cy="12" rx="9" ry="6" stroke="black" stroke-width="2"/>
          </svg>`,
        },
        {
          name: "Rectangular Pentagon",
          svg: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="12,3 22,9 18,20 6,20 2,9" stroke="black" stroke-width="2" fill="none"/>
          </svg>`,
        },
        {
          name: "Triangle",
          svg: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="12,4 20,18 4,18" stroke="black" stroke-width="2" fill="none"/>
          </svg>`,
        },
        {
          name: "L Shape",
          svg: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 4 H12 V16 H20 V20 H4 Z" stroke="black" stroke-width="2" fill="none"/>
          </svg>`,
        },
      ],
      applicationTypes: [
        {
          name: "Residential",
          value: "RESIDENTIAL",
        },
        {
          name: "Agricultural",
          value: "AGRICULTURAL",
        },
        {
          name: "Commercial",
          value: "COMMERCIAL",
        },
        {
          name: "Semi Commercial",
          value: "SEMI_COMMERCIAL",
        },
        {
          name: "Main Road Facing",
          value: "MAIN_ROAD_FACING",
        },
      ],
      directionsTypes: [
        "North",
        "West",
        "East",
        "South",
        "North East",
        "North West",
        "South East",
        "South West",
      ],
      roadAccessTypes: [
        "Carpetted",
        "Tared",
        "Interlock Paved",
        "Concreted",
        "Gravel",
      ],
      levelTypes: ["Above", "Below"],
      headersLocation: [
        { title: "Location", key: "name" },
        { title: "City", key: "cities" },
        // { title: "Latitude", key: "latitude" },
        // { title: "Longitude", key: "longitude" },
        { title: "Radius", key: "radius" },
        { title: "Actions", key: "action" },
      ],
      otherTypes: [
        "Electricity",
        "Sewage and Drainage",
        "Well Water",
        "Pipe Borne Water",
      ],
      boundriesTypes: [
        "Parapet Wall",
        "Boundary Stones",
        "Permanent Fence",
        "Live Fence",
        "Undefined",
      ],
      soilConditionTypes: ["Natural Gravel", "Filled", "Marshy", "Sandy"],
      categoryList: [],
      minPriceError: false,
      maxPriceError: false,
      minPriceErrorMsg: "",
      maxPriceErrorMsg: "",
      minAreaPerchError: false,
      maxAreaPerchError: false,
      minAreaPerchErrorMsg: "",
      maxAreaPerchErrorMsg: "",
    };
  },
  components: {
    SetAcceptableLocation,
  },
  watch: {
    requestObj: {
      handler: function (val) {
        this.inputObj = val;
      },
      deep: true,
    },
  },
  props: {
    requestObj: Object,
    requirementList: Array,
    requirementMode: String,
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  methods: {
    ...mapActions(["setProcessing"]),
    setexpectedBudgetUnfocused() {
      if (this.inputObj.expectedBudget) {
        this.inputObj.budgetMin = this.inputObj.expectedBudget * 0.8; // 20% less
        this.inputObj.budgetMinFormatted = this.formatProperties(
          this.inputObj.budgetMin
        );
        this.inputObj.budgetMax = this.inputObj.expectedBudget * 1.2; // 20% more
        this.inputObj.budgetMaxFormatted = this.formatProperties(
          this.inputObj.budgetMax
        );
        this.validateMinPrice();
        this.validateMaxPrice();
      }
    },
    filterTransactionType(list) {
      if (
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        var tempArr = [];
        if (this.getUserDetails.propertyClass == PropertyTypeEnums.LAND) {
          tempArr = list.filter(
            (x) =>
              x.value ==
              this.checkBuyerRequirementTransactionType(
                this.getUserDetails.transactionType
              )
          );
        }
        return tempArr;
      } else {
        return list;
      }
    },
    checkBuyerRequirementTransactionType(type) {
      if (type == "SELL") {
        return "BUY";
      } else if (type == "RENT") {
        return "RENT";
      }
    },
    filterCategoryList(list) {
      if (
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        var tempArr = [];
        if (this.getUserDetails.propertyClass == PropertyTypeEnums.LAND) {
          for (let index = 0; index < list.length; index++) {
            const element = list[index];
            if (this.getUserDetails.categories.length > 0) {
              if (this.getUserDetails.categories.includes(element.value)) {
                tempArr.push(element);
              }
            } else {
              break;
            }
          }
        }
        return tempArr;
      } else {
        return list;
      }
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    isNumberPositive(e) {
      let char = String.fromCharCode(e.keyCode);
      if (/^[0-9]+$/.test(char)) return true;
      else e.preventDefault();
    },
    formatProperties(value) {
      if (value == 0) return "";
      else return value.toLocaleString("en-US");
    },
    onInput(event, propertyKey) {
      let input = event.target.value.replace(/[^0-9.]/g, "");
      if (input.length > 1 && input.startsWith("0")) {
        input = input.slice(1);
      }

      let [integer, decimal] = input.split(".");

      if (integer) {
        integer = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      }

      if (decimal) {
        decimal = decimal.substring(0, 2);
      }
      this.inputObj[propertyKey + "Formatted"] = decimal
        ? `${integer}.${decimal}`
        : integer;
      this.inputObj[propertyKey] = parseFloat(input) || 0;
    },
    blockFirstZero(event, propertyKey) {
      if (
        this.inputObj[propertyKey + "Formatted"].length === 0 &&
        event.key === "0"
      ) {
        event.preventDefault();
      }
    },
    removeSelectedArea(item) {
      var allocatedAreasArray = JSON.parse(
        JSON.stringify(this.inputObj.acceptableLocations)
      );
      var findIndex = allocatedAreasArray.findIndex(
        (x) => x.sortIndex == item.sortIndex
      );
      if (findIndex != -1) {
        this.inputObj.acceptableLocations.splice(findIndex, 1);
      }
    },
    landAreaPerchFilterChanged() {
      this.inputObj.landAreaPerchMax = 0;
      this.inputObj.landAreaPerchMin = 0;
      this.validateOnBlurAreaPerch();
    },
    budgetFilterChanged() {
      this.inputObj.budgetMax = 0;
      this.inputObj.budgetMin = 0;
      this.inputObj.budgetMaxFormatted = "";
      this.inputObj.budgetMinFormatted = "";
      this.inputObj.expectedBudget = 0;
      this.inputObj.expectedBudgetFormatted = "";
      this.validateMinPrice();
      this.validateMaxPrice();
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
    setLocationsTriggered(item) {
      if (item.locations.length > 0) {
        if (Object.keys(item.selectedLocationObj).length == 0) {
          item.locations.forEach((element) => {
            element.latitude = element.lat;
            element.longitude = element.lng;
            element.sortIndex = this.inputObj.acceptableLocations.length;
            this.inputObj.acceptableLocations.push(element);
          });
        } else {
          item.locations.forEach((element) => {
            element.latitude = element.lat;
            element.longitude = element.lng;
            element.sortIndex = item.selectedLocationObj.sortIndex;
            var findIndex = this.inputObj.acceptableLocations.findIndex(
              (x) => x.sortIndex == item.selectedLocationObj.sortIndex
            );
            if (findIndex != -1) {
              this.inputObj.acceptableLocations[findIndex] = element;
            }
          });
        }
      }
    },
    createBuyerRequirement() {
      this.setProcessing(true);
      this.inputObj.name = "RQ " + (this.requirementList.length + 1);
      const options = {
        data: this.inputObj,
      };

      Service.createBuyerRequirement(
        options,
        (response) => {
          if (response.data) {
            EventBus.emit("refresh-buyer-requirement-list", {
              id: response.data.buyerRequirementId,
              transactionType: response.data.transactionType,
            });
            this.inputObj.buyerRequirementId = response.data.buyerRequirementId;
          }
        },
        (error) => {
          console.log("error", error);
          this.setProcessing(false);
        }
      );
    },
    updateBuyerRequirement() {
      this.setProcessing(true);
      //   this.inputObj.name = "RQ " + (this.requirementList.length + 1);
      const options = {
        data: this.inputObj,
      };

      Service.updateBuyerRequirement(
        options,
        (response) => {
          if (response.data) {
            EventBus.emit("refresh-buyer-requirement-list", {
              id: response.data.buyerRequirementId,
              transactionType: response.data.transactionType,
            });
          }
        },
        (error) => {
          console.log("error", error);
          this.setProcessing(false);
        }
      );
    },
    searchClicked(propertyClass) {
      if (propertyClass == PropertyTypeEnums.LAND) {
        if (
          this.minPriceError ||
          this.maxPriceError ||
          this.minAreaPerchError ||
          this.maxAreaPerchError
        ) {
          // console.log("ERRORR---", this.minPriceError, this.maxPriceError);
          this.scrollIntoErrorField();
        } else {
          if (this.requirementMode == "NEW") this.createBuyerRequirement();
          else this.updateBuyerRequirement();
        }
      }
    },
    scrollIntoErrorField() {
      setTimeout(() => {
        const errorField = document.querySelector(
          ".custom-error-field .v-field--error:not(.v-field--disabled) .v-field__outline"
        );
        if (errorField) {
          // Scroll the element into view smoothly and align it to the center
          errorField.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 100);
    },
    validateOnBlur() {
      this.validateMinPrice();
      this.validateMaxPrice();
    },
    validateMinPrice() {
      if (this.inputObj.expectedBudget && this.inputObj.expectedBudget !== 0) {
        if (!this.inputObj.budgetMin || this.inputObj.budgetMin <= 0) {
          this.minPriceError = true;
          this.minPriceErrorMsg = "Minimum Budget cannot be empty or 0.";
        } else if (this.inputObj.budgetMin > this.inputObj.expectedBudget) {
          this.minPriceError = true;
          this.minPriceErrorMsg =
            "Minimum Budget cannot be greater than Expected Budget.";
        } else {
          this.minPriceError = false;
          this.minPriceErrorMsg = "";
        }
      } else if (
        this.inputObj.budgetFilter &&
        (!this.inputObj.expectedBudget || this.inputObj.expectedBudget == 0)
      ) {
        if (!this.inputObj.budgetMin || this.inputObj.budgetMin <= 0) {
          this.minPriceError = true;
          this.minPriceErrorMsg = "Minimum Budget cannot be empty or 0.";
        } else if (this.inputObj.budgetMax) {
          if (this.inputObj.budgetMin >= this.inputObj.budgetMax) {
            this.minPriceError = true;
            this.minPriceErrorMsg =
              "Minimum Budget cannot be greater than or equal to Maximum Budget.";
          } else {
            this.minPriceError = false;
            this.minPriceErrorMsg = "";
          }
        } else {
          this.minPriceError = false;
          this.minPriceErrorMsg = "";
        }
      } else {
        this.minPriceError = false;
        this.minPriceErrorMsg = "";
      }
    },
    validateMaxPrice() {
      if (this.inputObj.expectedBudget && this.inputObj.expectedBudget !== 0) {
        if (!this.inputObj.budgetMax) {
          this.maxPriceError = true;
          this.maxPriceErrorMsg = "Maximum Budget cannot be empty.";
        } else if (this.inputObj.budgetMax < this.inputObj.expectedBudget) {
          this.maxPriceError = true;
          this.maxPriceErrorMsg =
            "Maximum Budget cannot be less than Expected Budget.";
        } else {
          this.maxPriceError = false;
          this.maxPriceErrorMsg = "";
        }
      } else if (
        this.inputObj.budgetFilter &&
        (!this.inputObj.expectedBudget || this.inputObj.expectedBudget == 0)
      ) {
        if (!this.inputObj.budgetMax) {
          this.maxPriceError = true;
          this.maxPriceErrorMsg = "Maximum Budget cannot be empty.";
        } else if (this.inputObj.budgetMin) {
          if (this.inputObj.budgetMax <= this.inputObj.budgetMin) {
            this.maxPriceError = true;
            this.maxPriceErrorMsg =
              "Maximum Budget cannot be less than or equal to Minimum Budget.";
          } else {
            this.maxPriceError = false;
            this.maxPriceErrorMsg = "";
          }
        } else {
          this.minPriceError = false;
          this.minPriceErrorMsg = "";
        }
      } else {
        this.maxPriceError = false;
        this.maxPriceErrorMsg = "";
      }
    },
    validateOnBlurAreaPerch() {
      this.validateMinAreaPerch();
      this.validateMaxAreaPerch();
    },
    validateMinAreaPerch() {
      if (this.inputObj.landAreaPerchFilter) {
        if (
          !this.inputObj.landAreaPerchMin ||
          this.inputObj.landAreaPerchMin <= 0
        ) {
          this.minAreaPerchError = true;
          this.minAreaPerchErrorMsg =
            "Minimum Extent Perches cannot be empty or 0.";
        } else if (
          this.inputObj.landAreaPerchMax ||
          this.inputObj.landAreaPerchMax == 0
        ) {
          if (
            this.inputObj.landAreaPerchMin >= this.inputObj.landAreaPerchMax
          ) {
            this.minAreaPerchError = true;
            this.minAreaPerchErrorMsg =
              "Minimum Extent Perches cannot be greater than or equal to Maximum Extent Perches.";
          } else {
            this.minAreaPerchError = false;
            this.minAreaPerchErrorMsg = "";
          }
        } else {
          this.minAreaPerchError = false;
          this.minAreaPerchErrorMsg = "";
        }
      } else {
        this.minAreaPerchError = false;
        this.minAreaPerchErrorMsg = "";
      }
    },
    validateMaxAreaPerch() {
      if (this.inputObj.landAreaPerchFilter) {
        if (!this.inputObj.landAreaPerchMax) {
          this.maxAreaPerchError = true;
          this.maxAreaPerchErrorMsg = "Maximum Extent Perches cannot be empty.";
        } else if (
          this.inputObj.landAreaPerchMin ||
          this.inputObj.landAreaPerchMin == 0
        ) {
          if (
            this.inputObj.landAreaPerchMax <= this.inputObj.landAreaPerchMin
          ) {
            this.maxAreaPerchError = true;
            this.maxAreaPerchErrorMsg =
              "Maximum Extent Perches cannot be less than or equal to Minimum Extent Perches.";
          } else {
            this.maxAreaPerchError = false;
            this.maxAreaPerchErrorMsg = "";
          }
        } else {
          this.maxAreaPerchError = false;
          this.maxAreaPerchErrorMsg = "";
        }
      } else {
        this.maxAreaPerchError = false;
        this.maxAreaPerchErrorMsg = "";
      }
    },
  },
  created() {
    this.inputObj = this.requestObj;
    this.categoryList = JSON.parse(JSON.stringify(SubCategoriesJson))[
      this.inputObj.propertyClass
    ];
  },
  mounted() {
    EventBus.on("search-clicked-emitted", this.searchClicked);
  },
  beforeUnmount() {
    EventBus.off("search-clicked-emitted", this.searchClicked);
  },
};
</script>

<style>
</style>