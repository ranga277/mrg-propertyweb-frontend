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
            <v-col class="pb-0">
              <v-form ref="formHouseProperty">
                <div style="display: flex; flex-direction: column; gap: 10px">
                  <v-row
                    class="rowContainerWrapper d-flex align-center pb-3"
                    style="border-bottom: 1px solid black"
                  >
                    <v-col class="pa-0" cols="4">
                      <v-row
                        class="rowContainerWrapper"
                        style="display: flex; align-items: center; gap: 10px"
                      >
                        <div style="display: flex; gap: 5px">
                          Sales Divition
                          <div style="color: red">*</div>
                        </div>
                        <div>
                          <v-radio-group
                            class="custom-error-field"
                            v-model="requestObj.rentOrSell"
                            inline
                            hide-details
                            density="compact"
                            style="display: flex"
                            :color="primaryColor"
                            :disabled="this.id != 'x'"
                            @update:modelValue="
                              setRentAndSell(requestObj.rentOrSell)
                            "
                            required
                            :rules="requiredRule"
                            ref="customValidationRefone"
                          >
                            <div style="display: flex; gap: 10px">
                              <v-radio
                                v-if="
                                  checkUserPermissions([
                                    UserRoleEnums.CEO,
                                    UserRoleEnums.MANAGER,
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
                                label="Rent"
                                value="RENT"
                                :readonly="
                                  checkUserPermissions([
                                    UserRoleEnums.BDE,
                                    UserRoleEnums.FRANCHISEE,
                                  ])
                                "
                              ></v-radio>
                              <v-radio
                                label="Sell"
                                value="SELL"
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
                                :readonly="
                                  checkUserPermissions([
                                    UserRoleEnums.BDE,
                                    UserRoleEnums.FRANCHISEE,
                                  ])
                                "
                              ></v-radio>
                            </div>
                          </v-radio-group>
                          <!-- <div style="display: flex; align-items: center">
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
                              v-model="rent"
                              density="compact"
                              label="Rent"
                              :color="primaryColor"
                              @update:model-value="setRentAndSell('Rent', rent)"
                              hide-details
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
                              v-model="sell"
                              density="compact"
                              label="Sell"
                              :color="primaryColor"
                              @update:model-value="setRentAndSell('Sell', sell)"
                              hide-details
                              :readonly="
                                checkUserPermissions([
                                  UserRoleEnums.BDE,
                                  UserRoleEnums.FRANCHISEE,
                                ])
                              "
                            >
                            </v-checkbox>
                          </div> -->
                        </div>
                      </v-row>
                    </v-col>
                    <v-col class="pa-0" cols="8">
                      <v-row
                        class="rowContainerWrapper d-flex align-center"
                        style="gap: 20px"
                      >
                        <v-row
                          class="rowContainerWrapper d-flex align-center"
                          v-if="requestObj.rentOrSell == 'RENT'"
                          style="justify-content: flex-end"
                        >
                          <v-text-field
                            class="mr-2 custom-error-field-rounded"
                            label="Rent Franchisee"
                            :model-value="
                              rentAgent.agentId ? rentAgent.fullName : ''
                            "
                            readonly
                            hide-details
                            rounded
                            variant="solo"
                            density="compact"
                            bg-color="#E5322C1A"
                            max-width="400px"
                            :rules="requiredRule"
                            required
                            ref="customValidationReftwo"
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
                          </div>
                        </v-row>
                        <v-row
                          class="rowContainerWrapper d-flex align-center"
                          v-if="requestObj.rentOrSell == 'SELL'"
                          style="justify-content: flex-end"
                        >
                          <v-text-field
                            class="mr-2 custom-error-field-rounded"
                            label="Sell Franchisee"
                            :model-value="
                              sellAgent.agentId ? sellAgent.fullName : ''
                            "
                            readonly
                            hide-details
                            rounded
                            variant="solo"
                            density="compact"
                            bg-color="#E5322C1A"
                            max-width="400px"
                            :rules="requiredRule"
                            required
                            ref="customValidationRefthree"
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
                          </div>
                        </v-row>
                      </v-row>
                    </v-col>
                  </v-row>
                  <v-row class="rowContainerWrapper d-flex align-center pb-0">
                    <v-col class="pa-0 pr-3">
                      <div style="display: flex; gap: 5px">Property ID</div>
                    </v-col>
                    <v-col class="pa-0 pl-3">
                      <v-row class="rowContainerWrapper">
                        <v-col class="pa-0" cols="12">
                          <v-text-field
                            :prefix="idCode"
                            active
                            placeholder="Enter ID (Optional)"
                            class="custom-error-field"
                            v-model="idValue"
                            hide-details
                            variant="outlined"
                            density="compact"
                            :rules="[validateIdValue]"
                            @input="restrictInput"
                          >
                          </v-text-field>
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>

                  <v-row
                    class="rowContainerWrapper pt-2"
                    v-if="!this.$route.query.id"
                    style="
                      display: flex;
                      align-items: center;
                      border-top: 1px solid black;
                    "
                  >
                    <v-col class="pa-0 pr-3" style="align-self: center">
                      <div class="" style="display: flex; gap: 5px">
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
                        @update:modelValue="sellerChanged"
                      >
                      </v-select>
                    </v-col>
                  </v-row>
                  <v-row class="rowContainerWrapper pt-2">
                    <v-col class="pa-0 pr-3">
                      <div class="" style="display: flex; gap: 5px">
                        Seller Status
                        <div style="color: red">*</div>
                      </div>
                    </v-col>
                    <v-col class="pa-0 pl-3">
                      <v-select
                        class="custom-error-field"
                        hide-details
                        placeholder="Select seller status"
                        variant="outlined"
                        density="compact"
                        :items="sellerStatusList"
                        v-model="requestObj.ownership"
                        required
                        :rules="requiredRule"
                        @update:modelValue="sellerStatusChanged"
                      >
                      </v-select>
                      <!-- <v-radio-group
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
                      </v-radio-group> -->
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
                        placeholder="Owners"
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
                    <v-col class="pa-0 pr-3">
                      <v-row class="rowContainerWrapper">
                        <!-- <v-icon color="primary" style="cursor: pointer"
                        >mdi-plus</v-icon
                      > -->
                        <div>Note</div>
                      </v-row>
                    </v-col>
                    <v-col class="pa-0 pl-3">
                      <v-text-field
                        v-model="requestObj.note"
                        inline
                        hide-details
                        placeholder="Note"
                        density="compact"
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
                      <div class="" style="display: flex; gap: 5px">
                        Exclusive Property
                        <div style="color: red">*</div>
                      </div>
                    </v-col>
                    <v-col class="pa-0 pl-3">
                      <v-row
                        class="rowContainerWrapper"
                        style="display: flex; justify-content: flex-end"
                      >
                        <v-select
                          class="custom-error-field"
                          hide-details
                          placeholder="Select exclusive status"
                          variant="outlined"
                          density="compact"
                          :items="exclusiveList"
                          v-model="requestObj.exclusive"
                          item-title="name"
                          item-value="value"
                          required
                          :rules="[isRequired]"
                        >
                        </v-select>
                        <!-- <v-checkbox
                            v-model="requestObj.exclusive"
                            hide-details
                            density="compact"
                            :color="primaryColor"
                          >
                          </v-checkbox> -->
                      </v-row>
                    </v-col>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    style="
                      display: flex;
                      align-items: center;
                      flex: 0;
                      justify-content: space-between;
                    "
                  >
                    <v-col class="pa-0 pr-3">
                      <div style="display: flex; gap: 5px">
                        Property Sub Categories
                        <!-- {{ requestObj.category }} -->
                        <div style="color: red">*</div>
                      </div>
                    </v-col>
                    <v-col class="pa-0 pl-3"> </v-col>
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
                          :color="primaryColor"
                          v-model="requestObj.categories"
                          :value="item.value"
                          :label="item.name"
                          hide-details
                          density="compact"
                          required
                          :rules="requiredCategoriesRule"
                          @update:model-value="selectSubCategories"
                        ></v-checkbox>
                        <!-- :error="hasError" -->
                        <!-- <div style="width: 100%">
                          {{ item.name }}
                        </div> -->
                      </div>
                    </div>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center; flex: 0"
                  >
                    <v-col class="pa-0">
                      <v-row class="rowContainerWrapper d-flex align-center">
                        <v-col class="pa-0 pb-2" cols="12">
                          <div style="display: flex; gap: 5px">
                            Location Pin
                            <div style="color: red">*</div>
                          </div>
                        </v-col>
                        <v-col class="pa-0" cols="12">
                          <v-row class="rowContainerWrapper">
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
                            <v-icon
                              :color="primaryColor"
                              size="40"
                              style="cursor: pointer"
                              @click="onClickLocationPin"
                              >mdi-map-marker-outline</v-icon
                            ></v-row
                          >
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>
                  <v-row
                    v-if="locationPinValue"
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
                </div>
                <v-row class="rowContainerWrapper">
                  <v-col class="px-0 pb-0">
                    <v-col class="pa-0">
                      <div class="pb-2">Name</div>
                      <v-text-field
                        v-model="requestObj.name"
                        placeholder="Enter name"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                      ></v-text-field>
                    </v-col>
                    <v-col class="px-0 pb-0">
                      <div class="pb-2">House Address</div>
                      <v-text-field
                        v-model="requestObj.address"
                        placeholder="Address of the location"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                      ></v-text-field>
                    </v-col>
                    <v-col class="px-0 pb-0">
                      <div class="pb-2">Description</div>
                      <v-text-field
                        v-model="requestObj.description"
                        placeholder="Description"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                      ></v-text-field>
                    </v-col>
                    <v-col class="px-0">
                      <div class="pb-2">Local Authority Area</div>
                      <div>
                        <v-text-field
                          :value="requestObj.dsDivision"
                          placeholder="Local Authority Area"
                          density="compact"
                          variant="outlined"
                          bg-color="white"
                          hide-details
                          readonly
                        >
                        </v-text-field>
                      </div>
                    </v-col>
                    <v-col style="" class="px-0">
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
                      class="pa-0"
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
                              v-on:keypress="isNumberPositive($event)"
                            ></v-text-field>
                          </div>
                        </div>
                      </div>
                    </v-col>
                    <v-col class="px-0">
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
                    <v-col
                      v-for="(item, idx) in requestObj.towns"
                      :key="idx"
                      class="px-0"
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
                            v-on:keypress="isNumberPositive($event)"
                          ></v-text-field>
                        </div>
                      </div>
                    </v-col>
                    <v-col class="px-0">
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
                      class="px-0"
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
                            v-on:keypress="isNumberPositive($event)"
                          ></v-text-field>
                        </div>
                      </div>
                    </v-col>
                    <v-col class="px-0">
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
                      class="px-0"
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
                            v-on:keypress="isNumberPositive($event)"
                          ></v-text-field>
                        </div>
                      </div>
                    </v-col>
                    <v-col class="px-0">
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
                      class="px-0"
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
                            v-on:keypress="isNumberPositive($event)"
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

                    <v-col class="px-0 pb-0">
                      <v-row
                        class="rowContainerWrapper my-2"
                        style="font-size: 20px; border-bottom: 1px solid black"
                      >
                        House Details
                      </v-row>
                      <v-row class="rowContainerWrapper">
                        <v-col
                          cols="12"
                          class="px-0 pt-0"
                          style="
                            display: grid;
                            grid-template-columns: 1fr;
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
                                v-on:keypress="isNumberPositive($event)"
                              ></v-text-field>
                            </div>
                          </div>
                        </v-col>
                        <v-col class="px-0 pt-0" cols="12">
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
                                  v-on:keypress="isNumberPositive($event)"
                                ></v-text-field>
                              </div>
                            </div>
                          </div>
                        </v-col>
                        <v-col class="px-0 pt-0" cols="12">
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
                        </v-col>
                        <v-col class="px-0 pt-0" cols="12">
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
                        </v-col>
                        <v-col class="px-0 pt-0" cols="12">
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
                        </v-col>
                        <v-col class="px-0 pt-0" cols="12">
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
                                  v-on:keypress="isNumberPositive($event)"
                                ></v-text-field>
                              </div>
                            </div>
                          </div>
                        </v-col>
                        <v-col class="px-0 pt-0" cols="12">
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
                        <v-col class="px-0 pt-0" cols="12">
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

                        <v-col class="px-0 pt-0" cols="12">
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
                                  v-on:keypress="isNumberPositive($event)"
                                >
                                </v-text-field>
                              </div>
                            </div>
                          </div>
                        </v-col>
                        <v-col class="px-0 pt-0" cols="12">
                          <div
                            style="
                              display: grid;
                              grid-template-columns: 1fr 1fr;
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
                                v-on:keypress="isNumberPositive($event)"
                              ></v-text-field>
                            </div>
                          </div>
                        </v-col>
                        <v-col class="px-0 pt-0" cols="12">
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
                                  v-on:keypress="isNumberPositive($event)"
                                ></v-text-field>
                              </div>
                            </div>
                          </div>
                        </v-col>
                        <v-col class="px-0 pt-0" cols="12">
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                          >
                            <v-col class="pa-0">
                              <div style="display: flex; gap: 5px">
                                Furniture
                                <div style="color: red">*</div>
                              </div>
                            </v-col>
                            <v-col class="pa-0">
                              <v-select
                                class="custom-error-field"
                                hide-details
                                placeholder="Select furniture type"
                                variant="outlined"
                                density="compact"
                                :items="[
                                  {
                                    name: 'Unfurnished',
                                    value: 'Unfurnished',
                                  },
                                  {
                                    name: 'Furnished',
                                    value: 'Furnished',
                                  },
                                  {
                                    name: 'Semi Furnished',
                                    value: 'Semi Furnished',
                                  },
                                ]"
                                v-model="requestObj.furniture"
                                item-title="name"
                                item-value="value"
                                required
                                :rules="[isRequired]"
                              >
                              </v-select>
                            </v-col>
                          </v-row>
                        </v-col>
                        <v-col class="px-0 pt-0" cols="12">
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                          >
                            <v-col class="pa-0"> Hot Water </v-col>
                            <v-col class="pa-0">
                              <v-row class="rowContainerWrapper">
                                <v-select
                                  class="custom-error-field"
                                  hide-details
                                  placeholder="Select hot water type"
                                  variant="outlined"
                                  density="compact"
                                  :items="[
                                    {
                                      name: 'Geyser',
                                      value: 'Geyser',
                                    },
                                    {
                                      name: 'Solar',
                                      value: 'Solar',
                                    },
                                  ]"
                                  v-model="requestObj.hotWater"
                                  item-title="name"
                                  item-value="value"
                                  clearable
                                >
                                </v-select>
                              </v-row>
                            </v-col>
                          </v-row>
                        </v-col>
                        <v-col class="px-0 pt-0" cols="12">
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                          >
                            <v-col class="pa-0">
                              <div style="display: flex; gap: 5px">
                                Electricity
                                <div style="color: red">*</div>
                              </div>
                            </v-col>
                            <v-col class="pa-0">
                              <v-select
                                class="custom-error-field"
                                hide-details
                                placeholder="Select electricity type"
                                variant="outlined"
                                density="compact"
                                :items="[
                                  {
                                    name: '3-Phase',
                                    value: '3-Phase',
                                  },
                                  {
                                    name: 'Single Phase',
                                    value: 'Single Phase',
                                  },
                                ]"
                                v-model="requestObj.electricity"
                                item-title="name"
                                item-value="value"
                                required
                                :rules="[isRequired]"
                              >
                              </v-select>
                            </v-col>
                          </v-row>
                        </v-col>
                        <v-col class="px-0 pt-0" cols="12">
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
                        <v-col
                          v-for="(item, idx) in requestObj.floors"
                          :key="idx"
                          class="main-v-card-border-color-class pa-3 list-wrapper-background-color mb-3"
                          cols="12"
                          style="border-radius: 10px"
                        >
                          <div
                            style="
                              display: flex;
                              border-bottom: 1px solid black;
                              font-size: 18px;
                              align-items: center;
                            "
                            class="pb-2"
                          >
                            <div
                              style="display: flex; gap: 5px; font-weight: bold"
                            >
                              Floor {{ idx + 1 }}
                            </div>

                            <v-spacer></v-spacer>
                            <div
                              style="
                                display: flex;
                                align-items: center;
                                gap: 10px;
                                font-size: 16px;
                              "
                            >
                              <div style="display: flex; gap: 5px">
                                Name
                                <div style="color: red">*</div>
                              </div>
                              <v-text-field
                                class="mr-4 custom-error-field"
                                v-model="item.name"
                                variant="outlined"
                                density="compact"
                                persistent-counter
                                placeholder="Enter floor name"
                                bg-color="white"
                                hide-details
                                width="300px"
                                required
                                :rules="requiredRule"
                              ></v-text-field>
                            </div>
                            <div
                              style="
                                display: flex;
                                align-items: center;
                                gap: 10px;
                                font-size: 16px;
                              "
                            >
                              <div style="display: flex; gap: 5px">
                                Ground Type
                                <div style="color: red">*</div>
                              </div>
                              <v-select
                                class="custom-error-field"
                                v-model="item.ground"
                                placeholder="Select ground"
                                hide-details
                                density="compact"
                                :items="groundTypes"
                                variant="outlined"
                                width="200px"
                                required
                                bg-color="white"
                                :rules="[isRequired]"
                              >
                              </v-select>
                            </div>
                            <v-icon
                              class="ml-6"
                              :color="primaryColor"
                              @click="removeFloor(idx)"
                            >
                              mdi-close
                            </v-icon>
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
                                <div style="display: flex">
                                  Number of bed rooms
                                </div>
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
                                    v-on:keypress="isNumberPositive($event)"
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
                                      v-model.number="
                                        item.noOfAttachedBathrooms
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
                                      v-on:keypress="isNumberPositive($event)"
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
                                      v-on:keypress="isNumberPositive($event)"
                                    ></v-text-field>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </v-col>
                        <v-col class="px-0 pt-0" cols="12">
                          <v-btn
                            style="display: flex"
                            class="main-txt-color-class"
                            @click="addFloors"
                            >+ Add Floor</v-btn
                          >
                        </v-col>

                        <v-col class="px-0 pt-0" cols="12">
                          <div
                            style="
                              display: flex;
                              border-bottom: 1px solid black;
                              font-size: 20px;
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
                        <v-col class="px-0 pt-0" cols="12">
                          <div
                            style="
                              display: flex;
                              border-bottom: 1px solid black;
                              font-size: 20px;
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
                        <v-col class="px-0 pt-0" cols="12">
                          <div
                            style="
                              display: flex;
                              border-bottom: 1px solid black;
                              font-size: 20px;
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
                        <v-col class="px-0 pt-0" cols="12">
                          <div v-if="requestObj.rentOrSell == 'RENT'">
                            <v-row
                              class="rowContainerWrapper my-2"
                              style="
                                font-size: 20px;
                                border-bottom: 1px solid black;
                              "
                            >
                              For Rent
                            </v-row>
                            <div
                              style="
                                display: flex;
                                flex-direction: column;
                                gap: 10px;
                              "
                            >
                              <!-- <v-row
                      class="rowContainerWrapper"
                      style="display: flex; align-items: center"
                    >
                      <v-col class="pa-0 pr-3"> Status of payment </v-col>
                      <v-col class="pa-0 pl-3">
                        <v-radio-group
                          inline
                          hide-details
                          density="compact"
                          v-model="requestObj.rentInformation.paymentStatus"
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
                            ></v-radio>
                            <v-radio
                              label="Fully paid"
                              value="Fully paid"
                            ></v-radio>
                          </div>
                        </v-radio-group>
                      </v-col>
                    </v-row> -->

                              <v-row
                                class="rowContainerWrapper"
                                style="display: flex; align-items: center"
                              >
                                <v-col class="pa-0 pr-3">
                                  <div>Foreigners only</div>
                                </v-col>
                                <v-col class="pa-0 pl-3">
                                  <v-checkbox
                                    hide-details
                                    v-model="
                                      requestObj.rentInformation.onlyForeigners
                                    "
                                    density="compact"
                                    :color="primaryColor"
                                  ></v-checkbox>
                                </v-col>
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
                                      v-model.number="
                                        requestObj.rentInformation
                                          .minimumTermMonths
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
                                      v-model.number="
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
                                    v-model="
                                      requestObj.rentInformation
                                        .securityDepositFormatted
                                    "
                                    density="compact"
                                    placeholder="Enter security deposit amount"
                                    hide-details
                                    variant="outlined"
                                    @input="
                                      onInput(
                                        $event,
                                        requestObj.rentOrSell,
                                        'securityDeposit'
                                      )
                                    "
                                    v-on:keypress="
                                      blockFirstZero(
                                        $event,
                                        requestObj.rentOrSell,
                                        'securityDeposit'
                                      )
                                    "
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
                                    <div style="display: flex; gap: 5px">
                                      Monthly Rent
                                      <div style="color: red">*</div>
                                    </div>
                                    <v-checkbox
                                      v-model="
                                        requestObj.rentInformation
                                          .includeManagementFee
                                      "
                                      @click="
                                        requestObj.rentInformation.managementFee = 0;
                                        requestObj.rentInformation.managementFeeFormatted =
                                          '';
                                      "
                                      density="compact"
                                      hide-details
                                      label="Including management fee"
                                      :color="primaryColor"
                                      @update:modelValue="
                                        includeManagementFeeChanged('rent')
                                      "
                                    ></v-checkbox>
                                  </v-row>
                                </v-col>
                                <v-col class="pa-0 pl-3">
                                  <!-- <v-text-field
                        v-model.number="requestObj.rentInformation.rentFee"
                        density="compact"
                        hide-details
                        type="number"
                        min="0"
                        variant="outlined"
                      >
                      </v-text-field> -->
                                  <v-row
                                    class="rowContainerWrapper"
                                    style="
                                      display: flex;
                                      align-items: center;
                                      justify-content: space-between;
                                    "
                                  >
                                    <v-text-field
                                      class="custom-error-field"
                                      v-model="
                                        requestObj.rentInformation
                                          .rentFeeFormatted
                                      "
                                      density="compact"
                                      hide-details
                                      placeholder="Enter rent fee amount"
                                      variant="outlined"
                                      @update:focused="
                                        setPropertyPriceUnfocused
                                      "
                                      required
                                      :rules="requiredRule"
                                      @input="
                                        onInput(
                                          $event,
                                          requestObj.rentOrSell,
                                          'rentFee'
                                        )
                                      "
                                      v-on:keypress="
                                        blockFirstZero(
                                          $event,
                                          requestObj.rentOrSell,
                                          'rentFee'
                                        )
                                      "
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
                              <!-- <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-3"> </v-col>
                    <v-col class="pa-0 pl-3">
                      <v-radio-group
                        inline
                        hide-details
                        density="compact"
                        v-model="requestObj.rentInformation.negotiable"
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
                          <v-radio label="Negotiable" :value="true"></v-radio>
                          <v-radio
                            label="Not Negotiable"
                            :value="false"
                          ></v-radio>
                        </div>
                      </v-radio-group>
                    </v-col>
                  </v-row> -->
                              <v-row
                                class="rowContainerWrapper"
                                style="display: flex; align-items: center"
                                v-if="
                                  !requestObj.rentInformation
                                    .includeManagementFee
                                "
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

                                    <!-- <v-checkbox
                                      v-model="
                                        requestObj.rentInformation
                                          .includingSinkingFund
                                      "
                                      @click="
                                        requestObj.rentInformation.sinkingFund = 0;
                                        requestObj.rentInformation.sinkingFundFormatted =
                                          '';
                                      "
                                      density="compact"
                                      hide-details
                                      label="Including Sinking fund "
                                      :color="primaryColor"
                                    ></v-checkbox> -->
                                  </v-row>
                                </v-col>
                                <v-col class="pa-0 pl-3">
                                  <v-row
                                    class="rowContainerWrapper align-center justify-space-between"
                                    style="gap: 20px"
                                  >
                                    <v-text-field
                                      v-model="
                                        requestObj.rentInformation
                                          .managementFeeFormatted
                                      "
                                      density="compact"
                                      hide-details
                                      placeholder="Enter management fee amount"
                                      variant="outlined"
                                      @input="
                                        onInput(
                                          $event,
                                          requestObj.rentOrSell,
                                          'managementFee'
                                        )
                                      "
                                      v-on:keypress="
                                        blockFirstZero(
                                          $event,
                                          requestObj.rentOrSell,
                                          'managementFee'
                                        )
                                      "
                                    >
                                    </v-text-field>
                                    <v-select
                                      class="custom-error-field"
                                      hide-details
                                      placeholder="Select Annual or Monthly"
                                      variant="outlined"
                                      density="compact"
                                      :items="['Annual', 'Monthly']"
                                      v-model="
                                        requestObj.rentInformation
                                          .managementFeeType
                                      "
                                      :rules="[managementFeeRentTypeRule]"
                                      required
                                    >
                                    </v-select>
                                    <!-- <v-radio-group
                              v-model="
                                requestObj.rentInformation.managementFeeType
                              "
                              inline
                              hide-details
                              density="compact"
                              :color="primaryColor"
                            >
                              <div style="display: flex; gap: 20px">
                                <v-radio
                                  label="Annual"
                                  value="Annual"
                                ></v-radio>
                                <v-radio
                                  label="Monthly"
                                  value="Monthly"
                                ></v-radio>
                              </div>
                            </v-radio-group> -->
                                  </v-row>
                                </v-col>
                              </v-row>
                              <!-- <v-row
                                class="rowContainerWrapper"
                                style="display: flex; align-items: center"
                                v-if="
                                  !requestObj.rentInformation
                                    .includingSinkingFund
                                "
                              >
                                <v-col class="pa-0 pr-3">
                                  <div>Sinking fund</div>
                                </v-col>
                                <v-col class="pa-0 pl-3">
                                  <v-text-field
                                    v-model="
                                      requestObj.rentInformation
                                        .sinkingFundFormatted
                                    "
                                    density="compact"
                                    hide-details
                                    placeholder="Enter sinking fund amount"
                                    variant="outlined"
                                    @input="
                                      onInput(
                                        $event,
                                        requestObj.rentOrSell,
                                        'sinkingFund'
                                      )
                                    "
                                    v-on:keypress="
                                      blockFirstZero(
                                        $event,
                                        requestObj.rentOrSell,
                                        'sinkingFund'
                                      )
                                    "
                                  >
                                  </v-text-field>
                                </v-col>
                              </v-row> -->
                            </div>
                          </div>
                          <div v-if="requestObj.rentOrSell == 'SELL'">
                            <!-- {{ requestObj.sellInformation }} -->
                            <v-row
                              class="rowContainerWrapper my-2"
                              style="
                                font-size: 20px;
                                border-bottom: 1px solid black;
                              "
                            >
                              For Sell
                            </v-row>
                            <div
                              style="
                                display: flex;
                                flex-direction: column;
                                gap: 10px;
                              "
                            >
                              <!-- <v-row
                                class="rowContainerWrapper"
                                style="display: flex; align-items: center"
                              >
                                <v-col class="pa-0 pr-3"> Deed status </v-col>
                                <v-col class="pa-0 pl-3">
                                  <v-checkbox
                                    v-model="
                                      requestObj.sellInformation.deedStatus
                                    "
                                    value="In Hand"
                                    density="compact"
                                    hide-details
                                    label="Deeds in hand "
                                    @update:model-value="changeDeedSInHand"
                                    :color="primaryColor"
                                  ></v-checkbox>
                                </v-col>
                              </v-row> -->
                              <!-- <v-row
                                class="rowContainerWrapper"
                                style="display: flex; align-items: center"
                              >
                                <v-col class="pa-0 pr-3">
                                  Status of payment
                                </v-col>
                                <v-col class="pa-0 pl-3">
                                  <v-radio-group
                                    v-model="
                                      requestObj.sellInformation.paymentStatus
                                    "
                                    inline
                                    hide-details
                                    density="compact"
                                    :readonly="
                                      requestObj.sellInformation.deedStatus ==
                                      'In Hand'
                                    "
                                    :color="primaryColor"
                                  >
                                    <div
                                      style="display: flex; flex: 1; gap: 20px"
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
                              </v-row> -->
                              <v-row
                                class="rowContainerWrapper"
                                style="display: flex; align-items: center"
                                v-if="
                                  !requestObj.sellInformation
                                    .includeManagementFee
                                "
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
                                    <!-- <v-checkbox
                            v-model="
                              requestObj.sellInformation.includingSinkingFund
                            "
                            @click="requestObj.sellInformation.sinkingFund = 0;
                            requestObj.rentInformation.sinkingFundFormatted = '';"
                            density="compact"
                            hide-details
                            label="Including Sinking fund "
                            :color="primaryColor"
                          ></v-checkbox> -->
                                  </v-row>
                                </v-col>
                                <v-col class="pa-0 pl-3">
                                  <v-row
                                    class="rowContainerWrapper align-center justify-space-between"
                                    style="gap: 20px"
                                  >
                                    <v-text-field
                                      v-model="
                                        requestObj.sellInformation
                                          .managementFeeFormatted
                                      "
                                      density="compact"
                                      hide-details
                                      variant="outlined"
                                      placeholder="Enter management fee amount"
                                      @input="
                                        onInput(
                                          $event,
                                          requestObj.rentOrSell,
                                          'managementFee'
                                        )
                                      "
                                      v-on:keypress="
                                        blockFirstZero(
                                          $event,
                                          requestObj.rentOrSell,
                                          'managementFee'
                                        )
                                      "
                                    >
                                    </v-text-field>
                                    <v-select
                                      class="custom-error-field"
                                      hide-details
                                      placeholder="Select Annual or Monthly"
                                      variant="outlined"
                                      density="compact"
                                      :items="['Annual', 'Monthly']"
                                      v-model="
                                        requestObj.sellInformation
                                          .managementFeeType
                                      "
                                      :rules="[managementFeeSellTypeRule]"
                                      required
                                    >
                                    </v-select>
                                    <!-- <v-radio-group
                              v-model="
                                requestObj.sellInformation.managementFeeType
                              "
                              inline
                              hide-details
                              density="compact"
                              :color="primaryColor"
                            >
                              <div style="display: flex; gap: 20px">
                                <v-radio
                                  label="Annual"
                                  value="Annual"
                                ></v-radio>
                                <v-radio
                                  label="Monthly"
                                  value="Monthly"
                                ></v-radio>
                              </div>
                            </v-radio-group> -->
                                  </v-row>
                                </v-col>
                              </v-row>
                              <!-- <v-row
                                class="rowContainerWrapper"
                                style="display: flex; align-items: center"
                                v-if="
                                  !requestObj.sellInformation
                                    .includingSinkingFund
                                "
                              >
                                <v-col class="pa-0 pr-3">
                                  <div>Sinking fund</div>
                                </v-col>
                                <v-col class="pa-0 pl-3">
                                  <v-text-field
                                    v-model="
                                      requestObj.sellInformation
                                        .sinkingFundFormatted
                                    "
                                    density="compact"
                                    hide-details
                                    placeholder="Enter sinking fund amount"
                                    variant="outlined"
                                    @input="
                                      onInput(
                                        $event,
                                        requestObj.rentOrSell,
                                        'sinkingFund'
                                      )
                                    "
                                    v-on:keypress="
                                      blockFirstZero(
                                        $event,
                                        requestObj.rentOrSell,
                                        'sinkingFund'
                                      )
                                    "
                                  >
                                  </v-text-field>
                                </v-col>
                              </v-row> -->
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
                                    <div style="display: flex; gap: 5px">
                                      Price
                                      <div style="color: red">*</div>
                                    </div>
                                    <!-- <v-checkbox
                            v-model="
                              requestObj.sellInformation.includeManagementFee
                            "
                            @click="
                              requestObj.sellInformation.managementFee = 0;
                              requestObj.sellInformation.managementFeeFormatted = '';
                            "
                            density="compact"
                            hide-details
                            label="Including Management Fee "
                            :color="primaryColor"
                            @update:modelValue="includeManagementFeeChanged"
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
                                      class="custom-error-field"
                                      v-model="
                                        requestObj.sellInformation
                                          .priceFormatted
                                      "
                                      density="compact"
                                      hide-details
                                      placeholder="Enter price amount"
                                      variant="outlined"
                                      @update:focused="
                                        setPropertyPriceUnfocused
                                      "
                                      required
                                      :rules="requiredRule"
                                      @input="
                                        onInput(
                                          $event,
                                          requestObj.rentOrSell,
                                          'price'
                                        )
                                      "
                                      v-on:keypress="
                                        blockFirstZero(
                                          $event,
                                          requestObj.rentOrSell,
                                          'price'
                                        )
                                      "
                                    >
                                    </v-text-field>
                                    <v-checkbox
                                      v-model="
                                        requestObj.sellInformation.negotiable
                                      "
                                      density="compact"
                                      hide-details
                                      label="Negotiable "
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
                                    <div style="display: flex; gap: 5px">
                                      Price in Foreign Curency
                                    </div>
                                    <!-- <v-checkbox
                            v-model="
                              requestObj.sellInformation.includeManagementFee
                            "
                            @click="
                              requestObj.sellInformation.managementFee = 0;
                              requestObj.sellInformation.managementFeeFormatted = '';
                            "
                            density="compact"
                            hide-details
                            label="Including Management Fee "
                            :color="primaryColor"
                            @update:modelValue="includeManagementFeeChanged"
                          ></v-checkbox> -->
                                  </v-row>
                                </v-col>
                                <v-col class="pa-0 pl-3">
                                  <v-row
                                    class="rowContainerWrapper"
                                    style="display: flex; align-items: center"
                                  >
                                    <v-col class="py-0 pl-0 pr-2" cols="2">
                                      <v-autocomplete
                                        class="custom-error-field"
                                        placeholder="Select Currency"
                                        v-model="
                                          requestObj.sellInformation
                                            .currencyType
                                        "
                                        :items="currencyList"
                                        item-title="code"
                                        item-value="code"
                                        density="compact"
                                        hide-details
                                        variant="outlined"
                                        :rules="[currencyValueTypeRule]"
                                        required
                                      >
                                      </v-autocomplete>
                                    </v-col>
                                    <v-col class="pa-0" cols="10">
                                      <v-text-field
                                        class="custom-error-field"
                                        v-model="
                                          requestObj.sellInformation
                                            .currencyValueFormatted
                                        "
                                        density="compact"
                                        hide-details
                                        placeholder="Enter foreign currency amount"
                                        variant="outlined"
                                        @input="
                                          onInput(
                                            $event,
                                            requestObj.rentOrSell,
                                            'currencyValue'
                                          )
                                        "
                                        v-on:keypress="
                                          blockFirstZero(
                                            $event,
                                            requestObj.rentOrSell,
                                            'currencyValue'
                                          )
                                        "
                                      >
                                      </v-text-field>
                                    </v-col>
                                  </v-row>
                                </v-col>
                              </v-row>
                            </div>
                          </div>
                        </v-col>
                        <v-col class="px-0 pt-0" cols="12">
                          <v-row
                            class="rowContainerWrapper"
                            style="
                              font-size: 20px;
                              border-bottom: 1px solid black;
                            "
                          >
                            Contact person details for inspection
                          </v-row>
                          <div
                            style="
                              display: flex;
                              flex-direction: column;
                              gap: 10px;
                            "
                          >
                            <v-checkbox
                              :disabled="!requestObj.sellerId"
                              v-model="requestObj.sameAsOwner"
                              hide-details
                              density="compact"
                              label="Same as Owner"
                              :color="primaryColor"
                              @update:modelValue="setContactPerson"
                            >
                            </v-checkbox>
                            <div>
                              <div class="pb-2">Contact person name</div>
                              <v-text-field
                                v-model="requestObj.inspectionPersonName"
                                density="compact"
                                variant="outlined"
                                hide-details
                                :readonly="requestObj.sameAsOwner"
                              ></v-text-field>
                            </div>
                            <div>
                              <div class="pb-2">Contact person contact</div>
                              <v-text-field
                                v-model="requestObj.inspectionPersonContact"
                                density="compact"
                                variant="outlined"
                                hide-details
                                :readonly="requestObj.sameAsOwner"
                              ></v-text-field>
                            </div>
                            <div>
                              <div class="pb-2">Contact person instruction</div>
                              <v-text-field
                                v-model="requestObj.inspectionInstruction"
                                density="compact"
                                variant="outlined"
                                hide-details
                              ></v-text-field>
                            </div>
                          </div>
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-col>
                </v-row>
              </v-form>
            </v-col>
          </div>
        </div>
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
              <div v-else>No BDE Officers</div>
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
import currencyCodes from "currency-codes";

export default {
  data() {
    return {
      showDialog: false,
      UserRoleEnums,
      primaryColor: ColorVariables.mainTxtColor,
      requestObj: {
        propertyId: null,
        categories: [],
        sellerId: null,
        rentAgentId: "",
        sellAgentId: "",
        ownership: null,
        owners: null,
        note: null,
        rentOrSell: "",
        exclusive: null,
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
        landmarks: [],
        towns: [],
        busStops: [],
        railwayStations: [],
        metroStations: [],
        houseAreaSqft: 0,
        landAreaPerch: 0,
        houseDirection: "",
        condition: "",
        accessRoad: "",
        roadWidth: 0,
        application: "",
        views: [],
        noOfFloors: 0,
        floors: [],
        noOfOtherBathrooms: 0,
        noOfCoveredParkings: 0,
        noOfUnCoveredParkings: 0,
        furniture: null,
        hotWater: null,
        electricity: null,
        indoorFeatures: [
          {
            name: "Maid Room",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Maid Toilet",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Driver Room",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Driver Toilet",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Store Room",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Laundry Room",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Office Room",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "TV Launge",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Inner Court Yard",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Build in Wardrobes",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Intercom",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Black Kitchen",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Pay TV",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Internet",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Cable TV",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Burglar Alarm System",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Pantry",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Microwave",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Dish Washer",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Hob",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Oven",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Refrigerator",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Dryer",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Jacuzzi",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Bathtub",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Shower Cubicles",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Grid Tied Solar Electricity",
            selected: false,
            checkBoxVisible: true,
          },
        ],
        otherAmenities: [
          {
            name: "Backup Generator",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Basement",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Central Air Conditioning",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Designated parking",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Fire Alarm",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Fire Extinguisher",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Gate & Parapet Wall",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Gated Access",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Handicapped Access",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Hill View",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "H Owners Association",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Laundry Facilities",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Main Line Water",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Mountain View",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Ocean View",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Over Head Tank",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Parapet Wall",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Pets Allowed",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Pipe Bourne Water",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "River View",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Roller Door",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Roof Top",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Roof Top Entertainment",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Scenic Place",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "CCTV",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Well Water",
            selected: false,
            checkBoxVisible: true,
          },
        ],
        sportingAndRecreational: [
          {
            name: "Badminton Court",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Basket Ball",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Club House",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Garden",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Gym",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Jogging Track",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Kids Play Area",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Play Ground",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Pool Table",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Putting Green/Golf",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Salon",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Sauna",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "SPA",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Squash",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Swimming Pool",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Table Tennis",
            selected: false,
            checkBoxVisible: true,
          },
          {
            name: "Tennis Court",
            selected: false,
            checkBoxVisible: true,
          },
        ],
        attachedPhotos: [],
        attachedVideos: [],
        inspectionPersonName: "",
        inspectionPersonContact: "",
        inspectionInstruction: "",
        sameAsOwner: false,
      },
      projectsList: [],
      sellerList: [],
      sellerStatusList: [
        "Absolute Owner",
        "One of Owners",
        "Power of attorney",
      ],
      exclusiveList: [
        { name: "Yes", value: true },
        { name: "No", value: false },
      ],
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
      conditionList: ["Brand New", "Refurbished", "Used"],
      viewsList: [
        "Sea View",
        "Mountain View",
        "River View",
        "Paddy Field View",
      ],
      groundTypes: [
        "Cut Cement",
        "Terrazzo",
        "Hardwood",
        "Laminate",
        "Stone",
        "Concrete",
        "Tile",
        "Carpet",
        "Polished Concrete",
        "Other",
      ],
      applicationList: [
        "Residential",
        "Commercial",
        "Semi Commercial",
        "Main Road Facing",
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
      idCode: "",
      idValue: "",
      currencyList: currencyCodes.codes().map((code) => {
        const details = currencyCodes.code(code);
        return {
          code: details.code,
          currency: details.currency,
        };
      }),
      hasError: false,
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
    requiredRentOrSellRule() {
      return [this.requestObj.rentOrSell != "" || "*Required"];
    },
    requiredCategoriesRule() {
      return [this.requestObj.categories.length > 0 || "*Required"];
    },
    isRequired() {
      return (value) => {
        return value !== null && value !== undefined && value !== ""
          ? true
          : "This field is required";
      };
    },
    managementFeeRentTypeRule() {
      return (value) => {
        // Check if managementFee is greater than 0
        if (this.requestObj.rentInformation.managementFee > 0) {
          return (
            !!value ||
            "Management Fee Type is required if Management Fee is greater than 0."
          );
        }
        return true; // No validation needed if managementFee is 0 or less
      };
    },
    managementFeeSellTypeRule() {
      return (value) => {
        // Check if managementFee is greater than 0
        if (this.requestObj.sellInformation.managementFee > 0) {
          return (
            !!value ||
            "Management Fee Type is required if Management Fee is greater than 0."
          );
        }
        return true; // No validation needed if managementFee is 0 or less
      };
    },
    currencyValueTypeRule() {
      return (value) => {
        // Check if managementFee is greater than 0
        if (this.requestObj.sellInformation.currencyValue > 0) {
          return (
            !!value ||
            "Currency Type is required if Currency value is greater than 0."
          );
        }
        return true; // No validation needed if managementFee is 0 or less
      };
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
        this.setRentAndSell(this.getUserDetails.transactionType);
        this.requestObj.rentOrSell = this.getUserDetails.transactionType;
        // if (this.getUserDetails.transactionType == "RENT") {
        //   this.rent = true;
        //   this.setRentAndSell("Rent", true);
        // } else {
        //   this.sell = true;
        //   this.setRentAndSell("Sell", true);
        // }
      } else {
        this.rent = false;
        this.sell = false;
      }
      if (this.requestObj.indoorFeatures.length > 0) {
        this.requestObj.indoorFeatures.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
      }
      if (this.requestObj.otherAmenities.length > 0) {
        this.requestObj.otherAmenities.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
      }
      if (this.requestObj.sportingAndRecreational.length > 0) {
        this.requestObj.sportingAndRecreational.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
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
    removeFloor(idx) {
      this.requestObj.floors.splice(idx, 1);
    },
    isNumberPositive(e) {
      let char = String.fromCharCode(e.keyCode);
      if (/^[0-9]+$/.test(char)) return true;
      else e.preventDefault();
    },
    sellerStatusChanged() {
      this.requestObj.owners = null;
      this.requestObj.note = null;
    },
    sellerChanged() {
      if (this.requestObj.sameAsOwner) {
        this.setContactPerson(this.requestObj.sameAsOwner);
      }
      // this.requestObj.sameAsOwner = false;
      // this.requestObj.inspectionPersonName = "";
      // this.requestObj.inspectionPersonContact = "";
      // this.requestObj.inspectionInstruction = "";
    },
    includeManagementFeeChanged(type) {
      if (type == "rent") {
        if (this.requestObj.rentInformation.includeManagementFee) {
          this.requestObj.rentInformation.managementFeeType = "Monthly";
        } else {
          this.requestObj.rentInformation.managementFeeType = null;
        }
      } else if (type == "sell") {
        if (this.requestObj.sellInformation.includeManagementFee) {
          this.requestObj.sellInformation.managementFeeType = "Monthly";
        } else {
          this.requestObj.sellInformation.managementFeeType = null;
        }
      }
    },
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
    save() {
      this.$refs.formHouseProperty.validate();
      this.scrollIntoErrorField();
      if (
        (!this.idValue || /^\d{5}$/.test(this.idValue)) &&
        this.requestObj.sellerId &&
        this.requestObj.locationCity &&
        this.requestObj.rentOrSell &&
        this.requestObj.categories.length > 0 &&
        this.requestObj.ownership &&
        this.requestObj.furniture &&
        this.requestObj.electricity &&
        this.requestObj.exclusive !== null &&
        this.requestObj.exclusive !== "" &&
        this.validateRentOrSell() &&
        (this.requestObj.floors.length == 0 ||
          (this.requestObj.floors.length > 0 &&
            this.requestObj.floors.find(
              (x) =>
                (x.ground == null && x.name == null) ||
                (x.ground == "" && x.name == "") ||
                (x.ground == undefined && x.name == undefined)
            ) == null))
      ) {
        this.setProcessing(true);
        this.updateActualValue("Save");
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
            this.Alert.error(err.response.data.fault.description, true);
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
          this.requestObj = res.data;
          if (this.requestObj.propertyId) {
            this.splitId(this.requestObj.propertyId);
          }
          if (
            this.requestObj.rentOrSell &&
            this.requestObj.dsDivision &&
            this.requestObj.district &&
            this.requestObj.province &&
            ((this.requestObj.sellInformation &&
              this.requestObj.sellInformation.price > 0) ||
              (this.requestObj.rentInformation &&
                this.requestObj.rentInformation.rentFee > 0)) &&
            this.requestObj.categories.length > 0 &&
            !this.requestObj.rentAgentId &&
            !this.requestObj.sellAgentId
          ) {
            this.getNearestAgentFunction(this.requestObj);
          } else {
            if (this.requestObj.rentOrSell == "SELL") {
              // this.sellAgent = this.sellAgentsList.find(
              //   (item) => item.agentId == this.requestObj.sellAgentId
              // );
              this.requestObj.sellInformation.priceFormatted =
                this.formatProperties(this.requestObj.sellInformation.price);
              this.requestObj.sellInformation.currencyValueFormatted =
                this.formatProperties(
                  this.requestObj.sellInformation.currencyValue
                );
              this.requestObj.sellInformation.managementFeeFormatted =
                this.formatProperties(
                  this.requestObj.sellInformation.managementFee
                );
              this.requestObj.sellInformation.sinkingFundFormatted =
                this.formatProperties(
                  this.requestObj.sellInformation.sinkingFund
                );
              this.getAgent(this.requestObj.sellAgentId, "SELL");
            } else if (this.requestObj.rentOrSell == "RENT") {
              // this.rentAgent = this.rentAgentsList.find(
              //   (item) => item.agentId == this.requestObj.rentAgentId
              // );
              this.requestObj.rentInformation.securityDepositFormatted =
                this.formatProperties(
                  this.requestObj.rentInformation.securityDeposit
                );
              this.requestObj.rentInformation.rentFeeFormatted =
                this.formatProperties(this.requestObj.rentInformation.rentFee);
              this.requestObj.rentInformation.managementFeeFormatted =
                this.formatProperties(
                  this.requestObj.rentInformation.managementFee
                );
              this.requestObj.rentInformation.sinkingFundFormatted =
                this.formatProperties(
                  this.requestObj.rentInformation.sinkingFund
                );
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
          if (this.requestObj.indoorFeatures.length > 0) {
            this.requestObj.indoorFeatures.sort((a, b) =>
              a.name.localeCompare(b.name)
            );
          }
          if (this.requestObj.otherAmenities.length > 0) {
            this.requestObj.otherAmenities.sort((a, b) =>
              a.name.localeCompare(b.name)
            );
          }
          if (this.requestObj.sportingAndRecreational.length > 0) {
            this.requestObj.sportingAndRecreational.sort((a, b) =>
              a.name.localeCompare(b.name)
            );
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
      this.$refs.formHouseProperty.validate();
      this.scrollIntoErrorField();
      if (
        /^\d{5}$/.test(this.idValue) &&
        this.requestObj.sellerId &&
        this.requestObj.locationCity &&
        this.requestObj.rentOrSell &&
        this.requestObj.categories.length > 0 &&
        this.requestObj.ownership &&
        this.requestObj.furniture &&
        this.requestObj.electricity &&
        this.requestObj.exclusive !== null &&
        this.requestObj.exclusive !== "" &&
        this.validateRentOrSell() &&
        (this.requestObj.floors.length == 0 ||
          (this.requestObj.floors.length > 0 &&
            this.requestObj.floors.find(
              (x) =>
                (x.ground == null && x.name == null) ||
                (x.ground == "" && x.name == "") ||
                (x.ground == undefined && x.name == undefined)
            ) == null))
      ) {
        this.setProcessing(true);
        this.updateActualValue("Update");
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
            this.Alert.error(err.response.data.fault.description, true);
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
            {
              property: "own",
              value: this.isfilterByOwn([
                UserRoleEnums.BDE,
                UserRoleEnums.FRANCHISEE,
              ]),
              operator: FilteringOperators.CUSTOM,
              groupingOperator: "AND",
            },
          ],
        },
      };

      Service.getSellersCount(
        options,
        (response) => {
          this.getSellersList(response.data.count);
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00001",
          });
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
            {
              property: "own",
              value: this.isfilterByOwn([
                UserRoleEnums.BDE,
                UserRoleEnums.FRANCHISEE,
              ]),
              operator: FilteringOperators.CUSTOM,
              groupingOperator: "AND",
            },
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
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00001",
          });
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
          this.requestObj.rentInformation.rentFee,
          this.requestObj.categories
        );
      } else if (obj.rentOrSell == "SELL") {
        this.getClosestAgent(
          PropertyTypeEnums.HOUSE,
          obj.rentOrSell,
          this.requestObj.dsDivision,
          this.requestObj.district,
          this.requestObj.province,
          this.requestObj.sellInformation.price,
          this.requestObj.categories
        );
      } else if (obj.rentOrSell == "BOTH") {
        this.getClosestAgent(
          PropertyTypeEnums.HOUSE,
          "RENT",
          this.requestObj.dsDivision,
          this.requestObj.district,
          this.requestObj.province,
          this.requestObj.rentInformation.rentFee,
          this.requestObj.categories
        );
        this.getClosestAgent(
          PropertyTypeEnums.HOUSE,
          "SELL",
          this.requestObj.dsDivision,
          this.requestObj.district,
          this.requestObj.province,
          this.requestObj.sellInformation.price,
          this.requestObj.categories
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
    setRentAndSell(label) {
      this.rentAgent = {};
      this.sellAgent = {};
      this.idCode = "";
      switch (label) {
        // case "Get":
        //   this.rentAgent = {};
        //   this.sellAgent = {};
        //   if (val == "RENT") {
        //     this.rent = true;
        //   } else if (val == "SELL") {
        //     this.sell = true;
        //   } else if (val == "BOTH") {
        //     this.rent = true;
        //     this.sell = true;
        //   }
        //   break;

        case "RENT":
          this.idCode = "LH";
          this.defaultRentInformation();
          if (this.requestObj.sellInformation) {
            delete this.requestObj.sellInformation;
          }
          // if (val == true) {
          //   if (this.sell == true) {
          //     this.requestObj.rentOrSell = "BOTH";
          //   } else {
          //     this.requestObj.rentOrSell = "RENT";
          //   }
          //   if (
          //     this.requestObj.rentOrSell &&
          //     this.requestObj.dsDivision &&
          //     this.requestObj.district &&
          //     this.requestObj.province &&
          //     (this.requestObj.sellInformation.price > 0 ||
          //       this.requestObj.rentInformation.rentFee > 0)
          //   ) {
          //     this.getNearestAgentFunction(this.requestObj);
          //   }
          // } else {
          //   if (this.requestObj.rentInformation) {
          //     delete this.requestObj.rentInformation;
          //   }
          //   if (this.sell == true) {
          //     this.requestObj.rentOrSell = "SELL";
          //     if (
          //       this.requestObj.rentOrSell &&
          //       this.requestObj.dsDivision &&
          //       this.requestObj.district &&
          //       this.requestObj.province &&
          //       (this.requestObj.sellInformation.price > 0 ||
          //         this.requestObj.rentInformation.rentFee > 0)
          //     ) {
          //       this.getNearestAgentFunction(this.requestObj);
          //     }
          //   } else {
          //     this.requestObj.rentOrSell = "";
          //   }
          // }
          break;

        case "SELL":
          this.idCode = "SH";
          this.defaultSellInformation();
          if (this.requestObj.rentInformation) {
            delete this.requestObj.rentInformation;
          }
          // if (val == true) {
          //   if (this.rent == true) {
          //     this.requestObj.rentOrSell = "BOTH";
          //   } else {
          //     this.requestObj.rentOrSell = "SELL";
          //   }
          //   if (
          //     this.requestObj.rentOrSell &&
          //     this.requestObj.dsDivision &&
          //     this.requestObj.district &&
          //     this.requestObj.province &&
          //     (this.requestObj.sellInformation.price > 0 ||
          //       this.requestObj.rentInformation.rentFee > 0)
          //   ) {
          //     this.getNearestAgentFunction(this.requestObj);
          //   }
          // } else {
          //   if (this.rent == true) {
          //     this.requestObj.rentOrSell = "RENT";
          //     if (
          //       this.requestObj.rentOrSell &&
          //       this.requestObj.dsDivision &&
          //       this.requestObj.district &&
          //       this.requestObj.province &&
          //       (this.requestObj.sellInformation.price > 0 ||
          //         this.requestObj.rentInformation.rentFee > 0)
          //     ) {
          //       this.getNearestAgentFunction(this.requestObj);
          //     }
          //   } else {
          //     this.requestObj.rentOrSell = "";
          //   }
          // }
          break;

        default:
          break;
      }
    },

    defaultRentInformation() {
      this.requestObj.rentInformation = {
        paymentStatus: "Balance to be paid",
        onlyForeigners: false,
        minimumTermMonths: 0,
        rentInAdvanceMonth: 0,
        securityDeposit: 0,
        securityDepositFormatted: "",
        rentFee: 0,
        rentFeeFormatted: "",
        includeManagementFee: false,
        managementFee: 0,
        managementFeeFormatted: "",
        managementFeeType: null,
        negotiable: false,
        includingSinkingFund: false,
        sinkingFund: 0,
        sinkingFundFormatted: "",
      };
    },
    defaultSellInformation() {
      this.requestObj.sellInformation = {
        paymentStatus: "Balance to be paid",
        deedStatus: "",
        price: 0,
        priceFormatted: "",
        includeManagementFee: false,
        managementFeeType: null,
        currencyType: null,
        currencyValue: 0,
        currencyValueFormatted: "",
        managementFee: 0,
        managementFeeFormatted: "",
        negotiable: false,
        includingSinkingFund: false,
        sinkingFund: 0,
        sinkingFundFormatted: "",
      };
    },
    onInput(event, transactionType, propertyKey) {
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
      if (transactionType == "SELL") {
        this.requestObj.sellInformation[propertyKey + "Formatted"] = decimal
          ? `${integer}.${decimal}`
          : integer;
        this.requestObj.sellInformation[propertyKey] = parseFloat(input) || 0;
      } else if (transactionType == "RENT") {
        this.requestObj.rentInformation[propertyKey + "Formatted"] = decimal
          ? `${integer}.${decimal}`
          : integer;
        this.requestObj.rentInformation[propertyKey] = parseFloat(input) || 0;
      }
    },
    blockFirstZero(event, transactionType, propertyKey) {
      if (transactionType == "SELL") {
        if (
          this.requestObj.sellInformation[propertyKey + "Formatted"].length ===
            0 &&
          event.key === "0"
        ) {
          event.preventDefault();
        }
      } else if (transactionType == "RENT") {
        if (
          this.requestObj.rentInformation[propertyKey + "Formatted"].length ===
            0 &&
          event.key === "0"
        ) {
          event.preventDefault();
        }
      }
    },
    formatProperties(value) {
      if (value == 0) return "";
      else return Math.round(value).toLocaleString("en-US");
    },
    getClosestAgent(pClass, tType, div, dis, prov, price, categories) {
      const options = {
        data: {
          propertyClass: pClass,
          transactionType: tType,
          dsDivision: div,
          district: dis,
          province: prov,
          price: price,
          categories: categories,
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
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00001",
          });
        }
      );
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
    },
    openDrawer(type) {
      this.tempSelectedAgent = {};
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
    addFloors() {
      this.requestObj.noOfFloors++;
      this.requestObj.floors.push({
        name: "",
        ground: null,
        noOfBedRooms: 0,
        noOfAttachedBathrooms: 0,
        noOfACs: 0,
      });
    },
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

        // case "Floors":
        //   this.requestObj.noOfFloors++;
        //   this.requestObj.floors.push({
        //     name: val,
        //     ground: null,
        //     noOfBedRooms: 0,
        //     noOfAttachedBathrooms: 0,
        //     noOfACs: 0,
        //   });
        //   break;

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
        this.requestObj.localAuthorityArea = item.locations[0].dsDivision;
        if (
          this.requestObj.rentOrSell &&
          this.requestObj.dsDivision &&
          this.requestObj.district &&
          this.requestObj.province &&
          ((this.requestObj.sellInformation &&
            this.requestObj.sellInformation.price > 0) ||
            (this.requestObj.rentInformation &&
              this.requestObj.rentInformation.rentFee > 0)) &&
          this.requestObj.categories.length > 0
        ) {
          this.getNearestAgentFunction(this.requestObj);
        }
      }
    },
    changeDeedSInHand(val) {
      if (val) {
        this.requestObj.sellInformation.deedStatus = "In Hand";
        this.requestObj.sellInformation.paymentStatus = "Fully paid";
      } else {
        this.requestObj.sellInformation.deedStatus = "";
      }
    },
    setPropertyPriceUnfocused(val) {
      // console.log("focused:", val);
      if (!val) {
        // if (this.requestObj.categories.length === 0) {
        //   this.hasError = true;
        // } else {
        //   this.hasError = false;
        // }
        this.$refs.formHouseProperty.validate();
        this.scrollIntoErrorField();
        if (
          this.requestObj.rentOrSell &&
          this.requestObj.dsDivision &&
          this.requestObj.district &&
          this.requestObj.province &&
          ((this.requestObj.sellInformation &&
            this.requestObj.sellInformation.price > 0) ||
            (this.requestObj.rentInformation &&
              this.requestObj.rentInformation.rentFee > 0)) &&
          this.requestObj.categories.length > 0
        ) {
          this.getNearestAgentFunction(this.requestObj);
        }
      } else {
        this.rentAgent = {};
        this.requestObj.rentAgentId = "";
        this.sellAgent = {};
        this.requestObj.sellAgentId = "";
      }
    },
    selectSubCategories() {
      if (this.requestObj.categories.length > 0) this.hasError = false;
      else {
        this.hasError = true;
        this.rentAgent = {};
        this.requestObj.rentAgentId = "";
        this.sellAgent = {};
        this.requestObj.sellAgentId = "";
      }
      if (
        this.requestObj.rentOrSell &&
        this.requestObj.dsDivision &&
        this.requestObj.district &&
        this.requestObj.province &&
        ((this.requestObj.sellInformation &&
          this.requestObj.sellInformation.price > 0) ||
          (this.requestObj.rentInformation &&
            this.requestObj.rentInformation.rentFee > 0)) &&
        this.requestObj.categories.length > 0
      ) {
        this.getNearestAgentFunction(this.requestObj);
      }
    },
    validateRentOrSell() {
      if (this.requestObj.rentOrSell) {
        var valid = false;
        switch (this.requestObj.rentOrSell) {
          case "RENT":
            if (
              this.requestObj.rentAgentId &&
              this.requestObj.rentInformation.rentFee > 0 &&
              (this.requestObj.rentInformation.includeManagementFee
                ? this.requestObj.rentInformation.managementFeeType != null
                  ? true
                  : false
                : this.requestObj.rentInformation.managementFee > 0
                ? this.requestObj.rentInformation.managementFeeType != null
                  ? true
                  : false
                : true)
            ) {
              valid = true;
            }
            break;
          case "SELL":
            if (
              this.requestObj.sellAgentId &&
              this.requestObj.sellInformation.price > 0 &&
              (this.requestObj.sellInformation.includeManagementFee
                ? this.requestObj.sellInformation.managementFeeType != null
                  ? true
                  : false
                : this.requestObj.sellInformation.managementFee > 0
                ? this.requestObj.sellInformation.managementFeeType != null
                  ? true
                  : false
                : true) &&
              (this.requestObj.sellInformation.currencyValue == 0 ||
                (this.requestObj.sellInformation.currencyValue > 0 &&
                  this.requestObj.sellInformation.currencyType))
            ) {
              valid = true;
            }
            break;
          case "BOTH":
            if (
              this.requestObj.rentAgentId &&
              this.requestObj.sellAgentId &&
              this.requestObj.rentInformation.rentFee > 0 &&
              this.requestObj.sellInformation.price > 0 &&
              (this.requestObj.rentInformation.includeManagementFee
                ? this.requestObj.rentInformation.managementFeeType != null
                  ? true
                  : false
                : this.requestObj.rentInformation.managementFee > 0
                ? this.requestObj.rentInformation.managementFeeType != null
                  ? true
                  : false
                : true) &&
              (this.requestObj.sellInformation.includeManagementFee
                ? this.requestObj.sellInformation.managementFeeType != null
                  ? true
                  : false
                : this.requestObj.sellInformation.managementFee > 0
                ? this.requestObj.sellInformation.managementFeeType != null
                  ? true
                  : false
                : true) &&
              (this.requestObj.sellInformation.currencyValue == 0 ||
                (this.requestObj.sellInformation.currencyValue > 0 &&
                  this.requestObj.sellInformation.currencyType))
            ) {
              valid = true;
            }
            break;

          default:
            break;
        }
        return valid;
      }
    },
    setContactPerson(val) {
      if (val) {
        if (this.requestObj.sellerId) {
          var seller = this.sellerList.find(
            (e) => e.sellerId == this.requestObj.sellerId
          );
          //  console.log("seller", seller);
          this.requestObj.inspectionPersonName = seller.fullName;
          this.requestObj.inspectionPersonContact = seller.primaryContactNumber;
        }
      } else {
        this.requestObj.inspectionPersonName = "";
        this.requestObj.inspectionPersonContact = "";
      }
    },
    splitId(val) {
      const input = val;
      const match = input.match(/^([A-Za-z]+)(\d+)$/);

      if (match) {
        const part1 = match[1];
        const part2 = match[2];
        this.idCode = part1;
        this.idValue = part2;
      } else {
        this.idCode = "";
        this.idValue = "";
      }
    },
    updateActualValue(val) {
      if (val == "Save") {
        if (!this.idValue) {
          this.requestObj.propertyId = "";
        } else {
          this.requestObj.propertyId = `${this.idCode}${this.idValue}`;
        }
      } else if (val == "Update") {
        this.requestObj.propertyId = `${this.idCode}${this.idValue}`;
      }
    },
    validateIdValue(value) {
      if (this.id !== "x") {
        if (!/^\d{5}$/.test(value)) {
          return "ID value must be a 5-digit number.";
        }
        return true;
      } else {
        if (value && !/^\d{5}$/.test(value)) {
          return "ID value must be a 5-digit number.";
        }
        return true;
      }
    },
    restrictInput(event) {
      const input = event.target.value.replace(/\D/g, "");
      this.idValue = input.slice(0, 5);
    },
  },
};
</script>

<style scoped>
.selectedAgentRow {
  border-radius: 5px;
  background-color: #f3a2a0;
}
.active-button {
  background-color: white !important;
  color: #0b2f74 !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}

.warning-button {
  background-color: white !important;
  color: #aa0011 !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}
</style>
