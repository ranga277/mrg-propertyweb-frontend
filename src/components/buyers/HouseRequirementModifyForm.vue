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
      Sales Division
      <!-- <div style="color: red">*</div> -->
    </div>
    <v-radio-group
      inline
      hide-details
      v-model="inputObj.transactionType"
      @update:modelValue="transactionTypeChanged"
    >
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
      Towns
    </div>
    <v-card
      class="pa-3 mb-3"
      variant="outlined"
      color="#cbcbcb"
      rounded="lg"
      v-if="inputObj.addressTowns.length > 0"
    >
      <v-data-table
        density="compact"
        :headers="townHeaders"
        :items="townItems"
        :fixed-header="true"
        class="custom-table"
        hide-default-footer
      >
        <template v-slot:[`item.action`]="props">
          <div
            v-if="props"
            style="display: flex; align-items: center; gap: 5%; flex-wrap: wrap"
          >
            <v-btn
              @click.stop="removeSelectedTown(props.item.name)"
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
      <div v-if="inputObj.addressTowns.length > 0">Add More</div>
      <v-btn
        variant="outlined"
        style="font-weight: bold"
        class="main-btn-color-class px-5"
        @click="openAddTownDialog"
        ><v-icon class="mr-3">mdi-plus-box</v-icon>
        Town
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
    <div style="font-size: 16px; font-weight: bold; display: flex; gap: 5px">
      Age
    </div>
    <div style="display: grid; grid-template-columns: 1fr 1fr">
      <v-text-field
        v-model="inputObj.age"
        variant="outlined"
        density="compact"
        persistent-counter
        placeholder="Age"
        bg-color="white"
        hide-details
        v-on:keypress="isNumberPositiveWithoutZero($event)"
      ></v-text-field>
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
        v-model="inputObj.sqftAreaFilter"
        :color="primaryBtnColor"
        hide-details
        density="compact"
        @update:modelValue="sqftAreaFilterChanged"
      ></v-checkbox>
      Square Feet Area
      <!-- <div style="color: red">*</div> -->
    </div>
  </v-col>
  <!-- <v-col cols="4" class="pb-0 pt-4">
              <v-range-slider
                v-model="sqftArea"
                step="10"
                :color="primaryBtnColor"
                thumb-label="always"
                hide-details
              ></v-range-slider>
            </v-col> -->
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
            v-model.number="inputObj.sqftAreaMin"
            type="number"
            min="0"
            variant="outlined"
            density="compact"
            persistent-counter
            placeholder="Number"
            bg-color="white"
            v-on:keypress="isNumberPositive($event)"
            :error="minSqftError"
            :error-messages="minSqftErrorMsg"
            @blur="validateOnBlurSqft"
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
            v-model.number="inputObj.sqftAreaMax"
            type="number"
            min="0"
            variant="outlined"
            density="compact"
            persistent-counter
            placeholder="Number"
            bg-color="white"
            v-on:keypress="isNumberPositive($event)"
            :error="maxSqftError"
            :error-messages="maxSqftErrorMsg"
            @blur="validateOnBlurSqft"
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
  <v-col
    cols="12"
    class="pb-0"
    style="display: flex; align-items: center; gap: 5%"
  >
    <div style="font-size: 16px; font-weight: bold; display: flex; gap: 5px">
      Electricity
      <!-- <div style="color: red">*</div> -->
    </div>
    <div style="display: flex; gap: 5px; flex-wrap: wrap; font-size: 15px">
      <div
        v-for="(item, idx) in electricityTypes"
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
          v-model="inputObj.electricity"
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
  <v-col cols="12" class="pb-0" v-if="inputObj.transactionType == 'RENT'">
    <div style="display: flex; gap: 5px; flex-wrap: wrap; align-items: center">
      <v-checkbox
        v-model="inputObj.foreignersOnly"
        :color="primaryBtnColor"
        hide-details
        density="compact"
      ></v-checkbox>
      <div style="font-weight: bold">Foreigners Only</div>
    </div>
  </v-col>
  <v-col
    cols="12"
    class="pb-0"
    style="display: flex; align-items: center; gap: 5%"
  >
    <div style="font-size: 16px; font-weight: bold; display: flex; gap: 5px">
      Condition
      <!-- <div style="color: red">*</div> -->
    </div>
    <div style="display: flex; gap: 5px; flex-wrap: wrap; font-size: 15px">
      <div
        v-for="(item, idx) in conditionTypes"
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
          v-model="inputObj.condition"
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
      House Direction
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
      Furnished
      <!-- <div style="color: red">*</div> -->
    </div>
    <div style="display: flex; gap: 5px; flex-wrap: wrap; font-size: 15px">
      <div
        v-for="(item, idx) in furnishingTypes"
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
          v-model="inputObj.furnishing"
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
        style="
          display: flex;
          gap: 10px;
          align-items: center;
          width: fit-content;
        "
      >
        <v-checkbox
          :color="primaryBtnColor"
          v-model="inputObj.hotWater"
          hide-details
          density="compact"
        ></v-checkbox>
        <div style="width: 100%">Hot Water</div>
      </div>
      <div
        style="
          display: flex;
          gap: 10px;
          align-items: center;
          width: fit-content;
        "
      >
        <v-checkbox
          :color="primaryBtnColor"
          v-model="inputObj.maidsRoom"
          hide-details
          density="compact"
        ></v-checkbox>
        <div style="width: 100%">Maids Room</div>
      </div>
      <div
        style="
          display: flex;
          gap: 10px;
          align-items: center;
          width: fit-content;
        "
      >
        <v-checkbox
          :color="primaryBtnColor"
          v-model="inputObj.maidToiletAndBathroom"
          hide-details
          density="compact"
        ></v-checkbox>
        <div style="width: 100%">Maids Toilet</div>
      </div>
    </div>
  </v-col>
  <v-col
    cols="12"
    class="pb-0"
    style="display: flex; align-items: center; gap: 5%"
  >
    <div style="display: flex; gap: 5px; flex-wrap: wrap; align-items: center">
      <v-checkbox
        v-model="inputObj.noOfFloorsFilter"
        :color="primaryBtnColor"
        hide-details
        density="compact"
        @update:modelValue="noOfFloorsFilterChanged"
      ></v-checkbox>
      <div style="font-weight: bold">Multiple Floors</div>
    </div>
    <div style="flex: 1 0 auto">
      <div
        style="
          font-size: 16px;
          font-weight: bold;
          padding-bottom: 5px;
          display: flex;
          gap: 5px;
        "
      >
        No of Floors
        <!-- <div style="color: red">*</div> -->
      </div>
      <div>
        <v-text-field
          v-model.number="inputObj.noOfFloors"
          type="number"
          variant="outlined"
          density="compact"
          persistent-counter
          placeholder="Number"
          bg-color="white"
          hide-details
          v-on:keypress="isNumberPositive($event)"
        ></v-text-field>
      </div>
    </div>
  </v-col>
  <v-col
    cols="12"
    class="pb-0"
    style="display: flex; align-items: center; gap: 5%"
  >
    <div style="display: flex; gap: 5px; flex-wrap: wrap; align-items: center">
      <v-checkbox
        v-model="inputObj.noOfRoomsFilter"
        :color="primaryBtnColor"
        hide-details
        density="compact"
        @update:modelValue="noOfRoomsFilterChanged"
      ></v-checkbox>
      <div style="font-weight: bold">Rooms</div>
    </div>
    <div style="flex: 1 0 auto">
      <div
        style="
          font-size: 16px;
          font-weight: bold;
          padding-bottom: 5px;
          display: flex;
          gap: 5px;
        "
      >
        No of Rooms
        <!-- <div style="color: red">*</div> -->
      </div>
      <div>
        <v-text-field
          v-model.number="inputObj.noOfRooms"
          type="number"
          variant="outlined"
          density="compact"
          persistent-counter
          placeholder="Number"
          bg-color="white"
          hide-details
          v-on:keypress="isNumberPositive($event)"
        ></v-text-field>
      </div>
    </div>
  </v-col>

  <v-col
    cols="12"
    class="pb-0"
    style="display: flex; align-items: center; gap: 5%"
  >
    <div style="display: flex; gap: 5px; flex-wrap: wrap; align-items: center">
      <v-checkbox
        v-model="inputObj.noOfAttachedBathroomsFilter"
        :color="primaryBtnColor"
        hide-details
        density="compact"
        @update:modelValue="noOfAttachedBathroomsFilterChanged"
      ></v-checkbox>
      <div style="font-weight: bold">Attached Bathrooms</div>
    </div>
    <div style="flex: 1 0 auto">
      <div
        style="
          font-size: 16px;
          font-weight: bold;
          padding-bottom: 5px;
          display: flex;
          gap: 5px;
        "
      >
        No of Attached Bathrooms
        <!-- <div style="color: red">*</div> -->
      </div>
      <div>
        <v-text-field
          v-model.number="inputObj.noOfAttachedBathrooms"
          type="number"
          variant="outlined"
          density="compact"
          persistent-counter
          placeholder="Number"
          bg-color="white"
          hide-details
          v-on:keypress="isNumberPositive($event)"
        ></v-text-field>
      </div>
    </div>
  </v-col>
  <v-col
    cols="12"
    class="pb-0"
    style="display: flex; align-items: center; gap: 5%"
  >
    <div style="display: flex; gap: 20px; align-items: center">
      <v-checkbox
        v-model="inputObj.noOfParkingsFilter"
        :color="primaryBtnColor"
        hide-details
        density="compact"
        @update:modelValue="noOfParkingsFilterChanged"
      ></v-checkbox>
      <div style="font-weight: bold">Parkings</div>
    </div>
    <div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 5%">
        <div>
          <div
            style="
              font-size: 16px;
              font-weight: bold;
              padding-bottom: 5px;
              display: flex;
              gap: 5px;
            "
          >
            Covered
            <!-- <div style="color: red">*</div> -->
          </div>
          <div>
            <v-text-field
              v-model.number="inputObj.noOfCoveredParkings"
              type="number"
              variant="outlined"
              density="compact"
              persistent-counter
              placeholder="Number"
              bg-color="white"
              hide-details
              v-on:keypress="isNumberPositive($event)"
            ></v-text-field>
          </div>
        </div>
        <div>
          <div
            style="
              font-size: 16px;
              font-weight: bold;
              padding-bottom: 5px;
              display: flex;
              gap: 5px;
            "
          >
            Uncovered
            <!-- <div style="color: red">*</div> -->
          </div>
          <div>
            <v-text-field
              v-model.number="inputObj.noOfUnCoveredParkings"
              type="number"
              variant="outlined"
              density="compact"
              persistent-counter
              placeholder="Number"
              bg-color="white"
              hide-details
              v-on:keypress="isNumberPositive($event)"
            ></v-text-field>
          </div>
        </div>
      </div>
    </div>
  </v-col>
  <v-dialog v-model="showTownDialog" max-width="368px">
    <v-card class="pa-2" style="border-radius: 5px">
      <v-col
        class="colContainerWrapper d-flex align-center justify-center pt-2"
        style="flex: 0"
      >
        <div class="pb-2" style="font-weight: bold">Add Town</div>
        <v-row
          class="rowContainerWrapper pa-2 pb-4 d-flex align-center justify-center"
          style="width: 100%"
        >
          <v-col class="pa-0" cols="4">
            <div>Select Town</div>
          </v-col>
          <v-col class="pa-0" cols="8">
            <v-autocomplete
              v-model="selectedTown"
              hide-details
              density="compact"
              variant="outlined"
              :items="availableTowns"
              placeholder="Select Town"
            >
            </v-autocomplete>
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center"
          style="flex: 0"
        >
          <v-btn
            color="white"
            class="warning-button pl-8 pr-8 mx-2"
            @click="closeDialog"
          >
            Cancel
          </v-btn>
          <v-btn
            color="white"
            class="active-button pl-8 pr-8 mx-2"
            @click="confirmDialog(selectedTown)"
          >
            Confirm
          </v-btn>
        </v-row>
      </v-col>
    </v-card>
  </v-dialog>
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
  <LoadingComponent
        :loadingText="'Please Wait...'"
        :loading="loading" />
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import Service from "@/services/api.service";
import SetAcceptableLocation from "@/components/SetAcceptableLocation.vue";
import EventBus from "@/commons/EventBus";
import { CommonEnums, PropertyTypeEnums, UserRoleEnums } from "@/commons/enums";
import { mapActions } from "vuex";
import SubCategoriesJson from "@/components/defaultJsons/subCategoriesJson.json";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";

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
      furnishingTypes: ["Furnished", "Semi Furnished", "Unfurnished"],
      // electricityTypes: ["3-Phase", "Single Phase"],
      electricityTypes: ["3-Phase"],
      conditionTypes: ["Brand New", "Refurbished", "Used"],
      applicationTypes: [
        {
          name: "Residential",
          value: "RESIDENTIAL",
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
      roadAccessTypes: ["Carpetted", "Concrete", "Gravel", "Interlock", "Tar"],
      otherTypes: ["Hot Water", "Maids Room", "Maids Toilet"],
      headersLocation: [
        { title: "Location", key: "name" },
        { title: "City", key: "cities" },
        // { title: "Latitude", key: "latitude" },
        // { title: "Longitude", key: "longitude" },
        { title: "Radius", key: "radius" },
        { title: "Actions", key: "action", sortable: false },
      ],
      townHeaders: [
        { title: "Town", key: "name" },
        { title: "Actions", key: "action", sortable: false },
      ],
      categoryList: [],
      minPriceError: false,
      maxPriceError: false,
      minPriceErrorMsg: "",
      maxPriceErrorMsg: "",
      minSqftError: false,
      maxSqftError: false,
      minSqftErrorMsg: "",
      maxSqftErrorMsg: "",
      minAreaPerchError: false,
      maxAreaPerchError: false,
      minAreaPerchErrorMsg: "",
      maxAreaPerchErrorMsg: "",
      showTownDialog: false,
      selectedTown: null,
      townsList: [],
      loading:false,
    };
  },
  components: {
    SetAcceptableLocation,
    LoadingComponent,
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
    townItems() {
      return this.inputObj.addressTowns.map((town) => ({ name: town }));
    },
    availableTowns() {
      return this.townsList.filter(
        (town) => !this.inputObj.addressTowns.includes(town)
      );
    },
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
        if (this.getUserDetails.propertyClass == PropertyTypeEnums.HOUSE) {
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
        if (this.getUserDetails.propertyClass == PropertyTypeEnums.HOUSE) {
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
    isNumberPositiveWithoutZero(e) {
      let char = String.fromCharCode(e.keyCode);
      if (!/^[0-9]$/.test(char)) {
        e.preventDefault();
        return;
      }
      let input = e.target.value;
      if (input.length === 0 && char === "0") {
        e.preventDefault();
      }
    },
    transactionTypeChanged() {
      this.inputObj.foreignersOnly = false;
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
    noOfFloorsFilterChanged() {
      if (!this.inputObj.noOfFloorsFilter) {
        this.inputObj.noOfFloors = 0;
      }
    },
    noOfRoomsFilterChanged() {
      if (!this.inputObj.noOfRoomsFilter) {
        this.inputObj.noOfRooms = 0;
      }
    },
    noOfAttachedBathroomsFilterChanged() {
      if (!this.inputObj.noOfAttachedBathroomsFilter) {
        this.inputObj.noOfAttachedBathrooms = 0;
      }
    },
    noOfParkingsFilterChanged() {
      if (!this.inputObj.noOfParkingsFilter) {
        this.inputObj.noOfCoveredParkings = 0;
        this.inputObj.noOfUnCoveredParkings = 0;
      }
    },
    sqftAreaFilterChanged() {
      this.inputObj.sqftAreaMax = 0;
      this.inputObj.sqftAreaMin = 0;
      this.validateOnBlurSqft();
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
    createBuyerRequirement(requirementName) {
      // this.setProcessing(true);
      this.loading=true;
      // this.inputObj.name = "RQ " + (this.requirementList.length + 1);
        this.inputObj.name = requirementName;
      const options = {
        data: this.inputObj,
      };

      Service.createBuyerRequirement(
        options,
        (response) => {
          if (response.data) {
             this.loading=false;
          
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
           this.loading=false;
        }
      );
    },
    updateBuyerRequirement(requirementName) {
      this.loading=true;
      // this.setProcessing(true);
      
        this.inputObj.name = requirementName;
      const options = {
        data: this.inputObj,
      };

      Service.updateBuyerRequirement(
        options,
        (response) => {
          if (response.data) {
              this.loading=false;
            EventBus.emit("refresh-buyer-requirement-list", {
              id: response.data.buyerRequirementId,
              transactionType: response.data.transactionType,
            });
          }
        },
        (error) => {
          console.log("error", error);
          this.loading=false;
          this.setProcessing(false);
        }
      );
    },
    searchClicked({ propertyClass, requirementName }) {
      if (propertyClass == PropertyTypeEnums.HOUSE) {
        if (
          this.minPriceError ||
          this.maxPriceError ||
          this.minSqftError ||
          this.maxSqftError ||
          this.minAreaPerchError ||
          this.maxAreaPerchError
        ) {
          // console.log("ERRORR---", this.minPriceError, this.maxPriceError);
          this.scrollIntoErrorField();
        } else {
          if (this.requirementMode == "NEW") this.createBuyerRequirement(requirementName);
          else this.updateBuyerRequirement(requirementName);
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
    validateOnBlurSqft() {
      this.validateMinSqft();
      this.validateMaxSqft();
    },
    validateMinSqft() {
      if (this.inputObj.sqftAreaFilter) {
        if (!this.inputObj.sqftAreaMin || this.inputObj.sqftAreaMin <= 0) {
          this.minSqftError = true;
          this.minSqftErrorMsg = "Minimum Sqft area cannot be empty or 0.";
        } else if (
          this.inputObj.sqftAreaMax ||
          this.inputObj.sqftAreaMax == 0
        ) {
          if (this.inputObj.sqftAreaMin >= this.inputObj.sqftAreaMax) {
            this.minSqftError = true;
            this.minSqftErrorMsg =
              "Minimum Sqft area cannot be greater than or equal to Maximum Sqft area.";
          } else {
            this.minSqftError = false;
            this.minSqftErrorMsg = "";
          }
        } else {
          this.minSqftError = false;
          this.minSqftErrorMsg = "";
        }
      } else {
        this.minSqftError = false;
        this.minSqftErrorMsg = "";
      }
    },
    validateMaxSqft() {
      if (this.inputObj.sqftAreaFilter) {
        if (!this.inputObj.sqftAreaMax) {
          this.maxSqftError = true;
          this.maxSqftErrorMsg = "Maximum Sqft area cannot be empty.";
        } else if (
          this.inputObj.sqftAreaMin ||
          this.inputObj.sqftAreaMin == 0
        ) {
          if (this.inputObj.sqftAreaMax <= this.inputObj.sqftAreaMin) {
            this.maxSqftError = true;
            this.maxSqftErrorMsg =
              "Maximum Sqft area cannot be less than or equal to Minimum Sqft area.";
          } else {
            this.maxSqftError = false;
            this.maxSqftErrorMsg = "";
          }
        } else {
          this.maxSqftError = false;
          this.maxSqftErrorMsg = "";
        }
      } else {
        this.maxSqftError = false;
        this.maxSqftErrorMsg = "";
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
    getCommon(mode, type) {
      this.setProcessing(true);
      const options = {
        data: {
          type: type,
        },
      };
      Service.getCommon(
        options,
        (res) => {
          // console.log(res.data);
          var data = res.data;
          if (type == CommonEnums.HOUSE_ADDRESS_TOWNS) {
            if (mode == "BOTH") {
              this.townsList = data;
            }
          }

          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    openAddTownDialog() {
      this.showTownDialog = true;
    },
    removeSelectedTown(townName) {
      this.inputObj.addressTowns = this.inputObj.addressTowns.filter((t) => t !== townName);
    },
    confirmDialog(town) {
      this.inputObj.addressTowns.push(town);
      console.log(this.inputObj.addressTowns);
      console.log(this.townItems);
      this.showTownDialog = false;
      this.selectedTown = null;
    },
    closeDialog() {
      this.showTownDialog = false;
      this.selectedTown = null;
    },
    isTownDisabled(town) {
      return this.inputObj.addressTowns.includes(town);
    },
  },
  created() {
    this.inputObj = this.requestObj;
    this.categoryList = JSON.parse(JSON.stringify(SubCategoriesJson))[
      this.inputObj.propertyClass
    ];
    this.getCommon("BOTH", CommonEnums.HOUSE_ADDRESS_TOWNS);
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