<template>
  <v-dialog v-model="dialog" max-width="100vw" height="100vh" persistent>
    <v-card
      class="pa-2"
      style="display: flex; flex-direction: column; flex: 1 0 auto"
    >
      <v-row
        class="rowContainerWrapper px-3"
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex: 0;
          font-weight: bold;
        "
      >
        <v-col
          cols="4"
          class="rowContainerWrapper pa-0"
          style="display: flex; flex-direction: column; flex: 1 0 auto"
        >
          <!-- <div style="font-size: 18px" class="main-txt-color-class" >
            {{
              buyerRequirementObjWithLimitedProperties.name
                ? buyerRequirementObjWithLimitedProperties.name +
                  " - Property List"
                : "RQ " + (requirementList.length + 1) + " - Property List"
            }}
          </div> -->
        
          <div v class="mr-4">
             <v-text-field
  v-model="requirementName"  
  style="font-size: 18px"
  class="main-txt-color-class"
  hide-details="auto"
  variant="outlined"
  density="compact"
  :rules="[v => !!v && v.trim().length > 0 || 'Requirement name is required']"
/>

          </div>
        </v-col>
        <v-col
          cols="8"
          class="rowContainerWrapper pa-0"
          style="display: flex; flex-direction: column; flex: 1 0 auto"
        >
          <v-row
            class="rowContainerWrapper pa-0"
            style="display: flex; flex: 1 0 auto; align-items: center"
          >
            <v-col
              cols="11"
              class="rowContainerWrapper pa-0"
              style="display: flex; flex-direction: column; flex: 1 0 auto"
            >
              <v-row
                class="rowContainerWrapper pa-0"
                style="
                  display: flex;
                  flex: 1 0 auto;
                  align-items: center;
                  gap: 5px;
                "
              >
                <v-select
                  :items="statuses"
                  width="130"
                  variant="outlined"
                  density="compact"
                  hide-details
                  label="Status"
                  v-model="filteredStatus"
                  @update:modelValue="filterStatusValueChanged"
                ></v-select>
                <v-row class="rowContainerWrapper d-flex align-center">
                  
                  Order By :
                  <v-checkbox
                    :color="primaryBtnColor"
                    label="Price"
                    v-model="orderBy"
                    multiple
                    :value="
                      requestObj.transactionType === 'RENT'
                        ? 'ori.rentFee desc'
                        : 'osi.price desc'
                    "
                    density="compact"
                    hide-details
                  ></v-checkbox>
                  <v-checkbox
                    :color="primaryBtnColor"
                    v-if="requestObj.propertyClass !== 'APARTMENT'"
                    label="Land Extent"
                    v-model="orderBy"
                    multiple
                    :value="
                      requestObj.propertyClass === 'HOUSE'
                        ? 'h.landAreaPerch desc'
                        : 'l.landAreaPerch desc'
                    "
                    density="compact"
                    hide-details
                  ></v-checkbox>
                  <v-checkbox
                    :color="primaryBtnColor"
                    v-if="requestObj.propertyClass !== 'LAND'"
                    label="Area Sqft"
                    v-model="orderBy"
                    multiple
                    :value="
                      requestObj.propertyClass === 'HOUSE'
                        ? 'h.houseAreaSqft desc'
                        : 'au.unitAreaSqft desc'
                    "
                    density="compact"
                    hide-details
                  ></v-checkbox>
 
                </v-row>
                <v-btn
                  @click="
                    refresh({
                      id: buyerRequirementId,
                      transactionType:
                        searchedTransactionType == 'RENT' ? 'RENT' : 'BUY',
                    })
                  "
                >
                  Apply
                </v-btn>
              </v-row>
            </v-col>
            <v-col
              cols="1"
              class="rowContainerWrapper pa-0"
              style="
                display: flex;
                flex-direction: column;
                flex: 1 0 auto;
                align-items: flex-end;
              "
            >
              <v-icon @click="closePopup"> mdi-close </v-icon>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper pt-2" style="flex: 1 0 auto">
        <v-col
          cols="4"
          class="rowContainerWrapper py-0"
          style="display: flex; flex-direction: column; flex: 1 0 auto"
        >
          <v-row
            class="rowContainerWrapper py-3 main-v-card-border-color-class"
            align="center"
            style="
              flex: 1 0 auto;
              overflow-y: auto;
              height: 100px;
              border-radius: 10px;
              align-content: flex-start;
              background-color: white;
            "
          >
            <!-- {{requestObj}} -->
            <v-col cols="12" class="pb-0 pt-0">
              <div
                style="
                  font-size: 16px;
                  font-weight: bold;
                  display: flex;
                  gap: 5px;
                "
              >
                Property Category
                <!-- <div style="color: red">*</div> -->
              </div>
              <v-radio-group
                inline
                hide-details
                v-model="requestObj.propertyClass"
                :disabled="requirementMode == 'EDIT'"
                @update:modelValue="propertyClassChanged"
              >
                <div
                  style="
                    display: flex;
                    gap: 5px;
                    flex-wrap: wrap;
                    align-items: center;
                    font-size: 15px;
                  "
                  v-for="(item, idx) in filterPropertyClasses(propertyClasses)"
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
            <ApartmentRequirementModifyForm
              v-if="requestObj.propertyClass == PropertyTypeEnums.APARTMENT"
              :requestObj="requestObj"
              :requirementList="requirementList"
              :requirementMode="requirementMode"
            />
            <HouseRequirementModifyForm
              v-if="requestObj.propertyClass == PropertyTypeEnums.HOUSE"
              :requestObj="requestObj"
              :requirementList="requirementList"
              :requirementMode="requirementMode"
            />
            <LandRequirementModifyForm
              v-if="requestObj.propertyClass == PropertyTypeEnums.LAND"
              :requestObj="requestObj"
              :requirementList="requirementList"
              :requirementMode="requirementMode"
            />
          </v-row>
          <v-row
            class="mx-0 mt-2 mb-0 py-2 main-v-card-border-color-class list-wrapper-background-color"
            style="flex: 0; border-radius: 10px"
            justify="center"
            align="center"
          >
            <v-btn
              class="main-btn-theme-class"
              variant="outlined"
              style="font-weight: 600; display: flex; background-color: white"
              :disabled="!requirementName"
              @click="searchClicked(requestObj.propertyClass)"
              >Search</v-btn
            >
          </v-row>
        </v-col>
        <v-col
          cols="8"
          class="rowContainerWrapper py-0"
          style="display: flex; flex-direction: column; flex: 1 0 auto"
        >
          <div
            style="
              display: flex;
              flex-direction: column;
              flex: 1 0 auto;
              width: 100%;
            "
          >
            <v-card
              variant="outlined"
              color="#cbcbcb"
              rounded="lg"
              style="
                background-color: white;
                display: flex;
                flex-direction: column;
                flex: 1 0 auto;
              "
            >
              <div
                style="
                  display: flex;
                  flex-direction: column;
                  flex: 1 0 auto;
                  color: #001d5a;
                "
              >
                <!-- {{selected}} -->
                <v-data-table
                  style="flex: 1 0 auto; height: 100px; overflow-y: auto"
                  v-model="selected"
                  v-model:expanded="expanded"
                  :headers="headers"
                  :loading="loading"
                  :items="paginatedItems"
                  :items-per-page="-1"
                  :fixed-header="true"
                  item-value="propertyId"
                  return-object
                  hide-default-footer
                  class="custom-table py-1"
                  hide-default-header
                  show-expand
                  show-select
                  select-strategy="page"
                  hover
                >
                  <!-- <template
                    v-slot:[`header.data-table-select`]="{
                      allSelected,
                      selectAll,
                      someSelected,
                    }"
                  >
                    <v-checkbox-btn
                      :indeterminate="someSelected && !allSelected"
                      :model-value="allSelected"
                      :color="primaryBtnColor"
                      @update:model-value="selectAll(!allSelected)"
                    ></v-checkbox-btn>
                  </template> -->

                  <template
                    v-slot:[`item.data-table-select`]="{
                      internalItem,
                      isSelected,
                      toggleSelect,
                    }"
                  >
                    <!-- {{ internalItem.value.allDetails.share }} -->
                    <v-checkbox-btn
                      v-if="
                        !internalItem.value.allDetails.share &&
                        internalItem.value.otherDetails &&
                        internalItem.value.otherDetails.contactPersonName !=
                          'Primary Agent'
                      "
                      style="scale: 1.3"
                      :model-value="isSelected(internalItem)"
                      :color="primaryBtnColor"
                      @update:model-value="toggleSelect(internalItem)"
                    ></v-checkbox-btn>
                    <v-checkbox-btn
                      v-else
                      style="scale: 1.3"
                      :model-value="internalItem.value.allDetails.share"
                      :color="secondaryBtnColor"
                      readonly
                    ></v-checkbox-btn>
                  </template>
                  <template v-slot:[`item.image`]="{ item }">
                    <!-- <img :src="item.image" style="width: 50px; height: 50px" /> -->

                    <TableThumbnailImageComponent :item="item" />
                  </template>
                  <template v-slot:[`item.propertyItemCol`]="{ item }">
                    <v-tooltip
                      v-if="trueAttributes.length > 0"
                      class="custom-tooltip"
                    >
                      <template v-slot:activator="{ props }">
                        <span v-bind="props">
                          <h3 class="mb-0">
                            {{ "City: " + item.propertyItemCol.city }}
                          </h3>
                        <strong style="font-weight: bold;">{{(requestObj.propertyClass == "APARTMENT" ?
                              "Project: " +
                              item.propertyItemCol.projectName +
                              " , " :"") }} </strong>
                             <P class="mb-0">
                             
                             <strong>{{ item.propertyItemCol.propertyId }}</strong>
                       
                         
                            {{
                              
                              item.propertyItemCol.budget +
                              (requestObj.propertyClass !== "LAND"
                                ? " , Area Sqft: " +
                                   item.propertyItemCol.areaSqft || ""
                                : "" ) +
                              (requestObj.propertyClass !== "APARTMENT"
                                ? " , Land Extent: " +
                                  item.propertyItemCol.landExtent
                                : "")
                            }}
                          </P> 

                    
                          <!-- <h4 class="mb-0" v-if="item.propertyItemCol.name">
                      {{ "Name: " + item.propertyItemCol.name }}
                    </h4> -->
                          <!-- <h4 class="mb-0">
                            {{ item.propertyItemCol.budget }}
                          </h4>
                          <h4 class="mb-0">
                            {{ "Area Sqft: " +item.propertyItemCol.areaSqft }}
                          </h4>
                          <h4 class="mb-0">
                            {{ "Extent: " +item.propertyItemCol.landExtent }}
                          </h4> -->
                      
                        </span>
                      </template>

                      <v-card
                        class="pa-3"
                        elevation="3"
                        style="
                          background-color: #faefce;
                          color: #e74b02;
                          width: 100%;
                          max-width: none;
                          min-width: 200px;
                          min-height: 100%;
                        "
                      >
                        <!-- <v-card-title>City Details</v-card-title> -->
                        <v-card-text>
                          <div
                            v-for="(requirement, index) in trueAttributes"
                            :key="index"
                            class="mt-1"
                          >
                            <div
                              v-if="requirement.value === 'age'"
                              class="d-flex"
                            >
                              <strong>{{ requirement.label }} : </strong>
                              <p class="ml-1">
                                {{
                                  claculateAge(
                                    item.allDetails.yearOfConstruction
                                  )
                                }}
                              </p>
                            </div>
                            <div v-else class="d-flex">
                              <strong
                                v-if="
                                  (requestObj.propertyClass === 'APARTMENT' &&
                                    requirement.label === 'Parking Spaces') ||
                                  requirement.label != 'Parking Spaces'
                                "
                                class="ml-1"
                              >
                                {{ requirement.label }} :
                              </strong>
                              <input
                                type="checkbox"
                                class="ml-1"
                                v-if="
                                  typeof getNestedValue(
                                    item.allDetails,
                                    requirement.type
                                  ) === 'boolean'
                                "
                                :checked="
                                  getNestedValue(
                                    item.allDetails,
                                    requirement.type
                                  )
                                "
                              />

                              <ul
                                v-else-if="
                                  Array.isArray(
                                    getNestedValue(
                                      item.allDetails,
                                      requirement.type
                                    )
                                  )
                                "
                                class="d-flex"
                                style="list-style-type: none; gap: 8px"
                              >
                                <li
                                  v-for="(val, index) in getNestedValue(
                                    item.allDetails,
                                    requirement.type
                                  )"
                                  :key="index"
                                  class="ml-2"
                                >
                                  {{ val }}
                                </li>
                              </ul>
                              <p v-else>
                                {{
                                  getNestedValue(
                                    item.allDetails,
                                    requirement.type
                                  )
                                }}
                              </p>
                            </div>
                          </div>
                        </v-card-text>
                      </v-card>
                    </v-tooltip>
                    <div v-else>
    <h3 class="mb-0">
      Town: {{ item.propertyItemCol.city }}
    </h3>
    <strong v-if="requestObj.propertyClass == 'APARTMENT'">
      Project: {{ item.propertyItemCol.projectName }}
    </strong>
    <p class="mb-0">
      <strong>{{ item.propertyItemCol.propertyId }}</strong>
      {{ item.propertyItemCol.budget }}
      <span v-if="requestObj.propertyClass !== 'LAND'">
        , Area Sqft: {{ item.propertyItemCol.areaSqft }}
      </span>
      <span v-if="requestObj.propertyClass !== 'APARTMENT'">
        , Land Extent: {{ item.propertyItemCol.landExtent }}
      </span>
    </p>
  </div>
                  </template>

                  <!-- <template v-slot:[`item.otherDetails`]="{ item }" >
                 
                    <h4 class="mb-0"  style="text-align: right;">
                      {{
                        item.otherDetails.contactPersonContactNo
                          ? item.otherDetails.contactPersonName +
                            " - " +
                            item.otherDetails.contactPersonContactNo
                          : item.otherDetails.contactPersonName
                      }}
                    </h4>
                  </template> -->
                  <!-- <template v-slot:[`item.action`]="{ item }"
                    ><v-btn
                      v-if="
                        item.otherDetails &&
                        item.otherDetails.contactPersonName == 'Primary Agent'
                      "
                      variant="outlined"
                      hide-details
                    >
                      Request Permission
                    </v-btn>
                  </template> -->

                  <!-- <template v-slot:[`item.data-table-expand`]="{ item }">
                  <v-btn
                    v-if="item"
                    elevation="2"
                    style="cursor: pointer; padding: 5px"
                  >
                    <v-icon variant="outlined" hide-details>
                      mdi-arrow-down
                    </v-icon>
                  </v-btn>
                </template> -->
                  <template v-slot:expanded-row="{ columns, item }">
                    <tr v-if="item">
                      <td
                        :colspan="columns.length"
                        style="padding-left: 0; padding-right: 0"
                      >
                        <PropertyDetailsComponent
                          :isPublic="false"
                          :isBuyerRequirementMode="true"
                          :scrollNotNeeded="true"
                          :selectedProperty="item.allDetails"
                          :initSelectedTab="'PROPERTY_INFO'"
                          :showOnlySubTabs="true"
                        />
                      </td>
                    </tr>
                  </template>
                </v-data-table>
              </div>
            </v-card>
            <div
              style="
                display: flex;
                justify-content: space-between;
                align-items: center;
              "
              class="main-btn-theme-class"
            >
              <div>
                <!-- <v-btn
                  density="compact"
                  style="min-width: 0; padding: 0; margin: 5px"
                >
                  <v-icon style="min-width: 0; padding: 0">mdi-tune</v-icon>
                </v-btn>

                <v-btn
                  density="compact"
                  style="min-width: 0; padding: 0; margin: 5px"
                  @click="reloadList"
                >
                  <v-icon style="min-width: 0; padding: 0">mdi-refresh</v-icon>
                </v-btn> -->
              </div>

              <!-- <div class="d-flex align-center">
                Items per page:
                <v-select
                  v-model="itemsPerPage"
                  :items="[
                    { text: '20', value: 20 },
                    { text: '50', value: 50 },
                    { text: '100', value: 100 },
                    { text: '200', value: 200 },
                    { text: '500', value: 500 },
                    // { text: '1000', value: 1000 },
                    // { text: 'All', value: -1 },
                  ]"
                  item-title="text"
                  item-value="value"
                  variant="outlined"
                  density="compact"
                  hide-details
                  style="margin-left: 10px"
                  @update:model-value="reloadList"
                ></v-select>
              </div> -->

              <div>
                <div v-if="itemsPerPage != -1" class="pagination">
                  <v-btn
                    variant="text"
                    @click="firstPage"
                    :disabled="currentPage === 1"
                  >
                    <v-icon>mdi-page-first</v-icon>
                  </v-btn>
                  <v-btn
                    variant="text"
                    @click="prevPage"
                    :disabled="currentPage === 1"
                  >
                    <v-icon>mdi-chevron-left</v-icon>
                  </v-btn>
                  <span> {{ currentPage }} of {{ totalPages }}</span>
                  <v-btn
                    variant="text"
                    @click="nextPage"
                    :disabled="currentPage === totalPages"
                  >
                    <v-icon>mdi-chevron-right</v-icon>
                  </v-btn>
                  <v-btn
                    variant="text"
                    @click="lastPage"
                    :disabled="currentPage === totalPages"
                  >
                    <v-icon>mdi-page-last</v-icon>
                  </v-btn>
                </div>
              </div>
            </div>
            <v-row
              class="rowContainerWrapper"
              style="
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex: 0;
              "
            >
              <v-col class="px-0" cols="7">
     <div  v-if="orderBy.length > 0">
  <strong>Order By : </strong> 
      <span  v-for="(val, index) in orderBy" :key="val">
        {{ getLabelByValue(val) }}<span v-if="index !== orderBy.length -1"> -> </span>
      </span>
    </div>
                <div style="font-weight: bold">
                  Total items: {{ totalCount }}
                </div>
              </v-col>
              <v-col
                class="px-0"
                cols="5"
                style="
                  display: flex;
                  align-items: center;
                  justify-content: flex-end;
                  gap: 3%;
                "
              >
                <div style="font-weight: bold">
                  Selected items: {{ selected.length }}
                </div>
                <div style="font-weight: bold">
                  Already shared: {{ alreadyShared }}
                </div>
              </v-col>
            </v-row>
            <v-row
              class="rowContainerWrapper pa-2 main-v-card-border-color-class list-wrapper-background-color"
              style="flex: 0; border-radius: 10px"
              justify="space-between"
              align="center"
            >
              <v-text-field
                :value="
                  buyerRequirementId
                    ? domainUrl + '/#/public/' + buyerRequirementId
                    : ''
                "
                hide-details
                variant="outlined"
                density="compact"
                bg-color="white"
                readonly
              ></v-text-field>
              <v-btn
                class="ml-4 main-btn-theme-class"
                variant="outlined"
                style="font-weight: 600; display: flex; background-color: white"
                @click="shareProperties"
                :disabled="selected.length == 0"
                >Share</v-btn
              >
            </v-row>
          </div>
        </v-col>
      </v-row>
      <!-- {{ requestObj }} -->
    </v-card>
  </v-dialog>
    <LoadingComponent
        :loadingText="'Please Wait...'"
        :loading="loadingData" />
</template>

<script>
import PropertyDetailsComponent from "@/components/properties/PropertyDetailsComponent.vue";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import TableThumbnailImageComponent from "@/components/TableThumbnailImageComponent.vue";
import ApartmentBuyerRequirementCreateJson from "@/components/defaultJsons/apartmentBuyerRequirementCreateJson.json";
import HouseBuyerRequirementCreateJson from "@/components/defaultJsons/houseBuyerRequirementCreateJson.json";
import LandBuyerRequirementCreateJson from "@/components/defaultJsons/landBuyerRequirementCreateJson.json";
import Service from "@/services/api.service";
import ApartmentRequirementModifyForm from "@/components/buyers/ApartmentRequirementModifyForm.vue";
import EventBus from "@/commons/EventBus";
import { mapActions } from "vuex";
import { PropertyTypeEnums,PropertyStatusEnums,  UserRoleEnums } from "@/commons/enums";
import globals from "@/globals";
import HouseRequirementModifyForm from "@/components/buyers/HouseRequirementModifyForm.vue";
import LandRequirementModifyForm from "@/components/buyers/LandRequirementModifyForm.vue";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";

export default {
  data() {
    return {
      PropertyTypeEnums,
      primaryBtnColor: ColorVariables.mainTxtColor,
      secondaryBtnColor: ColorVariables.greyColor,
      dialog: false,
      loadingData:false,
      selected: [],
      expanded: [],
      requestObj: JSON.parse(
        JSON.stringify(ApartmentBuyerRequirementCreateJson)
      ),
      headers: [
        {
          title: "Image",
          key: "image",
          width: "120px",
        },
        {
          title: "Property Item",
          key: "propertyItemCol",
          minWidth: "300px",
        },
        // {
        //   title: "Other Details",
        //   key: "otherDetails",
        //   minWidth: "150px",
        // }, 
        {
          title: "Is Interest",
          key: "shareInterestStatus",
          minWidth: "150px",
        },
        {
          title: "",
          key: "data-table-expand",
          width: "20px",
        },
        {
          title: "Action",
          key: "action",
          minWidth: "100px",
        },
      ],
      loading: false,
      items: [],
      propertyClasses: [
        { name: "Land", value: PropertyTypeEnums.LAND },
        {
          name: "Commercial Property",
          value: PropertyTypeEnums.COMMERCIAL_PROPERTY,
        },
        { name: "House", value: PropertyTypeEnums.HOUSE },
        { name: "Apartment", value: PropertyTypeEnums.APARTMENT },
      ],
      buyerRequirementId: "",
      searchedTransactionType: "",
      propertyDetailObj: null,
      trueAttributes: [],
      valueMappingAttributes: [],
      sellerObj: {},
      sellerVal: "",
      totalCount: 0,
      currentPage: 1,
      itemsPerPage: 50,
      statuses: [
        "READY_TO_SELL",
        "REGISTERED",
        "PENDING",
        // "INACTIVE",
        // "TRANSACTION_PENDING",
        // "TRANSACTION_COMPLETED",
        // "SALE_CONFIRMED",
        // "BUYER_DECLINED",
        // "SOLD",
        // "INCOMPLETED",
        // "ALL",
      ],
      filteredStatus: "READY_TO_SELL",
      orderBy: [],
      requirementName:"",
      
    };
  },
  components: {
    PropertyDetailsComponent,
    TableThumbnailImageComponent,
    ApartmentRequirementModifyForm,
    HouseRequirementModifyForm,
    LandRequirementModifyForm,
    LoadingComponent

  },
  computed: {
    domainUrl() {
      // Combine protocol and host from window.location
      return `${window.location.protocol}//${window.location.host}`;
    },
    alreadyShared() {
      var sharedCount = 0;
      if (this.items.length > 0) {
        var sharedItems = this.items.filter((x) => x.allDetails.share == true);
        sharedCount = sharedItems.length;
      }
      return sharedCount;
    },
    totalPages() {
      return Math.ceil(this.totalCount / this.itemsPerPage);
    },
    paginatedItems() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.items.slice(start, end);
    },
     selectedLabels() {
      const labelsMap = [
        { value: this.requestObj.transactionType === 'RENT' ? 'ori.rentFee desc' : 'osi.price desc', label: 'Price' },
        { value: this.requestObj.propertyClass === 'HOUSE' ? 'h.landAreaPerch desc' : 'l.landAreaPerch desc', label: 'Land Extent' },
        { value: this.requestObj.propertyClass === 'HOUSE' ? 'h.houseAreaSqft desc' : 'au.unitAreaSqft desc', label: 'Area Sqft' },
      ];

      // Filter only selected values
      return labelsMap
        .filter(item => this.orderBy.includes(item.value))
        .map(item => item.label);
    },

    ...mapGetters(["getUser", "getUserDetails"]),

  },

  props: {
    showPropertyListDialog: Boolean,
    buyerId: String,
    requirementList: Array,
    buyerRequirementObjWithLimitedProperties: Object,
    requirementMode: String,
  },

  watch: {
    showPropertyListDialog: function (val) {
      if (val) {
        this.resetFilters();
        if (this.requirementMode == "EDIT") {
          this.getBuyerRequirement();
          this.buyerRequirementId =
            this.buyerRequirementObjWithLimitedProperties.buyerRequirementId;
          this.searchedTransactionType =
            this.buyerRequirementObjWithLimitedProperties.transactionType ==
            "BUY"
              ? "SELL"
              : "RENT";
          this.searchBuyerRequirementCount(this.buyerRequirementId);
          this.firstPage();
          this.searchBuyerRequirement(
            this.buyerRequirementId,
            this.searchedTransactionType,
            this.currentPage,
            this.itemsPerPage,
            true
          );
        } else {
          this.items = [];
          this.selected = [];
          if (
            this.checkUserPermissions([
              UserRoleEnums.BDE,
              UserRoleEnums.FRANCHISEE,
            ])
          ) {
            if (
              this.getUserDetails.propertyClass == PropertyTypeEnums.APARTMENT
            ) {
              this.requestObj = JSON.parse(
                JSON.stringify(ApartmentBuyerRequirementCreateJson)
              );
            } else if (
              this.getUserDetails.propertyClass == PropertyTypeEnums.HOUSE
            ) {
              this.requestObj = JSON.parse(
                JSON.stringify(HouseBuyerRequirementCreateJson)
              );
            } else if (
              this.getUserDetails.propertyClass == PropertyTypeEnums.LAND
            ) {
              this.requestObj = JSON.parse(
                JSON.stringify(LandBuyerRequirementCreateJson)
              );
            }
            this.requestObj.transactionType =
              this.setBuyerRequirementTransactionType(
                this.getUserDetails.transactionType
              );
          } else {
            this.requestObj = JSON.parse(
              JSON.stringify(ApartmentBuyerRequirementCreateJson)
            );
          }

          this.requestObj.buyerId = this.buyerId;
          this.buyerRequirementId = "";
          this.searchedTransactionType = "";
        }
        this.dialog = true;
        
        this.requirementName=this.buyerRequirementObjWithLimitedProperties.name ? this.buyerRequirementObjWithLimitedProperties.name: "RQ "+ (this.requirementList.length + 1);
      }

    },
  },
  mounted() {
    EventBus.on("refresh-buyer-requirement-list", this.refresh);
  },
  beforeUnmount() {
    EventBus.off("refresh-buyer-requirement-list", this.refresh);
    EventBus.off("property-detail-obj-emitted", (data) => {
      this.propertyDetailObj = data;
    });
  },
  created() {
    this.requestObj.buyerId = this.buyerId;
    EventBus.on("property-detail-obj-emitted", (data) => {
      this.propertyDetailObj = data;
      // console.log(this.propertyDetailObj);
    });
  },

  emits: ["close-dialog-property-list"],

  methods: {
    ...mapActions(["setProcessing"]),

    getNestedValue(obj, path) {
      // if (!path || typeof path !== 'string') return undefined;
      return path.split(".").reduce((acc, key) => acc && acc[key], obj);
    },
    filterPropertyClasses(list) {
      if (
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        var tempArr = [];
        if (this.getUserDetails.propertyClass == PropertyTypeEnums.APARTMENT) {
          tempArr = list.filter((x) => x.value == PropertyTypeEnums.APARTMENT);
        } else if (
          this.getUserDetails.propertyClass == PropertyTypeEnums.HOUSE
        ) {
          tempArr = list.filter((x) => x.value == PropertyTypeEnums.HOUSE);
        } else if (
          this.getUserDetails.propertyClass == PropertyTypeEnums.LAND
        ) {
          tempArr = list.filter((x) => x.value == PropertyTypeEnums.LAND);
        } else if (
          this.getUserDetails.propertyClass ==
          PropertyTypeEnums.COMMERCIAL_PROPERTY
        ) {
          tempArr = list.filter(
            (x) => x.value == PropertyTypeEnums.COMMERCIAL_PROPERTY
          );
        }
        return tempArr;
      } else {
        return list;
      }
    },
    setBuyerRequirementTransactionType(type) {
      if (type == "SELL") {
        return "BUY";
      } else if (type == "RENT") {
        return "RENT";
      }
    },
    formatProperties(value) {
      if (value == 0) return "";
      else return Math.round(value).toLocaleString("en-US");
    },
    propertyClassChanged() {
      if (this.requestObj.propertyClass == PropertyTypeEnums.APARTMENT) {
        this.requestObj = JSON.parse(
          JSON.stringify(ApartmentBuyerRequirementCreateJson)
        );
      } else if (this.requestObj.propertyClass == PropertyTypeEnums.HOUSE) {
        this.requestObj = JSON.parse(
          JSON.stringify(HouseBuyerRequirementCreateJson)
        );
      } else if (this.requestObj.propertyClass == PropertyTypeEnums.LAND) {
        this.requestObj = JSON.parse(
          JSON.stringify(LandBuyerRequirementCreateJson)
        );
      }
      this.items = [];
      this.selected = [];
      this.requestObj.buyerId = this.buyerId;
      this.buyerRequirementId = "";
      this.searchedTransactionType = "";
    },
    shareProperties() {
      this.setProcessing(true);
      var properties = [];
      this.selected.forEach((element) => {
        properties.push({ pid: element.propertyId });
      });
      const options = {
        id: this.buyerRequirementId,
        data: {
          properties: properties,
        },
      };

      Service.shareBuyerRequirement(
        options,
        (response) => {
          if (response) {
            this.Alert.success("Buyer requirement shared successfully!", false);
            this.selected = [];
            this.refresh({
              id: this.buyerRequirementId,
              transactionType:
                this.searchedTransactionType == "RENT" ? "RENT" : "BUY",
            });
            EventBus.emit(
              "refresh-buyer-requirement-list-for-share",
              this.buyerRequirementId
            );
            this.setProcessing(false);
          }
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.setProcessing(false);
        }
      );
    },
    getBuyerRequirement() {
      this.setProcessing(true);
      const options = {
        id: this.buyerRequirementObjWithLimitedProperties.buyerRequirementId,
        data: {},
      };

      Service.getBuyerRequirement(
        options,
        (response) => {
          if (response) {
            if (response.data.acceptableLocations.length > 0) {
              response.data.acceptableLocations.forEach((element) => {
                element.lng = element.longitude;
                element.lat = element.latitude;
              });
            }
            this.requestObj = response.data;

            this.requestObj.budgetMinFormatted = this.formatProperties(
              this.requestObj.budgetMin
            );
            this.requestObj.budgetMaxFormatted = this.formatProperties(
              this.requestObj.budgetMax
            );
            this.searchClicked(this.requestObj.propertyClass, false);
            this.setProcessing(false);
          }
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.setProcessing(false);
        }
      );
    },
    refresh(obj) {
      this.buyerRequirementId = obj.id;
      this.searchedTransactionType =
        obj.transactionType == "BUY" ? "SELL" : "RENT";
      this.searchBuyerRequirementCount(this.buyerRequirementId);
      this.firstPage();
      this.searchBuyerRequirement(
        this.buyerRequirementId,
        this.searchedTransactionType,
        this.currentPage,
        this.itemsPerPage,
        true
      );
    },
    setBudget(searchedTransactionType, item) {
      var returnBudget = 0;
      switch (searchedTransactionType) {
        case "SELL":
          returnBudget =
            Object.keys(item.sellInformation).length > 0
              ? item.sellInformation.price
              : 0;
          break;
        case "RENT":
          returnBudget =
            Object.keys(item.rentInformation).length > 0
              ? item.rentInformation.rentFee
              : 0;
          break;

        default:
          break;
      }
      return returnBudget;
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    async setSeller(item) {
      console.log("Item", item);
      this.setProcessing(true);

      // Wait for getSeller to complete before returning sellerVal
      const sellerVal = await this.getSeller(item);

      this.setProcessing(false);
      return sellerVal; // Return the updated seller value
    },

    async getSeller(item) {
      this.loadingData = true;
      const options = {
        id: item.sellerId,
        data: {},
      };

      return new Promise((resolve, reject) => {
        Service.getSeller(
          options,
          async (response) => {
            this.loadingData = false;
            this.sellerObj = response.data;

            // Wait for setContactPersonName to complete and update sellerVal
            this.sellerVal = await this.setContactPersonName(item);
            resolve(this.sellerVal); // Resolve the Promise with the updated value
          },
          (error) => {
            this.loadingData = false;
            this.Alert.error(
              error.response
                ? error.response.data.fault.description
                : "Something went wrong!",
              true
            );
            reject(error); // Reject the Promise if there's an error
          }
        );
      });
    },

    async setContactPersonName(item) {
      console.log("sellerObj", this.sellerObj.type);
      console.log("Item get seller", item);

      if (
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        if (this.getUserDetails.transactionType == "RENT") {
          if (item.rentAgentId == this.getUser.id) {
            if (item.sellerName.length > 0) {
              if (this.sellerObj.type == "COOPERATE") {
                this.sellerVal = item.sellerName;
              } else {
                this.sellerVal = item.sellerSalutation + " " + item.sellerName;
              }
            } else {
              this.sellerVal = "---";
            }
          } else {
            this.sellerVal = "Primary Agent";
          }
        } else if (this.getUserDetails.transactionType == "SELL") {
          if (item.sellAgentId == this.getUser.id) {
            if (item.sellerName.length > 0) {
              if (this.sellerObj.type == "COOPERATE") {
                this.sellerVal = item.sellerName;
              } else {
                this.sellerVal = item.sellerSalutation + " " + item.sellerName;
              }
            } else {
              this.sellerVal = "---";
            }
          } else {
            this.sellerVal = "Primary Agent";
          }
        }
      } else {
        if (item.sellerName.length > 0) {
          if (this.sellerObj.type == "COOPERATE") {
            this.sellerVal = item.sellerName;
          } else {
            this.sellerVal = item.sellerSalutation + " " + item.sellerName;
          }
        } else {
          this.sellerVal = "---";
        }
      }
      return this.sellerVal;
      //this.setProcessing(false);
    },
    setContactPersonContactNo(item) {
      if (
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        if (this.getUserDetails.transactionType == "RENT") {
          if (item.rentAgentId == this.getUser.id) {
            if (item.sellerMobile && item.sellerMobile.length > 0) {
              return item.sellerMobile;
            } else {
              return "---";
            }
          } else {
            if (item.rentAgentName.length > 0) {
              return (
                item.rentAgentSalutation +
                " " +
                item.rentAgentName +
                " - " +
                item.rentAgetMobile
              );
            } else {
              return "---";
            }
          }
        } else if (this.getUserDetails.transactionType == "SELL") {
          if (item.sellAgentId == this.getUser.id) {
            if (item.sellerMobile && item.sellerMobile.length > 0) {
              return item.sellerMobile;
            } else {
              return "---";
            }
          } else {
            if (item.sellAgentName.length > 0) {
              return (
                item.sellAgentSalutation +
                " " +
                item.sellAgentName +
                " - " +
                item.sellAgetMobile
              );
            } else {
              return "---";
            }
          }
        }
      } else {
        if (item.sellerMobile && item.sellerMobile.length > 0) {
          return item.sellerMobile;
        } else {
          return "---";
        }
      }
    },
    async getProject(projectId) {
      return new Promise((resolve, reject) => {
        const options = { id: projectId, data: {} };

        Service.getApartmentProject(
          options,
          (response) => {
            resolve(response.data); // Correctly return response data
          },
          (error) => {
            console.error(error);
            reject(error);
          }
        );
      });
    },
    searchBuyerRequirementCount(id) {
      const baseFilters = [];
      // this.setProcessing(true);
      this.loadingData=true;
      if (this.filteredStatus == PropertyStatusEnums.READY_TO_SELL) {
          baseFilters.push(
            {
              property: "p.status",
              value: this.filteredStatus,
              operator: this.FilteringOperators.STRING_EQUAL,
              groupingOperator: "AND"
            },
            {
              property: "p.availableAt",
              value: Math.floor(Date.now() / 1000),
              operator: this.FilteringOperators.LESS_THAN,
              groupingOperator: "AND",
            },

          );

        }
        else {
          baseFilters.push(
            {
              property: "p.status",
              value: this.filteredStatus,
              operator: this.FilteringOperators.STRING_EQUAL,
              groupingOperator: "AND"
            }
          );

        }
      const options = {
        id: id,
         
        data: {
      
          filterData: baseFilters,
          // orderFields: ["p.createdAt desc","p.propertyId desc"],
        },
      };
      // if (this.orderBy.length > 0) {
      //   const currentOrderBy = options.data.orderFields;
      //   options.data.orderFields = this.orderBy.concat(currentOrderBy);
      // }

      Service.searchBuyerRequirementCount(
        options,
        (response) => {
          this.totalCount = response.data.count;
           this.loadingData=false;
        },
        (error) => {
          this.setProcessing(false);
           this.loadingData=false;
          console.log("error", error);
        }
      );
    },
    async searchBuyerRequirement(
      id,
      searchedTransactionType,
      currentPage,
      itemsPerPage,
      reset = false
    ) {
      // this.setProcessing(true);
       this.loadingData=true;
       const baseFilters = [];
        if (this.filteredStatus == PropertyStatusEnums.READY_TO_SELL) {
          baseFilters.push(
            {
              property: "p.status",
              value: this.filteredStatus,
              operator: this.FilteringOperators.STRING_EQUAL,
              groupingOperator: "AND"
            },
            {
              property: "p.availableAt",
              value: Math.floor(Date.now() / 1000),
              operator: this.FilteringOperators.LESS_THAN,
              groupingOperator: "AND",
            },

          );

        }
        else {
          baseFilters.push(
            {
              property: "p.status",
              value: this.filteredStatus,
              operator: this.FilteringOperators.STRING_EQUAL,
              groupingOperator: "AND"
            }
          );

        }
      const options = {
        id: id,
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          filterData: baseFilters,
          orderFields: ["p.createdAt desc","p.propertyId desc"],
        },
      };
      if (this.orderBy.length > 0) {
        const currentOrderBy = options.data.orderFields;
        options.data.orderFields = this.orderBy.concat(currentOrderBy);
      }

      Service.searchBuyerRequirement(
        options,
        async (response) => {
          if (response.data) {
            if (reset) {
              this.selected = [];
              this.items = [];
            }

            if (response.data.length > 0) {
              response.data.sort((a, b) => b.share - a.share);

              for (const element of response.data) {
                var obj = {};
                obj.propertyItemCol = {
                  city: element.addressTown ? element.addressTown :"- -",
                  projectName: element.projectName
                    ? element.projectId + " - " + element.projectName
                    : "-- No Project --",
                  pid: element.pid,
                  propertyId: element.propertyId,
                  budget: CommonFunctions.numberWithCommas(
                          this.setBudget(searchedTransactionType, element) , "Rs" 
                        ),
                    // searchedTransactionType == "RENT"
                    //   ? CommonFunctions.numberWithCommas(
                    //       this.setBudget(searchedTransactionType, element)
                    //     ) + "/month"
                    //   : CommonFunctions.numberWithCommas(
                    //       this.setBudget(searchedTransactionType, element)
                    //     ), 
                  name:
                    element.propertyClass == PropertyTypeEnums.HOUSE
                      ? element.name || "---"
                      : "",
                  areaSqft:
                    element.propertyClass == PropertyTypeEnums.HOUSE
                      ? element.houseAreaSqft || 0
                      : element.propertyClass == PropertyTypeEnums.APARTMENT
                      ? element.unitAreaSqft || 0
                      : null,
                  landExtent:
                    element.propertyClass == PropertyTypeEnums.HOUSE ||
                    element.propertyClass == PropertyTypeEnums.LAND
                      ? element.landAreaPerch || 0
                      : null, // Only for HOUSE
                };

                obj.otherDetails = {
                  contactPersonName:
                    element.sellerType == "PERSONAL"
                      ? element.sellerSalutation + " " + element.sellerName
                      : element.sellerName,
                  contactPersonContactNo: element.sellerMobile,
                };

                // obj.otherDetails = {
                //   contactPersonName: await this.setSeller(element), // Ensures setSeller completes before moving to the next element
                //   contactPersonContactNo:
                //     this.setContactPersonContactNo(element),
                // };

                obj.allDetails = element;
                obj.propertyId = element.pid;
                obj.shareInterestStatus = element.shareInterestStatus;
                if (element.previewImageUrl)
                  obj.imageUrl = globals.API_URL + element.previewImageUrl;

                this.items.push(obj); // Add to the list after async operations are complete
              }
              
            }
            console.log(this.items)
            this.setProcessing(false);
             this.loadingData=false;
          }
        },
        (error) => {
          this.setProcessing(false);
           this.loadingData=false;
          console.log("error", error);
        }
      );
    },

    searchClicked(propertyClass, emit = true) {
    this.loadingData=true;

      console.log(
        "getBuyerRequirement" + JSON.stringify(this.requestObj, null, 2)
      );
      const labelMapping = {
        propertyClass: "Property Class",
        categories: "Categories",
        transactionType: "Sales Divition",
        acceptableLocations: "City",
        preferedProjectId: "Project Name",
        recommended: "Recommended",
        locationVerified: "Location Verified",
        age: "Age",
        budgetFilter: "Price",
        sqftAreaFilter: "Square Footage",
        foreignersOnly: "Foreigners Only",
        condition: "Condition",
        unitDirection: "Direction",
        furnishing: "Furniture",
        occupation: "Occupation",
        views: "Views",
        noOfRoomsFilter: "Number of Rooms",
        noOfAttachedBathroomsFilter: "Number of Attached Bathrooms",
        noOfParkingsFilter: "Parking Spaces",
        maidsRoom: "Maid's Room",
        maidToiletAndBathroom: "Maid's Bathroom",

        landAreaPerchFilter: "Land Area (perches)",
        electricity: "Electricity",
        application: "Application",
        houseDirection: "Direction",
        accessRoad: "Access Road",
        hotWater: "Hot Water",
        noOfFloorsFilter: "Multiple Floors",
        noOfCoveredParkings: "Number of Covered Parkings",
        noOfUnCoveredParkings: "Number of Uncovered Parkings",

        approvedSurveyPlan: "Approved Survey Plan",
        landShapes: "Land Shapes",
        floodRisk: "FloodR isk",
        neighbourhood: "Neighbourhood",
        direction: "Direction",
        noiseAndPopulation: "Noise And Population",
        level: "Level",
        utilitiesAndInfrastructure: "Utilities And Infrastructure",
        boundaries: "Boundaries",
        soilCondition: "SoilCondition",
      };

      const valueMapping = {
        propertyClass: "propertyClass",
        categories: "categories",
        transactionType: "rentOrSell",
        acceptableLocations: "dsDivision",
        preferedProjectId: "projectName",
        age: "age",
        recommended: "recommended",
        locationVerified: "locationVerified",
        budgetFilter:
          this.requestObj.transactionType === "RENT"
            ? "rentInformation.rentFee"
            : "sellInformation.price",
        sqftAreaFilter:
          this.requestObj.propertyClass === "APARTMENT"
            ? "unitAreaSqft"
            : "houseAreaSqft",
        foreignersOnly: "rentInformation.onlyForeigners",
        condition: "condition",
        unitDirection: "unitDirection",
        furnishing: "furniture",
        occupation: "occupation",
        views: "views",
        noOfRoomsFilter: "noOfRooms",
        noOfAttachedBathroomsFilter: "noOfAttachedBathrooms",
        noOfParkingsFilter: "noOfParkings",
        maidsRoom: "maidRoom",
        maidToiletAndBathroom: "maidRoom",
        // acceptableLocations:'dsDivision',

        landAreaPerchFilter: "landAreaPerch",
        electricity: "electricity",
        application: "application",
        houseDirection:
          this.requestObj.propertyClass === "HOUSE"
            ? "houseDirection"
            : "direction",
        accessRoad: "accessRoad",
        hotWater: "hotWater",
        noOfFloorsFilter: "noOfFloors",
        noOfCoveredParkings: "noOfCoveredParkings",
        noOfUnCoveredParkings: "noOfUnCoveredParkings",

        approvedSurveyPlan: "approvedSurveyPlan",
        landShapes: "landShape",
        floodRisk: "floodRisk",
        neighbourhood: "neighbourhood",
        direction: "direction",
        noiseAndPopulation: "noiseAndPopulation",
        level: "level",
        utilitiesAndInfrastructure: "utilitiesAndInfrastructure",
        boundaries: "boundaries",
        soilCondition: "soilCondition",
      };
      // this.trueAttributes = Object.entries(this.requestObj).reduce((acc, [key, value]) => {
      //   if (value==true) {
      //     acc.push({
      //       label: labelMapping[key] || key,
      //       value: key,
      //     });
      //   }
      //   return acc;
      // }, []);

      // this.valueMappingAttributes = Object.entries(this.requestObj).reduce((acc, [key, value]) => {
      //   if (value==true) {
      //     acc.push({
      //       label: valueMapping[key] || key,
      //       value: key,
      //     });
      //   }
      //   return acc;
      // }, []);
      this.trueAttributes = Object.entries(this.requestObj).reduce(
        (acc, [key, value]) => {
          // if ((value === true && key != 'lookForOther') || ["age", "preferedProjectId", "unitDirection", "condition", "furnishing", "occupation", "views"].includes(key)) {
          if (
            (value === true &&
              key !== "lookForOther" &&
              key !== "recommended" &&
              key !== "locationVerified") ||
            ([
              "age",
              // "recommended",
              // "locationVerified",
              "preferedProjectId",
              "unitDirection",
              "condition",
              "furnishing",
              "occupation",
              "views",
              "electricity",
              "houseDirection",
              "application",
              "accessRoad",
              // "noOfCoveredParkings",
              // "noOfUnCoveredParkings",
              "categories",
              "landShapes",
              "acceptableLocations",
              "noiseAndPopulation",
            ].includes(key) &&
              value !== undefined &&
              value !== null &&
              value !== "" &&
              !(Array.isArray(value) && value.length === 0))
          ) {
            acc.push({
              label: labelMapping[key],
              value: key,
              type: valueMapping[key], // Identifies it as a true attribute
            });
          }
          if (key === "noOfParkingsFilter" && value === true) {
            if (this.requestObj.noOfCoveredParkings != null) {
              acc.push({
                label: labelMapping["noOfCoveredParkings"],
                value: "noOfCoveredParkings",
                type: valueMapping["noOfCoveredParkings"],
              });
            }
            if (this.requestObj.noOfUnCoveredParkings != null) {
              acc.push({
                label: labelMapping["noOfUnCoveredParkings"],
                value: "noOfUnCoveredParkings",
                type: valueMapping["noOfUnCoveredParkings"],
              });
            }
          }
          return acc;
        },
        [] // Initial accumulator as an empty array
      );
      console.log(this.trueAttributes);

      if (emit) {
        console.log("requirementName", this.requirementName);
        this.loadingData=false;
        EventBus.emit("search-clicked-emitted", {
           propertyClass: propertyClass,
  requirementName: this.requirementName,
});
      }
    },
    onSelect(item, event) {
      this.selected.push(item);
      console.log(`Item` + item, this.selected, event.target.value);
    },
    closePopup() {
      this.dialog = false;
      this.$emit("close-dialog-property-list", this.dialog);
      this.items = [];
      this.buyerRequirementId = "";
      this.searchedTransactionType = "";
      this.selected = [];
      this.trueAttributes = [];
    },
    claculateAge(year) {
      // console.log("year", year);
      if (year === 0) return "---";
      if (!year) return null;
      const currentDate = new Date();
      var diffYears = currentDate.getFullYear() - year;
      if (diffYears == 0) {
        diffYears = "< 1";
      }
      return diffYears + " Years";
    },
    reloadList() {
      this.searchBuyerRequirement(
        this.buyerRequirementId,
        this.searchedTransactionType,
        this.currentPage,
        this.itemsPerPage
      );
    },
    firstPage() {
      this.currentPage = 1;
      // this.searchBuyerRequirement(
      //       this.buyerRequirementId,
      //       this.searchedTransactionType,
      //       this.currentPage,
      //       this.itemsPerPage
      //     );
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        // this.searchBuyerRequirement(
        //     this.buyerRequirementId,
        //     this.searchedTransactionType,
        //     this.currentPage,
        //     this.itemsPerPage
        //   );
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        const newPage = this.currentPage + 1;
        if (!this.areItemsLoadedForPage(newPage)) {
          this.searchBuyerRequirement(
            this.buyerRequirementId,
            this.searchedTransactionType,
            newPage,
            this.itemsPerPage
          );
        }
        this.currentPage = newPage;
      }
    },

    lastPage() {
      if (!this.areItemsLoadedForPage(this.totalPages)) {
        this.searchBuyerRequirement(
          this.buyerRequirementId,
          this.searchedTransactionType,
          this.totalPages,
          this.itemsPerPage
        );
      }
      this.currentPage = this.totalPages;
    },
    areItemsLoadedForPage(page) {
      const startIndex = (page - 1) * this.itemsPerPage;
      const expectedCount =
        page === this.totalPages
          ? this.totalCount - startIndex // May be less than itemsPerPage
          : this.itemsPerPage;

      return (
        this.items.slice(startIndex, startIndex + expectedCount).length ===
        expectedCount
      );
    },
    resetFilters() {
      this.filteredStatus = "READY_TO_SELL";
      this.orderBy = [];
    },
      getLabelByValue(val) {
      const map = {
        'ori.rentFee desc': 'Price',
        'osi.price desc': 'Price',
        'h.landAreaPerch desc': 'Land Extent',
        'l.landAreaPerch desc': 'Land Extent',
        'h.houseAreaSqft desc': 'Area Sqft',
        'au.unitAreaSqft desc': 'Area Sqft',
      };
      return map[val] || val;
    },
  },
};
</script>

<style scoped>
.custom-tooltip {
  --v-theme-surface-variant: #f5e6b8 !important;
}
</style>
