<template>
  <div class="pa-0 content-wrap">
    <v-row
      class="rowContainerWrapper main-v-card-border-color-class mb-2"
      style="overflow-y: auto; border-radius: 10px"
    >
      <v-col
        class="pa-0"
        style="display: flex; flex-direction: column; height: 100px; gap: 10px"
      >
        <v-form ref="formHouseProperty">
          <div style="font-size: 16px" class="mb-2">
            <!-- {{ requestObj }} -->
            <div
              style="
                background-color: white;
                display: flex;
                flex-direction: column;
                flex: 1 0 auto;
              "
            >
              <v-col>
                <!-- <v-row
               class="rowContainerWrapper my-2"
                style="font-size: 20px; border-bottom: 1px solid black"
              >
                House Location Details
                {{ requestObj }}
              </v-row>  -->
                <v-row class="rowContainerWrapper">
                  <v-col class="pa-0">
                    <v-col>
                      <v-row
                        class="rowContainerWrapper"
                        style="
                          display: flex;
                          align-items: center;
                          flex: 0;
                          justify-content: space-between;
                        "
                      >
                        <div class="pb-2" style="display: flex; gap: 5px">
                          Property Sub Categories
                          <!-- <div style="color: red">*</div> -->
                        </div>
                        <!-- <v-radio-group
                          class="custom-error-field"
                          inline
                          hide-details
                          v-model="requestObj.category"
                          :rules="requiredRule"
                          required
                          style="display: flex; justify-content: flex-end"
                        >
                          <div
                            style="
                              display: flex;
                              gap: 5px;
                              flex-wrap: wrap;
                              align-items: center;
                            "
                            v-for="(item, idx) in categories"
                            :key="idx"
                          >
                            <v-radio
                              :color="primaryColor"
                              :value="item.value"
                              hide-details
                            ></v-radio>
                            {{ item.name }}
                          </div>
                        </v-radio-group> -->
                      </v-row>
                      <v-row class="rowContainerWrapper">
                        <div
                          style="
                            display: flex;
                            gap: 5px;
                            flex-wrap: wrap;
                            font-size: 15px;
                          "
                        >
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
                              v-model="requestObj.categories"
                              :value="item.value"
                              hide-details
                              density="compact"
                            ></v-checkbox>
                            <div style="width: 100%">
                              {{ item.name }}
                            </div>
                          </div>
                        </div>
                      </v-row>
                    </v-col>
                    <v-col>
                      <div class="pb-2" style="display: flex; gap: 5px">
                        Location Pin
                        <div style="color: red">*</div>
                      </div>
                      <v-row
                        class="rowContainerWrapper"
                        style="padding-bottom: 5px"
                      >
                        <v-text-field
                          class="custom-error-field"
                          hide-details
                          v-model="locationPinValue"
                          placeholder="Location Details"
                          density="compact"
                          variant="outlined"
                          bg-color="white"
                          readonly
                          :rules="requiredRule"
                          required
                        ></v-text-field>
                        <!-- <v-text-field
                        v-model.number="requestObj.locationLatitude"
                        placeholder="Latitude"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                        readonly
                      ></v-text-field>
                      <v-text-field
                        v-model.number="requestObj.locationLongitude"
                        placeholder="Longitude"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                        readonly
                      ></v-text-field> -->
                        <v-icon
                          :color="primaryColor"
                          size="40"
                          style="cursor: pointer"
                          @click="onClickLocationPin"
                          >mdi-map-marker-outline</v-icon
                        ></v-row
                      >
                      <v-row
                        class="rowContainerWrapper"
                        style="
                          display: flex;
                          align-items: center;
                          justify-content: flex-end;
                        "
                      >
                        <v-checkbox
                          hide-details
                          :color="primaryColor"
                          v-model="requestObj.isLocationCanShare"
                          density="compact"
                          label="Can share Location"
                        ></v-checkbox>
                      </v-row>
                      <v-row
                        class="rowContainerWrapper"
                        style="display: flex; align-items: center; gap: 10px"
                      >
                        <div style="display: flex; gap: 5px">
                          Sales Divition
                          <div style="color: red">*</div>
                        </div>
                        <div>
                          <div style="display: flex; align-items: center">
                            <v-checkbox
                              v-if="
                                checkUserPermissions([
                                  UserRoleEnums.CEO,
                                  UserRoleEnums.MANAGER,
                                  UserRoleEnums.DATA_ENTRY,
                                ]) ||
                                (checkUserPermissions([
                                  UserRoleEnums.BDE,
                                  UserRoleEnums.FRANCHISEE,
                                ])
                                  ? getUserDetails.transactionType == 'RENT'
                                    ? true
                                    : false
                                  : false)
                              "
                              class="mr-4"
                              hide-details
                              v-model="rent"
                              density="compact"
                              label="Rent"
                              :color="primaryColor"
                              @update:model-value="setRentAndSell('Rent', rent)"
                              :readonly="
                                checkUserPermissions([
                                  UserRoleEnums.BDE,
                                  UserRoleEnums.FRANCHISEE,
                                ])
                              "
                            >
                            </v-checkbox>
                            <v-checkbox
                              v-if="
                                checkUserPermissions([
                                  UserRoleEnums.CEO,
                                  UserRoleEnums.MANAGER,
                                  UserRoleEnums.DATA_ENTRY,
                                ]) ||
                                (checkUserPermissions([
                                  UserRoleEnums.BDE,
                                  UserRoleEnums.FRANCHISEE,
                                ])
                                  ? getUserDetails.transactionType == 'SELL'
                                    ? true
                                    : false
                                  : false)
                              "
                              hide-details
                              v-model="sell"
                              density="compact"
                              label="Sell"
                              :color="primaryColor"
                              @update:model-value="setRentAndSell('Sell', sell)"
                              :readonly="
                                checkUserPermissions([
                                  UserRoleEnums.BDE,
                                  UserRoleEnums.FRANCHISEE,
                                ])
                              "
                            >
                            </v-checkbox>
                          </div>
                        </div>
                      </v-row>
                      <div v-if="rent">
                        <v-row
                          class="rowContainerWrapper my-2"
                          style="
                            font-size: 20px;
                            border-bottom: 1px solid black;
                          "
                        >
                          Property rent information
                        </v-row>
                        <div
                          style="
                            display: flex;
                            flex-direction: column;
                            gap: 10px;
                          "
                        >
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
                              hide-details
                              :color="primaryColor"
                              v-model="
                                requestObj.rentInformation.onlyForeigners
                              "
                              density="compact"
                            ></v-checkbox>
                          </v-row>
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                          >
                            <v-col class="pa-0 pr-3">
                              <div>Minimum term</div>
                            </v-col>
                            <v-col class="pa-0 pl-3">
                              <v-row
                                class="rowContainerWrapper"
                                style="display: flex; align-items: center"
                              >
                                <v-select
                                  class="mr-2"
                                  hide-details
                                  variant="outlined"
                                  v-model="
                                    requestObj.rentInformation.minimumTermMonths
                                  "
                                  density="compact"
                                  :items="[
                                    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
                                  ]"
                                >
                                </v-select>
                                <div>Months</div>
                              </v-row>
                            </v-col>
                          </v-row>
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                          >
                            <v-col class="pa-0 pr-3">
                              <div>Rent in advance</div>
                            </v-col>
                            <v-col class="pa-0 pl-3">
                              <v-row
                                class="rowContainerWrapper"
                                style="display: flex; align-items: center"
                              >
                                <v-select
                                  class="mr-2"
                                  hide-details
                                  variant="outlined"
                                  v-model="
                                    requestObj.rentInformation
                                      .rentInAdvanceMonth
                                  "
                                  density="compact"
                                  :items="[
                                    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
                                  ]"
                                >
                                </v-select>
                                <div>Months</div>
                              </v-row>
                            </v-col>
                          </v-row>
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                          >
                            <v-col class="pa-0 pr-3">
                              <div>Security Deposit</div>
                            </v-col>
                            <v-col class="pa-0 pl-3">
                              <v-text-field
                                v-model.number="
                                  requestObj.rentInformation.securityDeposit
                                "
                                density="compact"
                                hide-details
                                type="number"
                                min="0"
                                variant="outlined"
                              >
                              </v-text-field>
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
                                <div>Monthly Rent</div>
                                <v-checkbox
                                  v-model="
                                    requestObj.rentInformation
                                      .includeManagementFee
                                  "
                                  density="compact"
                                  hide-details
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
                                <v-text-field
                                  v-model.number="
                                    requestObj.rentInformation.rentFee
                                  "
                                  density="compact"
                                  hide-details
                                  type="number"
                                  min="0"
                                  variant="outlined"
                                  @update:focused="setPropertyPriceUnfocused"
                                >
                                </v-text-field>
                                <v-checkbox
                                  v-model="
                                    requestObj.rentInformation.negotiable
                                  "
                                  density="compact"
                                  hide-details
                                  label="Negotiable"
                                  :color="primaryColor"
                                ></v-checkbox>
                              </v-row>
                            </v-col>
                          </v-row>
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                            v-if="
                              !requestObj.rentInformation.includeManagementFee
                            "
                          >
                            <v-col class="pa-0 pr-3">
                              <div>Management fee</div>
                            </v-col>
                            <v-col class="pa-0 pl-3">
                              <v-text-field
                                v-model.number="
                                  requestObj.rentInformation.managementFee
                                "
                                density="compact"
                                hide-details
                                type="number"
                                min="0"
                                variant="outlined"
                              >
                              </v-text-field>
                            </v-col>
                          </v-row>
                        </div>
                      </div>
                      <div v-if="sell">
                        <v-row
                          class="rowContainerWrapper my-2"
                          style="
                            font-size: 20px;
                            border-bottom: 1px solid black;
                          "
                        >
                          Property sell information
                        </v-row>
                        <div
                          style="
                            display: flex;
                            flex-direction: column;
                            gap: 10px;
                          "
                        >
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                          >
                            <v-col class="pa-0 pr-3"> Status of payment </v-col>
                            <v-col class="pa-0 pl-3">
                              <v-radio-group
                                v-model="
                                  requestObj.sellInformation.paymentStatus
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
                                  ></v-radio>
                                  <v-radio
                                    label="Fully paid"
                                    value="Fully paid"
                                  ></v-radio>
                                </div>
                              </v-radio-group>
                            </v-col>
                          </v-row>

                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                            v-if="
                              !requestObj.sellInformation.includeManagementFee
                            "
                          >
                            <v-col class="pa-0 pr-3">
                              <div>Management fee</div>
                            </v-col>
                            <v-col class="pa-0 pl-3">
                              <v-text-field
                                v-model.number="
                                  requestObj.sellInformation.managementFee
                                "
                                density="compact"
                                hide-details
                                type="number"
                                min="0"
                                variant="outlined"
                              >
                              </v-text-field>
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
                                <div>Price</div>
                                <!-- <v-checkbox
                            v-model="
                              requestObj.sellInformation.includeManagementFee
                            "
                            density="compact"
                            hide-details
                            :color="primaryColor"
                            label="Including management fee"
                          ></v-checkbox> -->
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
                                <v-text-field
                                  v-model.number="
                                    requestObj.sellInformation.price
                                  "
                                  density="compact"
                                  hide-details
                                  type="number"
                                  min="0"
                                  variant="outlined"
                                  @update:focused="setPropertyPriceUnfocused"
                                >
                                </v-text-field>
                                <v-checkbox
                                  v-model="
                                    requestObj.sellInformation.negotiable
                                  "
                                  density="compact"
                                  hide-details
                                  label="Negotiable"
                                  :color="primaryColor"
                                ></v-checkbox>
                              </v-row>
                            </v-col>
                          </v-row>
                        </div>
                      </div>

                      <v-row
                        class="rowContainerWrapper d-flex align-center"
                        style="flex: 0"
                      >
                        <v-col v-if="rent || sell" class="pa-0 pt-2">
                          <v-row
                            class="rowContainerWrapper my-2"
                            style="font-size: 20px"
                          >
                            Franchisee Information
                          </v-row>
                          <div
                            style="
                              display: flex;
                              align-items: center;
                              gap: 10px;
                              border-top: 1px solid black;
                            "
                            class="py-2"
                          >
                            <v-row
                              class="rowContainerWrapper d-flex align-center"
                              v-if="rent"
                            >
                              <v-text-field
                                class="mr-2 custom-error-field-rounded"
                                label="Rent Franchisee"
                                :model-value="
                                  rentAgent.agentId ? rentAgent.fullName : ''
                                "
                                hide-details
                                rounded
                                variant="solo"
                                density="compact"
                                bg-color="#E5322C1A"
                                max-width="400px"
                                :rules="requiredRule"
                                required
                              >
                              </v-text-field>
                              <div
                                v-if="
                                  checkUserPermissions([
                                    UserRoleEnums.CEO,
                                    UserRoleEnums.MANAGER,
                                    UserRoleEnums.DATA_ENTRY,
                                  ])
                                "
                                class="main-txt-color-class"
                                style="
                                  text-decoration: underline;
                                  cursor: pointer;
                                  font-weight: bold;
                                "
                                @click="openDrawer('RENT')"
                              >
                                Change
                                <!-- {{ rentAgent }} -->
                              </div>
                            </v-row>
                            <v-row
                              v-if="sell"
                              class="rowContainerWrapper d-flex align-center"
                            >
                              <v-text-field
                                class="mr-2 custom-error-field-rounded"
                                label="Sell Franchisee"
                                :model-value="
                                  sellAgent.agentId ? sellAgent.fullName : ''
                                "
                                hide-details
                                rounded
                                variant="solo"
                                density="compact"
                                bg-color="#E5322C1A"
                                max-width="400px"
                                required
                                :rules="requiredRule"
                              >
                              </v-text-field>
                              <div
                                v-if="
                                  checkUserPermissions([
                                    UserRoleEnums.CEO,
                                    UserRoleEnums.MANAGER,
                                    UserRoleEnums.DATA_ENTRY,
                                  ])
                                "
                                class="main-txt-color-class"
                                style="
                                  text-decoration: underline;
                                  cursor: pointer;
                                  font-weight: bold;
                                "
                                @click="openDrawer('SELL')"
                              >
                                Change
                                <!-- {{ sellAgent }} -->
                              </div>
                            </v-row>
                          </div>
                        </v-col>
                      </v-row>
                    </v-col>
                    <v-col>
                      <v-row
                        class="rowContainerWrapper pt-2"
                        v-if="!this.$route.query.id"
                        style="border-top: 1px solid black"
                      >
                        <v-col class="pa-0 pr-3" style="align-self: center">
                          <div class="pb-2" style="display: flex; gap: 5px">
                            Seller Name
                            <div style="color: red">*</div>
                          </div>
                        </v-col>
                        <v-col class="pa-0 pl-3">
                          <v-select
                            class="main-txt-color-class custom-error-field"
                            hide-details
                            placeholder="Select seller"
                            variant="solo"
                            density="compact"
                            bg-color="#E5322C1A"
                            :items="sellerList"
                            v-model="requestObj.sellerId"
                            item-title="fullName"
                            item-value="sellerId"
                            :rules="requiredRule"
                            required
                          >
                          </v-select>
                        </v-col>
                      </v-row>
                      <v-row class="rowContainerWrapper pt-2">
                        <v-col class="pa-0 pr-3">
                          <div>Seller Status</div>
                        </v-col>
                        <v-col class="pa-0 pl-3">
                          <v-radio-group
                            v-model="requestObj.ownership"
                            inline
                            hide-details
                            density="compact"
                            style="display: flex; justify-content: flex-end"
                            :color="primaryColor"
                          >
                            <div style="display: flex; gap: 10px">
                              <v-radio
                                label="Absolute Owner"
                                value="Absolute Owner"
                              ></v-radio>
                              <v-radio
                                label="One of Owners"
                                value="One of Owners"
                              ></v-radio>
                              <v-radio
                                label="Power of attorney"
                                value="Power of attorney"
                              ></v-radio>
                            </div>
                          </v-radio-group>
                        </v-col>
                      </v-row>
                      <v-row
                        v-if="requestObj.ownership == 'One of Owners'"
                        class="rowContainerWrapper"
                        style="display: flex; align-items: center"
                      >
                        <v-col class="pa-0 pr-3">
                          <v-row class="rowContainerWrapper">
                            <!-- <v-icon color="primary" style="cursor: pointer"
                        >mdi-plus</v-icon
                      > -->
                            <div>Owners</div>
                          </v-row>
                        </v-col>
                        <v-col class="pa-0 pl-3">
                          <v-text-field
                            v-model="requestObj.owners"
                            inline
                            hide-details
                            density="compact"
                            variant="outlined"
                          >
                          </v-text-field>
                        </v-col>
                      </v-row>
                      <v-row
                        v-if="requestObj.ownership == 'Power of attorney'"
                        class="rowContainerWrapper"
                        style="
                          display: flex;
                          justify-content: space-between;
                          align-items: center;
                        "
                      >
                        <div>notes</div>
                        <v-icon :color="primaryColor" style="cursor: pointer"
                          >mdi-upload</v-icon
                        >
                      </v-row>
                      <v-row
                        class="rowContainerWrapper"
                        style="display: flex; align-items: center"
                      >
                        <v-col class="pa-0 pr-3">
                          <div>Exclusive Property</div>
                        </v-col>
                        <v-col class="pa-0 pl-3">
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; justify-content: flex-end"
                          >
                            <v-checkbox
                              hide-details
                              v-model="requestObj.exclusive"
                              density="compact"
                              :color="primaryColor"
                            ></v-checkbox>
                          </v-row>
                        </v-col>
                      </v-row>
                    </v-col>
                    <v-col>
                      <div class="pb-2">Name</div>
                      <v-text-field
                        v-model="requestObj.name"
                        class="pb-2"
                        placeholder="First name Last name"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                      ></v-text-field>
                    </v-col>
                    <v-col>
                      <div class="pb-2">House Address</div>
                      <v-text-field
                        v-model="requestObj.address"
                        class="pb-2"
                        placeholder="Address of the project location"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                      ></v-text-field>
                    </v-col>
                    <v-col>
                      <div class="pb-2">Description</div>
                      <v-text-field
                        v-model="requestObj.description"
                        class="pb-2"
                        placeholder="Description"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                      ></v-text-field>
                    </v-col>
                    <v-col>
                      <div class="pb-2">Local Authority Area</div>
                      <div>
                        <v-text-field
                          v-model="requestObj.localAuthorityArea"
                          class="pb-2"
                          placeholder="Description"
                          density="compact"
                          variant="outlined"
                          bg-color="white"
                          hide-details
                        >
                        </v-text-field>
                      </div>
                    </v-col>
                    <v-col style="">
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 0.5fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div>
                          <div style="display: flex">Landmark</div>
                        </div>
                        <div>
                          <v-row class="rowContainerWrapper">
                            <div style="display: flex">Distance</div>
                            <v-spacer></v-spacer>
                            <v-row
                              class="rowContainerWrapper"
                              @click="addNewItem('Landmark', true)"
                            >
                              <v-spacer></v-spacer>
                              <v-icon
                                :color="primaryColor"
                                class="mr-2"
                                style="cursor: pointer"
                                >mdi-plus</v-icon
                              >
                              <div
                                style="cursor: pointer"
                                class="main-txt-color-class"
                              >
                                Landmark
                              </div>
                            </v-row>
                          </v-row>
                        </div>
                      </div>
                    </v-col>
                    <v-col
                      v-for="(item, idx) in requestObj.landmarks"
                      :key="idx"
                      style=""
                    >
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 0.5fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div>
                          <v-text-field
                            v-model="item.name"
                            type="text"
                            variant="outlined"
                            density="compact"
                            persistent-counter
                            placeholder=""
                            bg-color="white"
                            hide-details
                          ></v-text-field>
                        </div>
                        <div>
                          <div>
                            <v-text-field
                              v-model.number="item.distance"
                              min="0"
                              type="number"
                              variant="outlined"
                              density="compact"
                              persistent-counter
                              placeholder=""
                              bg-color="white"
                              hide-details
                            ></v-text-field>
                          </div>
                        </div>
                      </div>
                    </v-col>
                    <v-col>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 0.5fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div style="padding-bottom: 5px; display: flex">
                          Town
                        </div>
                        <div>
                          <v-row
                            class="rowContainerWrapper"
                            style="padding-bottom: 5px"
                          >
                            <div style="display: flex">Distance</div>
                            <v-spacer></v-spacer>
                            <v-row
                              class="rowContainerWrapper"
                              @click="addNewItem('Town', true)"
                            >
                              <v-spacer></v-spacer>
                              <v-icon
                                :color="primaryColor"
                                class="mr-2"
                                style="cursor: pointer"
                                >mdi-plus</v-icon
                              >
                              <div
                                style="cursor: pointer"
                                class="main-txt-color-class"
                              >
                                Town
                              </div>
                            </v-row>
                          </v-row>
                        </div>
                      </div>
                    </v-col>
                    <v-col v-for="(item, idx) in requestObj.towns" :key="idx">
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 0.5fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div>
                          <v-text-field
                            v-model="item.name"
                            type="text"
                            variant="outlined"
                            density="compact"
                            persistent-counter
                            placeholder=""
                            bg-color="white"
                            hide-details
                          ></v-text-field>
                        </div>
                        <div>
                          <v-text-field
                            v-model.number="item.distance"
                            min="0"
                            type="number"
                            variant="outlined"
                            density="compact"
                            persistent-counter
                            placeholder=""
                            bg-color="white"
                            hide-details
                          ></v-text-field>
                        </div>
                      </div>
                    </v-col>
                    <v-col>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 0.5fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div style="padding-bottom: 5px; display: flex">
                          Bus Stop
                        </div>
                        <div>
                          <v-row
                            class="rowContainerWrapper"
                            style="padding-bottom: 5px"
                          >
                            <div style="display: flex">Distance</div>
                            <v-spacer></v-spacer>
                            <v-row
                              class="rowContainerWrapper"
                              @click="addNewItem('Bus Stop', true)"
                            >
                              <v-spacer></v-spacer>
                              <v-icon
                                :color="primaryColor"
                                class="mr-2"
                                style="cursor: pointer"
                                >mdi-plus</v-icon
                              >
                              <div
                                style="cursor: pointer"
                                class="main-txt-color-class"
                              >
                                Bus stop
                              </div>
                            </v-row>
                          </v-row>
                        </div>
                      </div>
                    </v-col>
                    <v-col
                      v-for="(item, idx) in requestObj.busStops"
                      :key="idx"
                    >
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 0.5fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div>
                          <v-text-field
                            v-model="item.name"
                            type="text"
                            variant="outlined"
                            density="compact"
                            persistent-counter
                            placeholder=""
                            bg-color="white"
                            hide-details
                          ></v-text-field>
                        </div>
                        <div>
                          <v-text-field
                            v-model.number="item.distance"
                            min="0"
                            type="number"
                            variant="outlined"
                            density="compact"
                            persistent-counter
                            placeholder=""
                            bg-color="white"
                            hide-details
                          ></v-text-field>
                        </div>
                      </div>
                    </v-col>
                    <v-col>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 0.5fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div style="padding-bottom: 5px; display: flex">
                          Railway station
                        </div>

                        <div>
                          <v-row
                            class="rowContainerWrapper"
                            style="padding-bottom: 5px"
                          >
                            <div style="display: flex">Distance</div>
                            <v-spacer></v-spacer>
                            <v-row
                              class="rowContainerWrapper"
                              @click="addNewItem('Railway Station', true)"
                            >
                              <v-spacer></v-spacer>
                              <v-icon
                                :color="primaryColor"
                                class="mr-2"
                                style="cursor: pointer"
                                >mdi-plus</v-icon
                              >
                              <div
                                style="cursor: pointer"
                                class="main-txt-color-class"
                              >
                                Railway station
                              </div>
                            </v-row>
                          </v-row>
                        </div>
                      </div>
                    </v-col>
                    <v-col
                      v-for="(item, idx) in requestObj.railwayStations"
                      :key="idx"
                    >
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 0.5fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div>
                          <v-text-field
                            v-model="item.name"
                            type="text"
                            variant="outlined"
                            density="compact"
                            persistent-counter
                            placeholder=""
                            bg-color="white"
                            hide-details
                          ></v-text-field>
                        </div>
                        <div>
                          <v-text-field
                            v-model.number="item.distance"
                            min="0"
                            type="number"
                            variant="outlined"
                            density="compact"
                            persistent-counter
                            placeholder=""
                            bg-color="white"
                            hide-details
                          ></v-text-field>
                        </div>
                      </div>
                    </v-col>
                    <v-col>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 0.5fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div style="padding-bottom: 5px; display: flex">
                          Metro station
                        </div>
                        <div>
                          <v-row
                            class="rowContainerWrapper"
                            style="padding-bottom: 5px"
                          >
                            <div style="display: flex">Distance</div>
                            <v-spacer></v-spacer>
                            <v-row
                              class="rowContainerWrapper"
                              @click="addNewItem('Metro Station', true)"
                            >
                              <v-spacer></v-spacer>
                              <v-icon
                                :color="primaryColor"
                                class="mr-2"
                                style="cursor: pointer"
                                >mdi-plus</v-icon
                              >
                              <div
                                style="cursor: pointer"
                                class="main-txt-color-class"
                              >
                                Metro station
                              </div>
                            </v-row>
                          </v-row>
                        </div>
                      </div>
                    </v-col>
                    <v-col
                      v-for="(item, idx) in requestObj.metroStations"
                      :key="idx"
                    >
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 0.5fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div>
                          <v-text-field
                            v-model="item.name"
                            type="text"
                            variant="outlined"
                            density="compact"
                            persistent-counter
                            placeholder=""
                            bg-color="white"
                            hide-details
                          ></v-text-field>
                        </div>
                        <div>
                          <v-text-field
                            v-model.number="item.distance"
                            min="0"
                            type="number"
                            variant="outlined"
                            density="compact"
                            persistent-counter
                            placeholder=""
                            bg-color="white"
                            hide-details
                          ></v-text-field>
                        </div>
                      </div>
                    </v-col>
                    <!-- <v-col v-for="(item, idx) in requestObj.towers" :key="idx">
                    <div
                      style="
                        display: flex;
                        border-bottom: 1px solid black;
                        font-size: 18px;
                        margin-bottom: 10px;
                      "
                    >
                      Tower No: {{ item.name }} - Details
                    </div>
                    <div
                      style="
                        display: grid;
                        grid-template-columns: 1fr 1fr 1fr;
                        row-gap: 5px;
                        column-gap: 5px;
                      "
                    >
                      <div>
                        <div
                          style="
                            display: grid;
                            grid-template-columns: 0.5fr 1fr;
                            row-gap: 5px;
                            column-gap: 5px;
                          "
                        >
                          <div style="display: flex">Number of Floors</div>
                          <div class="mb-0 mr-4">
                            <v-text-field
                              type="number"
                              v-model.number="item.noOfFloors"
                              label=""
                              variant="outlined"
                              density="compact"
                              persistent-counter
                              placeholder=""
                              bg-color="white"
                              hide-details
                            ></v-text-field>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div
                          style="
                            display: grid;
                            grid-template-columns: 0.5fr 1fr;
                            row-gap: 5px;
                            column-gap: 5px;
                          "
                        >
                          <div>
                            <div style="display: flex">Units Per Floor</div>
                          </div>
                          <div>
                            <div class="mb-0 mr-4">
                              <v-text-field
                                v-model.number="item.unitsPerFloor"
                                type="number"
                                label=""
                                variant="outlined"
                                density="compact"
                                persistent-counter
                                placeholder=""
                                bg-color="white"
                                hide-details
                              ></v-text-field>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div
                          style="
                            display: grid;
                            grid-template-columns: 0.5fr 1fr;
                            row-gap: 5px;
                            column-gap: 5px;
                          "
                        >
                          <div>
                            <div style="display: flex">Elevators</div>
                          </div>
                          <div>
                            <div class="mb-0 mr-4">
                              <v-text-field
                                v-model.number="item.noOfElevators"
                                type="number"
                                label=""
                                variant="outlined"
                                density="compact"
                                persistent-counter
                                placeholder=""
                                bg-color="white"
                                hide-details
                              ></v-text-field>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </v-col> -->

                    <v-col>
                      <v-row
                        class="rowContainerWrapper my-2"
                        style="font-size: 20px; border-bottom: 1px solid black"
                      >
                        House Details
                      </v-row>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          column-gap: 24px;
                          align-items: center;
                        "
                      >
                        <div>
                          <div
                            style="
                              display: grid;
                              grid-template-columns: 1fr 1fr;
                              row-gap: 5px;
                              column-gap: 5px;
                              align-items: center;
                            "
                          >
                            <div style="display: flex">House area sqft</div>
                            <div class="mb-0">
                              <v-text-field
                                v-model.number="requestObj.houseAreaSqft"
                                min="0"
                                type="number"
                                label=""
                                variant="outlined"
                                density="compact"
                                persistent-counter
                                placeholder=""
                                bg-color="white"
                                hide-details
                              ></v-text-field>
                            </div>
                          </div>
                        </div>
                        <div>
                          <div
                            style="
                              display: grid;
                              grid-template-columns: 1fr 1fr;
                              row-gap: 5px;
                              column-gap: 5px;
                              align-items: center;
                            "
                          >
                            <div>
                              <div style="display: flex">Land area perches</div>
                            </div>
                            <div>
                              <div class="mb-0">
                                <v-text-field
                                  v-model.number="requestObj.landAreaPerch"
                                  min="0"
                                  type="number"
                                  label=""
                                  variant="outlined"
                                  density="compact"
                                  persistent-counter
                                  placeholder=""
                                  bg-color="white"
                                  hide-details
                                ></v-text-field>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </v-col>
                    <v-col>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          column-gap: 24px;
                          align-items: center;
                        "
                      >
                        <div
                          style="
                            display: grid;
                            grid-template-columns: 1fr 1fr;
                            row-gap: 5px;
                            column-gap: 5px;
                            align-items: center;
                          "
                        >
                          <div>
                            <div style="display: flex">House Direction</div>
                          </div>
                          <div>
                            <div class="mb-0">
                              <v-select
                                v-model="requestObj.houseDirection"
                                hide-details
                                density="compact"
                                variant="outlined"
                                :items="directionList"
                              >
                              </v-select>
                            </div>
                          </div>
                        </div>
                        <div
                          style="
                            display: grid;
                            grid-template-columns: 1fr 1fr;
                            row-gap: 5px;
                            column-gap: 5px;
                            align-items: center;
                          "
                        >
                          <div>
                            <div style="display: flex">Condition</div>
                          </div>
                          <div>
                            <div class="mb-0">
                              <v-select
                                v-model="requestObj.condition"
                                hide-details
                                density="compact"
                                variant="outlined"
                                :items="conditionList"
                              >
                              </v-select>
                            </div>
                          </div>
                        </div>
                      </div>
                    </v-col>
                    <v-col>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          column-gap: 24px;
                          align-items: center;
                        "
                      >
                        <div
                          style="
                            display: grid;
                            grid-template-columns: 1fr 1fr;
                            row-gap: 5px;
                            column-gap: 5px;
                            align-items: center;
                          "
                        >
                          <div>
                            <div style="display: flex">Access Road</div>
                          </div>
                          <div>
                            <div class="mb-0">
                              <v-select
                                v-model="requestObj.accessRoad"
                                hide-details
                                density="compact"
                                variant="outlined"
                                :items="accessRoadList"
                              >
                              </v-select>
                            </div>
                          </div>
                        </div>
                        <div
                          style="
                            display: grid;
                            grid-template-columns: 1fr 1fr;
                            row-gap: 5px;
                            column-gap: 5px;
                            align-items: center;
                          "
                        >
                          <div>
                            <div style="display: flex">Road Width(ft)</div>
                          </div>
                          <div>
                            <div class="mb-0">
                              <v-text-field
                                type="number"
                                label=""
                                v-model.number="requestObj.roadWidth"
                                min="0"
                                variant="outlined"
                                density="compact"
                                persistent-counter
                                placeholder=""
                                bg-color="white"
                                hide-details
                              ></v-text-field>
                            </div>
                          </div>
                        </div>
                      </div>
                    </v-col>
                    <v-col>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div>
                          <div style="display: flex">Application</div>
                        </div>
                        <div>
                          <div class="mb-0">
                            <v-select
                              v-model="requestObj.application"
                              hide-details
                              density="compact"
                              variant="outlined"
                              :items="applicationList"
                              item-title=""
                              item-value=""
                            >
                            </v-select>
                          </div>
                        </div>
                      </div>
                    </v-col>
                    <v-col>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div>
                          <div style="display: flex">Views</div>
                        </div>
                        <div>
                          <div class="mb-0">
                            <v-combobox
                              density="compact"
                              variant="outlined"
                              hide-details
                              multiple
                              placeholder="Views"
                              v-model="requestObj.views"
                              :items="viewsList"
                              :item-color="primaryColor"
                            ></v-combobox>
                          </div>
                        </div>
                      </div>
                    </v-col>
                    <v-col>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div>
                          <div style="display: flex">No.of Floors</div>
                        </div>
                        <div>
                          <div class="mb-0">
                            <v-text-field
                              v-model="requestObj.noOfFloors"
                              hide-details
                              label="auto generated"
                              density="compact"
                              variant="outlined"
                              readonly
                            >
                            </v-text-field>
                          </div>
                        </div>
                      </div>
                    </v-col>
                    <v-col v-for="(item, idx) in requestObj.floors" :key="idx">
                      <div
                        style="
                          display: flex;
                          border-bottom: 1px solid black;
                          font-size: 18px;
                        "
                      >
                        Floor {{ idx + 1 }} - {{ item.name }}
                        <v-spacer></v-spacer>
                        <v-select
                          v-model="item.ground"
                          placeholder="Select ground"
                          label="Ground"
                          hide-details
                          max-width="160px"
                          density="compact"
                          :items="ground"
                          item-title=""
                          item-value=""
                          variant="outlined"
                          class=""
                        >
                        </v-select>
                      </div>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr 1fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div>
                          <div
                            style="
                              display: grid;
                              row-gap: 5px;
                              column-gap: 5px;
                              align-items: center;
                            "
                          >
                            <div style="display: flex">Number of bed rooms</div>
                            <div class="mb-0">
                              <v-text-field
                                v-model.number="item.noOfBedRooms"
                                type="number"
                                min="0"
                                label=""
                                variant="outlined"
                                density="compact"
                                persistent-counter
                                placeholder=""
                                bg-color="white"
                                hide-details
                              ></v-text-field>
                            </div>
                          </div>
                        </div>
                        <div>
                          <div
                            style="
                              display: grid;
                              row-gap: 5px;
                              column-gap: 5px;
                              align-items: center;
                            "
                          >
                            <div>
                              <div style="display: flex">
                                Attached bath rooms
                              </div>
                            </div>
                            <div>
                              <div class="mb-0">
                                <v-text-field
                                  v-model.number="item.noOfAttachedBathrooms"
                                  type="number"
                                  min="0"
                                  label=""
                                  variant="outlined"
                                  density="compact"
                                  persistent-counter
                                  placeholder=""
                                  bg-color="white"
                                  hide-details
                                ></v-text-field>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div>
                          <div
                            style="
                              display: grid;
                              row-gap: 5px;
                              column-gap: 5px;
                              align-items: center;
                            "
                          >
                            <div>
                              <div style="display: flex">Number of A/C</div>
                            </div>
                            <div>
                              <div class="mb-0">
                                <v-text-field
                                  v-model.number="item.noOfACs"
                                  type="number"
                                  min="0"
                                  label=""
                                  variant="outlined"
                                  density="compact"
                                  persistent-counter
                                  placeholder=""
                                  bg-color="white"
                                  hide-details
                                ></v-text-field>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </v-col>
                    <v-col class="py-0">
                      <v-btn
                        style="display: flex"
                        class="main-txt-color-class"
                        @click="addNewItem('Floors')"
                        >+ Add Floor</v-btn
                      >
                    </v-col>
                    <v-col>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div
                          style="
                            display: grid;
                            grid-template-columns: 1fr 1fr;
                            row-gap: 5px;
                            column-gap: 5px;
                            align-items: center;
                          "
                        >
                          <div>
                            <div style="display: flex">Other bath rooms</div>
                          </div>
                          <div>
                            <div class="mb-0">
                              <v-text-field
                                v-model.number="requestObj.noOfOtherBathrooms"
                                type="number"
                                min="0"
                                hide-details
                                density="compact"
                                variant="outlined"
                              >
                              </v-text-field>
                            </div>
                          </div>
                        </div>
                      </div>
                    </v-col>
                    <v-col>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          column-gap: 24px;
                          align-items: center;
                        "
                      >
                        <div>
                          <div
                            style="
                              display: grid;
                              grid-template-columns: 0.5fr 1fr;
                              row-gap: 5px;
                              column-gap: 5px;
                              align-items: center;
                            "
                          >
                            <div style="display: flex">Parking covered</div>
                            <div class="mb-0">
                              <v-text-field
                                v-model.number="requestObj.noOfCoveredParkings"
                                type="number"
                                min="0"
                                label=""
                                variant="outlined"
                                density="compact"
                                persistent-counter
                                placeholder=""
                                bg-color="white"
                                hide-details
                              ></v-text-field>
                            </div>
                          </div>
                        </div>
                        <div>
                          <div
                            style="
                              display: grid;
                              grid-template-columns: 0.5fr 1fr;
                              row-gap: 5px;
                              column-gap: 5px;
                              align-items: center;
                            "
                          >
                            <div>
                              <div style="display: flex">Parking uncovered</div>
                            </div>
                            <div>
                              <div class="mb-0">
                                <v-text-field
                                  v-model.number="
                                    requestObj.noOfUnCoveredParkings
                                  "
                                  type="number"
                                  min="0"
                                  label=""
                                  variant="outlined"
                                  density="compact"
                                  persistent-counter
                                  placeholder=""
                                  bg-color="white"
                                  hide-details
                                ></v-text-field>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </v-col>
                    <v-col>
                      <v-row
                        class="rowContainerWrapper"
                        style="display: flex; align-items: center"
                      >
                        <v-col class="pa-0 pr-3"> Furnished </v-col>
                        <v-col class="pa-0 pl-3">
                          <v-radio-group
                            v-model="requestObj.furniture"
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
                              ></v-radio>
                              <v-radio
                                label="Furnished"
                                value="Furnished"
                              ></v-radio>
                              <v-radio
                                label="Semi Furnished"
                                value="Semi Furnished"
                              ></v-radio>
                            </div>
                          </v-radio-group>
                        </v-col>
                      </v-row>
                    </v-col>
                    <v-col>
                      <v-row
                        class="rowContainerWrapper"
                        style="display: flex; align-items: center"
                      >
                        <v-col class="pa-0 pr-3"> Hot Water </v-col>
                        <v-spacer></v-spacer>
                        <v-col class="pa-0 pl-3">
                          <v-row
                            class="rowContainerWrapper"
                            style="justify-content: space-between"
                          >
                            <v-checkbox
                              class=""
                              hide-details
                              value="Geyser"
                              v-model="requestObj.hotWater"
                              density="compact"
                              label="Geyser"
                              :color="primaryColor"
                            >
                            </v-checkbox>
                            <v-checkbox
                              class=""
                              hide-details
                              value="Solar"
                              v-model="requestObj.hotWater"
                              density="compact"
                              label="Solar"
                              :color="primaryColor"
                            >
                            </v-checkbox>
                          </v-row>
                        </v-col>
                      </v-row>
                    </v-col>
                    <v-col>
                      <v-row
                        class="rowContainerWrapper"
                        style="display: flex; align-items: center"
                      >
                        <v-col class="pa-0 pr-3"> Electricity </v-col>
                        <v-spacer></v-spacer>
                        <v-col class="pa-0 pl-3">
                          <v-radio-group
                            v-model="requestObj.electricity"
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
                                label="3- Phase"
                                value="3- Phase"
                              ></v-radio>
                              <v-radio
                                label="Single Phase"
                                value="Single Phase"
                              ></v-radio>
                            </div>
                          </v-radio-group>
                        </v-col>
                      </v-row>
                    </v-col>
                    <v-col>
                      <div
                        style="
                          display: flex;
                          border-bottom: 1px solid black;
                          font-size: 18px;
                        "
                      >
                        Indoor Features
                        <v-spacer></v-spacer>
                        <div
                          @click="addNewItem('Indoor Features')"
                          style="display: flex"
                        >
                          <v-icon
                            :color="primaryColor"
                            class="mr-2"
                            style="cursor: pointer"
                            >mdi-plus</v-icon
                          >
                          <div
                            style="cursor: pointer"
                            class="main-txt-color-class"
                          >
                            Add New
                          </div>
                        </div>
                      </div>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr 1fr 1fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div
                          v-for="(item, idx) in requestObj.indoorFeatures"
                          :key="idx"
                          class="d-flex align-center"
                        >
                          <v-checkbox
                            v-model="item.selected"
                            hide-details
                            :color="primaryColor"
                            density="compact"
                          ></v-checkbox>
                          <div>{{ item.name }}</div>
                        </div>
                      </div>
                    </v-col>
                    <v-col>
                      <div
                        style="
                          display: flex;
                          border-bottom: 1px solid black;
                          font-size: 18px;
                        "
                      >
                        Other Amenities
                        <v-spacer></v-spacer>
                        <div
                          @click="addNewItem('Other Amenities')"
                          style="display: flex"
                        >
                          <v-icon
                            :color="primaryColor"
                            class="mr-2"
                            style="cursor: pointer"
                            >mdi-plus</v-icon
                          >
                          <div
                            style="cursor: pointer"
                            class="main-txt-color-class"
                          >
                            Add New
                          </div>
                        </div>
                      </div>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr 1fr 1fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div
                          v-for="(item, idx) in requestObj.otherAmenities"
                          :key="idx"
                          class="d-flex align-center"
                        >
                          <v-checkbox
                            v-model="item.selected"
                            hide-details
                            :color="primaryColor"
                            density="compact"
                          ></v-checkbox>
                          <div>{{ item.name }}</div>
                        </div>
                      </div>
                    </v-col>
                    <v-col>
                      <div
                        style="
                          display: flex;
                          border-bottom: 1px solid black;
                          font-size: 18px;
                        "
                      >
                        Sporting and Recreational
                        <v-spacer></v-spacer>
                        <div
                          @click="addNewItem('Sporting And Recreational')"
                          style="display: flex"
                        >
                          <v-icon
                            :color="primaryColor"
                            class="mr-2"
                            style="cursor: pointer"
                            >mdi-plus</v-icon
                          >
                          <div
                            style="cursor: pointer"
                            class="main-txt-color-class"
                          >
                            Add New
                          </div>
                        </div>
                      </div>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr 1fr 1fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          align-items: center;
                        "
                      >
                        <div
                          v-for="(
                            item, idx
                          ) in requestObj.sportingAndRecreational"
                          :key="idx"
                          class="d-flex align-center"
                        >
                          <v-checkbox
                            v-model="item.selected"
                            hide-details
                            :color="primaryColor"
                            density="compact"
                          ></v-checkbox>
                          <div>{{ item.name }}</div>
                        </div>
                      </div>
                    </v-col>
                  </v-col>
                </v-row>
                <v-col>
                  <v-row
                    class="rowContainerWrapper my-2"
                    style="font-size: 20px; border-bottom: 1px solid black"
                  >
                    Inspection Information
                  </v-row>
                  <div style="display: flex; flex-direction: column; gap: 10px">
                    <div>
                      <div class="pb-2">Inspection Person name</div>
                      <v-text-field
                        v-model="requestObj.inspectionPersonName"
                        density="compact"
                        variant="outlined"
                        hide-details
                      ></v-text-field>
                    </div>
                    <div>
                      <div class="pb-2">Inspection Person contact</div>
                      <v-text-field
                        v-model="requestObj.inspectionPersonContact"
                        density="compact"
                        variant="outlined"
                        hide-details
                      ></v-text-field>
                    </div>
                    <div>
                      <div class="pb-2">Inspection instruction</div>
                      <v-text-field
                        v-model="requestObj.inspectionInstruction"
                        variant="outlined"
                        density="compact"
                        hide-details
                      ></v-text-field>
                    </div>
                  </div>
                </v-col>
              </v-col>
            </div>
          </div>
        </v-form>
      </v-col>
    </v-row>
    <SetAcceptableLocation
      :title="'Set Acceptable Location'"
      :locationSelectTopic="'Select Location'"
      :isRadiusInputAvailable="false"
      :showLoactionsDialog="showLoactionsDialog"
      :locationPinsLimit="1"
      :selectedLocationObj="selectedLocationObj"
      @close-dialog-set-location="closeAddLocationsDialog"
      @set-locations-emitted="setLocationsTriggered"
    />
    <AddItemDialog
      :addItemObj="addItemObj"
      :viewDialog="viewDialog"
      @cancel-clicked="closeAddItem"
      @confirm-clicked="pushAddItem"
    />
    <v-navigation-drawer
      class="customNavigationDrawer"
      v-model="drawer"
      temporary
      location="right"
      width="500"
      style="display: flex; flex-direction: column"
      elevation="2"
    >
      <v-row
        class="rowContainerWrapper pa-2"
        style="
          display: flex;
          gap: 10px;
          flex: 0;
          align-items: center;
          font-weight: bold;
          border-bottom: 1px solid black;
        "
      >
        <v-icon @click="closeNaviationDrawer"> mdi-close </v-icon>
        <div style="font-size: 18px">Change Franchisee</div>
      </v-row>
      <v-row class="rowContainerWrapper" style="flex: 0">
        <v-col style="display: flex; flex-direction: column; gap: 10px">
          <div style="font-weight: bold">Franchisee (auto allocated):</div>
          <div v-if="changeAgentType == 'RENT' && rentAgent.fullName">
            <div style="display: flex; align-items: center; gap: 10px">
              <v-avatar
                :image="require('@/assets/placeholder.png')"
                size="40"
                color="black"
              ></v-avatar>
              {{ rentAgent.fullName }}
            </div>
          </div>
          <div v-else-if="changeAgentType == 'SELL' && sellAgent.fullName">
            <div style="display: flex; align-items: center; gap: 10px">
              <v-avatar
                :image="require('@/assets/placeholder.png')"
                size="40"
                color="black"
              ></v-avatar>
              {{ sellAgent.fullName }}
            </div>
          </div>
          <div v-else>No Franchisee Selected</div>
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper pa-2"
        style="
          display: flex;
          gap: 10px;
          flex: 0;
          align-items: center;
          font-weight: bold;
        "
      >
        <div>Change Franchisee</div>
      </v-row>
      <v-col
        style="
          display: flex;
          flex-direction: column;
          flex: 1 0 auto;
          background-color: #f9fafc;
          border-radius: 10px;
        "
      >
        <v-row class="rowContainerWrapper" style="flex: 1">
          <v-col style="display: flex; flex-direction: column; gap: 10px">
            <div style="display: flex; justify-content: space-between">
              <div style="font-weight: bold">BDE Officers:</div>
              <div style="text-decoration: underline; cursor: pointer">
                see more
              </div>
            </div>
            <v-col class="pa-0" style="overflow-y: auto">
              <div
                v-if="
                  changeAgentType == 'SELL' &&
                  getFilteredAgentList(sellAgentsList, sellAgent, true).length >
                    0
                "
              >
                <div
                  style="
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 5px;
                    cursor: pointer;
                  "
                  v-for="(item, idx) in getFilteredAgentList(
                    sellAgentsList,
                    sellAgent,
                    true
                  )"
                  :key="idx"
                  :class="
                    item.agentId == tempSelectedAgent.agentId
                      ? 'selectedAgentRow'
                      : ''
                  "
                  @click="tempSelectAgent(item)"
                >
                  <v-avatar
                    :image="require('@/assets/placeholder.png')"
                    size="40"
                    color="black"
                  ></v-avatar>
                  {{ item.fullName }}
                </div>
              </div>
              <div
                v-else-if="
                  changeAgentType == 'RENT' &&
                  getFilteredAgentList(rentAgentsList, rentAgent, true).length >
                    0
                "
              >
                <div
                  style="
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 5px;
                    cursor: pointer;
                  "
                  v-for="(item, idx) in getFilteredAgentList(
                    rentAgentsList,
                    rentAgent,
                    true
                  )"
                  :key="idx"
                  :class="
                    item.agentId == tempSelectedAgent.agentId
                      ? 'selectedAgentRow'
                      : ''
                  "
                  @click="tempSelectAgent(item)"
                >
                  <v-avatar
                    :image="require('@/assets/placeholder.png')"
                    size="40"
                    color="black"
                  ></v-avatar>
                  {{ item.fullName }}
                </div>
              </div>
              <div v-else>No Franchisees</div>
            </v-col>
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper" style="flex: 1">
          <v-col style="display: flex; flex-direction: column; gap: 10px">
            <div style="display: flex; justify-content: space-between">
              <div style="font-weight: bold">Franchisee Officers:</div>
              <div style="text-decoration: underline; cursor: pointer">
                see more
              </div>
            </div>
            <v-col class="pa-0" style="overflow-y: auto">
              <div
                v-if="
                  changeAgentType == 'SELL' &&
                  getFilteredAgentList(sellAgentsList, sellAgent, false)
                    .length > 0
                "
              >
                <div
                  style="
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 5px;
                    cursor: pointer;
                  "
                  v-for="(item, idx) in getFilteredAgentList(
                    sellAgentsList,
                    sellAgent,
                    false
                  )"
                  :key="idx"
                  :class="
                    item.agentId == tempSelectedAgent.agentId
                      ? 'selectedAgentRow'
                      : ''
                  "
                  @click="tempSelectAgent(item)"
                >
                  <v-avatar
                    :image="require('@/assets/placeholder.png')"
                    size="40"
                    color="black"
                  ></v-avatar>
                  {{ item.fullName }}
                </div>
              </div>
              <div
                v-else-if="
                  changeAgentType == 'RENT' &&
                  getFilteredAgentList(rentAgentsList, rentAgent, false)
                    .length > 0
                "
              >
                <div
                  style="
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 5px;
                    cursor: pointer;
                  "
                  v-for="(item, idx) in getFilteredAgentList(
                    rentAgentsList,
                    rentAgent,
                    false
                  )"
                  :key="idx"
                  :class="
                    item.agentId == tempSelectedAgent.agentId
                      ? 'selectedAgentRow'
                      : ''
                  "
                  @click="tempSelectAgent(item)"
                >
                  <v-avatar
                    :image="require('@/assets/placeholder.png')"
                    size="40"
                    color="black"
                  ></v-avatar>
                  {{ item.fullName }}
                </div>
              </div>
              <div v-else>No Franchisees</div>
            </v-col>
          </v-col>
        </v-row>
      </v-col>

      <v-row
        class="rowContainerWrapper pa-3"
        style="
          display: flex;
          align-items: center;
          justify-content: center;
          flex: 0;
        "
      >
        <v-btn @click="changeAgent(changeAgentType)"> Save Changes </v-btn>
      </v-row>
    </v-navigation-drawer>
    <v-dialog v-model="showDialog" max-width="368px">
      <v-card class="pa-2" style="border-radius: 5px">
        <v-col
          class="colContainerWrapper d-flex align-center justify-center pt-2"
          style="flex: 0"
        >
          <div
            class="mb-5"
            style="font-size: 18px; display: flex; font-weight: bold"
          >
            House Registered!
          </div>
          <div class="mb-5" style="font-size: 14px; display: flex">
            Would you like to add Images now?
          </div>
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
              @click="confirmDialog"
            >
              Confirm
            </v-btn>
          </v-row>
        </v-col>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import SetAcceptableLocation from "@/components/SetAcceptableLocation.vue";
import AddItemDialog from "@/components/AddItemDialogComponent.vue";
import {
  PropertyTypeEnums,
  FilteringOperators,
  SellerStatusEnums,
  UserRoleEnums,
} from "@/commons/enums";
import { mapActions } from "vuex";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";
import SubCategoriesJson from "@/components/defaultJsons/subCategoriesJson.json";

export default {
  data() {
    return {
      showDialog: false,
      UserRoleEnums,
      primaryColor: ColorVariables.mainTxtColor,
      requestObj: {
        categories: [],
        sellerId: null,
        rentAgentId: "",
        sellAgentId: "",
        ownership: "Absolute Owner",
        owners: "",
        note: "",
        rentOrSell: "",
        exclusive: false,
        name: "",
        locationLatitude: null,
        locationLongitude: null,
        locationCity: "",
        province: "",
        district: "",
        dsDivision: "",
        isLocationCanShare: false,
        address: "",
        description: "",
        localAuthorityArea: "",
        landmarks: [
          // {
          //   name: "Koppara Junction",
          //   distance: 23.5,
          // },
        ],
        towns: [
          // {
          //   name: "Negombo",
          //   distance: 20.4,
          // },
        ],
        busStops: [
          // {
          //   name: "Bus Stop 1",
          //   distance: 232.5,
          // },
        ],
        railwayStations: [
          // {
          //   name: "Negombo",
          //   distance: 12.2,
          // },
        ],
        metroStations: [
          // {
          //   name: "Negombo",
          //   distance: 232.7,
          // },
        ],
        houseAreaSqft: 0,
        landAreaPerch: 0,
        houseDirection: "",
        condition: "",
        accessRoad: "",
        roadWidth: 0,
        application: "",
        views: [],
        noOfFloors: 0,
        floors: [
          // {
          //   name: "Ground",
          //   ground: "Cut Cement",
          //   noOfBedRooms: 2,
          //   noOfAttachedBathrooms: 2,
          //   noOfACs: 1,
          // },
        ],
        noOfOtherBathrooms: 0,
        noOfCoveredParkings: 0,
        noOfUnCoveredParkings: 0,
        furniture: "Unfurnished",
        hotWater: "",
        electricity: "3- Phase",
        indoorFeatures: [
          {
            name: "Maid's Room",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Maid's Toilet",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Driver's Room",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Driver's Toilet",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Store Room",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Laundry Room",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Office Room",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "TV Launge",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Inner Court Yard",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Build in Wardrobes",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Intercom",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Black Kitchen",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Pay TV",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Internet",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Cable TV",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Burglar Alarm System",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Pantry",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Microwave",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Dish Washer",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Hob",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Oven",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Refrigerator",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Dryer",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Jacuzzi",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Bathtub",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Shower Cubicles",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Grid Tied Solar Electricity",
            selected: true,
            checkBoxVisible: true,
          },
        ],
        otherAmenities: [
          {
            name: "Backup Generator",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Basement",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Central Air Conditioning",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Designated parking",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Fire Alarm",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Fire Extinguisher",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Gate & Parapet Wall",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Gated Access",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Handicapped Access",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Hill View",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "H Owners Association",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Laundry Facilities",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Main Line Water",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Mountain View",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Ocean View",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Over Head Tank",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Parapet Wall",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Pets Allowed",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Pipe Bourne Water",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "River View",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Roller Door",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Roof Top",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Roof Top Entertainment",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Scenic Place",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "CCTV",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Well Water",
            selected: true,
            checkBoxVisible: true,
          },
        ],
        sportingAndRecreational: [
          {
            name: "Badminton Court",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Basket Ball",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Club House",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Garden",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Gym",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Jogging Track",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Kids Play Area",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Play Ground",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Pool Table",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Putting Green/Golf",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Salon",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Sauna",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "SPA",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Squash",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Swimming Pool",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Table Tennis",
            selected: true,
            checkBoxVisible: true,
          },
          {
            name: "Tennis Court",
            selected: true,
            checkBoxVisible: true,
          },
        ],
        attachedPhotos: [],
        inspectionPersonName: "",
        inspectionPersonContact: "",
        inspectionInstruction: "",
      },
      projectsList: [],
      sellerList: [],
      rent: false,
      sell: false,
      sellAgent: {},
      rentAgent: {},
      drawer: false,
      showLoactionsDialog: false,
      selectedLocationObj: {},
      rentAgentsList: [],
      sellAgentsList: [],
      changeAgentType: "RENT",
      tempSelectedAgent: {},
      categoryList: [],
      directionList: [
        "North",
        "West",
        "East",
        "South",
        "North East",
        "North West",
        "South East",
        "South West",
      ],
      conditionList: ["Brand new", "Refurbished", "Used"],
      viewsList: [
        "Sea View",
        "Mountain View",
        "River View",
        "Paddy Field View",
      ],
      ground: ["Cut Cement", "Terrazzo"],
      applicationList: [
        "Residential",
        "Commercial",
        "Semi commercial",
        "Main road facing",
      ],
      accessRoadList: ["Carpetted", "Tar", "Concrete", "Gravel", "Brick"],
      indoorFeatures: [
        { name: "Maid's Room" },
        { name: "Maid's Toilet" },
        { name: "Driver's Room" },
        { name: "Driver's Toilet" },
        { name: "Store Room" },
        { name: "Laundry Room" },
      ],
      // localAuthorityAreas: ["Gampaha", "Colombo"],
      viewDialog: false,
      addItemObj: {},
      requiredRule: [(v) => !!v || "*Required"],
      data: {},
      locationPinValue: "",
    };
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
    computedLocation() {
      if (
        this.requestObj.province &&
        this.requestObj.district &&
        this.requestObj.locationCity &&
        this.requestObj.dsDivision
      ) {
        return (
          this.requestObj.province +
          ", " +
          this.requestObj.district +
          " District, " +
          this.requestObj.locationCity +
          " City, " +
          this.requestObj.dsDivision +
          " District Secretory Division"
        );
      } else return "";
    },
  },
  watch: {
    computedLocation(newVal) {
      this.locationPinValue = newVal; // Update the value reactively
    },
  },
  components: {
    SetAcceptableLocation,
    AddItemDialog,
  },
  props: {
    type: String,
    id: String,
  },
  mounted() {
    EventBus.on(
      "property-create-update-action-btn-clicked",
      this.actionButtonClicked
    );
  },
  beforeUnmount() {
    EventBus.off(
      "property-create-update-action-btn-clicked",
      this.actionButtonClicked
    );
  },
  created() {
    this.setType();
    this.getSellersCount();
    this.getAgentsCount();
    if (this.id != "x") {
      this.getHouseDetails(this.id);
    } else {
      if (this.$route.query.id) {
        this.requestObj.sellerId = this.$route.query.id;
      }
      if (
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        if (this.getUserDetails.transactionType == "RENT") {
          this.rent = true;
          this.setRentAndSell("Rent", true);
        } else {
          this.sell = true;
          this.setRentAndSell("Sell", true);
        }
      } else {
        this.rent = false;
        this.sell = false;
      }
    }
    this.categoryList = JSON.parse(JSON.stringify(SubCategoriesJson))[
      PropertyTypeEnums.HOUSE
    ];
  },
  methods: {
    ...mapActions(["setProcessing"]),
    // addOrRemoveParking(val) {
    //   if (val > this.requestObj.parkings.length) {
    //     var num = val - this.requestObj.parkings.length;
    //     for (let index = 0; index < num; index++) {
    //       this.requestObj.parkings.push({
    //         covered: "",
    //         identification: "",
    //       });
    //     }
    //   } else {
    //     this.requestObj.parkings.length = val;
    //   }
    // },
    showConfirmationDialog(data) {
      this.data = data;
      this.showDialog = true;
    },
    confirmDialog() {
      this.setProcessing(true);
      setTimeout(() => {
        this.showDialog = false;
        var obj = this.data;
        var defaultImageUploaderOpen = true;
        EventBus.emit("open-drawer-new-image-upload", {
          data: JSON.parse(JSON.stringify(obj)),
          defaultImageUploaderOpen: defaultImageUploaderOpen,
        });
        this.setProcessing(false);
        this.data = {};
      }, 500);
      this.goToBackPage();
    },
    closeDialog() {
      this.showDialog = false;
      this.data = {};
      this.goToBackPage();
    },
    setType() {
      this.requestObj.type = PropertyTypeEnums.HOUSE;
    },
    actionButtonClicked(type) {
      if (type == PropertyTypeEnums.HOUSE) {
        if (this.id != "x") {
          this.update();
        } else {
          this.save();
        }
      }
    },
    save() {
      if (
        this.$refs.formHouseProperty.validate() &&
        this.requestObj.sellerId &&
        this.requestObj.locationCity
      ) {
        this.setProcessing(true);
        const options = {
          data: this.requestObj,
        };

        Service.createHouse(
          options,
          (res) => {
            console.log(res.data);
            this.Alert.success("House created!", true);
            this.showConfirmationDialog(res.data);
            this.setProcessing(false);
          },
          (err) => {
            console.log(err);
            this.setProcessing(false);
          }
        );
      }
    },
    getHouseDetails(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getHouse(
        options,
        (res) => {
          console.log(res.data);
          this.requestObj = res.data;
          this.setRentAndSell("Get", this.requestObj.rentOrSell);
          if (
            this.requestObj.rentOrSell &&
            this.requestObj.dsDivision &&
            this.requestObj.district &&
            this.requestObj.province &&
            (this.requestObj.sellInformation.price > 0 ||
              this.requestObj.rentInformation.rentFee > 0) &&
            !this.requestObj.rentAgentId &&
            !this.requestObj.sellAgentId
          ) {
            this.getNearestAgentFunction(this.requestObj);
          } else {
            if (this.requestObj.rentOrSell == "SELL") {
              // this.sellAgent = this.sellAgentsList.find(
              //   (item) => item.agentId == this.requestObj.sellAgentId
              // );

              this.getAgent(this.requestObj.sellAgentId, "SELL");
            } else if (this.requestObj.rentOrSell == "RENT") {
              // this.rentAgent = this.rentAgentsList.find(
              //   (item) => item.agentId == this.requestObj.rentAgentId
              // );
              this.getAgent(this.requestObj.rentAgentId, "RENT");
            } else if (this.requestObj.rentOrSell == "BOTH") {
              // this.rentAgent = this.rentAgentsList.find(
              //   (item) => item.agentId == this.requestObj.rentAgentId
              // );
              // this.sellAgent = this.sellAgentsList.find(
              //   (item) => item.agentId == this.requestObj.sellAgentId
              // );
              this.getAgent(this.requestObj.sellAgentId, "SELL");
              this.getAgent(this.requestObj.rentAgentId, "RENT");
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
    update() {
       if((this.requestObj.rentOrSell=="SELL" && !this.requestObj.sellInformation )|| (this.requestObj.rentOrSell=="RENT" && !this.requestObj.rentInformation)){
        this.Alert.error("Something went wrong !", true);
        console.log("Sell or Rent information is missing", this.requestObj)
        return;

        

      }
      if (
        this.$refs.formHouseProperty.validate() &&
        this.requestObj.sellerId &&
        this.requestObj.locationCity
      ) {
        this.setProcessing(true);
        const options = {
          data: this.requestObj,
        };

        Service.updateHouse(
          options,
          (res) => {
            console.log(res.data);
            this.Alert.success("House updated!", true);
            this.goToBackPage();
            this.setProcessing(false);
          },
          (err) => {
            console.log(err);
            this.setProcessing(false);
          }
        );
      }
    },
    goToBackPage() {
      if (this.$route.params.id == "x") {
        if (this.$route.query.last == "s_d") {
          this.$router.push("/sellers/" + this.$route.query.id);
        } else {
          this.$router.push({
            path: "/properties",
            query: { type: this.$route.query.type },
          });
        }
      } else {
        // this.$router.push(
        //   "/properties/" + this.$route.params.id + "/" + this.$route.query.type
        // );
        switch (this.$route.query.last) {
          case "p_d":
            this.$router.push({
              path:
                "/properties/" +
                this.$route.params.id +
                "/" +
                this.$route.query.type,
              query: { last: this.$route.query.last },
            });
            break;
          case "s_d":
          case "sf_d":
          case "a_d":
          case "b_d":
            this.$router.push({
              path:
                "/properties/" +
                this.$route.params.id +
                "/" +
                this.$route.query.type,
              query: { id: this.$route.query.id, last: this.$route.query.last },
            });
            break;

          default:
            break;
        }
      }
    },
    isfilterByOwn(permission) {
      if (CommonFunctions.checkUserPermissions(this.getUser, permission))
        return true;
      else return false;
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    getSellersCount() {
      const options = {
        data: {
          filterData: [
            {
              property: "status",
              value: SellerStatusEnums.ACTIVE,
              operator: FilteringOperators.STRING_EQUAL,
              group: "status",
            },
            {
              property: "status",
              value: SellerStatusEnums.REGISTERED,
              operator: FilteringOperators.STRING_EQUAL,
              group: "status",
              groupingOperator: "OR",
            },
            {
              property: "status",
              value: SellerStatusEnums.ACTIVE_SELLER,
              operator: FilteringOperators.STRING_EQUAL,
              groupingOperator: "OR",
              group: "status",
            },
            // {
            //   property: "own",
            //   value: this.isfilterByOwn([
            //     UserRoleEnums.BDE,
            //     UserRoleEnums.FRANCHISEE,
            //   ]),
            //   operator: FilteringOperators.CUSTOM,
            //   groupingOperator: "AND",
            // },
          ],
        },
      };

      Service.getSellersCount(
        options,
        (response) => {
          this.getSellersList(response.data.count);
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },

    getSellersList(totalCount) {
      const options = {
        data: {
          skip: 0,
          limit: totalCount,
          descending: false,
          filterData: [
            {
              property: "status",
              value: SellerStatusEnums.ACTIVE,
              operator: FilteringOperators.STRING_EQUAL,
              group: "status",
            },
            {
              property: "status",
              value: SellerStatusEnums.REGISTERED,
              operator: FilteringOperators.STRING_EQUAL,
              group: "status",
              groupingOperator: "OR",
            },
            {
              property: "status",
              value: SellerStatusEnums.ACTIVE_SELLER,
              operator: FilteringOperators.STRING_EQUAL,
              groupingOperator: "OR",
              group: "status",
            },
            // {
            //   property: "own",
            //   value: this.isfilterByOwn([
            //     UserRoleEnums.BDE,
            //     UserRoleEnums.FRANCHISEE,
            //   ]),
            //   operator: FilteringOperators.CUSTOM,
            //   groupingOperator: "AND",
            // },
          ],
          orderFields: ["createdAt desc"],
        },
      };

      Service.getSellersList(
        options,
        (response) => {
          this.sellerList = response.data;
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          console.log("error", error);
        }
      );
    },

    getNearestAgentFunction(obj) {
      if (obj.rentOrSell == "RENT") {
        this.getClosestAgent(
          PropertyTypeEnums.HOUSE,
          obj.rentOrSell,
          this.requestObj.dsDivision,
          this.requestObj.district,
          this.requestObj.province,
          this.requestObj.rentInformation.rentFee
        );
      } else if (obj.rentOrSell == "SELL") {
        this.getClosestAgent(
          PropertyTypeEnums.HOUSE,
          obj.rentOrSell,
          this.requestObj.dsDivision,
          this.requestObj.district,
          this.requestObj.province,
          this.requestObj.sellInformation.price
        );
      } else if (obj.rentOrSell == "BOTH") {
        this.getClosestAgent(
          PropertyTypeEnums.HOUSE,
          "RENT",
          this.requestObj.dsDivision,
          this.requestObj.district,
          this.requestObj.province,
          this.requestObj.rentInformation.rentFee
        );
        this.getClosestAgent(
          PropertyTypeEnums.HOUSE,
          "SELL",
          this.requestObj.dsDivision,
          this.requestObj.district,
          this.requestObj.province,
          this.requestObj.sellInformation.price
        );
      }
    },
    getAgent(id, val) {
      const options = {
        id: id,
        data: {},
      };
      Service.getAgent(
        options,
        (res) => {
          if (val == "SELL") {
            this.sellAgent = res.data;
          } else if (val == "RENT") {
            this.rentAgent = res.data;
          }
        },
        (err) => {
          console.log(err);
        }
      );
    },
    getAgentsCount() {
      const options = {
        data: {
          filterData: [
            {
              property: "propertyClass",
              value: PropertyTypeEnums.HOUSE,
              operator: FilteringOperators.STRING_EQUAL,
            },
          ],
        },
      };

      Service.getAgentsCount(
        options,
        (response) => {
          console.log("response", response);
          this.totalCount = response.data.count;
          if (response.data.count > 0) {
            this.getAgentList(response.data.count);
          } else {
            this.sellAgentsList = [];
            this.rentAgentsList = [];
          }
        },
        (error) => {
          console.log("error", error);
        }
      );
    },
    async getAgentList(count) {
      const options = {
        data: {
          skip: 0,
          limit: count,
          filterData: [
            {
              property: "propertyClass",
              value: PropertyTypeEnums.HOUSE,
              operator: FilteringOperators.STRING_EQUAL,
            },
          ],
          orderFields: ["createdAt desc"],
        },
      };
      Service.getAgentsList(
        options,
        (res) => {
          for (let index = 0; index < res.data.length; index++) {
            const element = res.data[index];
            if (element.transactionType == "RENT") {
              this.rentAgentsList.push(element);
            } else if (element.transactionType == "SELL") {
              this.sellAgentsList.push(element);
            }
          }
        },
        (err) => {
          console.log(err);
        }
      );
    },
    getClosestAgent(pClass, tType, lng, lat) {
      const options = {
        data: {
          propertyClass: pClass,
          transactionType: tType,
          longitude: lng,
          latitude: lat,
          filterData: [],
        },
      };

      Service.getClosestAgent(
        options,
        (response) => {
          if (tType == "RENT") {
            if (response.data.agentId) {
              this.rentAgent = response.data;
              this.requestObj.rentAgentId = response.data.agentId;
            } else {
              this.rentAgent = {};
              this.requestObj.rentAgentId = "";
            }
          }
          if (tType == "SELL") {
            if (response.data.agentId) {
              this.sellAgent = response.data;
              this.requestObj.sellAgentId = response.data.agentId;
            } else {
              this.sellAgent = {};
              this.requestObj.sellAgentId = "";
            }
          }
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },

    defaultRentInformation() {
      this.requestObj.rentInformation = {
        paymentStatus: "Balance to be paid",
        onlyForeigners: false,
        minimumTermMonths: 0,
        rentInAdvanceMonth: 0,
        securityDeposit: 0,
        rentFee: 0,
        includeManagementFee: false,
        managementFee: 0,
        negotiable: false,
        includingSinkingFund: false,
        sinkingFund: 0,
      };
    },
    defaultSellInformation() {
      this.requestObj.sellInformation = {
        paymentStatus: "Balance to be paid",
        deedStatus: "",
        price: 0,
        includeManagementFee: false,
        managementFee: 0,
        negotiable: false,
        includingSinkingFund: false,
        sinkingFund: 0,
      };
    },

    setRentAndSell(label, val) {
      switch (label) {
        case "Get":
          this.rentAgent = {};
          this.sellAgent = {};
          if (val == "RENT") {
            this.rent = true;
          } else if (val == "SELL") {
            this.sell = true;
          } else if (val == "BOTH") {
            this.rent = true;
            this.sell = true;
          }
          break;

        case "Rent":
          if (val == true) {
            this.rentAgent = {};
            this.defaultRentInformation();
            if (this.sell == true) {
              this.requestObj.rentOrSell = "BOTH";
            } else {
              this.requestObj.rentOrSell = "RENT";
            }
            if (
              this.requestObj.rentOrSell &&
              this.requestObj.dsDivision &&
              this.requestObj.district &&
              this.requestObj.province &&
              (this.requestObj.sellInformation.price > 0 ||
                this.requestObj.rentInformation.rentFee > 0)
            ) {
              this.getNearestAgentFunction(this.requestObj);
            }
          } else {
            if (this.requestObj.rentInformation) {
              delete this.requestObj.rentInformation;
            }
            if (this.sell == true) {
              this.requestObj.rentOrSell = "SELL";
              if (
                this.requestObj.rentOrSell &&
                this.requestObj.dsDivision &&
                this.requestObj.district &&
                this.requestObj.province &&
                (this.requestObj.sellInformation.price > 0 ||
                  this.requestObj.rentInformation.rentFee > 0)
              ) {
                this.getNearestAgentFunction(this.requestObj);
              }
            } else {
              this.requestObj.rentOrSell = "";
            }
          }
          break;

        case "Sell":
          this.sellAgent = {};
          this.defaultSellInformation();
          if (val == true) {
            if (this.rent == true) {
              this.requestObj.rentOrSell = "BOTH";
            } else {
              this.requestObj.rentOrSell = "SELL";
            }
            if (
              this.requestObj.rentOrSell &&
              this.requestObj.dsDivision &&
              this.requestObj.district &&
              this.requestObj.province &&
              (this.requestObj.sellInformation.price > 0 ||
                this.requestObj.rentInformation.rentFee > 0)
            ) {
              this.getNearestAgentFunction(this.requestObj);
            }
          } else {
            if (this.requestObj.sellInformation) {
              delete this.requestObj.sellInformation;
            }
            if (this.rent == true) {
              this.requestObj.rentOrSell = "RENT";
              if (
                this.requestObj.rentOrSell &&
                this.requestObj.dsDivision &&
                this.requestObj.district &&
                this.requestObj.province &&
                (this.requestObj.sellInformation.price > 0 ||
                  this.requestObj.rentInformation.rentFee > 0)
              ) {
                this.getNearestAgentFunction(this.requestObj);
              }
            } else {
              this.requestObj.rentOrSell = "";
            }
          }
          break;

        default:
          break;
      }
    },
    getFilteredAgentList(list, agent, staff) {
      console.log("FIlter", list, agent, staff);
      var filteredList = [];
      if (list.length > 0) {
        if (Object.keys(agent).length > 0) {
          filteredList = list.filter((item) => item.agentId != agent.agentId);
          if (staff) {
            filteredList = filteredList.filter(
              (item) => item.staff == true && item.status == "ACTIVE"
            );
          } else {
            filteredList = filteredList.filter(
              (item) =>
                item.staff == false &&
                (item.status == "ACTIVE_F_L1" || item.status == "ACTIVE_F_L2")
            );
          }
        } else {
          if (staff) {
            filteredList = list.filter(
              (item) => item.staff == true && item.status == "ACTIVE"
            );
          } else {
            filteredList = list.filter(
              (item) =>
                item.staff == false &&
                (item.status == "ACTIVE_F_L1" || item.status == "ACTIVE_F_L2")
            );
          }
        }
      }
      return filteredList;
    },
    changeAgent(type) {
      if (type == "RENT" && this.tempSelectedAgent) {
        this.rentAgent = this.tempSelectedAgent;
        this.requestObj.rentAgentId = this.tempSelectedAgent.agentId;
      } else if (type == "SELL" && this.tempSelectedAgent) {
        this.sellAgent = this.tempSelectedAgent;
        this.requestObj.sellAgentId = this.tempSelectedAgent.agentId;
      }
      this.closeNaviationDrawer();
    },
    tempSelectAgent(item) {
      this.tempSelectedAgent = item;
    },
    closeNaviationDrawer() {
      this.drawer = false;
      this.tempSelectedAgent = {};
    },
    openDrawer(type) {
      this.changeAgentType = type;
      this.drawer = true;
    },
    // changeNoOfFloors() {
    //   this.requestObj.floors.push({
    //     name: "",
    //     ground: "",
    //     noOfBedRooms: 0,
    //     noOfAttachedBathrooms: 0,
    //     noOfACs: 0,
    //   });
    // },
    addNewItem(type, isDistanceAvailable = false) {
      this.addItemObj.title = type;
      this.addItemObj.showDistance = isDistanceAvailable;
      this.viewDialog = true;
    },
    pushAddItem(val, obj, dst) {
      switch (obj.title) {
        case "Landmark":
          this.requestObj.landmarks.push({
            name: val,
            distance: dst,
          });
          break;

        case "Town":
          this.requestObj.towns.push({
            name: val,
            distance: dst,
          });
          break;

        case "Bus Stop":
          this.requestObj.busStops.push({
            name: val,
            distance: dst,
          });
          break;

        case "Railway Station":
          this.requestObj.railwayStations.push({
            name: val,
            distance: dst,
          });
          break;

        case "Metro Station":
          this.requestObj.metroStations.push({
            name: val,
            distance: dst,
          });
          break;
        case "Indoor Features":
          this.requestObj.indoorFeatures.push({
            name: val,
            selected: true,
            checkBoxVisible: true,
          });

          break;

        case "Other Amenities":
          this.requestObj.otherAmenities.push({
            name: val,
            selected: true,
            checkBoxVisible: true,
          });

          break;

        case "Sporting And Recreational":
          this.requestObj.sportingAndRecreational.push({
            name: val,
            selected: true,
            checkBoxVisible: true,
          });

          break;

        case "Floors":
          this.requestObj.noOfFloors++;
          this.requestObj.floors.push({
            name: val,
            ground: null,
            noOfBedRooms: 0,
            noOfAttachedBathrooms: 0,
            noOfACs: 0,
          });
          break;

        default:
          break;
      }
      this.closeAddItem();
    },

    closeAddItem() {
      this.viewDialog = false;
      this.addItemObj = {};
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
    onClickLocationPin() {
      if (
        this.requestObj.locationCity &&
        this.requestObj.locationLatitude &&
        this.requestObj.locationLongitude
      ) {
        var obj = {};
        // cities: ["colombo"];
        // lat: 6.891734636993747;
        // latitude: 6.891734636993747;
        // lng: 79.8775086912936;
        // longitude: 79.8775086912936;
        // radius: 0;
        // sortIndex: 0;
        obj.lat = parseFloat(this.requestObj.locationLatitude);
        obj.latitude = parseFloat(this.requestObj.locationLatitude);
        obj.lng = parseFloat(this.requestObj.locationLongitude);
        obj.longitude = parseFloat(this.requestObj.locationLongitude);
        obj.cities = [];
        obj.cities.push(this.requestObj.locationCity);
        obj.province = this.requestObj.province;
        obj.district = this.requestObj.district;
        obj.dsDivision = this.requestObj.dsDivision;
        obj.sortIndex = 0;
        this.openAddLocationsDialog("VIEW", obj);
      } else {
        this.openAddLocationsDialog("ADD");
      }
    },
    setLocationsTriggered(item) {
      if (item.locations.length > 0) {
        this.requestObj.locationCity = item.locations[0].cities[0];
        this.requestObj.district = item.locations[0].district;
        this.requestObj.province = item.locations[0].province;
        this.requestObj.dsDivision = item.locations[0].dsDivision;
        this.requestObj.locationLatitude = item.locations[0].lat;
        this.requestObj.locationLongitude = item.locations[0].lng;
        if (
          this.requestObj.rentOrSell &&
          this.requestObj.dsDivision &&
          this.requestObj.district &&
          this.requestObj.province &&
          (this.requestObj.sellInformation.price > 0 ||
            this.requestObj.rentInformation.rentFee > 0)
        ) {
          this.getNearestAgentFunction(this.requestObj);
        }
      }
    },
    setPropertyPriceUnfocused(val) {
      console.log("focused:", val);
      if (!val) {
        if (
          this.requestObj.rentOrSell &&
          this.requestObj.dsDivision &&
          this.requestObj.district &&
          this.requestObj.province &&
          (this.requestObj.sellInformation.price > 0 ||
            this.requestObj.rentInformation.rentFee > 0)
        ) {
          this.getNearestAgentFunction(this.requestObj);
        }
      }
    },
  },
};
</script>

<style scoped>
.selectedAgentRow {
  border-radius: 5px;
  background-color: #f3a2a0;
}
</style>
