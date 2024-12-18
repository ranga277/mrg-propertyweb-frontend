<template>
  <div v-if="activeTab === tabType.INFO" style="display: flex; flex: 1 0 auto">
    <v-row
      class="rowContainerWrapper mt-2"
      :style="{ 'overflow-y': isPublic ? 'none' : 'auto' }"
    >
      <v-col
        class="pa-0"
        style="display: flex; flex-direction: column; gap: 10px; flex: 1 0 auto"
      >
        <v-row
          v-if="projectRequestObj && Object.keys(projectRequestObj).length > 0"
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
          v-if="
            showProjectDetails &&
            projectRequestObj &&
            Object.keys(projectRequestObj).length > 0
          "
          class="rowContainerWrapper"
          style="border-radius: 10px; border: 1px solid #d3d3d3"
          :style="{ 'overflow-y': isPublic ? 'none' : 'auto' }"
        >
          <ApartmentProjectInfo :projectRequestObj="projectRequestObj" />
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
          @click="toggleApartmentDetails"
        >
          <div>Unit Details</div>
          <v-icon
            v-if="showApartmentDetails"
            @click.stop="toggleApartmentDetails"
          >
            mdi-chevron-up
          </v-icon>
          <v-icon v-else @click.stop="toggleApartmentDetails">
            mdi-chevron-down
          </v-icon>
        </v-row>
        <v-row
          v-if="
            showApartmentDetails &&
            unitRequestObj &&
            Object.keys(unitRequestObj).length > 0
          "
          class="rowContainerWrapper"
          style="border-radius: 10px; border: 1px solid #d3d3d3"
          :style="{ 'overflow-y': isPublic ? 'none' : 'auto' }"
        >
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
                      {{ unitRequestObj.sellerName }}
                    </div>
                    <v-radio-group
                      v-model="unitRequestObj.ownership"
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
                v-if="unitRequestObj.ownership == 'One of Owners'"
                class="rowContainerWrapper"
                style="display: flex; align-items: center; gap: 10px"
              >
                <div>Owners :</div>
                <div>{{ unitRequestObj.owners }}</div>
              </v-row>
              <v-row
                v-if="unitRequestObj.ownership == 'Power of attorney'"
                class="rowContainerWrapper"
                style="
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                "
              >
                <div>notes</div>
                <div style="text-decoration: underline; color: #366bfd">
                  View notes
                </div>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                v-if="unitRequestObj.projectId == 'No project'"
              >
                <v-col
                  class="pa-0"
                  style="display: flex; flex-direction: column; gap: 10px"
                >
                  <div class="mr-2">Location Pin:</div>
                  <v-row class="rowContainerWrapper">
                    <v-text-field
                      placeholder="Location pin"
                      density="compact"
                      variant="outlined"
                      bg-color="white"
                      hide-details
                    ></v-text-field
                    ><v-icon color="primary" size="40" style="cursor: pointer"
                      >mdi-map-marker-outline</v-icon
                    ></v-row
                  >
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper d-flex align-center"
                style="gap: 10px"
              >
                <div class="mr-2">Franchisee:</div>
                <div>franchisee</div>
              </v-row>
            </div>
            <div style="display: flex; flex-direction: column; gap: 10px">
              <v-row class="rowContainerWrapper">
                <v-col class="pa-0 pr-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5"> Unit number </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ unitRequestObj.unitNo }}
                    </v-col>
                  </v-row>
                </v-col>
                <v-col class="pa-0 pl-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5">
                      Number of units on the floor
                    </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ unitRequestObj.noOfUnitsOnFloor }}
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
                    <v-col class="pa-0 pr-2" cols="5">
                      Tower number or name
                    </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ unitRequestObj.towerNoOrName }}
                    </v-col>
                  </v-row>
                </v-col>
                <v-col class="pa-0 pl-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5"> Floor number </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ unitRequestObj.floorNo }}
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
                    <v-col class="pa-0 pr-2" cols="5"> Number of rooms </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ unitRequestObj.noOfRooms }}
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
                      {{ unitRequestObj.noOfACs }}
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
                    <v-col class="pa-0 pr-2" cols="5">
                      Attached Bathrooms
                    </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ unitRequestObj.noOfAttachedBathrooms }}
                    </v-col>
                  </v-row>
                </v-col>
                <v-col class="pa-0 pl-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5"> Common Bathrooms </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ unitRequestObj.noOfCommonBathrooms }}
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
                    <v-col class="pa-0 pr-2" cols="5"> Unit area sqft </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ unitRequestObj.unitAreaSqft }}
                    </v-col>
                  </v-row>
                </v-col>
                <v-col class="pa-0 pl-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5">
                      Number of Balconies
                    </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ unitRequestObj.noOfBalconies }}
                    </v-col>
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
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5"> Unit direction </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ unitRequestObj.unitDirection }}
                    </v-col>
                  </v-row>
                </v-col>
                <v-col class="pa-0 pl-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5"> Condition </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ unitRequestObj.condition }}
                    </v-col>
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
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5"> Views </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{
                        unitRequestObj.views.length > 0
                          ? unitRequestObj.views.join(",")
                          : ""
                      }}
                    </v-col>
                  </v-row>
                </v-col>
                <v-col class="pa-0 pl-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5"> Status </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ unitRequestObj.occupation }}
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-3"> Furniture </v-col>
                <v-col class="pa-0 pl-3">
                  <v-radio-group
                    v-model="unitRequestObj.furniture"
                    readonly
                    inline
                    hide-details
                    density="compact"
                    :color="primaryColor"
                  >
                    <div
                      style="
                        display: flex;
                        justify-content: space-between;
                        flex: 1;
                      "
                    >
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
                    v-model="unitRequestObj.maidRoom"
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
                    v-model="unitRequestObj.maidToiletAndBathroom"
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
                <v-col class="pa-0 pr-3"> Number of Parking(assigned) </v-col>
                <v-col class="pa-0 pl-3">
                  {{ unitRequestObj.noOfParkings }}
                </v-col>
              </v-row>
              <div
                v-for="(item, n) in unitRequestObj.parkings"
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
                      <v-col class="pa-0 pr-2" cols="5">
                        Slot identification
                      </v-col>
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
                >
                  <v-col class="pa-0 pr-2"> Inspection Person name </v-col>
                  <v-col class="pa-0 pl-2">
                    {{ unitRequestObj.inspectionPersonName }}
                  </v-col>
                </v-row>
              </v-col>
              <v-col class="pa-0">
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2"> Inspection Person contact </v-col>
                  <v-col class="pa-0 pl-2">
                    {{ unitRequestObj.inspectionPersonContact }}
                  </v-col>
                </v-row>
              </v-col>
              <v-col class="pa-0 pl-3">
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2"> Management fee </v-col>
                  <v-col class="pa-0 pl-2">
                    {{ getWithCommas(unitRequestObj.managementFee) }}
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
            <div
              v-if="
                unitRequestObj.rentOrSell == 'RENT' ||
                unitRequestObj.rentOrSell == 'BOTH'
              "
            >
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
                      v-model="
                        unitRequestObj.rentInformation.paymentStatus
                      "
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
                  <v-col class="pa-0 pr-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                      "
                    >
                      <div>Exclusive</div>
                      <v-checkbox
                        readonly
                        hide-details
                        v-model="unitRequestObj.rentInformation.exclusive"
                        density="compact"
                        :color="primaryColor"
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
                      <div>Foreigners only</div>
                      <v-checkbox
                        readonly
                        hide-details
                        v-model="
                          unitRequestObj.rentInformation.onlyForeigners
                        "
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
                      {{
                        unitRequestObj.rentInformation.minimumTermMonths
                      }}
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
                      {{
                        getWithCommas(
                          unitRequestObj.rentInformation.rentInAdvanceMonth
                        )
                      }}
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
                      {{
                        getWithCommas(
                          unitRequestObj.rentInformation.securityDeposit
                        )
                      }}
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
                      {{
                        getWithCommas(
                          unitRequestObj.rentInformation.rentFee
                        )
                      }}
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
                        v-model="unitRequestObj.rentInformation.negotiable"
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
                        v-model="
                          unitRequestObj.rentInformation
                            .includeManagementFee
                        "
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
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                      "
                    >
                      <div>Management Fee</div>
                      {{
                        getWithCommas(
                          unitRequestObj.rentInformation.managementFee
                        )
                      }}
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
                      <div>Sinking fund</div>
                      {{
                        getWithCommas(
                          unitRequestObj.rentInformation.sinkingFund
                        )
                      }}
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
                        justify-content: flex-end;
                      "
                    >
                      <v-checkbox
                        readonly
                        v-model="
                          unitRequestObj.rentInformation
                            .includingSinkingFund
                        "
                        density="compact"
                        hide-details
                        label="Including sinking fund"
                        :color="primaryColor"
                      ></v-checkbox>
                    </v-row>
                  </v-col>
                  <v-col class="pa-0 pl-3"> </v-col>
                </v-row>
              </div>
            </div>
            <div
              v-if="
                unitRequestObj.rentOrSell == 'SELL' ||
                unitRequestObj.rentOrSell == 'BOTH'
              "
            >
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
                  <v-col class="pa-0 pr-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                      "
                    >
                      <div>Exclusive</div>
                      <v-checkbox
                        readonly
                        hide-details
                        v-model="unitRequestObj.sellInformation.exclusive"
                        density="compact"
                        :color="primaryColor"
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
                      <div>Status of payment</div>
                      <v-radio-group
                        readonly
                        v-model="
                          unitRequestObj.sellInformation.paymentStatus
                        "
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
                      v-model="unitRequestObj.sellInformation.deedStatus"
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
                        v-model="
                          unitRequestObj.sellInformation
                            .includeManagementFee
                        "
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
                      {{ unitRequestObj.sellInformation.price }}
                      <v-checkbox
                        v-model="unitRequestObj.sellInformation.negotiable"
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
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                      "
                    >
                      <div>Management Fee</div>
                      {{ unitRequestObj.sellInformation.managementFee }}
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
                      <div>Sinking fund</div>
                      {{ unitRequestObj.sellInformation.sinkingFund }}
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
                        justify-content: flex-end;
                      "
                    >
                      <v-checkbox
                        readonly
                        v-model="
                          unitRequestObj.sellInformation
                            .includingSinkingFund
                        "
                        density="compact"
                        hide-details
                        :color="primaryColor"
                        label="Including sinking fund"
                      ></v-checkbox>
                    </v-row>
                  </v-col>
                  <v-col class="pa-0 pl-3"> </v-col>
                </v-row>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import CommonFunctions from "@/commons/CommonFunctions";
import EventBus from "@/commons/EventBus";
import ApartmentProjectInfo from "@/components/properties/ProjectInfo/ApartmentProjectInfo.vue";

export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      showProjectDetails: false,
      showApartmentDetails: true,
      projectRequestObj: {},
      unitRequestObj: {},
    };
  },
  components: {
    ApartmentProjectInfo,
  },
  props: {
    activeTab: String,
    tabType: Object,
    propertyDetailObj: Object,
    propertyProjectDetailObj: Object,
    isPublic: Boolean,
  },
  watch: {
    propertyDetailObj: function (val) {
      if (Object.keys(val).length > 0) {
        // console.log("propertyDetailObj info: ", val);
        this.unitRequestObj = val;
      } else {
        this.unitRequestObj = {};
      }
    },
    propertyProjectDetailObj: function (val) {
      if (Object.keys(val).length > 0) {
        // console.log("propertyDetailObj info: ", val);
        this.projectRequestObj = val;
      } else {
        this.projectRequestObj = {};
      }
    },
  },
  mounted() {
    EventBus.on(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.on("property-status-change-emitted", this.statusChanged);
  },
  beforeUnmount() {
    EventBus.off(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.off("property-status-change-emitted", this.statusChanged);
  },

  methods: {
    getWithCommas(data) {
      return CommonFunctions.numberWithCommas(data);
    },
    statusChanged(status) {
      this.unitRequestObj.status = status;
    },
    closeNavigationDrawer() {
      this.showProjectDetails = false;
      this.showApartmentDetails = true;
      this.projectRequestObj = {};
      this.unitRequestObj = {};
    },
    toggleProjectDetails() {
      this.showProjectDetails = !this.showProjectDetails;
      this.showApartmentDetails = !this.showApartmentDetails;
      console.log("hdsh: ", this.showApartmentDetails, this.showProjectDetails);
    },
    toggleApartmentDetails() {
      this.showApartmentDetails = !this.showApartmentDetails;
      this.showProjectDetails = !this.showProjectDetails;
    },
  },
};
</script>

<style>
</style>