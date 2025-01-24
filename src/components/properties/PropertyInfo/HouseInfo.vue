<template>
  <v-col
    style="
      display: flex;
      flex-direction: column;
      gap: 10px;
      height: 100px;
      flex: 1 0 auto;
    "
  >
    <div style="display: flex; flex-direction: column; gap: 10px">
      <v-row
        class="rowContainerWrapper pb-2"
        style="
          display: flex;
          align-items: center;
          flex: 0;
          border-bottom: 1px solid black;
        "
      >
        <v-col class="pa-0" cols="4">
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center; gap: 10px"
          >
            <div style="display: flex; gap: 5px">Sales Divition :</div>
            <div>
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
          </v-row>
        </v-col>
        <v-col class="pa-0" cols="8" style="display: flex">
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
      <v-row
        class="rowContainerWrapper pb-2"
        style="
          display: flex;
          align-items: center;
          gap: 10px;
          border-bottom: 1px solid black;
        "
      >
        <div>ID :</div>
        <div>{{ dataObj.propertyId ? dataObj.propertyId : "---" }}</div>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center; flex: 0"
      >
        <v-col class="pa-0">
          <v-row
            class="rowContainerWrapper d-flex align-center"
            style="gap: 10px"
          >
            <div class="mr-2">Seller Name:</div>
            <div
              :style="{
                color:
                  setSellerName(dataObj) == 'Private Seller' ? '#B12721' : '',
                fontWeight:
                  setSellerName(dataObj) == 'Private Seller' ? 'bold' : '',
              }"
            >
              {{ setSellerName(dataObj) }}
            </div>
            <!-- <v-radio-group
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
            </v-radio-group> -->
          </v-row>
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center; gap: 10px"
      >
        <div>Seller Status :</div>
        <div>{{ dataObj.ownership ? dataObj.ownership : "---" }}</div>
      </v-row>
      <v-row
        v-if="dataObj.ownership == 'One of Owners'"
        class="rowContainerWrapper"
        style="display: flex; align-items: center; gap: 10px"
      >
        <div>Owners :</div>
        <div>{{ dataObj.owners ? dataObj.owners : "---" }}</div>
      </v-row>
      <v-row
        v-if="dataObj.ownership == 'Power of attorney'"
        class="rowContainerWrapper"
        style="display: flex; gap: 10px; align-items: center"
      >
        <div>notes</div>
        <div style="text-decoration: underline; color: #366bfd">
          {{ dataObj.notes ? dataObj.notes : "---" }}
        </div>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center; gap: 10px"
      >
        <div>Exclusive Property :</div>
        {{ dataObj.exclusive ? "Yes" : "No" }}
        <!-- <v-checkbox
          readonly
          hide-details
          v-model="dataObj.exclusive"
          density="compact"
          :color="primaryColor"
        ></v-checkbox> -->
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center; flex: 0"
      >
        <div class="mr-2">Property Sub Categories:</div>
        <div style="display: flex; gap: 5px; flex-wrap: wrap; font-size: 15px">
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
              v-model="dataObj.categories"
              :value="item.value"
              :label="item.name"
              hide-details
              density="compact"
              readonly
            ></v-checkbox>
            <!-- <div style="width: 100%">
                          {{ item.name }}
                        </div> -->
          </div>
        </div>
      </v-row>
    </div>
    <v-row
      class="rowContainerWrapper"
      style="font-size: 20px; border-bottom: 1px solid black"
    >
      House Location Details
    </v-row>
    <div style="display: flex; flex-direction: column; gap: 10px">
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0">
          <v-row class="rowContainerWrapper"> House Address : </v-row>
        </v-col>
        <v-col class="pa-0">
          <v-row class="rowContainerWrapper">
            {{ dataObj.address ? dataObj.address : "---" }}
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0">
          <v-row class="rowContainerWrapper"> Location Pin : </v-row>
        </v-col>
        <v-col
          class="pa-0"
          style="display: flex; gap: 10px; align-items: center"
        >
          <div>
            {{
              dataObj.province &&
              dataObj.district &&
              dataObj.locationCity &&
              dataObj.dsDivision
                ? dataObj.province +
                  ", " +
                  dataObj.district +
                  " District, " +
                  dataObj.locationCity +
                  " City, " +
                  dataObj.dsDivision +
                  " District Secretory Division"
                : "---"
            }}
          </div>
          <v-btn
            v-if="isPublic == false || (isPublic && dataObj.isLocationCanShare)"
            :color="primaryColor"
            style="color: white"
            @click="
              copyLocation(dataObj.locationLatitude, dataObj.locationLongitude)
            "
            outlined
          >
            <v-icon left>mdi-content-copy</v-icon>
            {{ buttonText }}
          </v-btn>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0">
          <v-row class="rowContainerWrapper"> Description : </v-row>
        </v-col>
        <v-col class="pa-0">
          <v-row class="rowContainerWrapper">
            {{ dataObj.description ? dataObj.description : "---" }}
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0">
          <v-row class="rowContainerWrapper"> Local Authority Area : </v-row>
        </v-col>
        <v-col class="pa-0">
          <v-row class="rowContainerWrapper">
            {{
              dataObj.localAuthorityArea ? dataObj.localAuthorityArea : "---"
            }}
          </v-row>
        </v-col>
      </v-row>
      <v-card
        v-if="dataObj.landmarks.length > 0"
        class="mb-3"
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
        class="mb-3"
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
        class="mb-3"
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
        class="mb-3"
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
        class="mb-3"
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
      class="rowContainerWrapper"
      style="font-size: 20px; border-bottom: 1px solid black"
    >
      House Details
    </v-row>

    <v-row class="rowContainerWrapper">
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper"> House area sqft : </v-row>
      </v-col>
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper">
          {{ dataObj.houseAreaSqft ? dataObj.houseAreaSqft : "---" }}
        </v-row>
      </v-col>
    </v-row>
    <v-row class="rowContainerWrapper">
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper"> Land Area Perches : </v-row>
      </v-col>
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper">
          {{ dataObj.landAreaPerch ? dataObj.landAreaPerch : "---" }}
        </v-row>
      </v-col>
    </v-row>
    <v-row class="rowContainerWrapper">
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper"> House Direction : </v-row>
      </v-col>
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper">
          {{ dataObj.houseDirection ? dataObj.houseDirection : "---" }}
        </v-row>
      </v-col>
    </v-row>
    <v-row class="rowContainerWrapper">
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper"> House Condition : </v-row>
      </v-col>
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper">
          {{ dataObj.condition ? dataObj.condition : "---" }}
        </v-row>
      </v-col>
    </v-row>
    <v-row class="rowContainerWrapper">
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper"> Access Road : </v-row>
      </v-col>
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper">
          {{ dataObj.accessRoad ? dataObj.accessRoad : "---" }}
        </v-row>
      </v-col>
    </v-row>
    <v-row class="rowContainerWrapper">
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper"> Road Width (feet) : </v-row>
      </v-col>
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper">
          {{ dataObj.roadWidth ? dataObj.roadWidth : "---" }}
        </v-row>
      </v-col>
    </v-row>
    <v-row class="rowContainerWrapper">
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper"> Application : </v-row>
      </v-col>
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper">
          {{ dataObj.application ? dataObj.application : "---" }}
        </v-row>
      </v-col>
    </v-row>
    <v-row class="rowContainerWrapper">
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper"> Views : </v-row>
      </v-col>
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper">
          {{ dataObj.views.length > 0 ? dataObj.views.join(",") : "---" }}
        </v-row>
      </v-col>
    </v-row>
    <v-row class="rowContainerWrapper">
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper"> Furniture : </v-row>
      </v-col>
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper">
          {{ dataObj.furniture ? dataObj.furniture : "---" }}
        </v-row>
      </v-col>
    </v-row>
    <v-row class="rowContainerWrapper">
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper"> Electricity : </v-row>
      </v-col>
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper">
          {{ dataObj.electricity ? dataObj.electricity : "---" }}
        </v-row>
      </v-col>
    </v-row>
    <v-row class="rowContainerWrapper">
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper"> Hot Water : </v-row>
      </v-col>
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper">
          {{ dataObj.hotWater ? dataObj.hotWater : "---" }}
        </v-row>
      </v-col>
    </v-row>

    <!-- <v-row
      class="rowContainerWrapper mt-2"
      style="font-size: 20px; border-bottom: 1px solid black"
    >
      Rooms, Bathrooms and Parking
    </v-row> -->
    <div style="display: flex; flex-direction: column; gap: 10px">
      <div>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0">
            <v-row class="rowContainerWrapper"> No.of Other Bathrooms : </v-row>
          </v-col>
          <v-col class="pa-0">
            <v-row class="rowContainerWrapper">
              {{
                dataObj.noOfOtherBathrooms ? dataObj.noOfOtherBathrooms : "---"
              }}
            </v-row>
          </v-col>
        </v-row>
      </div>
      <div>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0">
            <v-row class="rowContainerWrapper"> Covered Parkings : </v-row>
          </v-col>
          <v-col class="pa-0">
            <v-row class="rowContainerWrapper">
              {{
                dataObj.noOfCoveredParkings
                  ? dataObj.noOfCoveredParkings
                  : "---"
              }}
            </v-row>
          </v-col>
        </v-row>
      </div>
      <div>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0">
            <v-row class="rowContainerWrapper"> Uncovered Parkings : </v-row>
          </v-col>
          <v-col class="pa-0">
            <v-row class="rowContainerWrapper">
              {{
                dataObj.noOfUnCoveredParkings
                  ? dataObj.noOfUnCoveredParkings
                  : "---"
              }}
            </v-row>
          </v-col>
        </v-row>
      </div>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0">
          <v-row class="rowContainerWrapper"> No.of Floors : </v-row>
        </v-col>
        <v-col class="pa-0">
          <v-row class="rowContainerWrapper">
            {{ dataObj.noOfFloors ? dataObj.noOfFloors : "---" }}
          </v-row>
        </v-col>
      </v-row>
      <div
        v-if="dataObj.floors.length > 0"
        class="main-v-card-border-color-class pa-3 list-wrapper-background-color"
        style="border-radius: 10px"
      >
        <v-col
          v-for="(item, idx) in dataObj.floors"
          :key="idx"
          class="pa-0"
          :class="idx == dataObj.floors.length - 1 ? '' : 'mb-4'"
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
            <div>
              Ground Type :
              {{ item.ground && item.ground != "null" ? item.ground : "---" }}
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
            <v-col class="pa-0 pr-3">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Number of Bedrooms </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  {{ item.noOfBedRooms ? item.noOfBedRooms : "---" }}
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
                  {{
                    item.noOfAttachedBathrooms
                      ? item.noOfAttachedBathrooms
                      : "---"
                  }}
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
                  {{ item.noOfACs ? item.noOfACs : "---" }}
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

    <div v-if="dataObj.rentOrSell == 'RENT' || dataObj.rentOrSell == 'BOTH'">
      <v-row
        class="rowContainerWrapper my-2"
        style="font-size: 20px; border-bottom: 1px solid black"
      >
        For Rent
      </v-row>
      <div style="display: flex; flex-direction: column; gap: 10px">
        <!-- <v-row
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
        </v-row> -->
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
              <v-checkbox
                readonly
                v-model="dataObj.rentInformation.negotiable"
                density="compact"
                hide-details
                label="Negotiable"
                :color="primaryColor"
              ></v-checkbox>
              <!-- <v-radio-group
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
              </v-radio-group> -->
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
          <v-col
            class="pa-0 pr-3"
            v-if="dataObj.rentInformation.managementFeeType"
          >
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center; gap: 5px"
            >
              <div>Management Fee Type :</div>
              {{ dataObj.rentInformation.managementFeeType }}
            </v-row>
          </v-col>
          <v-col class="pa-0 pr-3">
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center; gap: 5px"
            >
              <div>Management Fee :</div>
              {{
                dataObj.rentInformation.managementFee
                  ? getWithCommas(dataObj.rentInformation.managementFee)
                  : "---"
              }}
            </v-row>
          </v-col>
          <v-col class="pa-0 pl-3">
            <v-row
              v-if="dataObj.rentInformation.includingSinkingFund == false"
              class="rowContainerWrapper"
              style="display: flex; align-items: center; gap: 5px"
            >
              <div>Sinking fund :</div>
              {{
                dataObj.rentInformation.sinkingFund
                  ? getWithCommas(dataObj.rentInformation.sinkingFund)
                  : "---"
              }}
            </v-row>
            <v-row
              v-else
              class="rowContainerWrapper"
              style="display: flex; align-items: center; gap: 5px"
            >
              <v-checkbox
                readonly
                v-model="dataObj.rentInformation.includingSinkingFund"
                density="compact"
                hide-details
                :color="primaryColor"
                label="Including sinking fund"
              ></v-checkbox>
            </v-row>
          </v-col>
        </v-row>
      </div>
    </div>
    <div v-if="dataObj.rentOrSell == 'SELL' || dataObj.rentOrSell == 'BOTH'">
      <v-row
        class="rowContainerWrapper my-2"
        style="font-size: 20px; border-bottom: 1px solid black"
      >
        For Sell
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
          <v-col cols="6" class="pa-0 pr-3">
            <v-row
              class="rowContainerWrapper"
              style="
                display: flex;
                justify-content: space-between;
                align-items: center;
              "
            >
              <div>Deed status</div>
              <v-checkbox
                v-model="dataObj.sellInformation.deedStatus"
                value="In Hand"
                density="compact"
                hide-details
                label="Deeds in hand "
                readonly
                :color="primaryColor"
              ></v-checkbox>
            </v-row>
          </v-col>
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
              {{
                dataObj.sellInformation.price
                  ? getWithCommas(dataObj.sellInformation.price)
                  : "---"
              }}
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
          <v-col
            class="pa-0 pr-3"
            v-if="dataObj.sellInformation.managementFeeType"
          >
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center; gap: 5px"
            >
              <div>Management Fee Type :</div>
              {{ dataObj.sellInformation.managementFeeType }}
            </v-row>
          </v-col>
          <v-col class="pa-0 pr-3">
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center; gap: 5px"
            >
              <div>Management Fee :</div>
              {{
                dataObj.sellInformation.managementFee
                  ? getWithCommas(dataObj.sellInformation.managementFee)
                  : "---"
              }}
            </v-row>
          </v-col>
          <v-col class="pa-0 pl-3">
            <v-row
              v-if="dataObj.sellInformation.includingSinkingFund == false"
              class="rowContainerWrapper"
              style="display: flex; align-items: center; gap: 5px"
            >
              <div>Sinking fund :</div>
              {{
                dataObj.sellInformation.sinkingFund
                  ? getWithCommas(dataObj.sellInformation.sinkingFund)
                  : "---"
              }}
            </v-row>
            <v-row
              v-else
              class="rowContainerWrapper"
              style="display: flex; align-items: center; gap: 5px"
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
        </v-row>
        <v-row
          class="rowContainerWrapper pt-2"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0">
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center; gap: 5px"
            >
              <div>Price in Foreign Currency :</div>
              {{
                dataObj.sellInformation.currencyValue > 0
                  ? dataObj.sellInformation.currencyType +
                    ". " +
                    getWithCommas(dataObj.sellInformation.currencyValue)
                  : "---"
              }}
            </v-row>
          </v-col>
        </v-row>
      </div>
    </div>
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
        <v-col class="pa-0 pr-3"> Inspection person name : </v-col>
        <v-col class="pa-0 pl-3">
          {{
            dataObj.inspectionPersonName ? dataObj.inspectionPersonName : "---"
          }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-3"> Inspection person contact : </v-col>
        <v-col class="pa-0 pl-3">
          {{
            dataObj.inspectionPersonContact
              ? dataObj.inspectionPersonContact
              : "---"
          }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-3"> Inspection person instruction : </v-col>
        <v-col class="pa-0 pl-3">
          {{
            dataObj.inspectionInstruction
              ? dataObj.inspectionInstruction
              : "---"
          }}
        </v-col>
      </v-row>
    </div>
  </v-col>
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";
import { UserRoleEnums } from "@/commons/enums";
import SubCategoriesJson from "@/components/defaultJsons/subCategoriesJson.json";
import { PropertyTypeEnums } from "@/commons/enums";

export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      primaryBtnColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      dataObj: {},
      categoryList: [],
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
      rent: false,
      sell: false,
      buttonText: "Copy",
    };
  },
  props: {
    unitRequestObj: Object,
    isPublic: Boolean,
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
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  created() {
    this.dataObj = this.unitRequestObj;
    this.categoryList = JSON.parse(JSON.stringify(SubCategoriesJson))[
      PropertyTypeEnums.APARTMENT
    ];
    this.setRentOrSell(this.dataObj.rentOrSell);
  },
  methods: {
    copyLocation(locationLatitude, locationLongitude) {
      if (!locationLatitude || !locationLongitude) {
        console.error("Invalid latitude or longitude");
        return;
      }

      // Generate the Google Maps link
      const googleMapsLink = `https://www.google.com/maps?q=${locationLatitude},${locationLongitude}`;

      // Copy the link to the clipboard
      navigator.clipboard
        .writeText(googleMapsLink)
        .then(() => {
          console.log("Google Maps link copied to clipboard:", googleMapsLink);

          // Update button text to "Copied"
          this.buttonText = "Copied";

          // Reset the button text after 2 seconds
          setTimeout(() => {
            this.buttonText = "Copy";
          }, 2000);
        })
        .catch((error) => {
          console.error("Failed to copy the link to clipboard:", error);
        });
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    setSellerName(item) {
      if (
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        if (this.getUserDetails.transactionType == "RENT") {
          if (item.rentAgentId == this.getUser.id) {
            if ((item.sellerSalutation + " " + item.sellerName).length > 22) {
              return (
                (item.sellerSalutation + " " + item.sellerName).substring(
                  0,
                  21
                ) + "..."
              );
            } else {
              if (item.sellerName.length > 0) {
                return item.sellerSalutation + " " + item.sellerName;
              } else {
                return "---";
              }
            }
          } else {
            return "Private Seller";
          }
        } else if (this.getUserDetails.transactionType == "SELL") {
          if (item.sellAgentId == this.getUser.id) {
            if ((item.sellerSalutation + " " + item.sellerName).length > 22) {
              return (
                (item.sellerSalutation + " " + item.sellerName).substring(
                  0,
                  21
                ) + "..."
              );
            } else {
              if (item.sellerName.length > 0) {
                return item.sellerSalutation + " " + item.sellerName;
              } else {
                return "---";
              }
            }
          } else {
            return "Private Seller";
          }
        }
      } else {
        if ((item.sellerSalutation + " " + item.sellerName).length > 22) {
          return (
            (item.sellerSalutation + " " + item.sellerName).substring(0, 21) +
            "..."
          );
        } else {
          if (item.sellerName.length > 0) {
            return item.sellerSalutation + " " + item.sellerName;
          } else {
            return "---";
          }
        }
      }
    },
    getWithCommas(data) {
      return CommonFunctions.numberWithCommas(data);
    },
    setRentOrSell(val) {
      if (val == "RENT") {
        this.rent = true;
      } else if (val == "SELL") {
        this.sell = true;
      } else if (val == "BOTH") {
        this.rent = true;
        this.sell = true;
      }
    },
  },
};
</script>

<style>
</style>