<template>
  <v-col
    style="
      display: flex;
      flex-direction: column;
      gap: 10px;
    "
    :style="{height: isBuyerRequirementMode? 'none' : '100px', flex: isBuyerRequirementMode? 'none' : '1 0 auto' }"
  >
    <div style="display: flex; flex-direction: column; gap: 10px">
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center; flex: 0"
      >
        <v-col class="pa-0" cols="12" md="2">
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center; gap: 10px"
          >
            <div style="display: flex; gap: 5px">Sales Divition</div>
          </v-row>
        </v-col>
        <v-col class="pa-0" cols="12" md="2">
          <div>
            :
            {{
              dataObj.rentOrSell
                ? dataObj.rentOrSell == "BOTH"
                  ? "Rent or Sell"
                  : dataObj.rentOrSell == "RENT"
                  ? "Rent"
                  : dataObj.rentOrSell == "SELL"
                  ? "Sell"
                  : "Undefined"
                : "---"
            }}
            <!-- <div style="display: flex; align-items: center">
                <v-checkbox
                  class="mr-4"
                  v-model="rent"
                  density="compact"
                  label="Rent"
                  :color="primaryColor"
                  hide-details
                  readonly
                >
                </v-checkbox>
                <v-checkbox
                  v-model="sell"
                  density="compact"
                  label="Sell"
                  :color="primaryColor"
                  hide-details
                  readonly
                >
                </v-checkbox>
              </div> -->
          </div>
        </v-col>
        <v-col class="pa-0" cols="8" md="8" style="display: flex">
          <v-row
            class="rowContainerWrapper d-flex align-center"
            style="gap: 20px; align-items: center"
          >
            <v-row
              v-if="
                dataObj.rentAgentId &&
                (dataObj.rentOrSell == 'RENT' || dataObj.rentOrSell == 'BOTH')
              "
              class="rowContainerWrapper d-flex align-center"
              style="justify-content: flex-end; gap: 10px"
            >
              <div class="mr-2">Rent Franchisee :</div>
              <div>
                {{
                  dataObj.rentAgentSalutation && dataObj.rentAgentName
                    ? dataObj.rentAgentSalutation + " " + dataObj.rentAgentName
                    : "---"
                }}
              </div>
            </v-row>
            <v-row
              v-if="
                dataObj.sellAgentId &&
                (dataObj.rentOrSell == 'SELL' || dataObj.rentOrSell == 'BOTH')
              "
              class="rowContainerWrapper d-flex align-center"
              style="justify-content: flex-end; gap: 10px"
            >
              <div class="mr-2">Sell Franchisee :</div>
              <div>
                {{
                  dataObj.sellAgentSalutation && dataObj.sellAgentName
                    ? dataObj.sellAgentSalutation + " " + dataObj.sellAgentName
                    : "---"
                }}
              </div>
            </v-row>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div>ID</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div>: {{ dataObj.propertyId ? dataObj.propertyId : "---" }}</div>
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center; flex: 0"
      >
        <v-col class="pa-0 pr-3">
          <v-row
            class="rowContainerWrapper d-flex align-center"
            style="gap: 10px"
          >
            <div class="mr-2">Seller Name:</div>
            <div>
              {{ dataObj.sellerName }}
            </div>
            <v-radio-group
              v-model="dataObj.ownership"
              readonly
              inline
              hide-details
              density="compact"
              :color="primaryColor"
            >
              <div style="display: flex; gap: 10px">
                <v-radio
                  label="Absolute Owner"
                  value="Absolute Owner"
                  :color="primaryColor"
                ></v-radio>
                <v-radio
                  label="One of Owners"
                  value="One of Owners"
                  :color="primaryColor"
                ></v-radio>
                <v-radio
                  label="Power of attorney"
                  value="Power of attorney"
                  :color="primaryColor"
                ></v-radio>
              </div>
            </v-radio-group>
          </v-row>
        </v-col>
      </v-row>
      <v-row
        v-if="dataObj.ownership == 'One of Owners'"
        class="rowContainerWrapper"
        style="display: flex; align-items: center; gap: 10px"
      >
        <div>Owners :</div>
        <div>{{ dataObj.owners }}</div>
      </v-row>
      <v-row
        v-if="dataObj.ownership == 'Power of attorney'"
        class="rowContainerWrapper"
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
        "
      >
        <div>notes</div>
        <div style="text-decoration: underline; color: #366bfd">View notes</div>
      </v-row>
      <v-row
        v-if="dataObj.rentAgentId"
        class="rowContainerWrapper d-flex align-center"
        style="gap: 10px"
      >
        <div class="mr-2">Rent Franchisee :</div>
        <div>{{ dataObj.rentAgentName }}</div>
      </v-row>
      <v-row
        v-if="dataObj.sellAgentId"
        class="rowContainerWrapper d-flex align-center"
        style="gap: 10px"
      >
        <div class="mr-2">Sell Franchisee :</div>
        <div>
          {{ dataObj.sellAgentName }}
        </div>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="
          display: flex;
          align-items: center;
          justify-content: space-between;
        "
      >
        <div>Exclusive Property</div>
        <v-checkbox
          readonly
          hide-details
          v-model="dataObj.exclusive"
          density="compact"
          :color="primaryColor"
        ></v-checkbox>
      </v-row>
    </div>
    <v-row
      class="rowContainerWrapper my-2"
      style="font-size: 20px; border-bottom: 1px solid black"
    >
      House Location Details
    </v-row>
    <div style="display: flex; flex-direction: column; gap: 10px">
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3">
          <v-row class="rowContainerWrapper"> House Address </v-row>
        </v-col>
        <v-col class="pa-0 pl-3">
          <v-row class="rowContainerWrapper">
            {{ dataObj.address }}
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3">
          <v-row class="rowContainerWrapper"> Location </v-row>
        </v-col>
        <v-col class="pa-0 pl-3">
          <v-row class="rowContainerWrapper">
            {{ dataObj.province }}, {{ dataObj.district }}, {{ dataObj.locationCity }}, {{ dataObj.dsDivision }}
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3">
          <v-row class="rowContainerWrapper"> Description </v-row>
        </v-col>
        <v-col class="pa-0 pl-3">
          <v-row class="rowContainerWrapper">
            {{ dataObj.description }}
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3">
          <v-row class="rowContainerWrapper"> Local Authority Area </v-row>
        </v-col>
        <v-col class="pa-0 pl-3">
          <v-row class="rowContainerWrapper">
            {{ dataObj.localAuthorityArea }}
          </v-row>
        </v-col>
      </v-row>
      <v-card
        v-if="dataObj.landmarks.length > 0"
        class="pa-3 mb-3"
        variant="outlined"
        color="#cbcbcb"
        rounded="lg"
      >
        <v-data-table
          density="compact"
          :headers="landmarksHeaders"
          :items="dataObj.landmarks"
          :fixed-header="true"
          class="custom-table"
          hide-default-footer
        >
          <template v-slot:[`item.name`]="{ item }">
            {{ item.name }}
          </template>
          <template v-slot:[`item.distance`]="{ item }">
            {{ item.distance }}
          </template>
        </v-data-table>
      </v-card>
      <v-card
        v-if="dataObj.towns.length > 0"
        class="pa-3 mb-3"
        variant="outlined"
        color="#cbcbcb"
        rounded="lg"
      >
        <v-data-table
          density="compact"
          :headers="townsHeaders"
          :items="dataObj.towns"
          :fixed-header="true"
          class="custom-table"
          hide-default-footer
        >
          <template v-slot:[`item.name`]="{ item }">
            {{ item.name }}
          </template>
          <template v-slot:[`item.distance`]="{ item }">
            {{ item.distance }}
          </template>
        </v-data-table>
      </v-card>
      <v-card
        v-if="dataObj.busStops.length > 0"
        class="pa-3 mb-3"
        variant="outlined"
        color="#cbcbcb"
        rounded="lg"
      >
        <v-data-table
          density="compact"
          :headers="busStopsHeaders"
          :items="dataObj.busStops"
          :fixed-header="true"
          class="custom-table"
          hide-default-footer
        >
          <template v-slot:[`item.name`]="{ item }">
            {{ item.name }}
          </template>
          <template v-slot:[`item.distance`]="{ item }">
            {{ item.distance }}
          </template>
        </v-data-table>
      </v-card>
      <v-card
        v-if="dataObj.railwayStations.length > 0"
        class="pa-3 mb-3"
        variant="outlined"
        color="#cbcbcb"
        rounded="lg"
      >
        <v-data-table
          density="compact"
          :headers="railwayStationsHeaders"
          :items="dataObj.railwayStations"
          :fixed-header="true"
          class="custom-table"
          hide-default-footer
        >
          <template v-slot:[`item.name`]="{ item }">
            {{ item.name }}
          </template>
          <template v-slot:[`item.distance`]="{ item }">
            {{ item.distance }}
          </template>
        </v-data-table>
      </v-card>
      <v-card
        v-if="dataObj.metroStations.length > 0"
        class="pa-3 mb-3"
        variant="outlined"
        color="#cbcbcb"
        rounded="lg"
      >
        <v-data-table
          density="compact"
          :headers="metroStationsHeaders"
          :items="dataObj.metroStations"
          :fixed-header="true"
          class="custom-table"
          hide-default-footer
        >
          <template v-slot:[`item.name`]="{ item }">
            {{ item.name }}
          </template>
          <template v-slot:[`item.distance`]="{ item }">
            {{ item.distance }}
          </template>
        </v-data-table>
      </v-card>
    </div>
    <v-row
      class="rowContainerWrapper my-2"
      style="font-size: 20px; border-bottom: 1px solid black"
    >
      House Details
    </v-row>

    <div style="display: flex; flex-direction: column; gap: 10px">
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3">
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0 pr-2" cols="5"> Unit area sqft </v-col>
            <v-col class="pa-0 pl-2" cols="7">
              {{ dataObj.houseAreaSqft }}
            </v-col>
          </v-row>
        </v-col>
        <v-col class="pa-0 pl-3">
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0 pr-2" cols="5"> Land Area Perches </v-col>
            <v-col class="pa-0 pl-2" cols="7">
              {{ dataObj.landAreaPerch }}
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3">
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0 pr-2" cols="5"> House Direction </v-col>
            <v-col class="pa-0 pl-2" cols="7">
              {{ dataObj.houseDirection }}
            </v-col>
          </v-row>
        </v-col>
        <v-col class="pa-0 pl-3">
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0 pr-2" cols="5"> House Condition </v-col>
            <v-col class="pa-0 pl-2" cols="7">
              {{ dataObj.condition }}
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3">
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0 pr-2" cols="5"> Access Road </v-col>
            <v-col class="pa-0 pl-2" cols="7">
              {{ dataObj.accessRoad }}
            </v-col>
          </v-row>
        </v-col>
        <v-col class="pa-0 pl-3">
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0 pr-2" cols="5"> Road Width (feet) </v-col>
            <v-col class="pa-0 pl-2" cols="7">
              {{ dataObj.roadWidth }}
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3">
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0 pr-2" cols="5"> Application </v-col>
            <v-col class="pa-0 pl-2" cols="7">
              {{ dataObj.application }}
            </v-col>
          </v-row>
        </v-col>
        <v-col class="pa-0 pl-3">
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0 pr-2" cols="5"> Views </v-col>
            <v-col class="pa-0 pl-2" cols="7">
              {{ dataObj.views.length > 0 ? dataObj.views.join(",") : "" }}
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3">
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0 pr-2" cols="5"> Furniture </v-col>
            <v-col class="pa-0 pl-2" cols="7">
              {{ dataObj.furniture }}
            </v-col>
          </v-row>
        </v-col>
        <v-col class="pa-0 pl-3">
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0 pr-2" cols="5"> Electricity </v-col>
            <v-col class="pa-0 pl-2" cols="7">
              {{ dataObj.electricity }}
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3">
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0 pr-2" cols="5"> Hot Water </v-col>
            <v-col class="pa-0 pl-2" cols="7">
              {{ dataObj.hotWater }}
            </v-col>
          </v-row>
        </v-col>
        <v-col class="pa-0 pl-3">
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0 pr-2" cols="5"> No.of Floors </v-col>
            <v-col class="pa-0 pl-2" cols="7">
              {{ dataObj.noOfFloors }}
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </div>
    <v-row
      class="rowContainerWrapper my-2"
      style="font-size: 20px; border-bottom: 1px solid black"
    >
      Rooms, Bathrooms and Parking
    </v-row>
    <div style="display: flex; flex-direction: column; gap: 10px">
      <div v-if="dataObj.floors.length > 0">
        <v-col
          v-for="(item, idx) in dataObj.floors"
          :key="idx"
          class="pa-0 px-3"
        >
          <v-row
            class="rowContainerWrapper pb-2"
            style="
              display: flex;
              align-items: center;
              justify-content: space-between;
              border-bottom: 1px solid black;
            "
          >
            <div>Floor {{ idx + 1 }} - {{ item.name }}</div>
            <div>{{ item.ground }}</div>
          </v-row>
          <v-row
            class="rowContainerWrapper"
            style="
              display: flex;
              align-items: center;
              justify-content: space-between;
            "
          >
            <v-col class="pa-0 pr-3">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Number of Bedrooms </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  {{ item.noOfBedRooms }}
                </v-col>
              </v-row>
            </v-col>
            <v-col class="pa-0 px-3">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Attached Bathrooms </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  {{ dataObj.noOfAttachedBathrooms }}
                </v-col>
              </v-row>
            </v-col>
            <v-col class="pa-0 pl-3">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Number of A/C </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  {{ dataObj.noOfACs }}
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-col>
      </div>
      <div>
        <v-col class="pa-0 pr-3" cols="6">
          <v-row class="rowContainerWrapper px-3">
            <v-col class="pa-0 pr-2" cols="5"> No.of Other Bathrooms </v-col>
            <v-col class="pa-0 pl-2" cols="7">
              {{ dataObj.noOfOtherBathrooms }}
            </v-col>
          </v-row>
        </v-col>
      </div>
      <div>
        <v-col class="pa-0 px-3">
          <v-row
            class="rowContainerWrapper pb-2"
            style="
              display: flex;
              align-items: center;
              justify-content: space-between;
              border-bottom: 1px solid black;
            "
          >
            <div>Parking</div>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0 pr-3">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Covered </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  {{ dataObj.noOfCoveredParkings }}
                </v-col>
              </v-row>
            </v-col>
            <v-col class="pa-0 pl-3">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Uncovered </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  {{ dataObj.noOfUnCoveredParkings }}
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-col>
      </div>
    </div>
    <v-col class="pa-0">
      <div
        style="display: flex; border-bottom: 1px solid black; font-size: 20px"
      >
        Indoor Features
      </div>
      <div
        style="
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          row-gap: 5px;
          column-gap: 5px;
        "
      >
        <div
          v-for="(item, idx) in dataObj.indoorFeatures"
          :key="idx"
          class="d-flex align-center"
        >
          <v-checkbox
            v-model="item.selected"
            hide-details
            :color="primaryColor"
            density="compact"
            readonly
          ></v-checkbox>
          <div>{{ item.name }}</div>
        </div>
      </div>
    </v-col>
    <v-col class="pa-0">
      <div
        style="display: flex; border-bottom: 1px solid black; font-size: 20px"
      >
        Other Amenities
      </div>
      <div
        style="
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          row-gap: 5px;
          column-gap: 5px;
        "
      >
        <div
          v-for="(item, idx) in dataObj.otherAmenities"
          :key="idx"
          class="d-flex align-center"
        >
          <v-checkbox
            v-model="item.selected"
            hide-details
            :color="primaryColor"
            density="compact"
            readonly
          ></v-checkbox>
          <div>{{ item.name }}</div>
        </div>
      </div>
    </v-col>
    <v-col class="pa-0">
      <div
        style="display: flex; border-bottom: 1px solid black; font-size: 20px"
      >
        Sporting and Recreational
      </div>
      <div
        style="
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          row-gap: 5px;
          column-gap: 5px;
        "
      >
        <div
          v-for="(item, idx) in dataObj.sportingAndRecreational"
          :key="idx"
          class="d-flex align-center"
        >
          <v-checkbox
            v-model="item.selected"
            hide-details
            :color="primaryColor"
            density="compact"
            readonly
          ></v-checkbox>
          <div>{{ item.name }}</div>
        </div>
      </div>
    </v-col>
    <v-row
      class="rowContainerWrapper my-2"
      style="font-size: 20px; border-bottom: 1px solid black"
    >
      Contact person details for inspection
    </v-row>
    <div style="display: flex; flex-direction: column; gap: 10px">
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-3">
          Inspection Person Name
        </v-col>
        <v-col class="pa-0 pl-3">
          {{ dataObj.inspectionPersonName }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-3">
          Inspection Person Contact
        </v-col>
        <v-col class="pa-0 pl-3">
          {{ dataObj.inspectionPersonContact }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-3">
          Inspection Person Instruction
        </v-col>
        <v-col class="pa-0 pl-3">
          {{ dataObj.inspectionInstruction }}
        </v-col>
      </v-row>
    </div>

    <div v-if="dataObj.rentOrSell == 'RENT' || dataObj.rentOrSell == 'BOTH'">
      <v-row
        class="rowContainerWrapper my-2"
        style="font-size: 20px; border-bottom: 1px solid black"
      >
        Property rent information
      </v-row>
      <div style="display: flex; flex-direction: column; gap: 10px">
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 pr-3"> Status of payment </v-col>
          <v-col class="pa-0 pl-3">
            <v-radio-group
              readonly
              inline
              hide-details
              density="compact"
              v-model="dataObj.rentInformation.paymentStatus"
              :color="primaryColor"
            >
              <div
                style="
                  display: flex;
                  justify-content: flex-end;
                  gap: 10px;
                  flex: 1;
                "
              >
                <v-radio
                  label="Balance to be paid"
                  value="Balance to be paid"
                  :color="primaryColor"
                ></v-radio>
                <v-radio
                  label="Fully paid"
                  value="Fully paid"
                  :color="primaryColor"
                ></v-radio>
              </div>
            </v-radio-group>
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0">
            <v-row
              class="rowContainerWrapper"
              style="
                display: flex;
                align-items: center;
                justify-content: space-between;
              "
            >
              <div>Foreigners only</div>
              <v-checkbox
                readonly
                hide-details
                v-model="dataObj.rentInformation.onlyForeigners"
                density="compact"
                :color="primaryColor"
              ></v-checkbox>
            </v-row>
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 pr-3">
            <v-row
              class="rowContainerWrapper"
              style="
                display: flex;
                align-items: center;
                justify-content: space-between;
              "
            >
              <div>Minimum term</div>
              {{ dataObj.rentInformation.minimumTermMonths }}
            </v-row>
          </v-col>
          <v-col class="pa-0 pl-3">
            <v-row
              class="rowContainerWrapper"
              style="
                display: flex;
                align-items: center;
                justify-content: space-between;
              "
            >
              <div>Rent in advance</div>
              {{ getWithCommas(dataObj.rentInformation.rentInAdvanceMonth) }}
            </v-row>
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 pr-3">
            <v-row
              class="rowContainerWrapper"
              style="
                display: flex;
                align-items: center;
                justify-content: space-between;
              "
            >
              <div>Security Deposit</div>
              {{ getWithCommas(dataObj.rentInformation.securityDeposit) }}
            </v-row>
          </v-col>
          <v-col class="pa-0 pl-3">
            <v-row
              class="rowContainerWrapper"
              style="
                display: flex;
                align-items: center;
                justify-content: space-between;
              "
            >
              <div>Rent</div>
              {{ getWithCommas(dataObj.rentInformation.rentFee) }}
            </v-row>
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 pr-3"> </v-col>
          <v-col class="pa-0 pl-3">
            <v-row
              class="rowContainerWrapper"
              style="
                display: flex;
                align-items: center;
                justify-content: space-between;
              "
            >
              <v-radio-group
                readonly
                inline
                hide-details
                density="compact"
                v-model="dataObj.rentInformation.negotiable"
                :color="primaryColor"
              >
                <div style="display: flex; gap: 10px; flex: 1">
                  <v-radio
                    label="Negotiable"
                    value="Negotiable"
                    :color="primaryColor"
                  ></v-radio>
                  <v-radio
                    label="Not Negotiable"
                    value="Not Negotiable"
                    :color="primaryColor"
                  ></v-radio>
                </div>
              </v-radio-group>
              <v-checkbox
                readonly
                v-model="dataObj.rentInformation.includeManagementFee"
                density="compact"
                hide-details
                label="Including management fee"
                :color="primaryColor"
              ></v-checkbox>
            </v-row>
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 pr-3">
            <div>Management Fee</div>
          </v-col>
          <v-col class="pa-0 pl-3">
            <div>
              {{ getWithCommas(dataObj.rentInformation.managementFee) }}
            </div>
          </v-col>
        </v-row>
        <!-- <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 pr-3">
            <v-row
              class="rowContainerWrapper"
              style="
                display: flex;
                align-items: center;
                justify-content: flex-end;
              "
            >
              <v-checkbox
                readonly
                v-model="dataObj.rentInformation.includingSinkingFund"
                density="compact"
                hide-details
                label="Including sinking fund"
                :color="primaryColor"
              ></v-checkbox>
            </v-row>
          </v-col>
          <v-col class="pa-0 pl-3"> </v-col>
        </v-row> -->
      </div>
    </div>
    <div v-if="dataObj.rentOrSell == 'SELL' || dataObj.rentOrSell == 'BOTH'">
      <v-row
        class="rowContainerWrapper my-2"
        style="font-size: 20px; border-bottom: 1px solid black"
      >
        Property sell information
      </v-row>
      <div style="display: flex; flex-direction: column; gap: 10px">
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0">
            <v-row
              class="rowContainerWrapper"
              style="
                display: flex;
                align-items: center;
                justify-content: space-between;
              "
            >
              <div>Status of payment</div>
              <v-radio-group
                readonly
                v-model="dataObj.sellInformation.paymentStatus"
                inline
                hide-details
                density="compact"
                :color="primaryColor"
              >
                <div
                  style="
                    display: flex;
                    justify-content: flex-end;
                    flex: 1;
                    gap: 20px;
                  "
                >
                  <v-radio
                    label="Balance to be paid"
                    value="Balance to be paid"
                    :color="primaryColor"
                  ></v-radio>
                  <v-radio
                    label="Fully paid"
                    value="Fully paid"
                    :color="primaryColor"
                  ></v-radio>
                </div>
              </v-radio-group>
            </v-row>
          </v-col>
        </v-row>
        <div>
          <v-row class="rowContainerWrapper">Deed status</v-row>
          <v-row class="rowContainerWrapper">
            <v-radio-group
              readonly
              v-model="dataObj.sellInformation.deedStatus"
              density="compact"
              inline
              hide-details
              :color="primaryColor"
            >
              <div
                style="
                  display: flex;
                  justify-content: space-between;
                  flex: 1;
                  gap: 10px;
                "
              >
                <v-radio
                  label="Deeds ready"
                  value="Deeds ready"
                  :color="primaryColor"
                ></v-radio>
                <v-radio
                  label="In hand"
                  value="In hand"
                  :color="primaryColor"
                ></v-radio>
                <v-radio
                  label="COC available"
                  value="COC available"
                  :color="primaryColor"
                ></v-radio>
                <v-radio
                  label="CMAC available"
                  value="CMAC available"
                  :color="primaryColor"
                ></v-radio>
                <v-radio
                  label="CDD available"
                  value="CDD available"
                  :color="primaryColor"
                ></v-radio>
              </div>
            </v-radio-group>
          </v-row>
        </div>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 pr-3">
            <v-row
              class="rowContainerWrapper"
              style="
                display: flex;
                align-items: center;
                justify-content: space-between;
              "
            >
              <div>Price</div>
              <v-checkbox
                v-model="dataObj.sellInformation.includeManagementFee"
                density="compact"
                hide-details
                readonly
                :color="primaryColor"
                label="Including management fee"
              ></v-checkbox>
            </v-row>
          </v-col>
          <v-col class="pa-0 pl-3">
            <v-row
              class="rowContainerWrapper"
              style="
                display: flex;
                align-items: center;
                justify-content: space-between;
              "
            >
              {{ dataObj.sellInformation.price }}
              <v-checkbox
                v-model="dataObj.sellInformation.negotiable"
                density="compact"
                hide-details
                label="Negotiable"
                :color="primaryColor"
                readonly
              ></v-checkbox>
            </v-row>
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 pr-3">
            <div>Management Fee</div>
          </v-col>
          <v-col class="pa-0 pl-3">
            <div>{{ dataObj.sellInformation.managementFee }}</div>
          </v-col>

          <!-- <v-col class="pa-0 pl-3">
            <v-row
              class="rowContainerWrapper"
              style="
                display: flex;
                align-items: center;
                justify-content: space-between;
              "
            >
              <div>Sinking fund</div>
              {{ dataObj.sellInformation.sinkingFund }}
            </v-row>
          </v-col> -->
        </v-row>
        <!-- <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 pr-3">
            <v-row
              class="rowContainerWrapper"
              style="
                display: flex;
                align-items: center;
                justify-content: flex-end;
              "
            >
              <v-checkbox
                readonly
                v-model="dataObj.sellInformation.includingSinkingFund"
                density="compact"
                hide-details
                :color="primaryColor"
                label="Including sinking fund"
              ></v-checkbox>
            </v-row>
          </v-col>
          <v-col class="pa-0 pl-3"> </v-col>
        </v-row> -->
      </div>
    </div>
  </v-col>
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import CommonFunctions from "@/commons/CommonFunctions";

export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      primaryBtnColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      dataObj: {},
      landmarksHeaders: [
        { title: "Landmarks", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      townsHeaders: [
        { title: "Towns", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      busStopsHeaders: [
        { title: "BusStops", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      railwayStationsHeaders: [
        { title: "RailwayStations", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      metroStationsHeaders: [
        { title: "MetroStations", key: "name" },
        { title: "Distance", key: "distance" },
      ],
    };
  },
  props: {
    unitRequestObj: Object,
    isPublic: Boolean,
    isBuyerRequirementMode: Boolean
  },
  watch: {
    unitRequestObj: {
      handler: function (val) {
        if (Object.keys(val).length > 0) {
          this.dataObj = val;
        }
      },
      deep: true,
    },
  },
  created() {
    this.dataObj = this.unitRequestObj;
  },
  methods: {
    getWithCommas(data) {
      return CommonFunctions.numberWithCommas(data);
    },
  },
};
</script>

<style>
</style>