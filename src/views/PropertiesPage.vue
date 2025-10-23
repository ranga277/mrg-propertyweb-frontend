rentOrSell<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper" style="flex: 0">
      <v-col cols="12" class="colContainerWrapper px-3 pb-0">
        <div style="
            display: flex;
            justify-content: space-between;
            align-items: center;
          ">
          <!-- <div
            style="font-size: 30px; font-weight: bold"
            class="main-txt-color-class"
          >
            Properties
          </div> -->
          <!-- <div style="display: flex; gap: 20px">
                <div
                  style="
                    background-color: rgba(228, 238, 255, 1);
                    border-radius: 8px;
                    display: flex;
                    gap: 20px;
                    align-items: center;
                  "
                  class="px-4 py-2"
                >
                  <v-img
                    style="background-color: white; border-radius: 50px"
                    src="@/assets/img/lightModeIcon.svg"
                    width="30px"
                    height="30px"
                  ></v-img>
                  <v-img
                    style="background-color: white; border-radius: 50px"
                    src="@/assets/img/darkModeIcon.svg"
                    width="30px"
                    height="30px"
                  ></v-img>
                </div>
              </div> -->
        </div>

        <div style="display: flex; justify-content: flex-start; gap: 3%" v-if="
          checkUserPermissions([
            UserRoleEnums.CEO,
            UserRoleEnums.MANAGER,
            UserRoleEnums.DATA_ENTRY,
          ])
        ">
          <!-- <v-btn
            class="pa-3 main-btn-theme-class"
            variant="outlined"
            style="
              font-weight: 600;
              font-size: 18px;
              display: flex;
              background-color: white;
            "
            hide-details
            @click="goToAddPropertyPage"
          >
            <v-icon class="mr-3">mdi-plus-box</v-icon>
            New Property
          </v-btn> -->
          <!-- <div
            style="
              display: grid;
              grid-template-columns: 1fr 1fr;
              align-items: center;
              border-radius: 10px;
            "
            class="main-v-card-border-color-class pa-3 list-wrapper-background-color"
          >
            <div
              class="v-card-content-txt-color"
              style="font-size: 20px; font-weight: 600"
            >
              Add New
            </div>
            <v-btn
              class="pa-3 main-txt-color-class"
              variant="outlined"
              style="
                font-weight: 600;
                font-size: 18px;
                display: flex;
                background-color: white;
              "
              hide-details
              @click="goToAddPropertyPage"
            >
              <v-icon class="mr-3">mdi-plus-box</v-icon>
              Property
            </v-btn>
          </div> -->
          <!-- <div
            style="
              display: grid;
              grid-template-columns: 1fr 1fr;
              align-items: center;
              border-radius: 10px;
            "
            class="main-v-card-border-color-class pa-3 list-wrapper-background-color"
          >
            <div
              class="v-card-content-txt-color"
              style="font-size: 20px; font-weight: 600"
            >
              Edit / View
            </div>
            <v-btn
              class="pa-3 main-txt-color-class"
              variant="outlined"
              style="
                font-weight: 600;
                font-size: 18px;
                display: flex;
                background-color: white;
              "
              hide-details
              @click="goToProjectsPage"
            >
              <v-icon class="mr-3">mdi-eye</v-icon>
              Projects
            </v-btn>
          </div> -->
        </div>
      </v-col>
    </v-row>
    <v-row class="mb-5 mt-0 mx-0" style="flex: 0">
      <v-spacer></v-spacer>
      <v-tabs v-model="tabValue" :items="tabs" :color="primaryColor"
        style="background-color: white; border-radius: 10px">
        <template v-slot:tab="{ item }">
          <v-tab :value="item.value" :disabled="item.disabled" @click="tabValueChanged(item.value)">
            <div class="d-flex flex-column" style="font-weight: bold">
              <span>{{ item.name }}</span>
            </div>
          </v-tab>
        </template>
      </v-tabs>
      <v-spacer></v-spacer>

      <div style="display: flex; flex-direction: column; align-items: end" class="mr-3">
        <v-btn variant="outlined" class="px-4 mr-3" style="background-color: white; font-weight: bold"
          @click="getnextMonthAvailableListData(tabValue)">
          <!-- <v-icon class="mr-3">mdi-pencil</v-icon> -->
          {{ nextMonthAvailableCount }}</v-btn>

        <span>Available List</span>
      </div>
    </v-row>
    <div style="display: flex; align-items: start; flex-direction: row" class="mt-0 ml-5">
      <div class="ma-0 pa-0 mb-2" style="
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-direction: row;
        ">
        <div style="font-size: 14px; font-weight: bold">CA Status</div>
        <div :style="{
          width: '16px',
          height: '16px',
          borderRadius: '4px',
          backgroundColor: '#FFEB3B',
        }" class="mx-2"></div>
        <div style="font-size: 14px" class="mr-4">Sent</div>
        <div :style="{
          width: '16px',
          height: '16px',
          borderRadius: '4px',
          backgroundColor: '#8B4000',
        }" class="mx-2"></div>
        <div style="font-size: 14px" class="mr-4">Informed</div>
        <div :style="{
          width: '16px',
          height: '16px',
          borderRadius: '4px',
          backgroundColor: '#4CAF50',
        }" class="mx-2"></div>
        <div style="font-size: 14px" class="mr-4">Signed</div>
        <!-- <div style="font-size: 14px; font-weight: bold" class="ml-4 mr-2">
          Recommended 
        </div>
        <div :style="{
          width: '16px',
          height: '16px',
          borderRadius: '4px',
          backgroundColor: '#2196F3',
        }" class="mx-2"></div> -->
        <div style="font-size: 14px; font-weight: bold" class="ml-4 mr-2">
          INCOMPLETED
        </div>
        <div :style="{
          width: '32px',
          height: '16px',
          backgroundColor: '#8B0000',
        }" class="mx-2"></div>
        <div style="font-size: 14px; font-weight: bold" class="ml-4 mr-2">
          Attention Required
        </div>
        <div :style="{
          width: '32px',
          height: '16px',
          backgroundColor: '#FFCCCC',
        }" class="mx-2"></div>
        <div style="font-size: 14px; font-weight: bold" class="ml-4 mr-2">
          Available At
        </div>
        <div :style="{
          width: '32px',
          height: '16px',
          backgroundColor: '#FFE0B2',
        }" class="mx-2"></div>
      </div>
    </div>
    <v-row class="rowContainerWrapper pb-3 px-3">
      <div style="
          display: flex;
          flex-direction: column;
          flex: 1 0 auto;
          width: 100%;
          border-radius: 10px;
        " class="main-v-card-border-color-class list-wrapper-background-color">
        <!-- <div
          style="display: grid; grid-template-columns: 50% 50%"
          class="px-3 pt-4"
        >
          <div
            style="font-size: 20px; font-weight: 600"
            class="v-card-content-txt-color"
          >
            Property List
          </div>
        </div> -->
        <div   style="height: calc(100vh - 170px); overflow-y: auto;">
        <div class="pt-4 px-0 pl-4" style="display: flex; justify-content: start; align-items: center">
          <div style="border: 2px solid #cbcbcb; border-radius: 10px; width: 100%">
            <div style="
                display: flex;
                flex-direction: row;
                border-radius: 5px;
                background-color: white;
                width: 100%;
                border-radius: 10px;
              " class="pa-2 v-card-content-txt-color">
              <!-- Filter by button -->
              <div class="pr-2" style="
                  border-right: 1px solid #cbcbcb;
                  display: flex;
                  align-items: center;
                ">
                <!-- <div
                  style="
                    display: flex;
                    align-items: center;
                    font-weight: 700;
                    cursor: pointer;
                  "
                  :disabled="this.$route.query.type == PropertyTypeEnums.APARTMENT"
                  @click="isAccordionOpen = !isAccordionOpen"
                >
                  <v-icon style="color: #0b2f74" class="pr-2">
                    mdi-filter-outline
                  </v-icon>
                  Filter by
                </div> -->
                <v-btn @click="isAccordionOpen = !isAccordionOpen" class="d-flex align-center font-weight-bold"
                  variant="outlined">
                  <v-icon left style="color: #0b2f74">mdi-filter-outline</v-icon>
                  Filter by 
                </v-btn>
              </div>

              <!-- Status dropdown -->
              <div class="px-2" style="border-right: 1px solid #cbcbcb">
                <v-select :items="statuses" min-width="130" variant="plain" density="compact" hide-details
                  label="Status" v-model="filteredStatus" @update:modelValue="filterStatusValueChanged"></v-select>
              </div>
              <!-- Status dropdown -->
              <!-- <div class="px-2" style="border-right: 1px solid #cbcbcb">
                <v-select
                  :items="cities"
                  min-width="130"
                  variant="plain"
                  density="compact"
                  hide-details
                  label="City"
                  v-model="city"
                  @update:modelValue="filterCitiesValueChanged"
                ></v-select>
              </div> -->

              <!-- Search bar -->
              <div class="px-2" style="border-right: 1px solid #cbcbcb; flex: 1 0 auto">

                <!-- <v-text-field :disabled="isAccordionOpen" variant="plain" density="compact" hide-details
                  v-model.lazy="inputValue" @keydown.enter="searchEnterClicked" @click:append-inner="searchEnterClicked"
                  :placeholder="tabValue == PropertyTypeEnums.APARTMENT
                    ? 'ID | Seller Name | Seller Mobile | Description | Project Name | Town '
                    : 'ID | Seller Name | Seller Mobile | Description | Town '
                    " append-inner-icon="mdi-magnify"></v-text-field> -->
                    <SearchField 
                    :disabled="isAccordionOpen" 
                    :tab-value="tabValue"
                    :value="searchStr"
                    @update:value="searchStr = $event"
                    @search="searchEnterClicked"
                    >
                    </SearchField>
              </div>

              <!-- Reset button -->
              <div class="pl-2" style="display: flex; align-items: center">
                <v-btn style="color: #ea0234; font-weight: 700" variant="text" @click="resetFilter">
                  <v-icon style="color: #ea0234" class="pr-2">
                    mdi-replay
                  </v-icon>
                  Reset
                </v-btn>
              </div>
            </div>

            <!-- Accordion panel under main bar -->
            <FilterAccordion v-if="isAccordionOpen" :filters="filters" :filteredStatus="filteredStatus"
              :location-options="locationOptions" :rentOrSellSelected="rentOrSell"
              @rent-or-sell-changed="handleRentOrSell" @apply="(updated) => (filters = updated)"
              @reset="resetFilters" />
          </div>
        </div>
        <!-- <div
          style="display: flex; align-items: start; flex-direction: row"
          class="mt-0 ml-5"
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
              density="compact"
              hide-details
              class="small-radio-labels ma-0 pa-0"
              style="font-size: 14px"
              v-model="cAStatus"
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
                density="compact"
              hide-details
              ></v-radio>
              <v-radio
                label="Signed"
                value="Signed"
                class="ma-0 pa-0"
                density="compact"
              hide-details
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
              v-model="inspectionStatus"
              density="compact"
              hide-details
              @update:modelValue="filterStatusValueChanged"
              hide-details
              density="compact"
            >
              <v-radio label="Done" value="Done" class="ma-0 pa-0" density="compact" hide-details inline></v-radio>
              <v-radio
                label="Dispense With"
                value="Dispense With"
                class="ma-0 pa-0"
                density="compact"
              hide-details
              ></v-radio>
              <v-radio
                label="Required"
                value="Required"
                class="ma-0 pa-0"
                density="compact"
              hide-details
              ></v-radio>
              <v-radio label="All" value="" class="ma-0 pa-0" density="compact" hide-details></v-radio>
            </v-radio-group>
          </div>
        </div> -->
        <!-- <div>Property Inspection Status</div> -->

        <!-- </div> -->
        <!-- <v-row class="rowContainerWrapper pr-4 pb-4"> -->
        <v-card variant="outlined" color="#cbcbcb" style="
            background-color: white;
            display: flex;
            flex-direction: column;
            flex: 1 0 auto;
          " rounded="lg" class="mx-3">
          <div style="display: flex; flex-direction: column; flex: 1 0 auto " class="main-txt-color-class" >
            <v-data-table style="flex: 1 0 auto;  " :headers="headers" :loading="loading"
              :items="items" :fixed-header="true" :items-per-page="itemsPerPage" @click:row="openSelectedRowDialog"
              class="custom-table" hide-default-footer density="compact" :row-props="colorItem">
              <template v-slot:[`item.propertyId`]="{ item }">
                <v-tooltip class="custom-tooltip">
                  <template v-slot:activator="{ props }">
                    <span v-bind="props">
                      <div :style="{
                        cursor: 'pointer',
                        backgroundColor: item.propertyId?.includes('-')
                          ? '#FFE0B2'
                          : item.status === 'READY_TO_SELL' &&
                            (item.commissionAgreementStatus !== 'Signed' ||
                              !item.propertyInspectionStatus ||
                              !item.propertyGrade ||
                              !item.locationVerified)
                            ? '#FFCCCC'
                            : item.status === 'INCOMPLETED'
                              ? '#8B0000'
                              : 'white',
                        color:
                          item.status === 'INCOMPLETED' ? 'white' : 'black',
                      }">
                        {{ item.propertyId }}
                      </div>
                    </span>
                  </template>
                  <v-card class="pa-2" elevation="3" style="
                      background-color: #faefce;
                      color: #e74b02;
                      width: 100%;
                      max-width: none;
                      min-width: 200px;
                      min-height: 100%;
                    ">
                    <v-card-text>
                      <div>
                        <div v-if="
                          tabValue == PropertyTypeEnums.HOUSE ||
                          tabValue == PropertyTypeEnums.APARTMENT
                        ">
                          No of Rooms:
                          {{ item.noOfRooms == 0 ? null : item.noOfRooms }}
                        </div>
                        <div v-if="tabValue == PropertyTypeEnums.LAND">
                          Land Extent: {{ item.landAreaPerch }}
                        </div>
                        <div v-if="tabValue == PropertyTypeEnums.HOUSE">
                          House Sqft: {{ item.Sqft }}
                        </div>
                      </div>
                    </v-card-text>
                  </v-card>
                </v-tooltip>
              </template>
              <template v-slot:[`item.imageUrl`]="{ item }">
                <v-tooltip no-click-animation>
                  <template v-slot:activator="{ props }">
                    <TableThumbnailImageComponent :item="item" v-bind="props" max-height="30" max-width="30" />
                  </template>
                  <v-img :width="400" aspect-ratio="16/9" cover lazy-src="../assets/placeholder.png"
                    :src="item.imageUrl"></v-img>
                </v-tooltip>
              </template>
              <template v-slot:[`item.projectName`]="{ item }">
                {{
                  item.projectName
                    ? item.projectName.length > 22
                      ? item.projectName.substring(0, 21) + "..."
                      : item.projectName
                    : "--- No Project ---"
                }}
              </template>
              <template v-slot:[`item.note`]="{ item }">
                {{
                  item.note
                    ? item.note.length > 40
                      ? item.note.substring(0, 39) + "..."
                      : item.note
                    : "---"
                }}
              </template>
              <template v-slot:[`item.owners`]="{ item }">
                {{
                  item.owners
                    ? item.note.owners > 40
                      ? item.owners.substring(0, 39) + "..."
                      : item.owners
                    : "---"
                }}
              </template>
              <template v-slot:[`item.managementFee`]="{ item }">
                {{
                  item.managementFee ? getWithCommas(item.managementFee) : "---"
                }}
              </template>
              <template v-slot:[`item.sellerName`]="{ item }">
                <div v-if="item" :style="{
                  color:
                    checkUserPermissions([
                      UserRoleEnums.BDE,
                      UserRoleEnums.FRANCHISEE,
                    ]) &&
                      (item.rentAgentId === this.getUser.id ||
                        item.sellAgentId === this.getUser.id)
                      ? ''
                      : '#B12721' ,
                  fontWeight:
                    checkUserPermissions([
                      UserRoleEnums.BDE,
                      UserRoleEnums.FRANCHISEE,
                    ]) &&
                      (item.rentAgentId === this.getUser.id ||
                        item.sellAgentId === this.getUser.id)
                      ? ''
                      : 'bold', 
                }">
                  {{}}
                  {{
                    item.sellerName
                      ? checkUserPermissions([
                        UserRoleEnums.BDE,
                        UserRoleEnums.FRANCHISEE,
                      ])
                        // ? item.rentAgentId === this.getUser.id ||
                        //   item.sellAgentId === this.getUser.id
                          ? item.sellerName.length > 22
                            ? item.sellerType == "PERSONAL"
                              ? item.sellerSalutation +
                              item.sellerName.substring(0, 21) +
                              "..."
                              : item.sellerName.substring(0, 21) + "..."
                            : item.sellerType == "PERSONAL"
                              ? item.sellerSalutation + item.sellerName
                              : item.sellerName
                          // : "Private Seller"
                        : item.sellerName.length > 22
                          ? item.sellerType == "PERSONAL"
                            ? item.sellerSalutation +
                            item.sellerName.substring(0, 21) +
                            "..."
                            : item.sellerName.substring(0, 21) + "..."
                          : item.sellerType == "PERSONAL"
                            ? item.sellerSalutation + item.sellerName
                            : item.sellerName
                      : "--- No Seller ---"
                  }}
                </div>
              </template>
              <template v-slot:[`item.inspectionPersonName`]="{ item }">
                <div v-if="item">
                  {{
                    item.inspectionPersonName.length > 22
                      ? item.inspectionPersonName.substring(0, 21) + "..."
                      : item.inspectionPersonName
                  }}
                </div>
              </template>
              <template v-slot:[`item.address`]="{ item }">
                <div v-if="item.addressAssessmentNo">
                  {{ item.addressAssessmentNo }}
                  {{ item.addressStreetName || item.addressTown ? "," : "" }}
                </div>
                <div v-if="item.addressStreetName">
                  {{ item.addressStreetName }}
                  {{ item.addressTown ? "," : "" }}
                </div>
                <div v-if="item.addressTown">
                  {{ item.addressTown }}
                </div>
              </template>
              <template v-slot:[`item.addBuyer`]="{ item }">
                <div v-if="item && item.status == 'READY_TO_SELL'">
                  <v-btn @click.stop="openBuyerDialog(item)" density="compact">
                    Add Buyer
                  </v-btn>
                </div>
              </template>
              <template v-slot:[`item.propertyGrade`]="{ item }">
                <div
                  v-if="item.propertyClass != 'HOUSE' || !item.propertyGrade || !Number.isInteger(normalizePropertyGrade(item.propertyGrade)) || normalizePropertyGrade(item.propertyGrade) == 0">
                  {{ item.propertyGrade && item.propertyGrade != 0 ? item.propertyGrade : "---" }}
                </div>

                <div v-else class="d-flex align-center">
                  <v-icon v-for="n in Number(normalizePropertyGrade(item.propertyGrade))" :key="n" color="#f39c12"
                    size="18">
                    mdi-star
                  </v-icon>
                </div>
              </template>

              <template v-slot:[`item.commissionAgreementStatus`]="{ item }">
                <div style="
                    display: flex;
                    align-items: center;
                    flex-direction: row;
                    gap: 8px;
                  ">
                  <v-icon v-if="item.keyIsAvailable" color="white" size="20" style="
                      background-color: red;
                      border-radius: 50%;
                      padding: 10px;
                    ">mdi-key</v-icon>
                  <div v-if="item.commissionAgreementStatus" :style="{
                    width: '16px',
                    height: '16px',
                    borderRadius: '4px',
                    backgroundColor: getStatusColor(
                      item.commissionAgreementStatus
                    ),
                  }"></div>
                  <div v-if="item.recommended" :style="{
                    width: '16px',
                    height: '16px',
                    borderRadius: '4px',
                    backgroundColor: '#2196F3',
                  }"></div>
                  <!-- <span v-else>{{ "---" }}</span> -->
                </div>
              </template>
              <template v-slot:[`item.addressTown`]="{ item }">
                <v-tooltip class="custom-tooltip">
                  <template v-slot:activator="{ props }">
                    <span v-bind="props">
                      <div>
                        {{ item.addressTown ? item.addressTown : "---" }}
                      </div>
                    </span>
                  </template>
                  <v-card class="pa-2" elevation="3" style="
                      background-color: #faefce;
                      color: #e74b02;
                      width: 100%;
                      max-width: none;
                      min-width: 200px;
                      min-height: 100%;
                    ">
                    <v-card-text>
                      <div v-if="item.addressTown">
                        <div v-if="item.addressAssessmentNo">
                          No. {{ item.addressAssessmentNo }}
                          {{
                            item.addressStreetName || item.addressTown
                              ? ","
                              : ""
                          }}
                        </div>
                        <div v-if="item.addressStreetName">
                          {{ item.addressStreetName }}
                          {{ item.addressTown ? "," : "" }}
                        </div>
                        <div v-if="item.addressTown">
                          {{ item.addressTown }}
                        </div>
                      </div>
                      <div v-if="!item.addressTown">
                        <div>No address</div>
                      </div>
                    </v-card-text>
                  </v-card>
                </v-tooltip>
              </template>
              <template v-slot:[`item.locationCity`]="{ item }">
                <v-tooltip class="custom-tooltip">
                  <template v-slot:activator="{ props }">
                    <span v-bind="props">
                      <div>
                        {{ item.locationCity ? item.locationCity : "---" }}
                      </div>
                    </span>
                  </template>
                  <v-card class="pa-2" elevation="3" style="
                      background-color: #faefce;
                      color: #e74b02;
                      width: 100%;
                      max-width: none;
                      min-width: 200px;
                      min-height: 100%;
                    ">
                    <v-card-text>
                      <div v-if="item.locationCity">
                        <div v-if="item.province">
                          {{ item.province }}
                          {{ item.district || item.district ? "," : "" }}
                        </div>
                        <div v-if="item.district">
                          {{ item.district }}
                          {{ item.locationCity ? "," : "" }}
                        </div>
                        <div v-if="item.locationCity">
                          {{ item.locationCity }}
                          {{ item.dsDivision ? "," : "" }}
                        </div>
                        <div v-if="item.dsDivision">
                          {{ item.dsDivision }}
                        </div>
                      </div>
                      <div v-if="!item.locationCity">
                        <div>No address</div>
                      </div>
                    </v-card-text>
                  </v-card>
                </v-tooltip>
              </template>
              <template v-slot:[`item.sellerMobile`]="{ item }">
                <v-tooltip class="custom-tooltip" v-model="item.tooltipVisible"
                 :open-on-hover="false" 
    :open-on-click="false"
                
                >
                  <template v-slot:activator="{ props }">
                    <span v-bind="props" 
                    
                    @mouseenter="onMouseEnter(item)"
            @mouseleave="onMouseLeave(item)">
                      <div>
                        {{ item.sellerMobile ? item.sellerMobile : "---" }}
                      </div>
                    </span>
                  </template>
                  <v-card class="pa-2" elevation="3" style="
                      background-color: #faefce;
                      color: #e74b02;
                      width: 100%;
                      max-width: none;
                      min-width: 200px;
                      min-height: 100%;
                    ">
                    <v-card-text>
                      <div>
                        <div v-if="isLoadingSellerDetails == true">
                          Loading..
                        </div>

                        <div v-if="isLoadingSellerDetails == false">
                                                 
                          <div v-if="
                            sellerObj && sellerObj.otherContactNumbers &&
                            sellerObj.otherContactNumbers.length > 0
                          ">
                            <div v-for="otherContactNumber , index in sellerObj.otherContactNumbers" :key="index"                        
                            >
                              {{
                                otherContactNumber.salutation
                              }} {{
                                otherContactNumber.name
                              }}- {{
                                otherContactNumber.contactNumber
                              }}
                            </div>
                            
                          </div>
                          <div v-else>No other contact numbers</div>
                        </div>
                      </div>
                    </v-card-text>
                  </v-card>
                </v-tooltip>
              </template>
              <template v-slot:[`item.sourceType`]="{ item }">
                <div>
                  {{ item.sourceType ? item.sourceType : "---" }}
                </div>
              </template>
              <template v-slot:[`item.priceRentFee`]="{ item }">
                <div v-if="item.sellInformation">
                  {{
                    item.sellInformation.price
                      ? getWithCommas(item.sellInformation.price)
                      : "---"
                  }}
                </div>
                <div v-if="item.rentInformation">
                  {{
                    item.rentInformation.rentFee
                      ? getWithCommas(item.rentInformation.rentFee)
                      : "---"
                  }}
                </div>
              </template>

            </v-data-table>

            <!-- <v-row> -->
          </div>
        </v-card>
        </div>
        <div style="
            display: flex;
            justify-content: space-between;
            align-items: center;
          " class="main-btn-theme-class">
          <div>
            <v-btn density="compact" style="min-width: 0; padding: 0; margin: 5px">
              <v-icon style="min-width: 0; padding: 0">mdi-tune</v-icon>
            </v-btn>

            <v-btn density="compact" style="min-width: 0; padding: 0; margin: 5px" @click="reloadList">
              <v-icon style="min-width: 0; padding: 0">mdi-refresh</v-icon>
            </v-btn>
          </div>

          <div class="d-flex align-center">
            Items per page:
            <v-select v-model="itemsPerPage" :items="[
              { text: '20', value: 20 },
              { text: '50', value: 50 },
              { text: '100', value: 100 },
              { text: '200', value: 200 },
              { text: '500', value: 500 },
              { text: '1000', value: 1000 },
              // { text: 'All', value: -1 },
            ]" item-title="text" item-value="value" variant="outlined" density="compact" hide-details
              style="margin-left: 10px" @update:model-value="reloadList"></v-select>
          </div>

          <div>
            <div v-if="itemsPerPage != -1" class="pagination">
              <v-btn variant="text" @click="firstPage" :disabled="currentPage === 1">
                <v-icon>mdi-page-first</v-icon>
              </v-btn>
              <v-btn variant="text" @click="prevPage" :disabled="currentPage === 1">
                <v-icon>mdi-chevron-left</v-icon>
              </v-btn>
              <span> {{ currentPage }} of {{ totalPages }}</span>

              <v-btn variant="text" @click="nextPage" :disabled="currentPage === totalPages">
                <v-icon>mdi-chevron-right</v-icon>
              </v-btn>
              <v-btn variant="text" @click="lastPage" :disabled="currentPage === totalPages">
                <v-icon>mdi-page-last</v-icon>
              </v-btn>
              <span class="pr-2"> Total Count: {{ totalCount }}</span>
            </div>
          </div>
        </div>
      </div>
    </v-row>

    <!-- <v-row class="rowContainerWrapper px-3 mb-3" style="flex: 0">
      <div>
        Special Note:
        <ol class="px-5">
          <li>Only CEO and managers can see the ALL Agents list</li>
          <li>
            Agents can see ONLY the Agents ASSIGNED TO THEM by the
            company/Agents who are introduced to the company by the agent
            (primary agents)
          </li>
          <li>
            Even for the staff members cant just view the Agent details if they
            don’t have the access to it.
          </li>
          <li>
            Access to the all Agent list is very crucial and handled only by the
            CEO/management.
          </li>
          <li>
            Adding Agents and making them active is possible to the authorised
            staff members and all agents.
          </li>
          <li>
            Still CEO is notified when a Agent’s state is changed to ‘active’.
          </li>
          <li>
            When at least one of the Agent’s properties is moved to the state of
            “sale in progress” then, Agent’s state will become ‘ACTIVE Agent'.
          </li>
        </ol>
      </div>
    </v-row> -->
    <ImageUploadNavigationDrawer />

    <BuyerDialogWrapper ref="buyerDialog" />

    <!-- <v-dialog v-model="showDialog" height="90%" width="90%">
      <v-card style="flex: 1 0 auto">
        <v-row
          class="rowContainerWrapper"
          style="display: flex; flex: 0; justify-content: flex-end"
        >
          <v-icon class="pr-2 pt-2" @click="closeBuyerDialog">
            mdi-close
          </v-icon>
        </v-row>
        <ModifyBuyerPage
          :isComponent="true"
          :pid="pid"
          :pClass="pClass"
          :pTransactionType="pTransactionType"
        />
      </v-card>
    </v-dialog> -->
  </div>
</template>

<script>
import Service from "@/services/api.service";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import {
  PropertyStatusEnums,
  PropertyTypeEnums,
  UserRoleEnums,
  CommonEnums,
} from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";
import globals from "@/globals";
import TableThumbnailImageComponent from "@/components/TableThumbnailImageComponent.vue";
import ImageUploadNavigationDrawer from "@/components/ImageUploadNavigationDrawer.vue";
import EventBus from "@/commons/EventBus";
import { mapGetters, mapActions } from "vuex";
// import ModifyBuyerPage from "@/components/buyers/ModifyBuyerPage.vue";
import FilterAccordion from "@/components/properties/FilterAccordion.vue";
import BuyerDialogWrapper from "@/views/BuyerDialogWrapper.vue";
import SearchField from "@/views/SearchField.vue";

export default {
  data() {
    return {
      UserRoleEnums,
      PropertyTypeEnums,
      primaryColor: ColorVariables.mainTxtColor,
      items: [],
      isAccordionOpen: false,
      loading: false,
      itemsPerPage: 20, 
      headers: [
        //{ title: "Image", key: "imageUrl", width: "120px" },
        { title: "ID", key: "propertyId", minWidth: "120px" },
        { title: "Seller Name", key: "sellerName", minWidth: "200px" },
        { title: "Seller Phone", key: "sellerMobile", minWidth: "100px" },

        { title: "Project Name", key: "projectName", minWidth: "200px" },
        { title: "Town", key: "addressTown" },
        // { title: "Seller Status", key: "ownership", minWidth: "200px" },
        { title: "Property Grade", key: "propertyGrade", minWidth: "75px" },

        // { title: "Owners", key: "owners" },
        // { title: "Note", key: "note" },
        // { title: "Unit No", key: "unitNo", minWidth: "200px" },
        // {
        //   title: "No of Units on Floor",
        //   key: "noOfUnitsOnFloor",
        //   minWidth: "300px",
        // },
        // { title: "Tower No / Name", key: "towerNoOrName", minWidth: "200px" },
        // { title: "Floor No", key: "floorNo", minWidth: "200px" },
        // { title: "No of Rooms", key: "noOfRooms", minWidth: "200px" },
        // { title: "No of ACs", key: "noOfACs", minWidth: "200px" },
        // {
        //   title: "No of Attached Bathrooms",
        //   key: "noOfAttachedBathrooms",
        //   minWidth: "300px",
        // },
        // {
        //   title: "No of Common Bathrooms",
        //   key: "noOfCommonBathrooms",
        //   minWidth: "300px",
        // },
        // { title: "Unit Area Sqft", key: "unitAreaSqft", minWidth: "200px" },
        // { title: "No of Balconies", key: "noOfBalconies", minWidth: "200px" },
        { title: "Furniture", key: "furniture" },
        // { title: "No of Parkings", key: "noOfParkings", minWidth: "200px" },
        // {
        //   title: "Inspection Person Name",
        //   key: "inspectionPersonName",
        //   minWidth: "300px",
        // },
        // {
        //   title: "Inspection Person Contact",
        //   key: "inspectionPersonContact",
        //   minWidth: "300px",
        // },
        // { title: "Management Fee", key: "managementFee", minWidth: "200px" },
        // { title: "Sales Division", key: "rentOrSell", minWidth: "200px" },
        // { title: "Status", key: "status" },
        // { title: "Created At", key: "createdAtReadable", minWidth: "200px" },
        {
          title: "",
          key: "addBuyer",
        },
        {
          title: "Commission Agreement Status",
          key: "commissionAgreementStatus",
          minWidth: "200px",
        },
      ],
      searchStr: "",
     
     
      currentPage: 1,
      totalCount: 0,
      date1: null,
      date2: null,
      filteredStatus: "READY_TO_SELL",
      tabValue: PropertyTypeEnums.APARTMENT,
      tabs: [
        {
          name: "Land",
          value: PropertyTypeEnums.LAND,
          disabled: true,
        },
        {
          name: "Commercial Property",
          value: PropertyTypeEnums.COMMERCIAL_PROPERTY,
          disabled: true,
        },
        {
          name: "House",
          value: PropertyTypeEnums.HOUSE,
          disabled: true,
        },
        {
          name: "Apartment",
          value: PropertyTypeEnums.APARTMENT,
          disabled: true,
        },
      ],
      sellerObj: {},
      sellerVal: "",
      showDialog: false,
      pid: null,
      pClass: null,
      pTransactionType: null,
      statuses: [
        "READY_TO_SELL",
        "REGISTERED",
        "PENDING",
        "INACTIVE",
        "TRANSACTION_PENDING",
        "TRANSACTION_COMPLETED",
        "SALE_CONFIRMED",
        "BUYER_DECLINED",
        "SOLD",
        "INCOMPLETED",
        "ALL",
      ],
      cities: ["Loarding.."],
      cAStatus: "",
      inspectionStatus: "",
      menu: false,
      selectedFilters: [],
      filterOptions: ["Category A", "Category B", "Category C", "Category D"],
      startDateMenu: false,
      endDateMenu: false,
      locationOptions: ["Loarding.."],
      filters: {
        refNo: "",
        sellerNo: "",
        sellerName: "",
        location: "",
        landExtentMin: "",
        landExtentMax: "",
        areaSqftMin: "",
        areaSqftMax: "",
        priceMin: "",
        priceMax: "",
        startDate: "",
        endDate: "",
        orderBy: [],
      },
      rentOrSell: "",
      nextMonthAvailableCount: 0,

      selectedProperty: null,
      isLoadingSellerDetails: false,
    };
  },
  components: {
    TableThumbnailImageComponent,
    ImageUploadNavigationDrawer,
    // ModifyBuyerPage,
    FilterAccordion,
    BuyerDialogWrapper,
    SearchField,
  },
  computed: {
    totalPages() {
      return Math.ceil(this.totalCount / this.itemsPerPage);
    },
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  async mounted() {
    this.selectedProperty = localStorage.getItem("selectedId");
    EventBus.on("refresh-data-after-defaultImageUploaderOpen", this.reloadList);
    EventBus.on("new-buyer-create-emitted", this.closeBuyerDialog);
    this.setupCreated();
    this.setrentOrSell();
  },

  beforeUnmount() {
    EventBus.off(
      "refresh-data-after-defaultImageUploaderOpen",
      this.reloadList
    );
    EventBus.off("new-buyer-create-emitted", this.closeBuyerDialog);
  },
  created() {
    this.setupCreated();
  },
  watch: {
    filters: {
      deep: true,
      handler(newVal) {
        console.log(newVal);
        this.getListData(this.tabValue);
        this.getnextMonthAvailableCountData(this.tabValue);
      },
    },
    filteredStatus(val) {
      if (val) {
        console.log("filteredStatus changed:", val);
      }
    },
    isAccordionOpen(val) {
      if (val) {
        this.resetFilter();
      }
    },
  },
  methods: {
    ...mapActions(["setProcessing"]),

    setupCreated() {
      this.tabValue = this.checkUserPermissions([
        UserRoleEnums.BDE,
        UserRoleEnums.FRANCHISEE,
      ])
        ? this.getUserDetails.propertyClass
        : this.$route.query.type
          ? this.$route.query.type
          : PropertyTypeEnums.APARTMENT;
      if (
        this.$route.query.type &&
        (this.$route.query.searchStr ||
          this.$route.query.page ||
          this.$route.query.filteredStatus ||
          this.$route.query.cAStatus ||
          this.$route.query.inspectionStatus ||
          this.$route.query.itemsPerPage)
      ) {
        this.searchStr = this.$route.query.searchStr;
        this.filteredStatus = this.$route.query.filteredStatus;
        console.log(
          "====>>>> ",
          this.$route.query.filteredStatus,
          this.filteredStatus
        );
        this.filters.cAStatus = this.$route.query.cAStatus;
        // this.cAStatus = this.$route.query.cAStatus;
        // this.inspectionStatus = this.$route.query.inspectionStatus;
        this.filters.inspectionStatus = this.$route.query.inspectionStatus;
        this.itemsPerPage = this.$route.query.itemsPerPage;
        if (this.$route.query.type != PropertyTypeEnums.APARTMENT) {
          // console.log("this.$route.query.isAccordionOpen",this.$route.query.isAccordionOpen);
          if (
            this.$route.query.isAccordionOpen == "true" ||
            this.$route.query.isAccordionOpen == true
          ) {
            this.isAccordionOpen = true;
          }
          // console.log("this.isAccordionOpen",this.isAccordionOpen);
          this.filters = this.$route.query.filters
            ? JSON.parse(this.$route.query.filters)
            : null;
          this.rentOrSell = this.$route.query.rentOrSell;
        }

        // console.log("filters>>>", JSON.stringify(this.filters));
        // const hasValidFilter = Object.values(this.filters).some((value) => {
        //   return value !== "" && value !== null && value !== "0" && value !== 0;
        // });

        // console.log(hasValidFilter);
        // if (hasValidFilter || this.rentOrSell) {
        //   this.isAccordionOpen = true;
        // }
        this.searchEnterClicked(this.$route.query.page);
      }

      this.$router.replace({
        query: {
          // ...this.$route.query, // keep existing searchStr, page, etc.
          type: this.tabValue,
        },
      });
      this.setListDataHeaders(this.tabValue);
      this.tabs = [
        {
          name: "Land",
          value: PropertyTypeEnums.LAND,
          disabled: this.checkUserPermissions([
            UserRoleEnums.BDE,
            UserRoleEnums.FRANCHISEE,
          ])
            ? this.getUserDetails.propertyClass == PropertyTypeEnums.LAND
              ? false
              : true
            : false,
        },
        {
          name: "Commercial Property",
          value: PropertyTypeEnums.COMMERCIAL_PROPERTY,
          disabled: this.checkUserPermissions([
            UserRoleEnums.BDE,
            UserRoleEnums.FRANCHISEE,
          ])
            ? this.getUserDetails.propertyClass ==
              PropertyTypeEnums.COMMERCIAL_PROPERTY
              ? false
              : true
            : false,
        },
        {
          name: "House",
          value: PropertyTypeEnums.HOUSE,
          disabled: this.checkUserPermissions([
            UserRoleEnums.BDE,
            UserRoleEnums.FRANCHISEE,
          ])
            ? this.getUserDetails.propertyClass == PropertyTypeEnums.HOUSE
              ? false
              : true
            : false,
        },
        {
          name: "Apartment",
          value: PropertyTypeEnums.APARTMENT,
          disabled: this.checkUserPermissions([
            UserRoleEnums.BDE,
            UserRoleEnums.FRANCHISEE,
          ])
            ? this.getUserDetails.propertyClass == PropertyTypeEnums.APARTMENT
              ? false
              : true
            : false,
        },
      ];
      this.getListData(this.tabValue);
      this.getnextMonthAvailableCountData(this.tabValue);
      this.getCommon(CommonEnums.HOUSE_ADDRESS_TOWNS);
    },

    clearSearchStr() {
      this.searchStr = "";
  
    },
    async processItems() {
      if (this.items && this.items.length > 0) {
        console.log("Processing");
        await Promise.all(
          this.items.map(async (item) => {
            item.sellerName = await this.setSeller(item);
          })
        );
      }
    },

    async setSeller(item) {
      console.log("Item", item);
      const sellerVal = await this.getSeller(item);
      return sellerVal;
    },

    async getSeller(item) {
      this.loading = true;
      const options = {
        id: item.sellerId,
        data: {},
      };

      return new Promise((resolve, reject) => {
        Service.getSeller(
          options,
          async (response) => {
            this.loading = false;
            this.sellerObj = response.data;
            this.sellerVal = await this.setSellerName(item);
            resolve(this.sellerVal);
            this.isLoadingSellerDetails = false;
          },
          (error) => {
            this.loading = false;
            this.Alert.error(
              error.response
                ? error.response.data.fault.description
                : "Something went wrong!",
              true
            );
            reject(error);
          }
        );
      });
    },

    setSellerName(item) {
      console.log("item -> ", item);
      // if (
      //   this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      // ) {
      //   if (this.getUserDetails.transactionType === "RENT") {
      //     if (item.rentAgentId === this.getUser.id) {
      //       return this.formatSellerName(item);
      //     } else {
      //       return "Private Seller";
      //     }
      //   } else if (this.getUserDetails.transactionType === "SELL") {
      //     if (item.sellAgentId === this.getUser.id) {
      //       return this.formatSellerName(item);
      //     } else {
      //       return "Private Seller";
      //     }
      //   }
      // } else {
      //   return this.formatSellerName(item);
      // }
          return this.formatSellerName(item);
    },

    formatSellerName(item) {
      console.log("item.sellerSalutation -> ", item.sellerName);
      if ((item.sellerSalutation + " " + item.sellerName).length > 22) {
        if (this.sellerObj.type === "COOPERATE") {
          return item.sellerName.substring(0, 21) + "...";
        } else {
          return (
            (item.sellerSalutation + " " + item.sellerName).substring(0, 21) +
            "..."
          );
        }
      } else {
        if (item.sellerName && item.sellerName.length > 0) {
          if (this.sellerObj.type === "COOPERATE") {
            return item.sellerName;
          } else {
            return item.sellerSalutation + " " + item.sellerName;
          }
        } else {
          return "---";
        }
      }
    },

    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    getWithCommas(data) {
      return CommonFunctions.numberWithCommas(data);
    },
    tabValueChanged(value) {
      this.items = [];
      this.tabValue = value;
      this.$router.replace({
        query: {
          type: this.tabValue,
        },
      });
    
      this.searchStr = "";
      this.currentPage = 1;
      this.filteredStatus = "READY_TO_SELL";
      this.filters.cAStatus = "";
      this.filters.inspectionStatus = "";
      this.filters = {
        refNo: "",
        sellerNo: "",
        sellerName: "",
        location: "",
        landExtentMin: "",
        landExtentMax: "",
        areaSqftMin: "",
        areaSqftMax: "",
        priceMin: "",
        priceMax: "",
        startDate: "",
        endDate: "",
        orderBy: [],
      };
      // this.resetFilters();
      this.setListDataHeaders(this.tabValue);
      this.getListData(this.tabValue);
      this.getnextMonthAvailableCountData(this.tabValue);
    },
    filterStatusValueChanged() {
      console.log("<-------------->");
      this.getListData(this.tabValue);
    },
    // filterCitiesValueChanged() {
    //   this.getListData(this.tabValue);
    // },
    getListData(tabValue) {
      switch (tabValue) {
        case PropertyTypeEnums.APARTMENT:
          this.getApartmentsCount();
          this.getApartmentsList(this.currentPage, this.itemsPerPage);
          break;
        case PropertyTypeEnums.LAND:
          this.getLandsCount();
          this.getLandsList(this.currentPage, this.itemsPerPage);
          break;
        case PropertyTypeEnums.COMMERCIAL_PROPERTY:
          break;
        case PropertyTypeEnums.HOUSE:
          this.getHousesCount();
          this.getHousesList(this.currentPage, this.itemsPerPage);
          break;

        default:
          break;
      }
    },
    getnextMonthAvailableCountData(tabValue) {
      switch (tabValue) {
        case PropertyTypeEnums.APARTMENT:
          this.getNextMonthAvailableApartmentsCount();
          //this.getApartmentsList(this.currentPage, this.itemsPerPage);
          break;
        case PropertyTypeEnums.LAND:
          this.getNextMonthAvailableLandsCount();
          //this.getLandsList(this.currentPage, this.itemsPerPage);
          break;
        case PropertyTypeEnums.COMMERCIAL_PROPERTY:
          break;
        case PropertyTypeEnums.HOUSE:
          this.getNextMonthAvailableHousesCount();
          //this.getHousesList(this.currentPage, this.itemsPerPage);
          break;

        default:
          break;
      }
    },
    getnextMonthAvailableListData(tabValue) {
      switch (tabValue) {
        case PropertyTypeEnums.APARTMENT:
          this.getNextMonthAvailableApartmentsList();
          //this.getApartmentsList(this.currentPage, this.itemsPerPage);
          break;
        case PropertyTypeEnums.LAND:
          this.getNextMonthAvailableLandsList();
          //this.getLandsList(this.currentPage, this.itemsPerPage);
          break;
        case PropertyTypeEnums.COMMERCIAL_PROPERTY:
          break;
        case PropertyTypeEnums.HOUSE:
          this.getNextMonthAvailableHousesList();
          //this.getHousesList(this.currentPage, this.itemsPerPage);
          break;

        default:
          break;
      }
    },
    setListDataHeaders(tabValue) {
      switch (tabValue) {
        case PropertyTypeEnums.APARTMENT:
          this.headers = [
            { title: "Image", key: "imageUrl", width: "120px" },
            { title: "ID", key: "propertyId", minWidth: "120px" },
            { title: "Seller Name", key: "sellerName", minWidth: "200px" },
            { title: "Seller Phone", key: "sellerMobile", minWidth: "100px" },
            { title: "Project Name", key: "projectName", minWidth: "200px" },
            { title: "Status", key: "status" },
            { title: "Town", key: "addressTown" },
            // { title: "Seller Status", key: "ownership", minWidth: "200px" },
            {
              title: "Source",
              key: "sourceType",
              minWidth: "75px",
            },
            {
              title: "Property Grade",
              key: "propertyGrade",
              minWidth: "75px",
            },
            // { title: "Owners", key: "owners" },
            // { title: "Note", key: "note" },
            // { title: "Unit No", key: "unitNo", minWidth: "200px" },
            // {
            //   title: "No of Units on Floor",
            //   key: "noOfUnitsOnFloor",
            //   minWidth: "300px",
            // },
            // {
            //   title: "Tower No / Name",
            //   key: "towerNoOrName",
            //   minWidth: "200px",
            // },
            // { title: "Floor No", key: "floorNo", minWidth: "200px" },
            // { title: "No of Rooms", key: "noOfRooms", minWidth: "200px" },
            // { title: "No of ACs", key: "noOfACs", minWidth: "200px" },
            // {
            //   title: "No of Attached Bathrooms",
            //   key: "noOfAttachedBathrooms",
            //   minWidth: "300px",
            // },
            // {
            //   title: "No of Common Bathrooms",
            //   key: "noOfCommonBathrooms",
            //   minWidth: "300px",
            // },
            // { title: "Unit Area Sqft", key: "unitAreaSqft", minWidth: "200px" },
            // {
            //   title: "No of Balconies",
            //   key: "noOfBalconies",
            //   minWidth: "200px",
            // },
            {
              title: "Price/ Rent Fee",
              key: "priceRentFee",
              minWidth: "200px",
            },
            { title: "Furniture", key: "furniture" },
            // { title: "No of Parkings", key: "noOfParkings", minWidth: "200px" },
            // {
            //   title: "Inspection Person Name",
            //   key: "inspectionPersonName",
            //   minWidth: "300px",
            // },
            // {
            //   title: "Inspection Person Contact",
            //   key: "inspectionPersonContact",
            //   minWidth: "300px",
            // },
            // {
            //   title: "Management Fee",
            //   key: "managementFee",
            //   minWidth: "200px",
            // },
            // { title: "Sales Division", key: "rentOrSell", minWidth: "75px" },
            // {
            //   title: "Created At",
            //   key: "createdAtReadable",
            //   minWidth: "200px",
            // },
            {
              title: "",
              key: "addBuyer",
            },
            {
              title: "",
              key: "commissionAgreementStatus",
              minWidth: "200px",
            },
          ];
          break;
        case PropertyTypeEnums.LAND:
          this.headers = [
            { title: "Image", key: "imageUrl", width: "120px" },
            { title: "ID", key: "propertyId", minWidth: "120px" },
            { title: "Seller Name", key: "sellerName", minWidth: "200px" },
            { title: "Seller Phone", key: "sellerMobile", minWidth: "100px" },
            // { title: "Project Name", key: "projectName", minWidth: "200px" },
            // { title: "Address", key: "address", minWidth: "100px" },
            // { title: "Area/City", key: "locationCity" },
            { title: "Status", key: "status" },
            { title: "Town", key: "addressTown" },
            // { title: "Seller Status", key: "ownership", minWidth: "200px" },
            {
              title: "Source",
              key: "sourceType",
              minWidth: "75px",
            },
            {
              title: "Property Grade",
              key: "propertyGrade",
              minWidth: "75x",
            },
            {
              title: "Price/ Rent Fee",
              key: "priceRentFee",
              minWidth: "200px",
            },
            // { title: "Owners", key: "owners" },
            // { title: "Note", key: "note" },
            // { title: "Sales Division", key: "rentOrSell", minWidth: "75px" },
            {
              title: "Land Perch",
              key: "landAreaPerch",
            },
            // {
            //   title: "Inspection Person Name",
            //   key: "inspectionPersonName",
            //   minWidth: "300px",
            // },
            // {
            //   title: "Inspection Person Contact",
            //   key: "inspectionPersonContact",
            //   minWidth: "300px",
            // },
            // {
            //   title: "Management Fee",
            //   key: "managementFee",
            //   minWidth: "200px",
            // },

            // {
            //   title: "Created At",
            //   key: "createdAtReadable",
            //   minWidth: "200px",
            // },
            {
              title: "",
              key: "addBuyer",
            },
            {
              title: "",
              key: "commissionAgreementStatus",
              minWidth: "200px",
            },
          ];
          break;
        case PropertyTypeEnums.COMMERCIAL_PROPERTY:
          break;
        case PropertyTypeEnums.HOUSE:
          this.headers = [
            { title: "Image", key: "imageUrl", width: "120px" },
            { title: "ID", key: "propertyId", minWidth: "120px" },
            { title: "Seller Name", key: "sellerName", minWidth: "200px" },
            { title: "Seller Phone", key: "sellerMobile", minWidth: "100px" },
            { title: "Status", key: "status" },
            // { title: "Project Name", key: "projectName", minWidth: "200px" },
            // { title: "Address", key: "address", minWidth: "200px" },
            { title: "Town", key: "addressTown" },
            // { title: "Area/City", key: "locationCity" },
            // { title: "Seller Status", key: "ownership", minWidth: "200px" },
            {
              title: "Source",
              key: "sourceType",
              minWidth: "75px",
            },
            {
              title: "Property Grade",
              key: "propertyGrade",
              minWidth: "75px",
            },
            {
              title: "Price/ Rent Fee",
              key: "priceRentFee",
              minWidth: "200px",
            },
            // { title: "Owners", key: "owners" },
            // { title: "Note", key: "note" },
            // { title: "Condition", key: "condition", minWidth: "200px" },
            // { title: "Sales Division", key: "rentOrSell", minWidth: "75px" },
            // { title: "Sqft Area", key: "houseAreaSqft" },
            {
              title: "Land Perch",
              key: "landAreaPerch",
            },
            // { title: "Furniture", key: "furniture" },

            // {
            //   title: "No of Covered Parkings",
            //   key: "noOfCoveredParkings",
            //   minWidth: "200px",
            // },
            // {
            //   title: "Inspection Person Name",
            //   key: "inspectionPersonName",
            //   minWidth: "300px",
            // },
            // {
            //   title: "Inspection Person Contact",
            //   key: "inspectionPersonContact",
            //   minWidth: "300px",
            // },
            // {
            //   title: "Management Fee",
            //   key: "managementFee",
            //   minWidth: "200px",
            // },

            // {
            //   title: "Created At",
            //   key: "createdAtReadable",
            //   minWidth: "200px",
            // },
            {
              title: "",
              key: "addBuyer",
            },
            {
              title: "",
              key: "commissionAgreementStatus",
              minWidth: "200px",
            },
          ];
          break;

        default:
          break;
      }
    },
    openSelectedRowDialog(event, row) {
      console.log("PASSING FILTERS>>>", this.filters);
      event;
      console.log("----> ", event.ctrlKey || event.metaKey);
      localStorage.setItem("selectedId", row.item.pid);
      this.selectedProperty = row.item.pid;

      if (event.ctrlKey || event.metaKey) {
        const routeData = this.$router.resolve({
          name: "PropertiesDetailsPage",
          query: {
            last: "p_d",
            searchStr: this.searchStr,
            filteredStatus: this.filteredStatus,
            cAStatus: this.filters.cAStatus,
            inspectionStatus: this.filters.inspectionStatus,
            page: this.currentPage,
            itemsPerPage: this.itemsPerPage,
            isAccordionOpen: this.isAccordionOpen,
            filters: this.filters ? JSON.stringify(this.filters) : "",
            rentOrSell: this.rentOrSell ? this.rentOrSell : "",
          },
          params: {
            id: row.item.pid,
            class: row.item.propertyClass,
          },
        });
        window.open(routeData.href, "_blank");
      } else {
        this.$router.push({
          // path: "/properties/" + row.item.pid + "/" + row.item.propertyClass,
          name: "PropertiesDetailsPage",
          query: {
            last: "p_d",
            searchStr: this.searchStr,
            filteredStatus: this.filteredStatus,
            cAStatus: this.filters.cAStatus,
            inspectionStatus: this.filters.inspectionStatus,
            page: this.currentPage,
            itemsPerPage: this.itemsPerPage,
            isAccordionOpen: this.isAccordionOpen,
            filters: this.filters ? JSON.stringify(this.filters) : "",
            rentOrSell: this.rentOrSell ? this.rentOrSell : "",
          },
          params: {
            id: row.item.pid,
            class: row.item.propertyClass,
          },
        });
      }
    },
    searchEnterClicked(page = 1) {

      if (typeof page === "object") {
        // Event object detected, reset to default
        page = 1;
      }
      this.currentPage = page;
      this.getListData(this.tabValue);
    },
    resetFilter() {
      this.currentPage = 1;
      this.inputValue="";
      this.searchStr = "";
      this.filteredStatus = "READY_TO_SELL";
      this.filters.cAStatus = "";
      this.filters.inspectionStatus = "";
      this.getListData(this.tabValue);
    },
    reloadList() {
      this.getListData(this.tabValue);
      this.getnextMonthAvailableCountData(this.tabValue);
    },
    firstPage() {
      this.currentPage = 1;
      this.getListData(this.tabValue);
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.getListData(this.tabValue);
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.getListData(this.tabValue);
      }
    },
    lastPage() {
      this.currentPage = this.totalPages;
      this.getListData(this.tabValue);
    },
    goToAddNewAgentsPage() {
      this.$router.push("/agents/create");
    },
    isfilterByOwn(permission) {
      if (CommonFunctions.checkUserPermissions(this.getUser, permission))
        return true;
      else return false;
    },
    getApartmentsList(currentPage, itemsPerPage) {
      this.loading = true;
      var options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          descending: false,
          filterData: [],
          orderFields: ["p.propertyId desc"],
        },
      };
      if (itemsPerPage == -1) {
        options = {
          data: {
            skip: 0,
            limit: this.totalCount,
            descending: false,
            filterData: [],
            orderFields: ["p.propertyId desc"],
          },
        };
      }

      // const baseFilters = [
      //   this.filteredStatus
      //     ? this.filteredStatus == PropertyStatusEnums.ALL
      //       ? {
      //         property: "p.status",
      //         value: PropertyStatusEnums.ALL,
      //         operator: this.FilteringOperators.STRING_NOT_EQUAL,
      //         groupingOperator: "AND",
      //       }
      //       : {
      //         property: "p.status",
      //         value: this.filteredStatus,
      //         operator: this.FilteringOperators.STRING_EQUAL,
      //         groupingOperator: "AND",
      //       }
      //     : {
      //       property: "p.status",
      //       value: PropertyStatusEnums.INACTIVE,
      //       operator: this.FilteringOperators.STRING_NOT_EQUAL,
      //       groupingOperator: "AND",
      //     },

      //   {
      //     property: "p.commissionAgreementStatus",
      //     value: this.filters.cAStatus,
      //     operator: this.FilteringOperators.STRING_EQUAL,
      //     groupingOperator: "AND",
      //   },
      //   {
      //     property: "p.propertyInspectionStatus",
      //     value: this.filters.inspectionStatus,
      //     operator: this.FilteringOperators.STRING_EQUAL,
      //     groupingOperator: "AND",
      //   },
      //   // {
      //   //   property: "availableAt",
      //   //   value: Math.floor(Date.now() / 1000),
      //   //   operator: "LESS_THAN_EQUAL",
      //   //   groupingOperator: "AND",
      //   // },
      // ];
    const baseFilters = [];

      if (this.filteredStatus) {
        if (this.filteredStatus === PropertyStatusEnums.ALL) {
          baseFilters.push({
            property: "p.status",
            value: PropertyStatusEnums.INACTIVE,
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            groupingOperator: "AND",
          }
          );
        } else if (this.filteredStatus == PropertyStatusEnums.READY_TO_SELL) {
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
        baseFilters.push(
          {
            property: "p.commissionAgreementStatus",
            value: this.filters.cAStatus,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          },
          {
            property: "p.propertyInspectionStatus",
            value: this.filters.inspectionStatus,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          }
        );

      } else {
        baseFilters.push({
          property: "p.status",
          value: PropertyStatusEnums.INACTIVE,
          operator: this.FilteringOperators.STRING_NOT_EQUAL,
          groupingOperator: "AND",
        }
        )
      }

      const rentOrSellFilters = this.checkUserPermissions([
        UserRoleEnums.BDE,
        UserRoleEnums.FRANCHISEE,
      ])
        ? [
          {
            property: "p.rentOrSell",
            value:
              this.getUserDetails.transactionType === "SELL"
                ? "RENT"
                : "SELL",
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            group: "rentOrSell",
            groupingOperator: "AND",
          },
        ]
        : [];

      const dataEntryFilters = this.checkUserPermissions([
        UserRoleEnums.DATA_ENTRY,
      ])
        ? [
          {
            property: "p.createdBy",
            value: this.getUser.id,
            operator: this.FilteringOperators.STRING_EQUAL,
          },
          // Uncomment if you want to enforce REGISTERED status
          // {
          //   property: "status",
          //   value: PropertyStatusEnums.REGISTERED,
          //   operator: this.FilteringOperators.STRING_EQUAL,
          //   groupingOperator: "AND",
          // },
        ]
        : [];

      const searchFields = [
        "s.fullName",
        "s.primaryContactNumber",
        "s.otherContactNumbers",
        "p.locationCity",
        "au.addressTown",
        "au.description",
      ];
      const searchFilters = this.isAccordionOpen
        ? []
        : [
          {
            property: "p.propertyId",
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          },

          ...searchFields.map((field) => ({
            property: field,
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          })),
          // {
          //   property: "propertyId",
          //   value: this.searchStr,
          //   operator: this.FilteringOperators.CONTAINS,
          //   group: "search",
          //   groupingOperator: "AND",
          // },
          // {
          //   property: "sellerName",
          //   value: this.searchStr,
          //   operator: this.FilteringOperators.CONTAINS,
          //   groupingOperator: "OR",
          //   group: "search",
          // },
          // {
          //   property: "primaryContactNumber",
          //   value: this.searchStr,
          //   operator: this.FilteringOperators.CONTAINS,
          //   groupingOperator: "OR",
          //   group: "search",
          // },
          // {
          //   property: "projectName",
          //   value: this.searchStr,
          //   operator: this.FilteringOperators.CONTAINS,
          //   groupingOperator: "OR",
          //   group: "search",
          // },
          // {
          //   property: "locationCity",
          //   value: this.searchStr,
          //   operator: this.FilteringOperators.CONTAINS,
          //   groupingOperator: "OR",
          //   group: "search",
          // },
        ];

      const advancedFilters = this.getAdvancedFilters();

      options.data.filterData = [
        ...searchFilters,
        ...dataEntryFilters,
        ...baseFilters,
        ...rentOrSellFilters,
        ...advancedFilters,
      ];

      Service.getApartmentsList(
        options,
        async (response) => {
          // console.log("response", response);
          if (response.data.length > 0) {
            response.data.forEach((element) => {
               element.tooltipVisible = false;
                  element.tooltipTimer = null;
              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
              if (element.previewImageUrl)
                element.imageUrl = globals.API_URL + element.previewImageUrl;
            });
          }
          this.items = response.data;
          this.setProcessing(true);
          // await this.processItems();
          this.setProcessing(false);
          this.loading = false;
        },
        (error) => {
          console.log("error", error);
          this.loading = false;
        }
      );
    },
    getApartmentsCount() {
      var options = {
        data: {
          filterData: [],
        },
      };

      // const baseFilters = [
      //   this.filteredStatus
      //     ? this.filteredStatus == PropertyStatusEnums.ALL
      //       ? {
      //         property: "p.status",
      //         value: PropertyStatusEnums.ALL,
      //         operator: this.FilteringOperators.STRING_NOT_EQUAL,
      //         groupingOperator: "AND",
      //       }
      //       : {
      //         property: "p.status",
      //         value: this.filteredStatus,
      //         operator: this.FilteringOperators.STRING_EQUAL,
      //         groupingOperator: "AND",
      //       }
      //     : {
      //       property: "p.status",
      //       value: PropertyStatusEnums.INACTIVE,
      //       operator: this.FilteringOperators.STRING_NOT_EQUAL,
      //       groupingOperator: "AND",
      //     },

      //   {
      //     property: "p.commissionAgreementStatus",
      //     value: this.filters.cAStatus,
      //     operator: this.FilteringOperators.STRING_EQUAL,
      //     groupingOperator: "AND",
      //   },
      //   {
      //     property: "p.propertyInspectionStatus",
      //     value: this.filters.inspectionStatus,
      //     operator: this.FilteringOperators.STRING_EQUAL,
      //     groupingOperator: "AND",
      //   },
      //   // {
      //   //   property: "availableAt",
      //   //   value: Math.floor(Date.now() / 1000),
      //   //   operator: "LESS_THAN_EQUAL",
      //   //   groupingOperator: "AND",
      //   // },
      // ];

   const baseFilters = [];

      if (this.filteredStatus) {
        if (this.filteredStatus === PropertyStatusEnums.ALL) {
          baseFilters.push({
            property: "p.status",
            value: PropertyStatusEnums.INACTIVE,
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            groupingOperator: "AND",
          }
          );
        } else if (this.filteredStatus == PropertyStatusEnums.READY_TO_SELL) {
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
        baseFilters.push(
          {
            property: "p.commissionAgreementStatus",
            value: this.filters.cAStatus,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          },
          {
            property: "p.propertyInspectionStatus",
            value: this.filters.inspectionStatus,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          }
        );

      } else {
        baseFilters.push({
          property: "p.status",
          value: PropertyStatusEnums.INACTIVE,
          operator: this.FilteringOperators.STRING_NOT_EQUAL,
          groupingOperator: "AND",
        }
        )
      }

      // Renter or Seller Filters
      const rentOrSellFilters = this.checkUserPermissions([
        UserRoleEnums.BDE,
        UserRoleEnums.FRANCHISEE,
      ])
        ? [
          {
            property: "p.rentOrSell",
            value:
              this.getUserDetails.transactionType === "SELL"
                ? "RENT"
                : "SELL",
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            group: "rentOrSell",
            groupingOperator: "AND",
          },
        ]
        : [];

      const dataEntryFilters = this.checkUserPermissions([
        UserRoleEnums.DATA_ENTRY,
      ])
        ? [
          {
            property: "p.createdBy",
            value: this.getUser.id,
            operator: this.FilteringOperators.STRING_EQUAL,
          },
          // Uncomment if you want to enforce REGISTERED status
          // {
          //   property: "status",
          //   value: PropertyStatusEnums.REGISTERED,
          //   operator: this.FilteringOperators.STRING_EQUAL,
          //   groupingOperator: "AND",
          // },
        ]
        : [];

      const searchFields = [
        "s.fullName",
        "s.primaryContactNumber",
        "s.otherContactNumbers",
        "p.locationCity",
        "au.addressTown",
        "au.description",
      ];
      const searchFilters = this.isAccordionOpen
        ? []
        : [
          {
            property: "p.propertyId",
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          },

          ...searchFields.map((field) => ({
            property: field,
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          })),
          // {
          //   property: "sellerName",
          //   value: this.searchStr,
          //   operator: this.FilteringOperators.CONTAINS,
          //   groupingOperator: "OR",
          // },
          // {
          //   property: "primaryContactNumber",
          //   value: this.searchStr,
          //   operator: this.FilteringOperators.CONTAINS,
          //   groupingOperator: "OR",
          // },
          // {
          //   property: "projectName",
          //   value: this.searchStr,
          //   operator: this.FilteringOperators.CONTAINS,
          //   groupingOperator: "OR",
          // },
          // {
          //   property: "locationCity",
          //   value: this.searchStr,
          //   operator: this.FilteringOperators.CONTAINS,
          //   groupingOperator: "OR",
          // },
        ];

      const advancedFilters = this.getAdvancedFilters();

      options.data.filterData = [
        ...searchFilters,
        ...dataEntryFilters,
        ...baseFilters,
        ...rentOrSellFilters,
        ...advancedFilters,
      ];

      Service.getApartmentsCount(
        options,
        (response) => {
          // console.log("response", response);
          this.totalCount = response.data.count;
        },
        (error) => {
          console.log("error", error);
        }
      );
    },
    getHousesList(currentPage, itemsPerPage) {
      this.loading = true;
      var options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          descending: false,
          filterData: [],
          orderFields: ["p.propertyId desc"],
        },
      };
      if (itemsPerPage == -1) {
        options = {
          data: {
            skip: 0,
            limit: this.totalCount,
            descending: false,
            filterData: [],
            orderFields: ["p.propertyId desc"],
          },
        };
      }

      if (this.isAccordionOpen && this.filters.orderBy.length > 0) {
        const currentOrderBy = options.data.orderFields;
        options.data.orderFields = this.filters.orderBy.concat(currentOrderBy);
      }

      const isBDEOrFranchisee = this.checkUserPermissions([
        UserRoleEnums.BDE,
        UserRoleEnums.FRANCHISEE,
      ]);
      const isDataEntry = this.checkUserPermissions([UserRoleEnums.DATA_ENTRY]);


      // const baseFilters = [
      //   this.filteredStatus
      //     ? this.filteredStatus == PropertyStatusEnums.ALL
      //       ? {
      //           property: "p.status",
      //           value: PropertyStatusEnums.ALL,
      //           operator: this.FilteringOperators.STRING_NOT_EQUAL,
      //           groupingOperator: "AND",
      //         }
      //       : {
      //           property: "p.status",
      //           value: this.filteredStatus,
      //           operator: this.FilteringOperators.STRING_EQUAL,
      //           groupingOperator: "AND"
      //         }
      //     : {
      //         property: "p.status",
      //         value: PropertyStatusEnums.INACTIVE,
      //         operator: this.FilteringOperators.STRING_NOT_EQUAL,
      //         groupingOperator: "AND"
      //       },

      //   {
      //     property: "p.commissionAgreementStatus",
      //     value: this.filters.cAStatus,
      //     operator: this.FilteringOperators.STRING_EQUAL,
      //     groupingOperator: "AND",
      //   },
      //   {
      //     property: "p.propertyInspectionStatus",
      //     value: this.filters.inspectionStatus,
      //     operator: this.FilteringOperators.STRING_EQUAL,
      //     groupingOperator: "AND",
      //   },
      //   // {
      //   //   property: "p.availableAt",
      //   //   value: Math.floor(Date.now() / 1000),
      //   //   operator: "LESS_THAN_EQUAL",
      //   //   groupingOperator: "AND",
      //   // },
      // ];
      const baseFilters = [];

      if (this.filteredStatus) {
        if (this.filteredStatus === PropertyStatusEnums.ALL) {
          baseFilters.push({
            property: "p.status",
            value: PropertyStatusEnums.INACTIVE,
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            groupingOperator: "AND",
          }
          );
        } else if (this.filteredStatus == PropertyStatusEnums.READY_TO_SELL) {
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
        baseFilters.push(
          {
            property: "p.commissionAgreementStatus",
            value: this.filters.cAStatus,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          },
          {
            property: "p.propertyInspectionStatus",
            value: this.filters.inspectionStatus,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          }
        );

      } else {
        baseFilters.push({
          property: "p.status",
          value: PropertyStatusEnums.INACTIVE,
          operator: this.FilteringOperators.STRING_NOT_EQUAL,
          groupingOperator: "AND",
        }
        )
      }

      const rentOrSellFilters = isBDEOrFranchisee
        ? [
          {
            property: "p.rentOrSell",
            value:
              this.getUserDetails.transactionType === "SELL"
                ? "RENT"
                : "SELL",
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            group: "rentOrSell",
            groupingOperator: "AND",
          },
          // {
          //   property: "p.rentOrSell",
          //   value: "BOTH",
          //   operator: this.FilteringOperators.STRING_EQUAL,
          //   group: "rentOrSell",
          //   groupingOperator: "OR",
          // },
        ]
        : [];

      const dataEntryFilters = isDataEntry
        ? [
          {
            property: "p.createdBy",
            value: this.getUser.id,
            operator: this.FilteringOperators.STRING_EQUAL,
          },
          {
            property: "p.status",
            value: PropertyStatusEnums.REGISTERED,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          },
        ]
        : [];

      const searchFields = [
        "s.fullName",
        "s.primaryContactNumber",
        "s.otherContactNumbers",
        "p.locationCity",
        "h.addressTown",
        "h.addressStreetName",
        "h.description",
      ];

      const searchFilters = this.isAccordionOpen
        ? []
        : [
          {
            property: "p.propertyId",
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          },
          ...searchFields.map((field) => ({
            property: field,
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          })),


        ];

      const advancedFilters = this.getAdvancedFilters();

      options.data.filterData = [
        ...searchFilters,
        ...(isBDEOrFranchisee ? [] : dataEntryFilters),
        ...baseFilters,
        ...rentOrSellFilters,
        ...advancedFilters,
      ];

      Service.getHousesList(
        options,
        async (response) => {
          // console.log("response", response);
          if (response.data.length > 0) {
            response.data.forEach((element) => {
              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
              if (element.previewImageUrl)
                element.imageUrl = globals.API_URL + element.previewImageUrl;
            });
          }
          this.items = response.data;
          this.setProcessing(true);
          // await this.processItems();
          this.setProcessing(false);
          this.loading = false;
        },
        (error) => {
          console.log("error", error);
          this.loading = false;
        }
      );
    },
    getHousesCount() {
      var options = {
        data: {
          filterData: [],
        },
      };

      const isBDEOrFranchisee = this.checkUserPermissions([
        UserRoleEnums.BDE,
        UserRoleEnums.FRANCHISEE,
      ]);
      const isDataEntry = this.checkUserPermissions([UserRoleEnums.DATA_ENTRY]);

      // const baseFilters = [
      //   this.filteredStatus
      //     ? this.filteredStatus == PropertyStatusEnums.ALL
      //       ? {
      //         property: "p.status",
      //         value: PropertyStatusEnums.ALL,
      //         operator: this.FilteringOperators.STRING_NOT_EQUAL,
      //         groupingOperator: "AND",
      //       }
      //       : {
      //         property: "p.status",
      //         value: this.filteredStatus,
      //         operator: this.FilteringOperators.STRING_EQUAL,
      //         groupingOperator: "AND",
      //       }
      //     : {
      //       property: "p.status",
      //       value: PropertyStatusEnums.INACTIVE,
      //       operator: this.FilteringOperators.STRING_NOT_EQUAL,
      //       groupingOperator: "AND",
      //     },

      //   {
      //     property: "p.commissionAgreementStatus",
      //     value: this.filters.cAStatus,
      //     operator: this.FilteringOperators.STRING_EQUAL,
      //     groupingOperator: "AND",
      //   },
      //   {
      //     property: "p.propertyInspectionStatus",
      //     value: this.filters.inspectionStatus,
      //     operator: this.FilteringOperators.STRING_EQUAL,
      //     groupingOperator: "AND",
      //   },
      //   // {
      //   //   property: "p.availableAt",
      //   //   value: Math.floor(Date.now() / 1000),
      //   //   operator: "LESS_THAN_EQUAL",
      //   //   groupingOperator: "AND",
      //   // },
      // ];
   const baseFilters = [];

      if (this.filteredStatus) {
        if (this.filteredStatus === PropertyStatusEnums.ALL) {
          baseFilters.push({
            property: "p.status",
            value: PropertyStatusEnums.INACTIVE,
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            groupingOperator: "AND",
          }
          );
        } else if (this.filteredStatus == PropertyStatusEnums.READY_TO_SELL) {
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
        baseFilters.push(
          {
            property: "p.commissionAgreementStatus",
            value: this.filters.cAStatus,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          },
          {
            property: "p.propertyInspectionStatus",
            value: this.filters.inspectionStatus,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          }
        );

      } else {
        baseFilters.push({
          property: "p.status",
          value: PropertyStatusEnums.INACTIVE,
          operator: this.FilteringOperators.STRING_NOT_EQUAL,
          groupingOperator: "AND",
        }
        )
      }
      const rentOrSellFilters = isBDEOrFranchisee
        ? [
          {
            property: "p.rentOrSell",
            value:
              this.getUserDetails.transactionType === "SELL"
                ? "RENT"
                : "SELL",
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            group: "rentOrSell",
            groupingOperator: "AND",
          },
          // {
          //   property: "p.rentOrSell",
          //   value: "BOTH",
          //   operator: this.FilteringOperators.STRING_EQUAL,
          //   group: "rentOrSell",
          //   groupingOperator: "OR",
          // },
        ]
        : [];

      const dataEntryFilters = isDataEntry
        ? [
          {
            property: "p.createdBy",
            value: this.getUser.id,
            operator: this.FilteringOperators.STRING_EQUAL,
          },
          {
            property: "p.status",
            value: PropertyStatusEnums.REGISTERED,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          },
        ]
        : [];

      const searchFields = [
        "s.fullName",
        "s.primaryContactNumber",
        "s.otherContactNumbers",
        "p.locationCity",
        "h.addressTown",
        "h.addressStreetName",
        "h.description",
      ];
      const searchFilters = this.isAccordionOpen
        ? []
        : [
          {
            property: "p.propertyId",
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          },
          ...searchFields.map((field) => ({
            property: field,
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          })),
        ];

      const advancedFilters = this.getAdvancedFilters();

      options.data.filterData = [
        ...searchFilters,
        ...(isBDEOrFranchisee ? [] : dataEntryFilters),
        ...baseFilters,
        ...rentOrSellFilters,
        ...advancedFilters,
      ];

      Service.getHousesCount(
        options,
        (response) => {
          // console.log("response", response);
          this.totalCount = response.data.count;
        },
        (error) => {
          console.log("error", error);
        }
      );
    },
    getLandsList(currentPage, itemsPerPage) {
      this.loading = true;
      var options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          descending: false,
          filterData: [],
          orderFields: ["p.propertyId desc"],
        },
      };

      if (this.isAccordionOpen && this.filters.orderBy.length > 0) {
        const currentOrderBy = options.data.orderFields;
        options.data.orderFields = this.filters.orderBy.concat(currentOrderBy);
      }

      if (itemsPerPage == -1) {
        options = {
          data: {
            skip: 0,
            limit: this.totalCount,
            descending: false,
            filterData: [],
            orderFields: ["p.propertyId desc"],
          },
        };
      }

      const isBDEOrFranchisee = this.checkUserPermissions([
        UserRoleEnums.BDE,
        UserRoleEnums.FRANCHISEE,
      ]);
      const isDataEntry = this.checkUserPermissions([UserRoleEnums.DATA_ENTRY]);

      // const baseFilters = [
      //   this.filteredStatus
      //     ? this.filteredStatus == PropertyStatusEnums.ALL
      //       ? {
      //         property: "p.status",
      //         value: PropertyStatusEnums.ALL,
      //         operator: this.FilteringOperators.STRING_NOT_EQUAL,
      //         groupingOperator: "AND",
      //       }
      //       : {
      //         property: "p.status",
      //         value: this.filteredStatus,
      //         operator: this.FilteringOperators.STRING_EQUAL,
      //         groupingOperator: "AND",
      //       }
      //     : {
      //       property: "p.status",
      //       value: PropertyStatusEnums.INACTIVE,
      //       operator: this.FilteringOperators.STRING_NOT_EQUAL,
      //       groupingOperator: "AND",
      //     },

      //   {
      //     property: "p.commissionAgreementStatus",
      //     value: this.filters.cAStatus,
      //     operator: this.FilteringOperators.STRING_EQUAL,
      //     groupingOperator: "AND",
      //   },
      //   {
      //     property: "p.propertyInspectionStatus",
      //     value: this.filters.inspectionStatus,
      //     operator: this.FilteringOperators.STRING_EQUAL,
      //     groupingOperator: "AND",
      //   },
      //   // {
      //   //   property: "p.availableAt",
      //   //   value: Math.floor(Date.now() / 1000),
      //   //   operator: "LESS_THAN_EQUAL",
      //   //   groupingOperator: "AND",
      //   // },
      // ];
    const baseFilters = [];

      if (this.filteredStatus) {
        if (this.filteredStatus === PropertyStatusEnums.ALL) {
          baseFilters.push({
            property: "p.status",
            value: PropertyStatusEnums.INACTIVE,
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            groupingOperator: "AND",
          }
          );
        } else if (this.filteredStatus == PropertyStatusEnums.READY_TO_SELL) {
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
        baseFilters.push(
          {
            property: "p.commissionAgreementStatus",
            value: this.filters.cAStatus,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          },
          {
            property: "p.propertyInspectionStatus",
            value: this.filters.inspectionStatus,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          }
        );

      } else {
        baseFilters.push({
          property: "p.status",
          value: PropertyStatusEnums.INACTIVE,
          operator: this.FilteringOperators.STRING_NOT_EQUAL,
          groupingOperator: "AND",
        }
        )
      }
      const rentOrSellFilters = isBDEOrFranchisee
        ? [
          {
            property: "p.rentOrSell",
            value:
              this.getUserDetails.transactionType === "SELL"
                ? "RENT"
                : "SELL",
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            group: "rentOrSell",
            groupingOperator: "AND",
          },
          // {
          //   property: "p.rentOrSell",
          //   value: "BOTH",
          //   operator: this.FilteringOperators.STRING_EQUAL,
          //   group: "rentOrSell",
          //   groupingOperator: "OR",
          // },
        ]
        : [];

      const dataEntryFilters = isDataEntry
        ? [
          {
            property: "p.createdBy",
            value: this.getUser.id,
            operator: this.FilteringOperators.STRING_EQUAL,
          },
          {
            property: "p.status",
            value: PropertyStatusEnums.REGISTERED,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          },
        ]
        : [];

      const searchFields = [
        "s.fullName",
        "s.primaryContactNumber",
        "s.otherContactNumbers",
        "p.locationCity",
        "l.addressTown",
        "l.addressStreetName",
        "l.description",
      ];

      const searchFilters = this.isAccordionOpen
        ? []
        : [
          {
            property: "p.propertyId",
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          },
          ...searchFields.map((field) => ({
            property: field,
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          })),
        ];

      const advancedFilters = this.getAdvancedFilters();

      options.data.filterData = [
        ...searchFilters,
        ...(isBDEOrFranchisee ? [] : dataEntryFilters),
        ...baseFilters,
        ...rentOrSellFilters,
        ...advancedFilters,
      ];

      Service.getLandsList(
        options,
        async (response) => {
          // console.log("response", response);
          if (response.data.length > 0) {
            response.data.forEach((element) => {
              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
              if (element.previewImageUrl)
                element.imageUrl = globals.API_URL + element.previewImageUrl;
            });
          }
          this.items = response.data;
          this.setProcessing(true);
          // await this.processItems();
          this.setProcessing(false);
          this.loading = false;
        },
        (error) => {
          console.log("error", error);
          this.loading = false;
        }
      );
    },
    getLandsCount() {
      var options = {
        data: {
          filterData: [],
        },
      };

      const isBDEOrFranchisee = this.checkUserPermissions([
        UserRoleEnums.BDE,
        UserRoleEnums.FRANCHISEE,
      ]);
      const isDataEntry = this.checkUserPermissions([UserRoleEnums.DATA_ENTRY]);

      // const baseFilters = [
      //   this.filteredStatus
      //     ? this.filteredStatus == PropertyStatusEnums.ALL
      //       ? {
      //         property: "p.status",
      //         value: PropertyStatusEnums.ALL,
      //         operator: this.FilteringOperators.STRING_NOT_EQUAL,
      //         groupingOperator: "AND",
      //       }
      //       : {
      //         property: "p.status",
      //         value: this.filteredStatus,
      //         operator: this.FilteringOperators.STRING_EQUAL,
      //         groupingOperator: "AND",
      //       }
      //     : {
      //       property: "p.status",
      //       value: PropertyStatusEnums.INACTIVE,
      //       operator: this.FilteringOperators.STRING_NOT_EQUAL,
      //       groupingOperator: "AND",
      //     },

      //   {
      //     property: "p.commissionAgreementStatus",
      //     value: this.filters.cAStatus,
      //     operator: this.FilteringOperators.STRING_EQUAL,
      //     groupingOperator: "AND",
      //   },
      //   {
      //     property: "p.propertyInspectionStatus",
      //     value: this.filters.inspectionStatus,
      //     operator: this.FilteringOperators.STRING_EQUAL,
      //     groupingOperator: "AND",
      //   },
      //   // {
      //   //   property: "p.availableAt",
      //   //   value: Math.floor(Date.now() / 1000),
      //   //   operator: "LESS_THAN_EQUAL",
      //   //   groupingOperator: "AND",
      //   // },
      // ];
   const baseFilters = [];

      if (this.filteredStatus) {
        if (this.filteredStatus === PropertyStatusEnums.ALL) {
          baseFilters.push({
            property: "p.status",
            value: PropertyStatusEnums.INACTIVE,
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            groupingOperator: "AND",
          }
          );
        } else if (this.filteredStatus == PropertyStatusEnums.READY_TO_SELL) {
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
        baseFilters.push(
          {
            property: "p.commissionAgreementStatus",
            value: this.filters.cAStatus,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          },
          {
            property: "p.propertyInspectionStatus",
            value: this.filters.inspectionStatus,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          }
        );

      } else {
        baseFilters.push({
          property: "p.status",
          value: PropertyStatusEnums.INACTIVE,
          operator: this.FilteringOperators.STRING_NOT_EQUAL,
          groupingOperator: "AND",
        }
        )
      }

      const rentOrSellFilters = isBDEOrFranchisee
        ? [
          {
            property: "p.rentOrSell",
            value:
              this.getUserDetails.transactionType === "SELL"
                ? "RENT"
                : "SELL",
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            group: "rentOrSell",
            groupingOperator: "AND",
          },
          // {
          //   property: "p.rentOrSell",
          //   value: "BOTH",
          //   operator: this.FilteringOperators.STRING_EQUAL,
          //   group: "rentOrSell",
          //   groupingOperator: "OR",
          // },
        ]
        : [];

      const dataEntryFilters = isDataEntry
        ? [
          {
            property: "p.createdBy",
            value: this.getUser.id,
            operator: this.FilteringOperators.STRING_EQUAL,
          },
          {
            property: "p.status",
            value: PropertyStatusEnums.REGISTERED,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          },
        ]
        : [];

      const searchFields = [
        "s.fullName",
        "s.primaryContactNumber",
        "s.otherContactNumbers",
        "p.locationCity",
        "l.addressTown",
        "l.addressStreetName",
        "l.description",
      ];

      const searchFilters = this.isAccordionOpen
        ? []
        : [
          {
            property: "p.propertyId",
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          },
          ...searchFields.map((field) => ({
            property: field,
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          })),
        ];

      const advancedFilters = this.getAdvancedFilters();

      options.data.filterData = [
        ...searchFilters,
        ...(isBDEOrFranchisee ? [] : dataEntryFilters),
        ...baseFilters,
        ...rentOrSellFilters,
        ...advancedFilters,
      ];

      Service.getLandsCount(
        options,
        (response) => {
          // console.log("response", response);
          this.totalCount = response.data.count;
        },
        (error) => {
          console.log("error", error);
        }
      );
    },
    getNextMonthAvailableApartmentsList(currentPage, itemsPerPage) {
      this.loading = true;
      const now = new Date();
      // Set startEpoch to today at 12:00 AM
      const startOfDay = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        0,
        0,
        0
      );
      let startEpoch = Math.floor(startOfDay.getTime() / 1000);
      // Set endEpoch to same day next month at 12:00 PM
      const oneMonthLater = new Date(
        now.getFullYear(),
        now.getMonth() + 1,
        now.getDate(),
        12,
        0,
        0
      );
      let endEpoch = Math.floor(oneMonthLater.getTime() / 1000);
      // console.log("startEpoch endEpoch", startEpoch, endEpoch);

      var options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          descending: false,
          filterData: [],
          orderFields: ["p.propertyId desc"],
        },
      };
      if (itemsPerPage == -1) {
        options = {
          data: {
            skip: 0,
            limit: this.totalCount,
            descending: false,
            filterData: [],
            orderFields: ["p.propertyId desc"],
          },
        };
      }

      const baseFilters = [
        {
          property: "p.status",
          value: null,
          operator: this.FilteringOperators.STRING_EQUAL,
        },
        {
          property: "p.commissionAgreementStatus",
          value: null,
          operator: this.FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.propertyInspectionStatus",
          value: null,
          operator: this.FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        // {
        //   property: "availableAt",
        //   value: Math.floor(Date.now() / 1000),
        //   operator: "LESS_THAN_EQUAL",
        //   groupingOperator: "AND",
        // },
        {
          property: "p.availableAt",
          value: startEpoch,
          operator: this.FilteringOperators.GREATER_THAN_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.availableAt",
          value: endEpoch,
          operator: this.FilteringOperators.LESS_THAN_EQUAL,
          groupingOperator: "AND",
        },
      ];

      const rentOrSellFilters = this.checkUserPermissions([
        UserRoleEnums.BDE,
        UserRoleEnums.FRANCHISEE,
      ])
        ? [
          {
            property: "p.rentOrSell",
            value:
              this.getUserDetails.transactionType === "SELL"
                ? "RENT"
                : "SELL",
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            group: "rentOrSell",
            groupingOperator: "AND",
          },
          // {
          //   property: "rentOrSell",
          //   value: "RENT",
          //   operator: this.FilteringOperators.STRING_EQUAL,
          //   group: "rentOrSell",
          //   groupingOperator: "AND",
          // },
          // {
          //   property: "rentOrSell",
          //   value: "RENT",
          //   operator: this.FilteringOperators.STRING_EQUAL,
          //   groupingOperator: "OR",
          //   group: "rentOrSell",
          // },
        ]
        : [];

      const dataEntryFilters = this.checkUserPermissions([
        UserRoleEnums.DATA_ENTRY,
      ])
        ? [
          {
            property: "p.createdBy",
            value: "",
            operator: this.FilteringOperators.STRING_EQUAL,
          },
          // Uncomment if you want to enforce REGISTERED status
          // {
          //   property: "status",
          //   value: PropertyStatusEnums.REGISTERED,
          //   operator: this.FilteringOperators.STRING_EQUAL,
          //   groupingOperator: "AND",
          // },
        ]
        : [];

      const searchFilters = this.isAccordionOpen
        ? []
        : [
          {
            property: "p.propertyId",
            value: "",
            operator: this.FilteringOperators.CONTAINS,
            group: "search",
            groupingOperator: "AND",
          },
          {
            property: "s.fullName",
            value: "",
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          },
          {
            property: "s.primaryContactNumber",
            value: "",
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          },
          {
            property: "au.addressTown",
            value: "",
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          },
          {
            property: "p.locationCity",
            value: "",
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          },
        ];

      const advancedFilters = this.getNextMonthAvailableAdvancedFilters();

      options.data.filterData = [
        ...dataEntryFilters,
        ...baseFilters,
        ...rentOrSellFilters,
        ...searchFilters,
        ...advancedFilters,
      ];

      Service.getApartmentsList(
        options,
        async (response) => {
          // console.log("response", response);
          if (response.data.length > 0) {
            response.data.forEach((element) => {
              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
              if (element.previewImageUrl)
                element.imageUrl = globals.API_URL + element.previewImageUrl;
            });
          }
          this.items = response.data;
          this.setProcessing(true);
          // await this.processItems();
          this.setProcessing(false);
          this.loading = false;
        },
        (error) => {
          console.log("error", error);
          this.loading = false;
        }
      );
    },
    getNextMonthAvailableApartmentsCount() {
      console.log("getNextMonthAvailableApartmentsCount");
      var options = {
        data: {
          filterData: [],
        },
      };
      const now = new Date();
      // Set startEpoch to today at 12:00 AM
      const startOfDay = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        0,
        0,
        0
      );
      let startEpoch = Math.floor(startOfDay.getTime() / 1000);
      // Set endEpoch to same day next month at 12:00 PM
      const oneMonthLater = new Date(
        now.getFullYear(),
        now.getMonth() + 1,
        now.getDate(),
        12,
        0,
        0
      );
      let endEpoch = Math.floor(oneMonthLater.getTime() / 1000);
      console.log("startEpoch endEpoch", startEpoch, endEpoch);
      const baseFilters = [
        {
          property: "p.status",
          value: null,
          operator: this.FilteringOperators.STRING_EQUAL,
        },
        {
          property: "p.commissionAgreementStatus",
          value: null,
          operator: this.FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.propertyInspectionStatus",
          value: null,
          operator: this.FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.availableAt",
          value: startEpoch,
          operator: this.FilteringOperators.GREATER_THAN_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.availableAt",
          value: endEpoch,
          operator: this.FilteringOperators.LESS_THAN_EQUAL,
          groupingOperator: "AND",
        },
      ];

      const rentOrSellFilters = this.checkUserPermissions([
        UserRoleEnums.BDE,
        UserRoleEnums.FRANCHISEE,
      ])
        ? [
          {
            property: "p.rentOrSell",
            value:
              this.getUserDetails.transactionType === "SELL"
                ? "RENT"
                : "SELL",
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            group: "rentOrSell",
            groupingOperator: "AND",
          },
          // {
          //   property: "p.rentOrSell",
          //   value: "RENT",
          //   operator: this.FilteringOperators.STRING_EQUAL,
          //   group: "rentOrSell",
          //   groupingOperator: "AND",
          // },
          // {
          //   property: "p.rentOrSell",
          //   value: "BOTH",
          //   operator: this.FilteringOperators.STRING_EQUAL,
          //   groupingOperator: "OR",
          //   group: "rentOrSell",
          // },
        ]
        : [];

      const dataEntryFilters = this.checkUserPermissions([
        UserRoleEnums.DATA_ENTRY,
      ])
        ? [
          {
            property: "p.createdBy",
            value: this.getUser.id,
            operator: this.FilteringOperators.STRING_EQUAL,
          },
          // Uncomment if you want to enforce REGISTERED status
          // {
          //   property: "status",
          //   value: PropertyStatusEnums.REGISTERED,
          //   operator: this.FilteringOperators.STRING_EQUAL,
          //   groupingOperator: "AND",
          // },
        ]
        : [];

      const searchFilters = this.isAccordionOpen
        ? []
        : [
          {
            property: "p.propertyId",
            value: "",
            operator: this.FilteringOperators.CONTAINS,
            group: "search",
            groupingOperator: "AND",
          },
          {
            property: "s.fullName",
            value: "",
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          },
          {
            property: "s.primaryContactNumber",
            value: "",
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          },
          {
            property: "au.addressTown",
            value: "",
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          },
          {
            property: "p.locationCity",
            value: "",
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
            group: "search",
          },
        ];

      const advancedFilters = this.getNextMonthAvailableAdvancedFilters();

      options.data.filterData = [
        ...dataEntryFilters,
        ...baseFilters,
        ...rentOrSellFilters,
        ...searchFilters,
        ...advancedFilters,
      ];

      Service.getApartmentsCount(
        options,
        (response) => {
          console.log("response", response);
          this.nextMonthAvailableCount = response.data.count;
        },
        (error) => {
          console.log("error", error);
        }
      );
    },
    getNextMonthAvailableHousesList(currentPage, itemsPerPage) {
      this.loading = true;
      const now = new Date();
      // Set startEpoch to today at 12:00 AM
      const startOfDay = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        0,
        0,
        0
      );
      let startEpoch = Math.floor(startOfDay.getTime() / 1000);
      // Set endEpoch to same day next month at 12:00 PM
      const oneMonthLater = new Date(
        now.getFullYear(),
        now.getMonth() + 1,
        now.getDate(),
        12,
        0,
        0
      );
      let endEpoch = Math.floor(oneMonthLater.getTime() / 1000);
      console.log("startEpoch endEpoch", startEpoch, endEpoch);
      var options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          descending: false,
          filterData: [],
          orderFields: ["p.propertyId desc"],
        },
      };
      if (itemsPerPage == -1) {
        options = {
          data: {
            skip: 0,
            limit: this.totalCount,
            descending: false,
            filterData: [],
            orderFields: ["p.propertyId desc"],
          },
        };
      }

      const isBDEOrFranchisee = this.checkUserPermissions([
        UserRoleEnums.BDE,
        UserRoleEnums.FRANCHISEE,
      ]);
      const isDataEntry = this.checkUserPermissions([UserRoleEnums.DATA_ENTRY]);

      const baseFilters = [
        {
          property: "p.status",
          value: this.filteredStatus,
          operator: this.FilteringOperators.STRING_EQUAL,
        },
        {
          property: "p.commissionAgreementStatus",
          value: this.filters.cAStatus,
          operator: this.FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.propertyInspectionStatus",
          value: this.filters.inspectionStatus,
          operator: this.FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.availableAt",
          value: startEpoch,
          operator: this.FilteringOperators.GREATER_THAN_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.availableAt",
          value: endEpoch,
          operator: this.FilteringOperators.LESS_THAN_EQUAL,
          groupingOperator: "AND",
        },
        // {
        //   property: "p.availableAt",
        //   value: Math.floor(Date.now() / 1000),
        //   operator: "LESS_THAN_EQUAL",
        //   groupingOperator: "AND",
        // },
      ];

      const rentOrSellFilters = isBDEOrFranchisee
        ? [
          {
            property: "p.rentOrSell",
            value:
              this.getUserDetails.transactionType === "SELL"
                ? "RENT"
                : "SELL",
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            group: "rentOrSell",
            groupingOperator: "AND",
          },
          // {
          //   property: "p.rentOrSell",
          //   value: "BOTH",
          //   operator: this.FilteringOperators.STRING_EQUAL,
          //   group: "rentOrSell",
          //   groupingOperator: "OR",
          // },
        ]
        : [];

      const dataEntryFilters = isDataEntry
        ? [
          {
            property: "p.createdBy",
            value: this.getUser.id,
            operator: this.FilteringOperators.STRING_EQUAL,
          },
          {
            property: "p.status",
            value: PropertyStatusEnums.REGISTERED,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          },
        ]
        : [];

      const searchFields = [
        "s.fullName",
        "s.primaryContactNumber",
        "s.otherContactNumbers",
        "p.locationCity",
        "h.addressTown",
      ];

      const searchFilters = this.isAccordionOpen
        ? []
        : [
          {
            property: "p.propertyId",
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "AND",
          },
          ...searchFields.map((field) => ({
            property: field,
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
          })),
        ];

      const advancedFilters = this.getAdvancedFilters();

      options.data.filterData = [
        ...(isBDEOrFranchisee ? [] : dataEntryFilters),
        ...baseFilters,
        ...rentOrSellFilters,
        ...searchFilters,
        ...advancedFilters,
      ];

      Service.getHousesList(
        options,
        async (response) => {
          // console.log("response", response);
          if (response.data.length > 0) {
            response.data.forEach((element) => {
              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
              if (element.previewImageUrl)
                element.imageUrl = globals.API_URL + element.previewImageUrl;
            });
          }
          this.items = response.data;
          this.setProcessing(true);
          // await this.processItems();
          this.setProcessing(false);
          this.loading = false;
        },
        (error) => {
          console.log("error", error);
          this.loading = false;
        }
      );
    },
    getNextMonthAvailableHousesCount() {
      const now = new Date();
      // Set startEpoch to today at 12:00 AM
      const startOfDay = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        0,
        0,
        0
      );
      let startEpoch = Math.floor(startOfDay.getTime() / 1000);
      // Set endEpoch to same day next month at 12:00 PM
      const oneMonthLater = new Date(
        now.getFullYear(),
        now.getMonth() + 1,
        now.getDate(),
        12,
        0,
        0
      );
      let endEpoch = Math.floor(oneMonthLater.getTime() / 1000);
      console.log("startEpoch endEpoch", startEpoch, endEpoch);
      var options = {
        data: {
          filterData: [],
        },
      };

      const isBDEOrFranchisee = this.checkUserPermissions([
        UserRoleEnums.BDE,
        UserRoleEnums.FRANCHISEE,
      ]);
      const isDataEntry = this.checkUserPermissions([UserRoleEnums.DATA_ENTRY]);

      const baseFilters = [
        {
          property: "p.status",
          value: this.filteredStatus,
          operator: this.FilteringOperators.STRING_EQUAL,
        },
        {
          property: "p.commissionAgreementStatus",
          value: this.filters.cAStatus,
          operator: this.FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.propertyInspectionStatus",
          value: this.filters.inspectionStatus,
          operator: this.FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.availableAt",
          value: startEpoch,
          operator: this.FilteringOperators.GREATER_THAN_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.availableAt",
          value: endEpoch,
          operator: this.FilteringOperators.LESS_THAN_EQUAL,
          groupingOperator: "AND",
        },
        // {
        //   property: "p.availableAt",
        //   value: Math.floor(Date.now() / 1000),
        //   operator: "LESS_THAN_EQUAL",
        //   groupingOperator: "AND",
        // },
      ];

      const rentOrSellFilters = isBDEOrFranchisee
        ? [
          {
            property: "p.rentOrSell",
            value:
              this.getUserDetails.transactionType === "SELL"
                ? "RENT"
                : "SELL",
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            group: "rentOrSell",
            groupingOperator: "AND",
          },
          // {
          //   property: "p.rentOrSell",
          //   value: "BOTH",
          //   operator: this.FilteringOperators.STRING_EQUAL,
          //   group: "rentOrSell",
          //   groupingOperator: "OR",
          // },
        ]
        : [];

      const dataEntryFilters = isDataEntry
        ? [
          {
            property: "p.createdBy",
            value: this.getUser.id,
            operator: this.FilteringOperators.STRING_EQUAL,
          },
          {
            property: "p.status",
            value: PropertyStatusEnums.REGISTERED,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          },
        ]
        : [];

      const searchFields = [
        "s.fullName",
        "s.primaryContactNumber",
        "s.otherContactNumbers",
        "p.locationCity",
        "h.addressTown",
      ];
      const searchFilters = this.isAccordionOpen
        ? []
        : [
          {
            property: "p.propertyId",
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "AND",
          },
          ...searchFields.map((field) => ({
            property: field,
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
          })),
        ];

      const advancedFilters = this.getAdvancedFilters();

      options.data.filterData = [
        ...(isBDEOrFranchisee ? [] : dataEntryFilters),
        ...baseFilters,
        ...rentOrSellFilters,
        ...searchFilters,
        ...advancedFilters,
      ];

      Service.getHousesCount(
        options,
        (response) => {
          // console.log("response", response);
          this.nextMonthAvailableCount = response.data.count;
        },
        (error) => {
          console.log("error", error);
        }
      );
    },
    getNextMonthAvailableLandsList(currentPage, itemsPerPage) {
      this.loading = true;
      const now = new Date();
      // Set startEpoch to today at 12:00 AM
      const startOfDay = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        0,
        0,
        0
      );
      let startEpoch = Math.floor(startOfDay.getTime() / 1000);
      // Set endEpoch to same day next month at 12:00 PM
      const oneMonthLater = new Date(
        now.getFullYear(),
        now.getMonth() + 1,
        now.getDate(),
        12,
        0,
        0
      );
      let endEpoch = Math.floor(oneMonthLater.getTime() / 1000);
      console.log("startEpoch endEpoch", startEpoch, endEpoch);
      var options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          descending: false,
          filterData: [],
          orderFields: ["p.propertyId desc"],
        },
      };
      if (itemsPerPage == -1) {
        options = {
          data: {
            skip: 0,
            limit: this.totalCount,
            descending: false,
            filterData: [],
            orderFields: ["p.propertyId desc"],
          },
        };
      }

      const isBDEOrFranchisee = this.checkUserPermissions([
        UserRoleEnums.BDE,
        UserRoleEnums.FRANCHISEE,
      ]);
      const isDataEntry = this.checkUserPermissions([UserRoleEnums.DATA_ENTRY]);

      const baseFilters = [
        {
          property: "p.status",
          value: this.filteredStatus,
          operator: this.FilteringOperators.STRING_EQUAL,
        },
        {
          property: "p.commissionAgreementStatus",
          value: this.filters.cAStatus,
          operator: this.FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.propertyInspectionStatus",
          value: this.filters.inspectionStatus,
          operator: this.FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.availableAt",
          value: startEpoch,
          operator: this.FilteringOperators.GREATER_THAN_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.availableAt",
          value: endEpoch,
          operator: this.FilteringOperators.LESS_THAN_EQUAL,
          groupingOperator: "AND",
        },
        // {
        //   property: "p.availableAt",
        //   value: Math.floor(Date.now() / 1000),
        //   operator: "LESS_THAN_EQUAL",
        //   groupingOperator: "AND",
        // },
      ];

      const rentOrSellFilters = isBDEOrFranchisee
        ? [
          {
            property: "p.rentOrSell",
            value:
              this.getUserDetails.transactionType === "SELL"
                ? "RENT"
                : "SELL",
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            group: "rentOrSell",
            groupingOperator: "AND",
          },
          // {
          //   property: "p.rentOrSell",
          //   value: "BOTH",
          //   operator: this.FilteringOperators.STRING_EQUAL,
          //   group: "rentOrSell",
          //   groupingOperator: "OR",
          // },
        ]
        : [];

      const dataEntryFilters = isDataEntry
        ? [
          {
            property: "p.createdBy",
            value: this.getUser.id,
            operator: this.FilteringOperators.STRING_EQUAL,
          },
          {
            property: "p.status",
            value: PropertyStatusEnums.REGISTERED,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          },
        ]
        : [];

      const searchFields = [
        "s.fullName",
        "s.primaryContactNumber",
        "s.otherContactNumbers",
        "p.locationCity",
        "l.addressTown",
      ];

      const searchFilters = this.isAccordionOpen
        ? []
        : [
          {
            property: "p.propertyId",
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "AND",
          },
          ...searchFields.map((field) => ({
            property: field,
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
          })),
        ];

      const advancedFilters = this.getAdvancedFilters();

      options.data.filterData = [
        ...(isBDEOrFranchisee ? [] : dataEntryFilters),
        ...baseFilters,
        ...rentOrSellFilters,
        ...searchFilters,
        ...advancedFilters,
      ];

      Service.getLandsList(
        options,
        async (response) => {
          // console.log("response", response);
          if (response.data.length > 0) {
            response.data.forEach((element) => {
              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
              if (element.previewImageUrl)
                element.imageUrl = globals.API_URL + element.previewImageUrl;
            });
          }
          this.items = response.data;
          this.setProcessing(true);
          // await this.processItems();
          this.setProcessing(false);
          this.loading = false;
        },
        (error) => {
          console.log("error", error);
          this.loading = false;
        }
      );
    },
    getNextMonthAvailableLandsCount() {
      const now = new Date();
      // Set startEpoch to today at 12:00 AM
      const startOfDay = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        0,
        0,
        0
      );
      let startEpoch = Math.floor(startOfDay.getTime() / 1000);
      // Set endEpoch to same day next month at 12:00 PM
      const oneMonthLater = new Date(
        now.getFullYear(),
        now.getMonth() + 1,
        now.getDate(),
        12,
        0,
        0
      );
      let endEpoch = Math.floor(oneMonthLater.getTime() / 1000);
      console.log("startEpoch endEpoch", startEpoch, endEpoch);
      var options = {
        data: {
          filterData: [],
        },
      };

      const isBDEOrFranchisee = this.checkUserPermissions([
        UserRoleEnums.BDE,
        UserRoleEnums.FRANCHISEE,
      ]);
      const isDataEntry = this.checkUserPermissions([UserRoleEnums.DATA_ENTRY]);

      const baseFilters = [
        {
          property: "p.status",
          value: this.filteredStatus,
          operator: this.FilteringOperators.STRING_EQUAL,
        },
        {
          property: "p.commissionAgreementStatus",
          value: this.filters.cAStatus,
          operator: this.FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.propertyInspectionStatus",
          value: this.filters.inspectionStatus,
          operator: this.FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.availableAt",
          value: startEpoch,
          operator: this.FilteringOperators.GREATER_THAN_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.availableAt",
          value: endEpoch,
          operator: this.FilteringOperators.LESS_THAN_EQUAL,
          groupingOperator: "AND",
        },
        // {
        //   property: "p.availableAt",
        //   value: Math.floor(Date.now() / 1000),
        //   operator: "LESS_THAN_EQUAL",
        //   groupingOperator: "AND",
        // },
      ];

      const rentOrSellFilters = isBDEOrFranchisee
        ? [
          {
            property: "p.rentOrSell",
            value:
              this.getUserDetails.transactionType === "SELL"
                ? "RENT"
                : "SELL",
            operator: this.FilteringOperators.STRING_NOT_EQUAL,
            group: "rentOrSell",
            groupingOperator: "AND",
          },
          // {
          //   property: "p.rentOrSell",
          //   value: "BOTH",
          //   operator: this.FilteringOperators.STRING_EQUAL,
          //   group: "rentOrSell",
          //   groupingOperator: "OR",
          // },
        ]
        : [];

      const dataEntryFilters = isDataEntry
        ? [
          {
            property: "p.createdBy",
            value: this.getUser.id,
            operator: this.FilteringOperators.STRING_EQUAL,
          },
          {
            property: "p.status",
            value: PropertyStatusEnums.REGISTERED,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          },
        ]
        : [];

      const searchFields = [
        "s.fullName",
        "s.primaryContactNumber",
        "s.otherContactNumbers",
        "p.locationCity",
        "l.addressTown",
      ];

      const searchFilters = this.isAccordionOpen
        ? []
        : [
          {
            property: "p.propertyId",
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "AND",
          },
          ...searchFields.map((field) => ({
            property: field,
            value: this.searchStr,
            operator: this.FilteringOperators.CONTAINS,
            groupingOperator: "OR",
          })),
        ];

      const advancedFilters = this.getAdvancedFilters();

      options.data.filterData = [
        ...(isBDEOrFranchisee ? [] : dataEntryFilters),
        ...baseFilters,
        ...rentOrSellFilters,
        ...searchFilters,
        ...advancedFilters,
      ];

      Service.getLandsCount(
        options,
        (response) => {
          // console.log("response", response);
          this.nextMonthAvailableCount = response.data.count;
        },
        (error) => {
          console.log("error", error);
        }
      );
    },
    editUser(click, val) {
      click;
      console.log(val.item.id);
      //   this.$router.push("/property_details/" + val.item.id);
    },
    goToAddNewProjectPage() {
      this.$router.push("/properties/projects/modify/x");
    },
    goToAddPropertyPage() {
      this.$router.push({
        path: "/properties/modify/x",
        query: { type: this.tabValue },
      });
    },
    goToProjectsPage() {
      this.$router.push("/properties/projects");
    },
    openBuyerDialog(item) {
      // console.log(item);
      this.$refs.buyerDialog.openBuyerDialog(item);
      // this.pid = item.pid;
      // this.pClass = item.propertyClass;
      // this.pTransactionType = item.rentOrSell;
      // this.showDialog = true;
    },
    closeBuyerDialog() {
      this.showDialog = false;
      this.pid = null;
      this.pClass = null;
      this.pTransactionType = null;
    },
    getStatusColor(status) {
      switch (status) {
        case "Sent":
          return "#FFEB3B"; // Yellow
        case "Informed":
          return "#8B4000"; // Blue
        case "Signed":
          return "#4CAF50"; // Green
        // default:
        //   return "#BDBDBD"; // Grey for unknown
      }
    },
    getCommon(type) {
      this.setProcessing(true);
      const options = {
        data: {
          type: type,
        },
      };
      Service.getCommon(
        options,
        (res) => {
          this.locationOptions = res.data;
        },
        (err) => {
          console.log(err);
        }
      );
    },
    /**Filters */

    resetFilters() {
      this.filters = {
        refNo: "",
        sellerNo: "",
        sellerName: "",
        location: null,
        landExtentMin: null,
        landExtentMax: null,
        areaSqftMin: null,
        areaSqftMax: null,
        priceMin: null,
        priceMax: null,
        startDate: null,
        endDate: null,
        orderBy: [],
      };
    },
    getAdvancedFilters() {
      if (!this.isAccordionOpen) return [];
      // let dayStart;
      // let dayEnd;
      // if (this.filters.startDate) {
      //   const inputDate = new Date(this.filters.startDate); // parses ISO string
      //   const localDate = new Date(
      //     inputDate.getFullYear(),
      //     inputDate.getMonth(),
      //     inputDate.getDate()
      //   );

      //   dayStart = localDate.getTime() / 1000; // 12:00 AM local time
      //   dayEnd = (localDate.getTime() + 24 * 60 * 60 * 1000 - 1) / 1000; // 11:59:59 PM
      // } else {
      //   dayStart = null;
      //   dayEnd = null;
      // }

      let startEpoch = this.filters.startDate
        ? CommonFunctions.dateToEpochSeconds(this.filters.startDate)
        : null;
      let endEpoch = this.filters.endDate
        ? CommonFunctions.dateToEpochSeconds(this.filters.endDate)
        : null;

      let aFilters = [
         {
          property: "s.primaryContactNumber",
          value: this.filters.sellerNo,
          operator: this.FilteringOperators.CONTAINS,
          group: "sellerNo",
          groupingOperator: "AND",
        },
         {
          property: "s.otherContactNumbers",
          value: this.filters.sellerNo,
          operator: this.FilteringOperators.CONTAINS,
          group: "sellerNo",
          groupingOperator: "OR",
        },
        {
          property: "p.propertyId",
          value: this.filters.refNo,
          operator: this.FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "s.fullName",
          value: this.filters.sellerName,
          operator: this.FilteringOperators.CONTAINS,
          groupingOperator: "AND",
        },
       
        {
          property:
            this.tabValue == PropertyTypeEnums.HOUSE
              ? "h.addressTown"
              : this.tabValue == PropertyTypeEnums.LAND
                ? "l.addressTown"
                : "au.addressTown",
          value: this.filters.location,
          operator: this.FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        {
          property:
            this.tabValue == PropertyTypeEnums.HOUSE
              ? "h.landAreaPerch"
              : this.tabValue == PropertyTypeEnums.LAND
                ? "l.landAreaPerch"
                : "au.unitAreaSqft",
          value:
            this.tabValue == PropertyTypeEnums.APARTMENT
              ? this.filters.areaSqftMin
              : this.filters.landExtentMin,
          operator: this.FilteringOperators.GREATER_THAN_EQUAL,
          groupingOperator: "AND",
        },
        {
          property:
            this.tabValue == PropertyTypeEnums.HOUSE
              ? "h.landAreaPerch"
              : this.tabValue == PropertyTypeEnums.LAND
                ? "l.landAreaPerch"
                : "au.unitAreaSqft",

          value:
            this.tabValue == PropertyTypeEnums.APARTMENT
              ? this.filters.areaSqftMax
              : this.filters.landExtentMax,
          operator: this.FilteringOperators.LESS_THAN_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.createdAt",
          value: startEpoch,
          operator: this.FilteringOperators.GREATER_THAN_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.createdAt",
          value: endEpoch,
          operator: this.FilteringOperators.LESS_THAN_EQUAL,
          groupingOperator: "AND",
        },
      ];

      let xFilters = [];
      let priceFilters = [];

      const isBDEOrFranchisee = this.checkUserPermissions([
        UserRoleEnums.BDE,
        UserRoleEnums.FRANCHISEE,
      ]);

      const getPriceFilter = (property) => [
        {
          property,
          value: this.filters.priceMin || "",
          operator: this.FilteringOperators.GREATER_THAN_EQUAL,
          groupingOperator: "AND",
        },
        {
          property,
          value: this.filters.priceMax || "",
          operator: this.FilteringOperators.LESS_THAN_EQUAL,
          groupingOperator: "AND",
        },
      ];

      // Apply filters based on user role and transaction type
      if (isBDEOrFranchisee) {
        if (this.getUserDetails.transactionType === "SELL") {
          priceFilters.push(...getPriceFilter("si.price"));
        } else if (this.getUserDetails.transactionType === "RENT") {
          priceFilters.push(...getPriceFilter("ri.rentFee"));
        }
      } else {
        // Apply filters based on UI selection
        if (this.rentOrSell === "SELL") {
          priceFilters.push(...getPriceFilter("si.price"));
        } else if (this.rentOrSell === "RENT") {
          priceFilters.push(...getPriceFilter("ri.rentFee"));
        }

        // Add rentOrSell mismatch filter
        priceFilters.push({
          property: "p.rentOrSell",
          value: this.rentOrSell === "SELL" ? "RENT" : "SELL",
          operator: this.FilteringOperators.STRING_NOT_EQUAL,
          group: "rentOrSell",
          groupingOperator: "AND",
        });
      }

      if (this.tabValue == PropertyTypeEnums.HOUSE) {
        xFilters = [
          {
            property: "h.houseAreaSqft",
            value: this.filters.areaSqftMin,
            operator: this.FilteringOperators.GREATER_THAN_EQUAL,
            groupingOperator: "AND",
          },
          {
            property: "h.houseAreaSqft",
            value: this.filters.areaSqftMax,
            operator: this.FilteringOperators.LESS_THAN_EQUAL,
            groupingOperator: "AND",
          },
        ];
      }
      aFilters = [...xFilters, ...aFilters, ...priceFilters];

      return aFilters;
    },
    getNextMonthAvailableAdvancedFilters() {
      console.log("getNextMonthAvailableAdvancedFilters");
      //if (!this.isAccordionOpen) return [];
      // let dayStart;
      // let dayEnd;
      // if (this.filters.startDate) {
      //   const inputDate = new Date(this.filters.startDate); // parses ISO string
      //   const localDate = new Date(
      //     inputDate.getFullYear(),
      //     inputDate.getMonth(),
      //     inputDate.getDate()
      //   );

      //   dayStart = localDate.getTime() / 1000; // 12:00 AM local time
      //   dayEnd = (localDate.getTime() + 24 * 60 * 60 * 1000 - 1) / 1000; // 11:59:59 PM
      // } else {
      //   dayStart = null;
      //   dayEnd = null;
      // }

      let aFilters = [
        {
          property: "p.propertyId",
          value: "",
          operator: this.FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "s.fullName",
          value: "",
          operator: this.FilteringOperators.CONTAINS,
          groupingOperator: "AND",
        },
        {
          property: "s.primaryContactNumber",
          value: "",
          operator: this.FilteringOperators.CONTAINS,
          groupingOperator: "AND",
        },
        {
          property:
            this.tabValue == PropertyTypeEnums.HOUSE
              ? "h.addressTown"
              : this.tabValue == PropertyTypeEnums.LAND
                ? "l.addressTown"
                : "au.addressTown",
          value: this.filters.location,
          operator: this.FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        {
          property:
            this.tabValue == PropertyTypeEnums.HOUSE
              ? "h.landAreaPerch"
              : this.tabValue == PropertyTypeEnums.LAND
                ? "l.landAreaPerch"
                : "au.unitAreaSqft",
          value:
            this.tabValue == PropertyTypeEnums.APARTMENT
              ? this.filters.areaSqftMin
              : this.filters.landExtentMin,
          operator: this.FilteringOperators.GREATER_THAN_EQUAL,
          groupingOperator: "AND",
        },
        {
          property:
            this.tabValue == PropertyTypeEnums.HOUSE
              ? "h.landAreaPerch"
              : this.tabValue == PropertyTypeEnums.LAND
                ? "l.landAreaPerch"
                : "au.unitAreaSqft",

          value:
            this.tabValue == PropertyTypeEnums.APARTMENT
              ? this.filters.areaSqftMax
              : this.filters.landExtentMax,
          operator: this.FilteringOperators.LESS_THAN_EQUAL,
          groupingOperator: "AND",
        },
      ];

      let xFilters = [];
      let priceFilters = [];

      const isBDEOrFranchisee = this.checkUserPermissions([
        UserRoleEnums.BDE,
        UserRoleEnums.FRANCHISEE,
      ]);

      const getPriceFilter = (property) => [
        {
          property,
          value: this.filters.priceMin || "",
          operator: this.FilteringOperators.GREATER_THAN_EQUAL,
          groupingOperator: "AND",
        },
        {
          property,
          value: this.filters.priceMax || "",
          operator: this.FilteringOperators.LESS_THAN_EQUAL,
          groupingOperator: "AND",
        },
      ];

      // Apply filters based on user role and transaction type
      if (isBDEOrFranchisee) {
        if (this.getUserDetails.transactionType === "SELL") {
          priceFilters.push(...getPriceFilter("si.price"));
        } else if (this.getUserDetails.transactionType === "RENT") {
          priceFilters.push(...getPriceFilter("ri.rentFee"));
        }
      } else {
        console.log(">>>>>>>>>>>>", isBDEOrFranchisee, this.rentOrSell);
        // Apply filters based on UI selection
        if (this.rentOrSell === "SELL") {
          priceFilters.push(...getPriceFilter("si.price"));
        } else if (this.rentOrSell === "RENT") {
          priceFilters.push(...getPriceFilter("ri.rentFee"));
        }

        // Add rentOrSell mismatch filter
        priceFilters.push({
          property: "p.rentOrSell",
          value: "RENT",
          operator: this.FilteringOperators.STRING_NOT_EQUAL,
          group: "rentOrSell",
          groupingOperator: "AND",
        });
      }

      if (this.tabValue == PropertyTypeEnums.HOUSE) {
        xFilters = [
          {
            property: "h.houseAreaSqft",
            value: this.filters.areaSqftMin,
            operator: this.FilteringOperators.GREATER_THAN_EQUAL,
            groupingOperator: "AND",
          },
          {
            property: "h.houseAreaSqft",
            value: this.filters.areaSqftMax,
            operator: this.FilteringOperators.LESS_THAN_EQUAL,
            groupingOperator: "AND",
          },
        ];
      }
      aFilters = [...xFilters, ...aFilters, ...priceFilters];

      return aFilters;
    },
    handleRentOrSell(value) {

      this.rentOrSell = value;
    },
    colorItem(item) {
      // console.log('colorItem', item);
      if (item && this.selectedProperty) {
        return item.internalItem.raw.pid === this.selectedProperty
          ? {
            class: {
              "selected-row": true,
            },
          }
          : {};
      }
    },
    onSellerMobileMouseOver(item) {
      this.sellerObj = {};
      this.isLoadingSellerDetails = true;
      this.getSeller(item);

      console.log("Mouse over sellerMobile:", item.sellerMobile);
      // Add your logic here
    },
      onMouseEnter(item) {
      // clear previous timer if exists
           this.propertyObj = {};
       this.isLoadingSellerDetails = true;
      clearTimeout(item.tooltipTimer);

      // set new timer to show tooltip after 2 seconds
      item.tooltipTimer = setTimeout(() => {
       
           item.tooltipVisible = true;

        
       
      
      this.getSeller(item);
      }, 700);
    },

    onMouseLeave(item) {
      // clear timer and hide tooltip immediately
      clearTimeout(item.tooltipTimer);
      item.tooltipVisible = false;
       item.tooltipVisibleAddress = false;
    },
    normalizePropertyGrade(grade) {
      const parsed = parseInt(grade);

      if (!isNaN(parsed)) {
        return parsed; // valid number string or number
      }

      return grade; // return original value (like "high", "medium", etc.)
    },
    setrentOrSell() {
      if (this.getUserDetails.transactionType === "RENT") {

        this.rentOrSell = "RENT"
      } else {
        this.rentOrSell = "SELL"
      }
    }
  },
};
</script>

<style lang="scss" scoped>
@import "@/assets/styles/common-scss-variables.scss";

.selectedTab {
  background-color: $main-txt-color !important;
  /* border: 1px solid #0b2f74 !important; */
  border-radius: 10px !important;
  color: white;
}

.small-radio-labels ::v-deep(.v-label) {
  font-size: 14px;
}

.custom-tooltip {
  --v-theme-surface-variant: #f5e6b8 !important;
}
</style>

<style>
.selected-row {
  background-color: #6d9ced !important;
}
</style>
