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
        style="border-bottom: 1px solid black"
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
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center; gap: 10px"
      >
        <div>Project :</div>
        {{ dataObj.projectId ? dataObj.projectId + " - " + dataObj.projectName : "---" }}
      </v-row>
      <v-row
        class="rowContainerWrapper pa-2 main-v-card-border-color-class"
        style="
          border-radius: 10px;
          background-color: #f5f5f5;
          display: flex;
          justify-content: space-between;
          flex: 0;
          cursor: pointer;
        "
        @click="toggleProjectDetails"
      >
        <div>Project Details</div>
        <v-icon v-if="showProjectDetails" @click.stop="toggleProjectDetails">
          mdi-chevron-up
        </v-icon>
        <v-icon v-else @click.stop="toggleProjectDetails">
          mdi-chevron-down
        </v-icon>
      </v-row>
      <v-row
        v-if="showProjectDetails"
        class="rowContainerWrapper"
        style="
          border-radius: 10px;
          border: 1px solid #d3d3d3;
          height: 400px;
          overflow-y: auto;
          padding: 10px;
        "
      >
        <ApartmentProjectInfo
          :isPublic="isPublic"
          :projectRequestObj="propertyProjectRequestObj"
          :selectedTower="dataObj.towerNoOrName ? dataObj.towerNoOrName : null"
        />
      </v-row>

      <!-- <v-row
        class="rowContainerWrapper"
        v-if="dataObj.projectId == 'No project'"
      >
        <v-col
          class="pa-0"
          style="display: flex; flex-direction: column; gap: 10px"
        >
          <div class="mr-2">Location :</div>
          {{ dataObj.locationCity }}
        </v-col>
      </v-row> -->
    </div>
    <div
      style="
        display: flex;
        flex-direction: column;
        gap: 10px;
        border-top: 1px solid black;
      "
    >
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-2"> Tower number or name :</v-col>
        <v-col class="pa-0 pl-2">
          {{ dataObj.towerNoOrName ? dataObj.towerNoOrName : "---" }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-2"> Unit number :</v-col>
        <v-col class="pa-0 pl-2">
          {{ dataObj.unitNo ? dataObj.unitNo : "---" }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-2"> Floor number :</v-col>
        <v-col class="pa-0 pl-2">
          {{ dataObj.floorNo ? dataObj.floorNo : "---" }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-2"> Number of units on the floor :</v-col>
        <v-col class="pa-0 pl-2">
          {{ dataObj.noOfUnitsOnFloor ? dataObj.noOfUnitsOnFloor : "---" }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-2"> Number of rooms :</v-col>
        <v-col class="pa-0 pl-2">
          {{ dataObj.noOfRooms ? dataObj.noOfRooms : "---" }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-2"> Number of A/C :</v-col>
        <v-col class="pa-0 pl-2">
          {{ dataObj.noOfACs ? dataObj.noOfACs : "---" }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-2"> Attached Bathrooms :</v-col>
        <v-col class="pa-0 pl-2">
          {{
            dataObj.noOfAttachedBathrooms
              ? dataObj.noOfAttachedBathrooms
              : "---"
          }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-2"> Common Bathrooms :</v-col>
        <v-col class="pa-0 pl-2">
          {{
            dataObj.noOfCommonBathrooms ? dataObj.noOfCommonBathrooms : "---"
          }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-2"> Unit area sqft :</v-col>
        <v-col class="pa-0 pl-2">
          {{ dataObj.unitAreaSqft ? dataObj.unitAreaSqft : "---" }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-2"> Number of Balconies :</v-col>
        <v-col class="pa-0 pl-2">
          {{ dataObj.noOfBalconies ? dataObj.noOfBalconies : "---" }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-2"> Unit direction :</v-col>
        <v-col class="pa-0 pl-2">
          {{ dataObj.unitDirection ? dataObj.unitDirection : "---" }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-2"> Condition :</v-col>
        <v-col class="pa-0 pl-2">
          {{ dataObj.condition ? dataObj.condition : "---" }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-2"> Views :</v-col>
        <v-col class="pa-0 pl-2">
          {{ dataObj.views.length > 0 ? dataObj.views.join(",") : "---" }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-2"> Status :</v-col>
        <v-col class="pa-0 pl-2">
          {{ dataObj.occupation ? dataObj.occupation : "---" }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-3"> Furniture :</v-col>
        <v-col class="pa-0 pl-3">
          <v-radio-group
            v-model="dataObj.furniture"
            readonly
            inline
            hide-details
            density="compact"
            :color="primaryColor"
          >
            <div style="display: flex; justify-content: space-between; flex: 1">
              <v-radio
                label="Unfurnished"
                value="Unfurnished"
                :color="primaryColor"
              ></v-radio>
              <v-radio
                label="Furnished"
                value="Furnished"
                :color="primaryColor"
              ></v-radio>
              <v-radio
                label="Semi Furnished"
                value="Semi_Furnished"
                :color="primaryColor"
              ></v-radio>
            </div>
          </v-radio-group>
        </v-col>
      </v-row>

      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-3">
          <v-checkbox
            v-model="dataObj.maidRoom"
            class="mr-4"
            readonly
            hide-details
            density="compact"
            label="Maid room"
            :color="primaryColor"
          >
          </v-checkbox>
        </v-col>
        <v-col class="pa-0 pl-3">
          <v-checkbox
            v-model="dataObj.maidToiletAndBathroom"
            readonly
            class="mr-4"
            hide-details
            density="compact"
            label="Maid Toilet & Bath"
            :color="primaryColor"
          >
          </v-checkbox>
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 pr-3"> Number of Parking(assigned) :</v-col>
        <v-col class="pa-0 pl-3">
          {{ dataObj.noOfParkings ? dataObj.noOfParkings : "---" }}
        </v-col>
      </v-row>
      <div
        v-for="(item, n) in dataObj.parkings"
        :key="n"
        style="display: flex; flex-direction: column; gap: 10px"
      >
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 pr-3">
            <v-radio-group
              readonly
              v-model="item.covered"
              inline
              hide-details
              density="compact"
              :color="primaryColor"
            >
              <v-radio
                label="Covered"
                value="Covered"
                :color="primaryColor"
              ></v-radio>
              <v-radio
                label="Uncovered"
                value="Uncovered"
                :color="primaryColor"
              ></v-radio>
            </v-radio-group>
          </v-col>
          <v-col class="pa-0 pl-3">
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center"
            >
              <v-col class="pa-0 pr-2" cols="5"> Slot identification </v-col>
              <v-col class="pa-0 pl-2" cols="7">
                <v-text-field
                  v-model="item.identification"
                  variant="outlined"
                  hide-details
                  density="compact"
                  readonly
                ></v-text-field>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </div>
      <!-- <v-row
                class="rowContainerWrapper"
                style="
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                "
              >
                Layout of the unit
                <div style="text-decoration: underline; color: #366bfd">
                  View layout
                </div>
              </v-row> -->
    </div>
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
    <v-row class="rowContainerWrapper">
      <v-col class="pa-0 pr-3">
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
          >Inspection Person name
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          {{
            dataObj.inspectionPersonName ? dataObj.inspectionPersonName : "---"
          }}
        </v-row>
      </v-col>
      <v-col class="pa-0">
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
          >Inspection Person contact
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          {{
            dataObj.inspectionPersonContact
              ? dataObj.inspectionPersonContact
              : "---"
          }}
        </v-row>
      </v-col>
      <v-col class="pa-0 pl-3">
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          Inspection Instruction
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          {{
            dataObj.inspectionInstruction
              ? dataObj.inspectionInstruction
              : "---"
          }}
        </v-row>
      </v-col>
    </v-row>
  </v-col>
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import CommonFunctions from "@/commons/CommonFunctions";
import { PropertyTypeEnums } from "@/commons/enums";
import SubCategoriesJson from "@/components/defaultJsons/subCategoriesJson.json";
import { UserRoleEnums } from "@/commons/enums";
import { mapGetters } from "vuex";
import ApartmentProjectInfo from "@/components/properties/ProjectInfo/ApartmentProjectInfo.vue";

export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      primaryBtnColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      dataObj: {},
      propertyProjectRequestObj: {},
      categoryList: [],
      rent: false,
      sell: false,
      showProjectDetails: false,
    };
  },
  components: {
    ApartmentProjectInfo,
  },
  props: {
    unitRequestObj: Object,
    isPublic: Boolean,
    projectRequestObj: Object,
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
    projectRequestObj: {
      handler: function (val) {
        if (Object.keys(val).length > 0) {
          this.propertyProjectRequestObj = val;
        }
      },
      deep: true,
    },
  },
  created() {
    this.dataObj = this.unitRequestObj;
    this.propertyProjectRequestObj = this.projectRequestObj;
    this.categoryList = JSON.parse(JSON.stringify(SubCategoriesJson))[
      PropertyTypeEnums.APARTMENT
    ];
    this.setRentOrSell(this.dataObj.rentOrSell);
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  methods: {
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
    toggleProjectDetails() {
      this.showProjectDetails = !this.showProjectDetails;
    },
  },
};
</script>

<style>
</style>