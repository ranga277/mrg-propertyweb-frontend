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
          <div
            style="
              background-color: white;
              display: flex;
              flex-direction: column;
              flex: 1 0 auto;
            "
          >
            <v-col class="pb-0">
              <v-form ref="formApartmentProperty">
                <div style="display: flex; flex-direction: column; gap: 10px">
                  <v-row class="rowContainerWrapper d-flex align-center">
                    <v-col class="pa-0" cols="12" md="2">
                      <v-row
                        class="rowContainerWrapper"
                        style="display: flex; align-items: center; gap: 10px"
                      >
                        <div style="display: flex; gap: 5px">
                          Sales Division
                          <div style="color: red">*</div>
                        </div>
                      </v-row>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="2">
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
                          :rules="requiredRadioRule"
                          ref="customValidationRefone"
                        >
                          <div style="display: flex; gap: 10px">
                            <v-radio
                              v-if="
                                checkUserPermissions([
                                  UserRoleEnums.CEO,
                                  UserRoleEnums.MANAGER,
                                  UserRoleEnums.DATA_ENTRY,
                                  UserRoleEnums.STAFF,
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
                                  UserRoleEnums.STAFF,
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
                    </v-col>
                    <v-col class="pa-0" cols="12" md="8">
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
                            :disabled="!requestObj.rentOrSell"
                            class="mr-2 custom-error-field-rounded"
                            label="Rent Franchisee"
                            :model-value="
                              rentAgent.agentId
                                ? rentAgent.salutation + rentAgent.fullName
                                : ''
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
                            :disabled="!requestObj.rentOrSell"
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
                    <v-col class="pa-0" cols="12" md="2">
                      <div style="display: flex; gap: 5px">Property ID</div>
                    </v-col>
                    <v-col cols="12" md="3" class="pa-0">
                      <v-row class="rowContainerWrapper">
                        <v-col class="pa-0" cols="12">
                          <v-text-field
                            :disabled="!requestObj.rentOrSell"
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
                    v-if="requestObj.createdAt"
                    class="rowContainerWrapper d-flex align-center pb-0"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      <div style="display: flex; gap: 5px">Created At</div>
                    </v-col>
                    <v-col cols="12" md="3" class="pa-0">
                      <v-row class="rowContainerWrapper">
                        <v-col class="pa-0" cols="12">
                          {{ getReadableDateTime(requestObj.createdAt) }}
                        </v-col>
                      </v-row>
                    </v-col>
                    <v-col class="pa-0 pl-2" cols="12" md="2">
                      <div style="display: flex; gap: 5px">Updated At</div>
                    </v-col>
                    <v-col cols="12" md="3" class="pa-0">
                      <v-row class="rowContainerWrapper">
                        <v-col class="pa-0" cols="12">
                          {{
                            requestObj.updatedAt == 0
                              ? "---"
                              : getReadableDateTime(requestObj.updatedAt)
                          }}
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>
                  <v-row
                    v-if="requestObj.propertyId?.includes('-')"
                    class="rowContainerWrapper d-flex align-center pb-0"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      <div style="display: flex; gap: 5px">Available At</div>
                    </v-col>
                    <v-col cols="12" md="2" class="pa-0">
                      <v-row class="rowContainerWrapper">
                        <v-col class="pa-0" cols="12">
                          <v-date-input
                            :disabled="!requestObj.rentOrSell"
                            v-model="requestObj.availableAt"
                            label="Select a date"
                            prepend-icon=""
                            variant="outlined"
                            density="compact"
                            append-inner-icon="$calendar"
                            hide-details
                            :hide-actions="true"
                            style="border-radius: 5px"
                          ></v-date-input>
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>

                  <v-row class="rowContainerWrapper d-flex align-center pb-0">
                    <v-col cols="12" md="2" class="pa-0">
                      <div
                        class="pb-2 label-text-style"
                        style="display: flex; gap: 5px"
                      >
                        Source
                        <div style="color: red">*</div>
                      </div>
                    </v-col>
                    <v-col
                      cols="12"
                      md="3"
                      class="pa-0"
                      style="display: flex; align-items: center; gap: 10px"
                    >
                      <v-select
                        :disabled="!requestObj.rentOrSell"
                        class="custom-error-field text-body-2"
                        v-model="requestObj.sourceType"
                        :items="sourceList"
                        placeholder="Select the source"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                        :rules="requiredRule"
                        required
                      ></v-select>
                    </v-col>
                    <v-icon
                      :disabled="!requestObj.rentOrSell"
                      v-if="checkUserPermissions([UserRoleEnums.CEO])"
                      :color="primaryColor"
                      size="30"
                      @click="addNewItem('Source', true)"
                      >mdi-plus</v-icon
                    >
                  </v-row>
                  <v-row class="rowContainerWrapper d-flex align-center">
                    <v-col
                      cols="12"
                      class="pa-0"
                      v-if="requestObj.sourceType == 'Referral'"
                    >
                      <v-row class="rowContainerWrapper d-flex align-center">
                        <v-col cols="12" md="2" class="pa-0 label-text-style">
                          Referral Name & Mobile
                        </v-col>
                        <v-col cols="12" md="1" class="pa-0 label-text-style">
                          <v-select
                            :disabled="!requestObj.rentOrSell"
                            class="custom-error-field"
                            :items="salutationList"
                            v-model="requestObj.sourceData.salutation"
                            density="compact"
                            variant="outlined"
                            bg-color="white"
                            hide-details
                            style="max-width: max-content"
                            :rules="[(value) => !!value || 'Required']"
                            required
                          ></v-select>
                        </v-col>
                        <v-col cols="12" md="6" class="pa-0 label-text-style">
                          <v-text-field
                            :disabled="!requestObj.rentOrSell"
                            placeholder="Name"
                            density="compact"
                            variant="outlined"
                            bg-color="white"
                            v-model="requestObj.sourceData.name"
                            hide-details
                          ></v-text-field>
                        </v-col>
                        <v-col cols="12" md="3" class="pa-0 label-text-style">
                          <v-text-field
                            :disabled="!requestObj.rentOrSell"
                            placeholder="Phone Number"
                            density="compact"
                            variant="outlined"
                            bg-color="white"
                            v-model="requestObj.sourceData.contactNumber"
                            hide-details
                            max-width="125px"
                            v-on:keypress="isNumberPhoneNumber($event)"
                            @paste="
                              (e) =>
                                onPastePhoneNumber(
                                  e,
                                  'requestObj.sourceData.contactNumber'
                                )
                            "
                          ></v-text-field>
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>

                  <v-row
                    class="rowContainerWrapper"
                    v-if="!this.$route.query.id"
                    style="display: flex; align-items: center"
                  >
                    <v-col
                      class="pa-0"
                      style="align-self: center"
                      cols="12"
                      md="2"
                    >
                      <div class="" style="display: flex; gap: 5px">
                        Seller Name
                        <div style="color: red">*</div>
                      </div>
                    </v-col>
                    <v-col
                      class="pa-0"
                      style="display: flex; gap: 10px; align-items: center"
                      cols="12"
                      md="10"
                    >
                      <v-text-field
                        :disabled="!requestObj.rentOrSell"
                        class="main-txt-color-class custom-error-field"
                        hide-details
                        variant="solo"
                        density="compact"
                        bg-color="#E5322C1A"
                        v-model="sellerName"
                        :rules="requiredRule"
                        required
                        readonly
                      >
                      </v-text-field>
                      <v-btn
                        :disabled="!requestObj.rentOrSell"
                        class="pa-3 main-txt-color-class"
                        variant="outlined"
                        style="
                          font-weight: 600;
                          display: flex;
                          background-color: white;
                        "
                        hide-details
                        @click="goToSellerPage"
                      >
                        Edit Seller
                      </v-btn>
                      <!-- <v-select
                        class="main-txt-color-class custom-error-field"
                        hide-details
                        placeholder="Select Seller"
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
                      </v-select> -->
                    </v-col>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    v-if="
                      !this.$route.query.id &&
                      !checkUserPermissions([UserRoleEnums.FRANCHISEE]) &&
                      requestObj.sellerMobile
                    "
                    style="display: flex; align-items: center"
                  >
                    <v-col
                      class="pa-0"
                      style="align-self: center"
                      cols="12"
                      md="2"
                    >
                      <div class="" style="display: flex; gap: 5px">
                        Seller Mobile
                      </div>
                    </v-col>
                    <v-col
                      class="pa-0"
                      style="display: flex; gap: 10px; align-items: center"
                      cols="12"
                      md="3"
                    >
                      <v-text-field
                        :disabled="!requestObj.rentOrSell"
                        class="main-txt-color-class custom-error-field"
                        hide-details
                        variant="solo"
                        density="compact"
                        bg-color="#E5322C1A"
                        v-model="requestObj.sellerMobile"
                        :rules="requiredRule"
                        required
                        readonly
                      >
                      </v-text-field>
                    </v-col>
                  </v-row>
                  <v-row class="rowContainerWrapper">
                    <v-col class="pa-0" cols="12" md="2">
                      <div class="" style="display: flex; gap: 5px">
                        Seller Status
                        <div style="color: red">*</div>
                      </div>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-select
                        :disabled="!requestObj.rentOrSell"
                        class="custom-error-field"
                        hide-details
                        placeholder="Select Seller Status"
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
                            label="Power of Attorney"
                            value="Power of Attorney"
                          ></v-radio>
                        </div>
                      </v-radio-group> -->
                    </v-col>
                    <v-col
                      class="pa-0"
                      cols="12"
                      md="2"
                      v-if="
                        requestObj.ownership == 'Joint Owners' ||
                        requestObj.ownership == 'Power of Attorney'
                      "
                    >
                      <v-row class="rowContainerWrapper" size="30">
                        <!-- <v-icon color="primary" style="cursor: pointer"
                        >mdi-plus</v-icon
                      > -->
                        <v-icon
                          :disabled="!requestObj.rentOrSell"
                          :color="primaryColor"
                          style="cursor: pointer"
                          @click="addOwners"
                          class="ml-2"
                          >mdi-plus</v-icon
                        >
                        <div>Owners</div>
                      </v-row>
                    </v-col>
                  </v-row>
                  <v-row
                    v-if="
                      requestObj.ownership == 'Joint Owners' ||
                      requestObj.ownership == 'Power of Attorney'
                    "
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2"> </v-col>
                    <v-col class="pa-0" cols="12" md="10">
                      <div
                        v-for="(item, index) in owners"
                        :key="index"
                        style="display: flex; align-items: center; gap: 10px"
                      >
                        <v-select
                          :disabled="!requestObj.rentOrSell"
                          class="mb-2"
                          :items="salutationList"
                          v-model="item.salutation"
                          density="compact"
                          :readonly="item.primarySeller"
                          variant="outlined"
                          bg-color="white"
                          hide-details
                          style="max-width: 100px"
                        ></v-select>
                        <v-text-field
                          :disabled="!requestObj.rentOrSell"
                          class="mb-2"
                          placeholder="Owner Name"
                          density="compact"
                          variant="outlined"
                          bg-color="white"
                          v-model="item.name"
                          hide-details
                          style="max-width: 300px"
                          :readonly="item.primarySeller"
                          @click="checkPrimarySellerDetails(item.primarySeller)"
                        ></v-text-field>
                        <v-text-field
                          :disabled="!requestObj.rentOrSell"
                          class="mb-2"
                          :placeholder="'Contact Number'"
                          density="compact"
                          variant="outlined"
                          v-model="item.contactNumber"
                          bg-color="white"
                          hide-details
                          style="max-width: 200px"
                          :readonly="item.primarySeller"
                          @click="checkPrimarySellerDetails(item.primarySeller)"
                          v-on:keypress="isNumberPhoneNumber($event)"
                          @paste="
                            (e) =>
                              onPastePhoneNumber(
                                e,
                                `owners[${index}].contactNumber`
                              )
                          "
                        ></v-text-field>
                        <v-text-field
                          :disabled="!requestObj.rentOrSell"
                          class="mb-2"
                          type="Email"
                          placeholder="Owner Email"
                          density="compact"
                          variant="outlined"
                          bg-color="white"
                          v-model="item.email"
                          hide-details
                          :readonly="item.primarySeller"
                          style="max-width: 300px"
                          @click="checkPrimarySellerDetails(item.primarySeller)"
                        ></v-text-field>
                        <v-icon
                          class="mb-2"
                          :color="primaryColor"
                          @click="clearOwner(index)"
                          :disabled="owners.length < 2 || !requestObj.rentOrSell"
                          >mdi-close</v-icon
                        >
                      </div>
                      <!-- <v-col cols="12" md="7" class="pb-0">
                    <div
                      class="pb-2"
                      style="display: flex; align-items: center; gap: 3%"
                    >
                      <div class="label-text-style">Other Numbers</div>
                      <v-icon
                        :color="primaryColor"
                        style="cursor: pointer"
                        @click="addOtherContacts"
                        >mdi-plus</v-icon
                      >
                    </div>
                    
                  </v-col> -->
                    </v-col>
                  </v-row>
                  <v-row
                    v-if="requestObj.ownership == 'Power of Attorney'"
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      <v-row class="rowContainerWrapper">
                        <!-- <v-icon color="primary" style="cursor: pointer"
                        >mdi-plus</v-icon
                      > -->
                        <div>Note</div>
                      </v-row>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-text-field
                        :disabled="!requestObj.rentOrSell"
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
                    <v-col class="pa-0" cols="12" md="2">
                      <div class="" style="display: flex; gap: 5px">
                        Exclusive Property
                        <div style="color: red">*</div>
                      </div>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-row
                        class="rowContainerWrapper"
                        style="display: flex; justify-content: flex-end"
                      >
                        <v-select
                          :disabled="!requestObj.rentOrSell"
                          class="custom-error-field"
                          hide-details
                          placeholder="Select Exclusive Status"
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
                    <v-col class="pa-0" cols="12" md="2">
                      <div style="display: flex; gap: 5px">
                        Property Sub Categories
                        <!-- {{ requestObj.category }} -->
                        <div style="color: red">*</div>
                      </div>
                    </v-col>
                    <v-col class="pa-0 custom-error-field" cols="12" md="10">
                      <div
                        style="
                          display: flex;
                          gap: 5px;
                          flex-wrap: wrap;
                          font-size: 15px;
                        "
                      >
                        <div
                          v-for="(item, idx) in filterCategoryList(
                            categoryList
                          )"
                          :key="idx"
                          style="
                            display: flex;
                            gap: 10px;
                            align-items: center;
                            width: fit-content;
                          "
                        >
                          <v-checkbox
                            :disabled="!requestObj.rentOrSell"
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
                    </v-col>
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
                  <!-- <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="3">
                      <v-row class="rowContainerWrapper" style="display: flex">
                        <v-checkbox
                          :disabled="!requestObj.rentOrSell"
                          hide-details
                          :color="primaryColor"
                          v-model="requestObj.recommended"
                          density="compact"
                          label="Recommended"
                        ></v-checkbox>
                      </v-row>
                    </v-col>
                  </v-row> -->
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center; flex: 0"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      <v-row class="rowContainerWrapper d-flex align-center">
                        <div style="display: flex; gap: 5px">
                          Project
                          <div style="color: red">*</div>
                        </div>

                        <!-- <div
                        class="ml-2"
                        style="display: flex; justify-content: flex-start"
                      >
                        <v-btn
                          class="pa-3 main-txt-color-class"
                          variant="outlined"
                          style="
                            font-weight: 600;
                            display: flex;
                            background-color: white;
                          "
                          hide-details
                          @click="goToNewClientPage"
                        >
                          <v-icon class="mr-3">mdi-plus-box</v-icon>
                          New Project
                        </v-btn>
                      </div> -->
                      </v-row>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-autocomplete
                        :disabled="!requestObj.rentOrSell"
                        class="custom-error-field"
                        hide-details
                        variant="outlined"
                        density="compact"
                        placeholder="Select Project"
                        v-model="requestObj.projectId"
                        @update:modelValue="changeProject"
                        :items="projectsList"
                        item-title="nameWithId"
                        item-value="projectId"
                        :rules="requiredNotNullRule"
                        required
                        ref="customValidationReffour"
                      >
                        Project
                      </v-autocomplete>
                    </v-col>
                    <v-col class="pa-0 pl-4" cols="12" md="2">
                      <v-row
                        class="rowContainerWrapper d-flex align-center"
                        v-if="
                          Object.keys(selectedProject).length > 0 &&
                          towerList.length > 0
                        "
                      >
                        <div class="" style="display: flex; gap: 5px">
                          Tower Number or Name
                          <div style="color: red">*</div>
                        </div>
                      </v-row>
                      <!-- <v-btn
                        v-if="
                          selectedProject &&
                          Object.keys(selectedProject).length > 0
                        "
                        @click="toggleProjectDetails"
                      >
                        View Project Details
                      </v-btn> -->
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-select
                        :disabled="!requestObj.rentOrSell"
                        v-if="
                          Object.keys(selectedProject).length > 0 &&
                          towerList.length > 0
                        "
                        class="custom-error-field"
                        v-model="requestObj.towerNoOrName"
                        density="compact"
                        placeholder="Select Tower"
                        hide-details
                        variant="outlined"
                        :items="towerList"
                        @update:modelValue="getNoOfFloorsAndUnits(false)"
                        required
                        :rules="requiredRule"
                        ref="customValidationReffive"
                      >
                      </v-select>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="4">
                      <div style="display: flex; gap: 10px">
                        <v-checkbox
                          :disabled="!requestObj.rentOrSell"
                          v-if="requestObj.towerNoOrName"
                          hide-details
                          :color="primaryColor"
                          v-model="requestObj.isLocationCanShare"
                          density="compact"
                          label="Can share Location"
                        ></v-checkbox>
                        <v-checkbox
                          :disabled="!requestObj.rentOrSell"
                          hide-details
                          :color="primaryColor"
                          v-model="requestObj.locationVerified"
                          density="compact"
                          label="Location Verified"
                        ></v-checkbox>
                      </div>
                    </v-col>
                  </v-row>
                  <v-row
                    :disabled="!requestObj.rentOrSell"
                    v-if="
                      selectedProject &&
                      Object.keys(selectedProject).length > 0 &&
                      (towerList.length == 0 ||
                        (towerList.length > 0 && requestObj.towerNoOrName))
                    "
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
                    <v-icon
                      v-if="showProjectDetails"
                      @click.stop="toggleProjectDetails"
                    >
                      mdi-chevron-up
                    </v-icon>
                    <v-icon v-else @click.stop="toggleProjectDetails">
                      mdi-chevron-down
                    </v-icon>
                  </v-row>
                  <v-row
                    v-if="
                      showProjectDetails &&
                      selectedProject &&
                      Object.keys(selectedProject).length > 0 &&
                      (towerList.length == 0 ||
                        (towerList.length > 0 && requestObj.towerNoOrName))
                    "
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
                      :projectRequestObj="selectedProject"
                      :selectedTower="requestObj.towerNoOrName"
                    />
                  </v-row>

                  <!-- <v-row
                    class="rowContainerWrapper"
                    v-if="requestObj.projectId == ''"
                  >
                    <v-col
                      class="pa-0"
                      style="display: flex; flex-direction: column; gap: 10px"
                    >
                      <div class="mr-2">Location Pin:</div>
                      <v-row class="rowContainerWrapper">
                        <v-text-field
                          class="custom-error-field"
                          v-model="requestObj.locationCity"
                          placeholder="City"
                          density="compact"
                          variant="outlined"
                          bg-color="white"
                          hide-details
                          readonly
                          :rules="requiredRule"
                          required
                        ></v-text-field>
                        <v-text-field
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
                  </v-row> -->
                </div>
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0" cols="12" md="3">
                    <v-row class="rowContainerWrapper" style="display: flex">
                      <v-checkbox
                        :disabled="!requestObj.rentOrSell"
                        hide-details
                        :color="primaryColor"
                        v-model="requestObj.caRequired"
                        density="compact"
                        label="Commission Agreement Required"
                      ></v-checkbox>
                    </v-row>
                  </v-col>
                  <v-col class="pa-0" cols="12" md="3" >
                    
                      <v-select v-show="requestObj.caRequired"
                        v-model="requestObj.caType"
                       class="custom-error-field"
                        density="compact"
                        variant="outlined"
                        hide-details
                        :items="caTypes"
                        placeholder="Select Commission Agreement Type"
                        required
                        :rules="requiredRule"
                      >

                      </v-select>

                  </v-col>
                </v-row>
                <div
                  v-if="
                    requestObj.status !== PropertyStatusEnums.REGISTERED &&
                    this.id != 'x'
                  "
                >
                  <v-row
                    class="rowContainerWrapper pt-2"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      Commission Agreement Status
                    </v-col>
                    <v-col class="pa-0" cols="12" md="4">
                      <div
                        style="
                          display: flex;
                          gap: 5px;
                          flex-wrap: wrap;
                          font-size: 15px;
                        "
                      >
                        <div
                          style="
                            display: flex;
                            gap: 10px;
                            align-items: center;
                            width: fit-content;
                          "
                        >
                          <v-checkbox
                            :color="primaryColor"
                            v-model="isCommissionAgreementSent"
                            :disabled="
                              isCommissionAgreementInformed ||
                              isCommissionAgreementSigned || 
                              !requestObj.rentOrSell
                            "
                            label="Sent"
                            hide-details
                            density="compact"
                            @update:modelValue="
                              updateCommissionAgreementMethod(
                                isCommissionAgreementSent,
                                'Sent'
                              )
                            "
                          ></v-checkbox>
                          <v-checkbox
                            :color="primaryColor"
                            v-model="isCommissionAgreementInformed"
                            :disabled="
                              !isCommissionAgreementSent ||
                              isCommissionAgreementSigned ||
                              !requestObj.rentOrSell
                            "
                            label="Informed"
                            hide-details
                            density="compact"
                            @update:modelValue="
                              updateCommissionAgreementMethod(
                                isCommissionAgreementInformed,
                                'Informed'
                              )
                            "
                          ></v-checkbox>
                          <v-checkbox
                            :color="primaryColor"
                            v-model="isCommissionAgreementSigned"
                            :disabled="
                              !isCommissionAgreementSent ||
                              !isCommissionAgreementInformed ||
                              !requestObj.commissionAgreementInformedMethod ||
                              !requestObj.rentOrSell
                            "
                            label="Signed"
                            hide-details
                            density="compact"
                            @update:modelValue="
                              updateCommissionAgreementMethod(
                                isCommissionAgreementSigned,
                                'Signed'
                              )
                            "
                          ></v-checkbox>
                        </div>
                      </div>
                    </v-col>
                     <v-col class="pa-0" cols="12" md="3">
                          <v-select v-show="isCommissionAgreementSigned"
                          v-model="requestObj.caStatusType"
                       class="custom-error-field"
                        density="compact"
                        variant="outlined"
                        hide-details
                        :items="caTypes"
                        placeholder="Select Commission Agreement Type"
                        required
                       :rules="requiredRule"

                      

                      >
                    
                      </v-select>
                      

                    </v-col>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper pt-2"
                    style="display: flex; align-items: center"
                    v-if="isCommissionAgreementInformed"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      Commission Agreement Informed Method
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-select
                        class="custom-error-field"
                        density="compact"
                        variant="outlined"
                        hide-details
                        :disabled="isCommissionAgreementSigned || !requestObj.rentOrSell"
                        v-model="requestObj.commissionAgreementInformedMethod"
                        :items="['Mobile Call', 'Whatsapp']"
                        placeholder="Select Commission Agreement Informed Method"
                        :error="commissionAgreementInformedMethodError"
                        @update:modelValue="
                          validateCommissionAgreementInformedMethod
                        "
                      >
                      </v-select>
                    </v-col>
                  </v-row>
                </div>
                <v-row
                  class="rowContainerWrapper pt-2"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0" cols="12" md="2">
                    Property Inspection Status
                  </v-col>
                  <v-col class="pa-0" cols="12" md="3">
                    <v-select
                      :disabled="!requestObj.rentOrSell"
                      density="compact"
                      variant="outlined"
                      hide-details
                      clearable
                      v-model="requestObj.propertyInspectionStatus"
                      :items="['Done', 'Dispensed With', 'Required']"
                      placeholder="Select Property Inspection Status"
                    >
                    </v-select>
                  </v-col>
                  <v-col
                    v-if="
                      requestObj.propertyInspectionStatus == 'Done' ||
                      requestObj.propertyInspectionStatus == 'Required'
                    "
                    class="pa-0 ml-4"
                    cols="12"
                    md="2"
                  >
                    Inspection User
                  </v-col>
                  <v-col
                    v-if="
                      requestObj.propertyInspectionStatus == 'Done' ||
                      requestObj.propertyInspectionStatus == 'Required'
                    "
                    class="pa-0 ml-n8"
                    cols="12"
                    md="3"
                  >
                    <v-select
                      :disabled="!requestObj.rentOrSell"
                      v-model="inspectionUser"
                      :items="staffList"
                      item-value="id"
                      item-title="displayText"
                      density="compact"
                      variant="outlined"
                      hide-details
                      :readonly="requestObj.propertyInspectionStatus == 'Done'"
                    ></v-select>
                  </v-col>
                </v-row>
                <div
                  v-if="
                    requestObj.status !== PropertyStatusEnums.REGISTERED &&
                    this.id != 'x'
                  "
                >
                  <v-row
                    class="rowContainerWrapper pt-2"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      Property Grade
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-select
                        :disabled="!requestObj.rentOrSell"
                        density="compact"
                        variant="outlined"
                        hide-details
                        v-model="requestObj.propertyGrade"
                        :items="['High', 'Medium', 'Low']"
                        placeholder="Select Property Grade"
                      >
                      </v-select>
                    </v-col>
                  </v-row>
                  <!-- <v-row
                    class="rowContainerWrapper pt-2"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      Promotional Target Budget
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-text-field
                        v-model="requestObj.promotionalTargetBudgetFormatted"
                        label=""
                        variant="outlined"
                        density="compact"
                        persistent-counter
                        placeholder=""
                        bg-color="white"
                        hide-details
                        v-on:keypress="
                          blockFirstZero(
                            $event,
                            'PROMOTIONAL_TARGET_BUDGET',
                            'promotionalTargetBudget'
                          )
                        "
                        @input="
                          onInput(
                            $event,
                            'PROMOTIONAL_TARGET_BUDGET',
                            'promotionalTargetBudget'
                          )
                        "
                      ></v-text-field>
                    </v-col>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper pt-2"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      Promotional Deadline
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-date-input
                        v-model="requestObj.promotionDeadline"
                        label="Select a date"
                        prepend-icon=""
                        variant="outlined"
                        density="compact"
                        append-inner-icon="$calendar"
                        hide-details
                        :hide-actions="true"
                        style="border-radius: 5px"
                      ></v-date-input>
                    </v-col>
                  </v-row> -->
                </div>

                <v-row
                  class="rowContainerWrapper my-2"
                  style="
                    font-size: 20px;
                    font-weight: bold;
                    border-bottom: 1px solid black;
                  "
                >
                  Unit Details
                  <!-- {{ requestObj }} -->
                </v-row>
                <div style="display: flex; flex-direction: column; gap: 10px">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      <div class="" style="display: flex; gap: 5px">
                        Tower Number or Name
                      </div>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-text-field
                        class="custom-error-field"
                        v-model="requestObj.towerNoOrName"
                        density="compact"
                        hide-details
                        variant="outlined"
                        :disabled="Object.keys(selectedProject).length == 0 || !requestObj.rentOrSell"
                        :readonly="
                          Object.keys(selectedProject).length > 0 &&
                          towerList.length > 0
                        "
                      >
                      </v-text-field>
                      <!-- <v-select
                          v-model="requestObj.towerNoOrName"
                          density="compact"
                          hide-details
                          variant="outlined"
                          :items="towerList"
                          readonly
                          @update:model-value="getNoOfFloorsAndUnits(false)"
                        >
                        </v-select> -->
                    </v-col>
                    <v-col
                      v-if="requestObj.towerNoOrName"
                      class="pa-0 pl-4"
                      cols="12"
                      md="3"
                      style="align-self: center"
                    >
                      <li
                        style="font-weight: bold"
                        :style="{ color: primaryColor }"
                      >
                        Tower Age : {{ age }}
                      </li>
                    </v-col>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2"> Unit Number </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-text-field
                        :disabled="!requestObj.rentOrSell"
                        v-model="requestObj.unitNo"
                        density="compact"
                        hide-details
                        variant="outlined"
                        placeholder="Enter Unit Number"
                      >
                      </v-text-field>
                    </v-col>
                  </v-row>

                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      <div class="" style="display: flex; gap: 5px">
                        Floor Number
                        <div style="color: red">*</div>
                      </div>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="1">
                      <v-autocomplete
                        class="custom-error-field"
                        v-if="towerList.length > 0"
                        v-model.number="requestObj.floorNo"
                        density="compact"
                        hide-details
                        variant="outlined"
                        :items="floorList"
                        :disabled="Object.keys(selectedProject).length == 0 || !requestObj.rentOrSell"
                        required
                        :rules="requiredRule"
                        placeholder="Enter Floor Number"
                      >
                      </v-autocomplete>
                      <v-text-field
                        v-else
                        v-model.number="requestObj.floorNo"
                        type="number"
                        min="0"
                        density="compact"
                        hide-details
                        variant="outlined"
                        placeholder="Enter Floor Number"
                        :disabled="Object.keys(selectedProject).length == 0 || !requestObj.rentOrSell"
                        v-on:keypress="isNumberPositive($event)"
                        @blur="setDefaultZero('floorNo')"
                      >
                      </v-text-field>
                    </v-col>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      Number of Units on the Floor
                    </v-col>
                    <v-col class="pa-0" cols="12" md="1">
                      <v-text-field
                        :disabled = "!requestObj.rentOrSell"
                        v-model.number="requestObj.noOfUnitsOnFloor"
                        density="compact"
                        type="number"
                        min="0"
                        hide-details
                        variant="outlined"
                        v-on:keypress="isNumberPositive($event)"
                        @blur="setDefaultZero('noOfUnitsOnFloor')"
                      >
                      </v-text-field>
                    </v-col>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      Number of Rooms
                    </v-col>
                    <v-col class="pa-0" cols="12" md="1">
                      <v-text-field
                        :disabled = "!requestObj.rentOrSell"
                        v-model.number="requestObj.noOfRooms"
                        density="compact"
                        type="number"
                        min="0"
                        hide-details
                        variant="outlined"
                        v-on:keypress="isNumberPositive($event)"
                        @blur="setDefaultZero('noOfRooms')"
                      >
                      </v-text-field>
                    </v-col>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2"> Number of A/C </v-col>
                    <v-col class="pa-0" cols="12" md="1">
                      <v-text-field
                        :disabled = "!requestObj.rentOrSell"
                        v-model.number="requestObj.noOfACs"
                        density="compact"
                        type="number"
                        min="0"
                        hide-details
                        variant="outlined"
                        v-on:keypress="isNumberPositive($event)"
                        @blur="setDefaultZero('noOfACs')"
                      >
                      </v-text-field>
                    </v-col>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      Attached Bathrooms
                    </v-col>
                    <v-col class="pa-0" cols="12" md="1">
                      <v-text-field
                        :disabled = "!requestObj.rentOrSell"
                        v-model.number="requestObj.noOfAttachedBathrooms"
                        density="compact"
                        type="number"
                        min="0"
                        hide-details
                        variant="outlined"
                        v-on:keypress="isNumberPositive($event)"
                        @blur="setDefaultZero('noOfAttachedBathrooms')"
                      >
                      </v-text-field>
                    </v-col>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      Common Bathrooms
                    </v-col>
                    <v-col class="pa-0" cols="12" md="1">
                      <v-text-field
                        :disabled = "!requestObj.rentOrSell"
                        v-model.number="requestObj.noOfCommonBathrooms"
                        density="compact"
                        type="number"
                        min="0"
                        hide-details
                        variant="outlined"
                        v-on:keypress="isNumberPositive($event)"
                        @blur="setDefaultZero('noOfCommonBathrooms')"
                      >
                      </v-text-field>
                    </v-col>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      Unit Area Sqft
                    </v-col>
                    <v-col class="pa-0" cols="12" md="1">
                      <v-text-field
                        :disabled = "!requestObj.rentOrSell"
                        hide-details
                        variant="outlined"
                        v-model.number="requestObj.unitAreaSqft"
                        type="number"
                        min="0"
                        density="compact"
                        v-on:keypress="isNumberPositive($event)"
                        @blur="setDefaultZero('unitAreaSqft')"
                      >
                      </v-text-field>
                    </v-col>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      Number of Balconies
                    </v-col>
                    <v-col class="pa-0" cols="12" md="1">
                      <v-text-field
                        :disabled = "!requestObj.rentOrSell"
                        v-model.number="requestObj.noOfBalconies"
                        density="compact"
                        type="number"
                        min="0"
                        hide-details
                        variant="outlined"
                        v-on:keypress="isNumberPositive($event)"
                        @blur="setDefaultZero('noOfBalconies')"
                      >
                      </v-text-field>
                    </v-col>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      Unit Direction
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-select
                        :disabled = "!requestObj.rentOrSell"
                        density="compact"
                        variant="outlined"
                        hide-details
                        v-model="requestObj.unitDirection"
                        :items="[
                          'North',
                          'West',
                          'East',
                          'South',
                          'North East',
                          'North West',
                          'South East',
                          'South West',
                        ]"
                        placeholder="Select Unit Direction"
                      >
                      </v-select>
                    </v-col>
                  </v-row>

                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2"> Condition </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-select
                        :disabled = "!requestObj.rentOrSell"
                        density="compact"
                        variant="outlined"
                        hide-details
                        v-model="requestObj.condition"
                        :items="['Brand New', 'Refurbished', 'Used']"
                        placeholder="Select Condition"
                      >
                      </v-select>
                    </v-col>
                  </v-row>

                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2"> Views </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-combobox
                        :disabled = "!requestObj.rentOrSell"
                        density="compact"
                        variant="outlined"
                        hide-details
                        multiple
                        placeholder="Views"
                        v-model="requestObj.views"
                        :items="[
                          'Sea View',
                          'Mountain View',
                          'River View',
                          'Paddy Field View',
                        ]"
                        :item-color="primaryColor"
                      ></v-combobox>
                    </v-col>
                  </v-row>

                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      Occupied Status
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-select
                        :disabled = "!requestObj.rentOrSell"
                        density="compact"
                        variant="outlined"
                        hide-details
                        v-model="requestObj.occupation"
                        :items="['Vacant', 'Owner Occupied', 'Rented']"
                        placeholder="Select Occupied Status"
                      >
                      </v-select>
                    </v-col>
                  </v-row>

                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      <div style="display: flex; gap: 5px">
                        Furnished
                        <!-- <div style="color: red">*</div> -->
                      </div>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-select
                        :disabled = "!requestObj.rentOrSell"
                        class="custom-error-field"
                        hide-details
                        placeholder="Select Furniture Type"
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
                          {
                            name: 'Fully Furnished',
                            value: 'Fully Furnished',
                          },
                        ]"
                        v-model="requestObj.furniture"
                        item-title="name"
                        item-value="value"
                      >
                      </v-select>
                    </v-col>
                  </v-row>

                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      <v-checkbox
                        :disabled = "!requestObj.rentOrSell"
                        v-model="requestObj.maidRoom"
                        hide-details
                        density="compact"
                        label="Maid room"
                        :color="primaryColor"
                      >
                      </v-checkbox>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="2">
                      <v-checkbox
                        :disabled = "!requestObj.rentOrSell"
                        v-model="requestObj.maidToiletAndBathroom"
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
                    <v-col class="pa-0" cols="12" md="2">
                      Number of Parking(Assigned)
                    </v-col>
                    <v-col class="pa-0" cols="12" md="1">
                      <v-text-field
                        :disabled = "!requestObj.rentOrSell"
                        v-model.number="requestObj.noOfParkings"
                        density="compact"
                        @update:model-value="
                          addOrRemoveParking(requestObj.noOfParkings)
                        "
                        variant="outlined"
                        type="number"
                        min="0"
                        hide-details
                        v-on:keypress="isNumberPositive($event)"
                        @blur="setDefaultZero('noOfParkings')"
                      >
                      </v-text-field>
                    </v-col>
                  </v-row>
                  <div
                    v-for="(item, n) in requestObj.parkings"
                    :key="n"
                    style="display: flex; flex-direction: column; gap: 10px"
                    class="main-v-card-border-color-class pa-2 list-wrapper-background-color"
                  >
                    <v-row
                      class="rowContainerWrapper"
                      style="display: flex; align-items: center"
                    >
                      <v-col class="pa-0" cols="12" md="3">
                        <v-radio-group
                          :disabled = "!requestObj.rentOrSell"
                          v-model="item.covered"
                          inline
                          hide-details
                          density="compact"
                          bg-color="white"
                          :color="primaryColor"
                        >
                          <v-radio label="Covered" value="Covered"></v-radio>
                          <v-radio
                            class="ml-2"
                            label="Uncovered"
                            value="Uncovered"
                          ></v-radio>
                        </v-radio-group>
                      </v-col>
                      <v-col class="pa-0" cols="12" md="4">
                        <v-row
                          class="rowContainerWrapper"
                          style="display: flex; align-items: center; gap: 10px"
                        >
                          Slot Identification
                          <v-text-field
                            :disabled = "!requestObj.rentOrSell"
                            v-model="item.identification"
                            variant="outlined"
                            hide-details
                            density="compact"
                            bg-color="white"
                            placeholder="Enter Slot Identification"
                          ></v-text-field>
                        </v-row>
                      </v-col>
                    </v-row>
                  </div>
                  <v-row class="rowContainerWrapper">
                    <v-col class="px-0 pt-0">
                      <div v-if="requestObj.rentOrSell == 'RENT'">
                        <v-row
                          class="rowContainerWrapper my-2"
                          style="
                            font-size: 20px;
                            font-weight: bold;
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
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                          >
                            <v-col class="pa-0" cols="12" md="2">
                              <div>Foreigners Only</div>
                            </v-col>
                            <v-col class="pa-0" cols="12" md="3">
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
                            <v-col class="pa-0" cols="12" md="2">
                              <div style="display: flex; gap: 5px">
                                Minimum Term
                                <div style="color: red">*</div>
                              </div>
                            </v-col>
                            <v-col class="pa-0" cols="12" md="2">
                              <v-row
                                class="rowContainerWrapper"
                                style="display: flex; align-items: center"
                              >
                                <v-text-field
                                  class="custom-error-field"
                                  type="number"
                                  min="12"
                                  v-model.number="
                                    requestObj.rentInformation.minimumTermMonths
                                  "
                                  density="compact"
                                  placeholder="Enter Minimum Term"
                                  hide-details
                                  variant="outlined"
                                  :rules="[
                                    (value) =>
                                      value >= 12 ||
                                      'Value must be at least 12',
                                  ]"
                                  @update:focused="enforceMinValue"
                                >
                                </v-text-field>
                                <!-- <v-select
                                  class="mr-2"
                                  hide-details
                                  variant="outlined"
                                  v-model.number="
                                    requestObj.rentInformation.minimumTermMonths
                                  "
                                  density="compact"
                                  :items="[
                                    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
                                  ]"
                                  placeholder="Select Minimum Term"
                                >
                                </v-select> -->
                              </v-row>
                            </v-col>
                            <v-col class="pa-0" cols="12" md="1">
                              <v-row
                                class="rowContainerWrapper"
                                style="
                                  display: flex;
                                  align-items: center;
                                  justify-content: flex-end;
                                "
                              >
                                <div>Months</div>
                              </v-row>
                            </v-col>
                          </v-row>
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                          >
                            <v-col class="pa-0" cols="12" md="2">
                              <div>Rent in Advance</div>
                            </v-col>
                            <v-col class="pa-0" cols="12" md="2">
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
                                  placeholder="Select Rent in Advance"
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
                            <v-col class="pa-0" cols="12" md="2">
                              <div>Security Deposit</div>
                            </v-col>
                            <v-col class="pa-0" cols="12" md="3">
                              <v-text-field
                                v-model="
                                  requestObj.rentInformation
                                    .securityDepositFormatted
                                "
                                density="compact"
                                placeholder="Enter Security Deposit Amount"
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
                            <v-col class="pa-0" cols="12" md="2">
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
                              </v-row>
                            </v-col>
                            <v-col class="pa-0" cols="12" md="3">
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
                                    requestObj.rentInformation.rentFeeFormatted
                                  "
                                  density="compact"
                                  hide-details
                                  placeholder="Enter Rent Fee Amount"
                                  variant="outlined"
                                  @update:focused="setPropertyPriceUnfocused"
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
                              </v-row>
                            </v-col>
                            <v-col class="pa-0 pl-4" cols="12" md="7">
                              <div
                                style="
                                  display: flex;
                                  align-items: center;
                                  gap: 3%;
                                "
                              >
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
                                <v-radio-group
                                  class="custom-error-field"
                                  v-model="
                                    requestObj.rentInformation.negotiable
                                  "
                                  inline
                                  hide-details
                                  density="compact"
                                  :color="primaryColor"
                                  required
                                  :rules="requiredRadioRule"
                                >
                                  <div
                                    style="
                                      display: flex;
                                      align-items: center;
                                      flex: 1;
                                      gap: 20px;
                                    "
                                  >
                                    <div style="display: flex; gap: 5px">
                                      Negotiable
                                      <div style="color: red">*</div>
                                    </div>
                                    <v-radio
                                      label="Yes"
                                      :value="true"
                                    ></v-radio>
                                    <v-radio
                                      label="No"
                                      :value="false"
                                    ></v-radio>
                                  </div>
                                </v-radio-group>
                                <!-- <v-checkbox
                                  v-model="
                                    requestObj.rentInformation.negotiable
                                  "
                                  density="compact"
                                  hide-details
                                  label="Negotiable"
                                  :color="primaryColor"
                                ></v-checkbox> -->
                              </div>
                            </v-col>
                          </v-row>
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                            v-if="
                              !requestObj.rentInformation.includeManagementFee
                            "
                          >
                            <v-col class="pa-0" cols="12" md="2">
                              <v-row
                                class="rowContainerWrapper"
                                style="
                                  display: flex;
                                  align-items: center;
                                  justify-content: space-between;
                                "
                              >
                                <div>Management Fee</div>
                              </v-row>
                            </v-col>
                            <v-col class="pa-0" cols="12" md="3">
                              <v-row class="rowContainerWrapper">
                                <v-text-field
                                  v-model="
                                    requestObj.rentInformation
                                      .managementFeeFormatted
                                  "
                                  density="compact"
                                  hide-details
                                  placeholder="Enter Management Fee Amount"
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
                              </v-row>
                            </v-col>
                            <v-col class="pa-0 pl-4" cols="12" md="2">
                              <v-select
                                class="custom-error-field"
                                hide-details
                                placeholder="Select Annual or Monthly"
                                variant="outlined"
                                density="compact"
                                :items="['Annual', 'Monthly']"
                                v-model="
                                  requestObj.rentInformation.managementFeeType
                                "
                                :rules="[managementFeeRentTypeRule]"
                                required
                              >
                              </v-select>
                            </v-col>
                            <v-col class="pa-0 pl-4" cols="12" md="2">
                              <v-checkbox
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
                              ></v-checkbox>
                            </v-col>
                          </v-row>
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                            v-if="
                              !requestObj.rentInformation.includingSinkingFund
                            "
                          >
                            <v-col class="pa-0" cols="12" md="2">
                              <div>Sinking Fund</div>
                            </v-col>
                            <v-col class="pa-0" cols="12" md="3">
                              <v-text-field
                                v-model="
                                  requestObj.rentInformation
                                    .sinkingFundFormatted
                                "
                                density="compact"
                                hide-details
                                placeholder="Enter Sinking Fund Amount"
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
                          </v-row>
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                            v-if="id != 'x'"
                          >
                            <v-col class="pa-0" cols="12" md="2">
                              Invoice Fee
                            </v-col>
                            <v-col class="pa-0" cols="12" md="3">
                              <v-text-field
                                v-model="
                                  requestObj.rentInformation.invoiceFeeFormatted
                                "
                                density="compact"
                                hide-details
                                variant="outlined"
                                placeholder="Enter Invoice Fee Amount"
                                @input="
                                  invoiceFeeonInput(
                                    $event,
                                    requestObj.rentOrSell,
                                    'invoiceFee'
                                  )
                                "
                                v-on:keypress="
                                  blockFirstZero(
                                    $event,
                                    requestObj.rentOrSell,
                                    'invoiceFee'
                                  )
                                "
                              >
                              </v-text-field>
                            </v-col>
                          </v-row>
                        </div>
                      </div>
                      <div v-if="requestObj.rentOrSell == 'SELL'">
                        <!-- {{ requestObj.sellInformation }} -->
                        <v-row
                          class="rowContainerWrapper my-2"
                          style="
                            font-size: 20px;
                            font-weight: bold;
                            border-bottom: 1px solid black;
                          "
                        >
                          Price To Be Quoted
                        </v-row>
                        <div
                          style="
                            display: flex;
                            flex-direction: column;
                            gap: 10px;
                          "
                        >
                          <v-row
                            v-if="
                              Object.keys(selectedProject).length > 0 &&
                              requestObj.towerNoOrName &&
                              selectedProject.towers.find(
                                (e) => e.name == requestObj.towerNoOrName
                              ) &&
                              selectedProject.towers.find(
                                (e) => e.name == requestObj.towerNoOrName
                              ).deedStatus == 'Deed Ready'
                            "
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                          >
                            <v-col class="pa-0" cols="12" md="2">
                              Deed Status
                            </v-col>
                            <v-col class="pa-0" cols="12" md="3">
                              <v-checkbox
                                v-model="requestObj.sellInformation.deedStatus"
                                value="In Hand"
                                density="compact"
                                hide-details
                                label="Deeds in hand "
                                @update:model-value="changeDeedSInHand"
                                :color="primaryColor"
                              ></v-checkbox>
                              <!-- <v-radio-group
                          v-model="selectedProject.deedStatus"
                          inline
                          hide-details
                          readonly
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
                        </v-radio-group> -->
                            </v-col>
                          </v-row>
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                          >
                            <v-col class="pa-0" cols="12" md="2">
                              Status of Payment
                            </v-col>
                            <v-col class="pa-0" cols="12" md="3">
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
                                <div style="display: flex; flex: 1; gap: 20px">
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
                            <v-col class="pa-0" cols="12" md="2">
                              <v-row
                                class="rowContainerWrapper"
                                style="
                                  display: flex;
                                  align-items: center;
                                  justify-content: space-between;
                                "
                              >
                                <div>Management Fee</div>
                              </v-row>
                            </v-col>
                            <v-col class="pa-0" cols="12" md="3">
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
                                  placeholder="Enter Management Fee Amount"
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
                              </v-row>
                            </v-col>
                            <v-col class="pa-0 pl-4" cols="12" md="2">
                              <v-select
                                class="custom-error-field"
                                hide-details
                                placeholder="Select Annual or Monthly"
                                variant="outlined"
                                density="compact"
                                :items="['Annual', 'Monthly']"
                                v-model="
                                  requestObj.sellInformation.managementFeeType
                                "
                                :rules="[managementFeeSellTypeRule]"
                                required
                              >
                              </v-select>
                            </v-col>
                          </v-row>
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                            v-if="
                              !requestObj.sellInformation.includingSinkingFund
                            "
                          >
                            <v-col class="pa-0" cols="12" md="2">
                              <div>Sinking Fund</div>
                            </v-col>
                            <v-col class="pa-0" cols="12" md="3">
                              <v-text-field
                                v-model="
                                  requestObj.sellInformation
                                    .sinkingFundFormatted
                                "
                                density="compact"
                                hide-details
                                placeholder="Enter Sinking Fund Amount"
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
                          </v-row>
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                          >
                            <v-col class="pa-0" cols="12" md="2">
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
                              </v-row>
                            </v-col>
                            <v-col class="pa-0" cols="12" md="3">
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
                                    requestObj.sellInformation.priceFormatted
                                  "
                                  density="compact"
                                  hide-details
                                  placeholder="Enter Price Amount"
                                  variant="outlined"
                                  @update:focused="setPropertyPriceUnfocused"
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
                              </v-row>
                            </v-col>
                            <v-col class="pa-0 pl-4" cols="12" md="3">
                              <v-radio-group
                                class="custom-error-field"
                                v-model="requestObj.sellInformation.negotiable"
                                inline
                                density="compact"
                                variant="outlined"
                                hide-details
                                :color="primaryColor"
                                :rules="requiredRadioRule"
                                required
                              >
                                <div
                                  style="
                                    display: flex;
                                    align-items: center;
                                    flex: 1;
                                    gap: 20px;
                                  "
                                >
                                  <div style="display: flex; gap: 5px">
                                    Negotiable
                                    <div style="color: red">*</div>
                                  </div>
                                  <v-radio label="Yes" :value="true"></v-radio>
                                  <v-radio label="No" :value="false"></v-radio>
                                </div>
                              </v-radio-group>
                              <!-- <v-checkbox
                                v-model="requestObj.sellInformation.negotiable"
                                density="compact"
                                hide-details
                                label="Negotiable "
                                :color="primaryColor"
                              ></v-checkbox> -->
                            </v-col>
                          </v-row>
                          <v-row
                            class="rowContainerWrapper"
                            style="display: flex; align-items: center"
                          >
                            <v-col class="pa-0" cols="12" md="2">
                              <v-row
                                class="rowContainerWrapper"
                                style="
                                  display: flex;
                                  align-items: center;
                                  justify-content: space-between;
                                "
                              >
                                <div style="display: flex; gap: 5px">
                                  Price in Foreign Currency
                                </div>
                              </v-row>
                            </v-col>
                            <v-col class="pa-0" cols="12" md="5">
                              <v-row
                                class="rowContainerWrapper"
                                style="display: flex; align-items: center"
                              >
                                <v-col class="py-0 pl-0 pr-2" cols="4">
                                  <v-autocomplete
                                    class="custom-error-field"
                                    placeholder="Select Currency"
                                    v-model="
                                      requestObj.sellInformation.currencyType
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
                                <v-col class="pa-0" cols="8">
                                  <v-text-field
                                    class="custom-error-field"
                                    v-model="
                                      requestObj.sellInformation
                                        .currencyValueFormatted
                                    "
                                    density="compact"
                                    hide-details
                                    placeholder="Enter Foreign Currency Amount"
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
                  </v-row>
                  <!-- <v-row
                  class="rowContainerWrapper"
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                  "
                >
                  Layout of the unit
                  <v-icon color="primary" style="cursor: pointer"
                    >mdi-upload</v-icon
                  >
                </v-row> -->
                  <v-row class="rowContainerWrapper">
                    <v-col class="px-0 pt-0" cols="12">
                      <v-row
                        class="rowContainerWrapper"
                        style="
                          font-size: 20px;
                          font-weight: bold;
                          border-bottom: 1px solid black;
                        "
                      >
                        Contact Person Details for Inspection
                      </v-row>
                      <div
                        style="display: flex; flex-direction: column; gap: 10px"
                      >
                        <div style="display: flex; gap: 10px">
                          <v-checkbox
                            v-model="requestObj.sameAsOwner"
                            hide-details
                            density="compact"
                            label="Same as Owner"
                            :color="primaryColor"
                            @update:modelValue="setContactPerson"
                          >
                          </v-checkbox>
                          <v-checkbox
                            v-model="requestObj.unaccompaniedViewingPermitted"
                            hide-details
                            density="compact"
                            label="Unaccompanied Viewing Permitted"
                            :color="primaryColor"
                          >
                          </v-checkbox>
                        </div>

                        <v-row class="rowContainerWrapper">
                          <v-col class="pa-0" cols="12" md="2">
                            <div style="display: flex; gap: 5px">
                              Inspection Person Name
                              <div style="color: red">*</div>
                            </div>
                          </v-col>
                          <v-col class="pa-0" cols="12" md="3">
                            <v-text-field
                              class="custom-error-field"
                              v-model.trim="requestObj.inspectionPersonName"
                              density="compact"
                              variant="outlined"
                              hide-details
                              placeholder="Enter Inspection Person Name"
                              :readonly="requestObj.sameAsOwner"
                              :rules="requiredRule"
                              required
                            ></v-text-field>
                          </v-col>
                        </v-row>
                        <v-row class="rowContainerWrapper">
                          <v-col class="pa-0" cols="12" md="2">
                            <div style="display: flex; gap: 5px">
                              Inspection Person Contact
                              <div style="color: red">*</div>
                            </div>
                          </v-col>
                          <v-col class="pa-0" cols="12" md="3">
                            <v-text-field
                              class="custom-error-field"
                              v-model.trim="requestObj.inspectionPersonContact"
                              density="compact"
                              variant="outlined"
                              hide-details
                              placeholder="Enter Inspection Person Contact"
                              :readonly="requestObj.sameAsOwner"
                              :rules="requiredRule"
                              required
                            ></v-text-field>
                          </v-col>
                        </v-row>
                        <v-row class="rowContainerWrapper">
                          <v-col class="pa-0" cols="12" md="2">
                            <div style="display: flex; gap: 5px">
                              Inspection Person Instruction
                            </div>
                          </v-col>
                          <v-col class="pa-0" cols="12" md="10">
                            <v-textarea
                              v-model.trim="requestObj.inspectionInstruction"
                              rows="3"
                              density="compact"
                              variant="outlined"
                              placeholder="Enter Inspection Person Instruction"
                              hide-details
                            ></v-textarea>
                          </v-col>
                        </v-row>
                      </div>
                    </v-col>
                  </v-row>
                  <v-col class="px-0 pt-0" cols="12">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        font-size: 20px;
                        font-weight: bold;
                        border-bottom: 1px solid black;
                      "
                    >
                      Promotional and Advertising Data
                    </v-row>
                    <v-row
                      class="rowContainerWrapper pt-2"
                      style="display: flex; align-items: center"
                    >
                      <v-col class="pa-0" cols="12" md="2">
                        Unique Selling Proposition
                      </v-col>
                      <v-col class="pa-0" cols="12" md="10">
                        <v-textarea
                          rows="2"
                          density="compact"
                          variant="outlined"
                          hide-details
                          clearable
                          v-model.trim="requestObj.uniqueSellingProposition"
                          placeholder="Unique Selling Proposition"
                        >
                        </v-textarea>
                      </v-col>
                    </v-row>
                    <v-row
                      class="rowContainerWrapper pt-2"
                      style="display: flex; align-items: center"
                    >
                      <v-col class="pa-0" cols="12" md="2">
                        Technical Branded Features
                      </v-col>
                      <v-col class="pa-0" cols="12" md="10">
                        <v-textarea
                          rows="2"
                          density="compact"
                          variant="outlined"
                          hide-details
                          clearable
                          v-model.trim="requestObj.technicalBrandedFeatures"
                          placeholder="Technical Branded Features"
                        >
                        </v-textarea>
                      </v-col>
                    </v-row>
                    <v-row
                      class="rowContainerWrapper pt-2"
                      style="display: flex; align-items: center"
                    >
                      <v-col class="pa-0" cols="12" md="2">
                        Aesthetic Design Features
                      </v-col>
                      <v-col class="pa-0" cols="12" md="10">
                        <v-textarea
                          rows="2"
                          density="compact"
                          variant="outlined"
                          hide-details
                          clearable
                          v-model.trim="requestObj.aestheticDesignFeatures"
                          placeholder="Aesthetic Design Features"
                        >
                        </v-textarea>
                      </v-col>
                    </v-row>
                    <v-row
                      class="rowContainerWrapper pt-2"
                      style="display: flex; align-items: center"
                    >
                      <v-col class="pa-0" cols="12" md="2">
                        Inspection Arrangements
                      </v-col>
                      <v-col class="pa-0" cols="12" md="10">
                        <v-textarea
                          rows="2"
                          density="compact"
                          variant="outlined"
                          hide-details
                          clearable
                          v-model.trim="requestObj.inspectionArrangements"
                          placeholder="Inspection Arrangements"
                        >
                        </v-textarea>
                      </v-col>
                    </v-row>
                  </v-col>

                  <v-col class="px-0 pt-0" cols="12">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        font-size: 20px;
                        font-weight: bold;
                        border-bottom: 1px solid black;
                      "
                    >
                      Other Data
                    </v-row>
                    <v-row class="rowContainerWrapper pt-2">
                      <v-col
                        class="pa-0"
                        cols="12"
                        md="12"
                        style="display: flex; flex-direction: column; gap: 10px"
                      >
                        <v-row
                          class="rowContainerWrapper"
                          style="display: flex; gap: 10px"
                        >
                          <!-- <div style="display: flex">Promotions</div> -->
                          <div
                            class="rowContainerWrapper"
                            @click="addNewItem('Promotion', true)"
                            style="
                              display: flex;
                              align-items: center;
                              cursor: pointer;
                            "
                          >
                            <v-icon :color="primaryColor" class="pr-2"
                              >mdi-plus</v-icon
                            >
                            <div :style="{ color: primaryColor }">Add New</div>
                          </div>
                        </v-row>
                        <v-row class="rowContainerWrapper">
                          <v-col class="pa-0" cols="12" md="12">
                            <v-card
                              v-if="
                                requestObj.data.promotionItems &&
                                requestObj.data.promotionItems.length > 0
                              "
                              class="main-v-card-border-color-class pa-2 list-wrapper-background-color"
                              variant="outlined"
                            >
                              <v-data-table
                                density="compact"
                                :headers="promotionHeaders"
                                :items="requestObj.data.promotionItems"
                                :fixed-header="true"
                                class="custom-table"
                                hide-default-footer
                              >
                                <template v-slot:[`item.name`]="{ item }">
                                  <v-text-field
                                    v-model="item.name"
                                    label="Edit Name"
                                    variant="underlined"
                                    density="compact"
                                    hide-details
                                    single-line
                                    dense
                                  ></v-text-field>
                                </template>
                                <template
                                  v-slot:[`item.description`]="{ item }"
                                >
                                  <v-text-field
                                    v-model="item.description"
                                    label="Edit Description"
                                    variant="underlined"
                                    density="compact"
                                    hide-details
                                    single-line
                                    dense
                                  ></v-text-field>
                                </template>
                                <template v-slot:[`item.actions`]="{ item }">
                                  <v-btn
                                    icon
                                    color="red"
                                    size="30"
                                    @click="
                                      deletePromotionItem(
                                        item,
                                        'promotionItems'
                                      )
                                    "
                                  >
                                    <v-icon size="20">mdi-delete</v-icon>
                                  </v-btn>
                                </template>
                              </v-data-table>
                            </v-card>

                            <!-- <div v-else>No Landmarks Added</div> -->
                          </v-col>
                        </v-row>
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col class="px-0" cols="12">
                    <v-row class="rowContainerWrapper pt-2">
                      <v-col class="pa-0" cols="12" md="2">
                        <div class="pb-2">Comments</div>
                      </v-col>
                      <v-col class="pa-0" cols="12" md="10">
                        <v-textarea
                          :disabled = "!requestObj.rentOrSell"
                          v-model.trim="requestObj.description"
                          placeholder="Comments"
                          density="compact"
                          variant="outlined"
                          bg-color="white"
                          hide-details
                          rows="6"
                        ></v-textarea>
                      </v-col>
                    </v-row>
                  </v-col>
                </div>
              </v-form>
            </v-col>
          </div>
        </div>
      </v-col>
    </v-row>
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
              {{ rentAgent.salutation + rentAgent.fullName }}
            </div>
          </div>
          <div v-else-if="changeAgentType == 'SELL' && sellAgent.fullName">
            <div style="display: flex; align-items: center; gap: 10px">
              <v-avatar
                :image="require('@/assets/placeholder.png')"
                size="40"
                color="black"
              ></v-avatar>
              {{ sellAgent.salutation + sellAgent.fullName }}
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
            Apartment Unit Registered!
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
    <AddItemDialog
      :addItemObj="addItemObj"
      :viewDialog="viewDialog"
      @cancel-clicked="closeAddItem"
      @confirm-clicked="pushAddItem"
    />
    <!-- <v-dialog v-model="showProjectDetails" height="700px" width="1200px">
      <v-card
        class="pa-2"
        style="
          border-radius: 5px;
          display: flex;
          flex-direction: column;
          flex: 1;
        "
      >
        <v-row
          class="rowContainerWrapper"
          style="display: flex; justify-content: space-between; flex: 0"
        >
          <div style="font-size: 20px; font-weight: bold">Project Details</div>
          <v-icon
            color="white"
            class="warning-button"
            @click="toggleProjectDetails"
          >
            mdi-close
          </v-icon>
        </v-row>
        <v-card
          elevation="2"
          class="pa-2"
          style="border-radius: 5px; display: flex; flex: 1"
        >
          <v-col style="overflow-y: auto">
            <v-row class="rowContainerWrapper" style="flex: 1">
              <ApartmentProjectInfo :projectRequestObj="selectedProject" />
            </v-row>
          </v-col>
        </v-card>
      </v-card>
    </v-dialog> -->
  </div>
  <LoadingComponent
    :loadingText="'Please Wait...'"
    :loading="circularLoading"
  />
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import SetAcceptableLocation from "@/components/SetAcceptableLocation.vue";
import {
  PropertyTypeEnums,
  FilteringOperators,
  SellerStatusEnums,
  UserRoleEnums,
  PropertyStatusEnums,
  CommonEnums,
} from "@/commons/enums";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import { mapActions } from "vuex";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";
import SubCategoriesJson from "@/components/defaultJsons/subCategoriesJson.json";
import ApartmentProjectInfo from "@/components/properties/ProjectInfo/ApartmentProjectInfo.vue";
import currencyCodes from "currency-codes";
import AddItemDialog from "@/components/AddItemDialogComponent.vue";
import PropertyValidation from "@/utils/PropertyValidation.js";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";

export default {
  data() {
    return {
      PropertyStatusEnums,
      UserRoleEnums,
      showDialog: false,
      primaryColor: ColorVariables.mainTxtColor,
      requestObj: {
        propertyId: null,
        categories: [],
        sellerId: null,
        locationLatitude: null,
        locationLongitude: null,
        locationCity: "",
        province: "",
        district: "",
        dsDivision: "",
        isLocationCanShare: false,
        rentAgentId: "",
        sellAgentId: "",
        ownership: null,
        owners: [],
        note: null,
        projectId: null,
        type: "",
        unitNo: "",
        noOfUnitsOnFloor: 0,
        towerNoOrName: "",
        floorNo: "",
        noOfRooms: 0,
        noOfACs: 0,
        noOfAttachedBathrooms: 0,
        noOfCommonBathrooms: 0,
        unitAreaSqft: 0,
        noOfBalconies: 0,
        furniture: null,
        unitDirection: null,
        condition: null,
        views: [],
        noOfParkings: 0,
        parkings: [],
        unitLayouts: [],
        attachedPhotos: [],
        attachedVideos: [],
        inspectionPersonName: "",
        inspectionPersonContact: "",
        inspectionInstruction: "",
        inspectionUser: "",
        managementFee: 0,
        occupation: null,
        rentOrSell: "",
        maidRoom: false,
        maidToiletAndBathroom: false,
        exclusive: null,
        sameAsOwner: false,
        yearOfConstruction: null,
        commissionAgreementStatus: "",
        propertyInspectionStatus: null,
        commissionAgreementInformedMethod: null,
        propertyGrade: null,
        locationVerified: false,
        uniqueSellingProposition: "",
        technicalBrandedFeatures: "",
        aestheticDesignFeatures: "",
        inspectionArrangements: "",
        recommended: false,
        unaccompaniedViewingPermitted: false,
        sourceType: "",
        sourceData: {
          salutation: "",
          name: "",
          contactNumber: "",
        },
        description: null,
        localAuthorityArea: null,
        // promotionalTargetBudget: 0,
        // promotionalTargetBudgetFormatted: "",
        // promotionDeadline: null,
        addressTown: null,
        data: {},
        caType:[],
        caStatusType:[],
      },
      sourceList: [],
      salutationList: CommonFunctions.getSalutationsList(),
      projectsList: [],
      sellerList: [],
      sellerStatusList: ["Absolute Owner", "Joint Owners", "Power of Attorney"],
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
      data: {},
      requiredRule: [(v) => !!v || "*Required"],
      requiredRadioRule: [
        (v) => (v !== null && v !== undefined) || "*Required",
      ],
      requiredNotNullRule: [(v) => v !== null || "*Required"],
      categoryList: [],
      selectedProject: {},
      showProjectDetails: false,
      deedsList: [
        {
          name: "Deed Ready",
          selected: false,
          checkBoxVisible: true,
        },
        {
          name: "COC Available",
          selected: false,
          checkBoxVisible: false,
        },
        {
          name: "CMAC Available",
          selected: false,
          checkBoxVisible: false,
        },
        {
          name: "CDD Available",
          selected: false,
          checkBoxVisible: false,
        },
      ],
      towerList: [],
      floorList: [],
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
      age: 0,
      isCommissionAgreementSent: false,
      isCommissionAgreementInformed: false,
      isCommissionAgreementSigned: false,
      commissionAgreementInformedMethodError: false,
      prevCommissionAgreementStatus: null,
      prevPropertyInspectionStatus: null,
      prevCommissionAgreementInformedMethod: null,
      prevPropertyGrade: null,
      promotionHeaders: [
        { title: "Name", key: "name" },
        { title: "Description", key: "description" },
        { title: "", key: "actions", sortable: false, width: "80" },
      ],
      viewDialog: false,
      addItemObj: {},
      sellerName: "",
      sellerPrimaryEmail: "",
      sellerObj: {},
      // prevPromotionalTargetBudget: 0,
      // prevPromotionDeadline: null,
      tempRequestObj: {},
      circularLoading: false,
      owners: [],
      staffList: [],
      inspectionUser: "",
      caTypes:[],
    };
  },
  mounted() {
    EventBus.on(
      "property-create-update-action-btn-clicked",
      this.actionButtonClicked
    );
    EventBus.on(
      "property-create-valid-action-clicked",
      this.actionButtonClicked
    );
  },
  beforeUnmount() {
    EventBus.off(
      "property-create-update-action-btn-clicked",
      this.actionButtonClicked
    );
    EventBus.off(
      "property-create-valid-action-clicked",
      this.actionButtonClicked
    );
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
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
  props: {
    type: String,
    id: String,
  },
  components: {
    SetAcceptableLocation,
    ApartmentProjectInfo,
    AddItemDialog,
    LoadingComponent,
  },
  created() {
    this.setType();
    this.getApartmentProjectCount();
    this.getCommon(CommonEnums.SELLER_CONTACT_SOURCE);
    this.getCommon(CommonEnums.CA_TYPE_LIST);
   
    this.getStaffList();
    // this.getSellersCount();
    this.getAgentsCount();
    if (this.id != "x") {
      this.getApartmentDetails(this.id);
    } else {
      if (this.$route.query.id) {
        this.requestObj.sellerId = this.$route.query.id;
        this.getSeller(this.requestObj.sellerId);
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
    }
    this.categoryList = JSON.parse(JSON.stringify(SubCategoriesJson))[
      PropertyTypeEnums.APARTMENT
    ];
  },
  methods: {
    ...mapActions(["setProcessing"]),
    getSeller(item) {
      //this.setProcessing(true);
      this.loadingData = true;
      const options = {
        id: item,
        data: {},
      };

      Service.getSeller(
        options,
        (response) => {
          this.loadingData = false;
          this.sellerObj = response.data;
          this.sellerName = this.sellerObj.fullName;
          if (this.requestObj.sourceType == "" && this.sellerObj.sourceType) {
            this.requestObj.sourceType = this.sellerObj.sourceType;
            this.requestObj.sourceData = this.sellerObj.sourceData;
          }
          // if (this.sellerObj.type == "COOPERATE") {
          //   this.sellerName = this.sellerObj.fullName;
          // } else {
          //   this.sellerName = this.sellerObj.salutation +" "+ this.sellerObj.fullName;
          // }
          //this.setProcessing(false);
          console.log("SELLER", this.sellerObj);
          const primaryEmailObj = this.sellerObj.emails.find(
            (e) => e.type === "Primary"
          );
          this.sellerPrimaryEmail = primaryEmailObj ? primaryEmailObj.name : "";
        },
        (error) => {
          this.loadingData = false;
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          //this.setProcessing(false);
        }
      );
    },
    createCommon(name) {
      this.setProcessing(true);
      const options = {
        data: {
          type: CommonEnums.SELLER_CONTACT_SOURCE,
          name: name,
        },
      };

      Service.createCommon(
        options,
        (res) => {
          if (res) {
            this.Alert.success("Source added successfully!", false);
            this.getCommon(CommonEnums.SELLER_CONTACT_SOURCE);
            this.setProcessing(false);
          }
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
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
          this.sourceList = [];
          if (res.data.length > 0) {
            if (type == CommonEnums.CA_TYPE_LIST) {
            console.log("this.caTypes",res.data);
            this.caTypes=res.data;

          } else{
            var directContact = res.data.find((x) => x == "Direct");
            if (directContact && !this.sourceList.includes(directContact)) {
              this.sourceList.push(directContact);
            }
            var referral = res.data.find((x) => x == "Referral");
            if (referral && !this.sourceList.includes(referral)) {
              this.sourceList.push(referral);
            }
            var filteredData = res.data.filter(
              (x) => x != "Direct" && x != "Referral"
            );
            if (filteredData && filteredData.length > 0) {
              filteredData.forEach((element) => {
                if (!this.sourceList.includes(element))
                  this.sourceList.push(element);
              });
            }
          }
          } else this.sourceList = [];
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    isNumberPhoneNumber(e) {
      const char = String.fromCharCode(e.keyCode);
      if (/^[0-9+]$/.test(char)) return true;
      e.preventDefault();
    },
    onPastePhoneNumber(e, type) {
      e.preventDefault();
      const pastedText = (e.clipboardData || window.clipboardData).getData(
        "text"
      );
      const sanitizedText = pastedText.replace(/[^\d+]/g, "");
      const el = e.target;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const newValue =
        el.value.substring(0, start) + sanitizedText + el.value.substring(end);

      // Parse dot path like 'requestObj.sourceData.contactNumber'
      const keys = type.replace(/\[(\d+)\]/g, ".$1").split(".");
      const lastKey = keys.pop();
      let target = this;
      for (const key of keys) {
        target = target[key];
      }
      target[lastKey] = newValue;

      this.$nextTick(() => {
        el.setSelectionRange(
          start + sanitizedText.length,
          start + sanitizedText.length
        );
      });
    },
    filterCategoryList(list) {
      if (
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        var tempArr = [];
        if (this.getUserDetails.propertyClass == PropertyTypeEnums.APARTMENT) {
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
    isNumberPositive(e) {
      let char = String.fromCharCode(e.keyCode);
      if (/^[0-9]+$/.test(char)) return true;
      else e.preventDefault();
    },
    sellerStatusChanged() {
      if (
        !this.sellerPrimaryEmail &&
        (this.requestObj.ownership == "Joint Owners" ||
          this.requestObj.ownership == "Power of Attorney")
      ) {
        this.Alert.error("Seller’s primary email does not exist.", true);
      }
      const primarySellerExists = this.owners.some(
        (owner) => owner.primarySeller
      );

      if (!primarySellerExists) {
        this.owners.push({
          salutation: this.sellerObj.salutation || "",
          name: this.sellerObj.fullName || "",
          contactNumber: this.sellerObj.primaryContactNumber || "",
          email: this.sellerPrimaryEmail || "",
          primarySeller: true,
        });
      }
      this.requestObj.owners = [];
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
    addOrRemoveParking(val) {
      if (val > this.requestObj.parkings.length) {
        var num = val - this.requestObj.parkings.length;
        for (let index = 0; index < num; index++) {
          this.requestObj.parkings.push({
            covered: "Covered",
            identification: "",
          });
        }
      } else {
        this.requestObj.parkings.length = val;
      }
    },
    setType() {
      this.requestObj.type = PropertyTypeEnums.APARTMENT;
    },
    actionButtonClicked(type) {
      if (type == PropertyTypeEnums.APARTMENT) {
        if (
          this.requestObj.ownership == "Joint Owners" ||
          this.requestObj.ownership == "Power of Attorney"
        ) {
          if (Array.isArray(this.owners) && this.owners.length === 0) {
            this.Alert.info("There should be at least one owner.", false);
            return;
          } else {
            for (let index = 0; index < this.owners.length; index++) {
              const element = this.owners[index];
              if (!element.name) {
                this.Alert.info(
                  "One of the owners’ details is incomplete",
                  false
                );
                return;
              }
            }
          }
          if (!this.sellerPrimaryEmail) {
            this.Alert.error("Seller Primary Email is required", true);
            return;
          }
        }
        if(!this.requestObj.caRequired){
          this.requestObj.caType=""
          console.log("this.requestObj.commissionAgreementStatus",this.requestObj.commissionAgreementStatus );
           console.log("this.requestObj.commissionAgreementStatus",this.requestObj.caStatusType );

        }
        if(this.requestObj.commissionAgreementStatus != "Signed"){
                this.requestObj.caStatusType=""

        }
        if (this.id != "x") {
          this.update();
        } else {
          this.save();
        }
      }
    },
    scrollIntoErrorField() {
      setTimeout(() => {
        const errorField =
          document.querySelector(
            // Matches text fields, selects, etc.
            ".custom-error-field .v-field--error:not(.v-field--disabled) .v-field__outline"
          ) ||
          document.querySelector(
            // Matches checkbox group or other v-input-based components with errors
            ".custom-error-field .v-input--error:not(.v-input--disabled)"
          ) ||
          document.querySelector(
            // Matches radio group with errors
            ".custom-error-field.v-input.v-input--error:not(.v-input--disabled)"
          );
        if (errorField) {
          // Scroll the element into view smoothly and align it to the center
          errorField.scrollIntoView({ behavior: "smooth", block: "center" });
          // Add flash highlight
          errorField.classList.add("flash-error");
          setTimeout(() => {
            errorField.classList.remove("flash-error");
          }, 1500);
        }
      }, 100);
    },
    save() {
      this.$refs.formApartmentProperty.validate();
      this.scrollIntoErrorField();
      let caTypeValaidate = true;

if (this.requestObj.caRequired && !this.requestObj.caType) {
 caTypeValaidate = false;

} 
if (this.requestObj.commissionAgreementStatus == "Signed" && !this.requestObj.caStatusType) {
      caTypeValaidate = false;
 
}
      if (
        (!this.idValue || /^\d+(?:-\d+)?$/.test(this.idValue)) &&
        this.requestObj.projectId &&
        this.requestObj.sellerId &&
        this.requestObj.locationCity &&
        this.requestObj.rentOrSell &&
        this.requestObj.categories.length > 0 &&
        this.requestObj.ownership &&
        //this.requestObj.furniture &&
        this.requestObj.exclusive !== null &&
        this.requestObj.exclusive !== "" &&
        (this.towerList.length == 0 ||
          (this.towerList.length > 0 &&
            this.requestObj.towerNoOrName &&
            this.requestObj.floorNo)) &&
        this.validateRentOrSell() &&
        this.requestObj.inspectionPersonName &&
        this.requestObj.inspectionPersonContact &&
        !this.commissionAgreementInformedMethodError && 
        caTypeValaidate
      ) {
        this.circularLoading = true;
        EventBus.emit("property-create-valid-action-clicked");
        this.updateActualValue("Save");
        // var obj = JSON.parse(JSON.stringify(this.requestObj));
        // if (obj.projectId == "No Project") obj.projectId = "";
        const dateEpoch =
          new Date(this.requestObj.promotionDeadline).getTime() / 1000;
        this.requestObj.promotionDeadline = dateEpoch;

        this.requestObj.owners = this.owners ? this.owners : [];

        this.requestObj.inspectionUser = this.inspectionUser
          ? this.inspectionUser
          : "";
        CommonFunctions.changeStringApostrophe(this.requestObj);
        const options = {
          data: this.requestObj,
        };

        Service.createApartment(
          options,
          (res) => {
            res;
            this.Alert.success("Apartment created!", true);
            //this.showConfirmationDialog(res.data);
            this.goToBackPage();
            this.circularLoading = false;
          },
          (err) => {
            this.Alert.error(err.response.data.fault.description, true);
            this.circularLoading = false;
          }
        );
      }
    },
    getApartmentDetails(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getApartment(
        options,
        (res) => {
          this.requestObj = res.data;
          this.tempRequestObj = JSON.parse(JSON.stringify(this.requestObj));
          if (this.id != "x") {
            this.getSeller(this.requestObj.sellerId);
          }
          if (!("data" in this.requestObj)) {
            this.requestObj.data = {};
          }
          this.prevCommissionAgreementInformedMethod =
            res.data.commissionAgreementInformedMethod;
          this.prevCommissionAgreementStatus =
            res.data.commissionAgreementStatus;
          this.prevPropertyInspectionStatus = res.data.propertyInspectionStatus;
          this.prevPropertyGrade = res.data.propertyGrade;
          // this.prevPromotionalTargetBudget = res.data.promotionalTargetBudget;
          // this.prevPromotionDeadline = res.data.promotionDeadline;

          this.setCommissionAgreementMethod(
            this.requestObj.commissionAgreementStatus
          );
          if (this.requestObj.propertyId?.includes("-")) {
            this.requestObj.availableAt =
              this.requestObj.availableAt != 0
                ? new Date(this.requestObj.availableAt * 1000)
                : null;
          }

          // this.requestObj.promotionDeadline =
          //   this.requestObj.promotionDeadline != 0
          //     ? new Date(this.requestObj.promotionDeadline * 1000)
          //     : null;
          // this.requestObj.promotionalTargetBudgetFormatted =
          //   this.formatProperties(this.requestObj.promotionalTargetBudget);

          this.getProjectDetails(this.requestObj.projectId);
          this.setRentAndSell("Get", this.requestObj.rentOrSell);
          // if (this.requestObj.sameAsOwner) {
          //   this.setContactPerson(true);
          // }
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
              this.requestObj.rentInformation.invoiceFeeFormatted =
                this.invoiceformat(this.requestObj.rentInformation.invoiceFee);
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
          this.tempRequestObj = JSON.parse(JSON.stringify(this.requestObj));
          this.owners = this.requestObj.owners
            ? JSON.parse(JSON.stringify(this.requestObj.owners))
            : [];
          console.log("Owner list", this.owners, this.requestObj.owners);

          this.inspectionUser = this.requestObj?.inspectionUser
            ? this.requestObj.inspectionUser
            : "";

          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    update() {
      this.$refs.formApartmentProperty.validate();
      this.scrollIntoErrorField();
            let caTypeValaidate = true;

if (this.requestObj.caRequired && !this.requestObj.caType) {
 caTypeValaidate = false;

} 
if (this.requestObj.commissionAgreementStatus == "Signed" && !this.requestObj.caStatusType) {
      caTypeValaidate = false;
 
}
      if (
        /^\d+(?:-\d+)?$/.test(this.idValue) &&
        this.requestObj.projectId &&
        this.requestObj.sellerId &&
        this.requestObj.locationCity &&
        this.requestObj.rentOrSell &&
        this.requestObj.categories.length > 0 &&
        this.requestObj.ownership &&
        // this.requestObj.furniture &&
        this.requestObj.exclusive !== null &&
        this.requestObj.exclusive !== "" &&
        (this.towerList.length == 0 ||
          (this.towerList.length > 0 &&
            this.requestObj.towerNoOrName &&
            this.requestObj.floorNo)) &&
        this.validateRentOrSell() &&
        this.requestObj.inspectionPersonName &&
        this.requestObj.inspectionPersonContact &&
        !this.commissionAgreementInformedMethodError &&
        caTypeValaidate
      ) {
        this.circularLoading = true;
        EventBus.emit("property-create-valid-action-clicked");
        this.updateActualValue("Update");
        if (this.requestObj.propertyId?.includes("-")) {
          const availableDateEpoch =
            new Date(this.requestObj.availableAt).getTime() / 1000;
          this.requestObj.availableAt = availableDateEpoch;
        }
        const dateEpoch =
          new Date(this.requestObj.promotionDeadline).getTime() / 1000;
        this.requestObj.promotionDeadline = dateEpoch;
        CommonFunctions.changeStringApostrophe(this.requestObj);
        this.requestObj.owners = this.owners ? this.owners : [];
        // if(this.requestObj.propertyInspectionStatus =="Required"){
        this.requestObj.inspectionUser = this.inspectionUser
          ? this.inspectionUser
          : "";

        // }else{
        //   this.requestObj.inspectionUser = "";

        // }

        // ? this.inspectionUser.staffId
        // : "";
        const options = {
          data: this.requestObj,
        };

        Service.updateApartment(
          options,
          (res) => {
            console.log(res.data);
            this.Alert.success("Apartment updated!", true);
            if (
              this.requestObj.commissionAgreementStatus !==
              this.prevCommissionAgreementStatus
            ) {
              const type = "Commision Agreement Status Updated";
              const comment =
                "Commision Agreement Status changed to " +
                this.requestObj.commissionAgreementStatus;
              const time = Math.floor(new Date().getTime() / 1000);
              this.createCommunicationTrail(type, comment, time);
            }
            if (
              this.requestObj.commissionAgreementInformedMethod &&
              this.requestObj.commissionAgreementInformedMethod !==
                this.prevCommissionAgreementInformedMethod
            ) {
              const type = "Commision Agreement Informed Method Updated";
              const comment =
                "Commision Agreement Informed Method changed to " +
                this.requestObj.commissionAgreementInformedMethod;
              const time = Math.floor(new Date().getTime() / 1000);
              this.createCommunicationTrail(type, comment, time);
            }
            if (this.requestObj.propertyGrade !== this.prevPropertyGrade) {
              const type = "Property Grade Updated";
              const comment =
                "Property Grade changed to " + this.requestObj.propertyGrade;
              const time = Math.floor(new Date().getTime() / 1000);
              this.createCommunicationTrail(type, comment, time);
            }
            if (
              this.requestObj.propertyInspectionStatus !==
              this.prevPropertyInspectionStatus
            ) {
              const type = "Property Inspection Status Updated";
              const comment =
                "Property Inspection Status changed to " +
                this.requestObj.propertyInspectionStatus;
              const time = Math.floor(new Date().getTime() / 1000);
              this.createCommunicationTrail(type, comment, time);
            }
            // if (
            //   this.requestObj.promotionalTargetBudget !==
            //   this.prevPromotionalTargetBudget
            // ) {
            //   const type = "Promotional Target Budget Updated";
            //   const comment =
            //     "Promotional Target Budget changed to Rs." +
            //     this.requestObj.promotionalTargetBudgetFormatted;
            //   const time = Math.floor(new Date().getTime() / 1000);
            //   this.createCommunicationTrail(type, comment, time);
            // }
            // if (
            //   this.requestObj.promotionDeadline !== this.prevPromotionDeadline
            // ) {
            //   const type = "Promotional Deadline Updated";
            //   const comment =
            //     "Promotional Deadline changed to " +
            //     new Date(this.requestObj.promotionDeadline * 1000);
            //   const time = Math.floor(new Date().getTime() / 1000);
            //   this.createCommunicationTrail(type, comment, time);
            // }
            this.validateAllData();
            this.goToBackPage();
            this.circularLoading = false;
          },
          (err) => {
            this.Alert.error(err.response.data.fault.description, true);
            this.circularLoading = false;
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
            query: {
              type: this.$route.query.type,
              last: this.$route.query.last,
              searchStr: this.$route.query.searchStr,
              filteredStatus: this.$route.query.filteredStatus,
              cAStatus: this.$route.query.cAStatus,
              inspectionStatus: this.$route.query.inspectionStatus,
              page: this.$route.query.page,
              itemsPerPage: this.$route.query.itemsPerPage,
              isAccordionOpen: this.$route.query.isAccordionOpen,
              filters: this.$route.query.filters,
              rentOrSell: this.$route.query.rentOrSell,
            },
          });
        }
      } else {
        // this.$router.push(
        //   "/properties/" + this.$route.params.id + "/" + this.$route.query.type
        // );
        switch (this.$route.query.last) {
          case "p_d":
          case "d_l":
            this.$router.push({
              path:
                "/properties/" +
                this.$route.params.id +
                "/" +
                this.$route.query.type,
              query: {
                last: this.$route.query.last,
                searchStr: this.$route.query.searchStr,
                filteredStatus: this.$route.query.filteredStatus,
                cAStatus: this.$route.query.cAStatus,
                inspectionStatus: this.$route.query.inspectionStatus,
                page: this.$route.query.page,
                itemsPerPage: this.$route.query.itemsPerPage,
                isAccordionOpen: this.$route.query.isAccordionOpen,
                filters: this.$route.query.filters,
                rentOrSell: this.$route.query.rentOrSell,
              },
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
    goToSellerPage() {
      // console.log("QUERY",this.$route.query);
      if (this.requestObj.sellerId) {
        this.$router.push({
          path: "/sellers/modify/" + this.requestObj.sellerId,
          query: { last: "m_p", query: this.$route.query },
        });
      }
    },

    getApartmentProjectCount() {
      const options = {
        data: {
          filterData: [],
        },
      };

      Service.getApartmentProjectCount(
        options,
        (response) => {
          this.getApartmentProjectList(response.data.count);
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

    getApartmentProjectList(totalCount) {
      const options = {
        data: {
          skip: 0,
          limit: totalCount,
          descending: false,
          filterData: [],
          orderFields: ["createdAt desc"],
        },
      };

      Service.getApartmentProjectList(
        options,
        (response) => {
          for (let index = 0; index < response.data.length; index++) {
            const element = response.data[index];
            element.nameWithId = element.projectId + " - " + element.name;
          }
          this.projectsList = response.data;
          this.projectsList.sort((a, b) =>
            a.name.localeCompare(b.name, undefined, { sensitivity: "base" })
          );
          // this.projectsList.push({ name: "No Project", projectId: "" });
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
          PropertyTypeEnums.APARTMENT,
          obj.rentOrSell,
          this.requestObj.dsDivision,
          this.requestObj.district,
          this.requestObj.province,
          this.requestObj.rentInformation.rentFee,
          this.requestObj.categories
        );
      } else if (obj.rentOrSell == "SELL") {
        this.getClosestAgent(
          PropertyTypeEnums.APARTMENT,
          obj.rentOrSell,
          this.requestObj.dsDivision,
          this.requestObj.district,
          this.requestObj.province,
          this.requestObj.sellInformation.price,
          this.requestObj.categories
        );
      } else if (obj.rentOrSell == "BOTH") {
        this.getClosestAgent(
          PropertyTypeEnums.APARTMENT,
          "RENT",
          this.requestObj.dsDivision,
          this.requestObj.district,
          this.requestObj.province,
          this.requestObj.rentInformation.rentFee,
          this.requestObj.categories
        );
        this.getClosestAgent(
          PropertyTypeEnums.APARTMENT,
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
              value: PropertyTypeEnums.APARTMENT,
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
    getAgentList(count) {
      const options = {
        data: {
          skip: 0,
          limit: count,
          filterData: [
            {
              property: "propertyClass",
              value: PropertyTypeEnums.APARTMENT,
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
          this.idCode = "LA";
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
          this.idCode = "SA";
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
        negotiable: null,
        includingSinkingFund: false,
        sinkingFund: 0,
        sinkingFundFormatted: "",
        invoiceFee: 0,
        invoiceFeeFormatted: "",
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
        negotiable: null,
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
      } else if (transactionType == "PROMOTIONAL_TARGET_BUDGET") {
        this.requestObj[propertyKey + "Formatted"] = decimal
          ? `${integer}.${decimal}`
          : integer;
        this.requestObj[propertyKey] = parseFloat(input) || 0;
      }
    },
    invoiceFeeonInput(event, transactionType, propertyKey) {
      let rawInput = event.target.value;

      // Only allow digits and one dot
      let sanitized = rawInput.replace(/[^0-9.]/g, "");

      // Prevent multiple dots
      const parts = sanitized.split(".");
      if (parts.length > 2) {
        sanitized = parts[0] + "." + parts[1];
      }

      let [integer, decimal] = sanitized.split(".");

      // Handle empty input
      if (!integer) integer = "0";

      // Remove leading zero if not followed by dot
      if (
        integer.length > 1 &&
        integer.startsWith("0") &&
        !sanitized.startsWith("0.")
      ) {
        integer = integer.replace(/^0+/, "");
      }

      // Add comma formatting
      const formattedInt = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

      // Limit decimal to 3 digits (you can increase or decrease as needed)
      if (decimal) {
        decimal = decimal.substring(0, 2);
      }

      // Final formatted string
      const formattedValue =
        decimal !== undefined ? `${formattedInt}.${decimal}` : formattedInt;

      // Parsed numeric value
      const numericValue =
        parseFloat(
          sanitized.split(".")[0] +
            "." +
            (sanitized.split(".")[1] || "").substring(0, 2)
        ) || 0;

      // Set values
      const formattedKey = propertyKey + "Formatted";
      if (transactionType === "SELL") {
        this.requestObj.sellInformation[formattedKey] = formattedValue;
        this.requestObj.sellInformation[propertyKey] = numericValue;
      } else if (transactionType === "RENT") {
        this.requestObj.rentInformation[formattedKey] = formattedValue;
        this.requestObj.rentInformation[propertyKey] = numericValue;
      } else if (transactionType === "PROMOTIONAL_TARGET_BUDGET") {
        this.requestObj[formattedKey] = formattedValue;
        this.requestObj[propertyKey] = numericValue;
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
      } else if (transactionType == "PROMOTIONAL_TARGET_BUDGET") {
        if (
          this.requestObj[propertyKey + "Formatted"].length === 0 &&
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
    invoiceformat(value) {
      if (value == 0) return "";
      else {
        const parts = value.toString().split(".");
        const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        return parts[1] ? `${integerPart}.${parts[1]}` : integerPart;
      }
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
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    closeNaviationDrawer() {
      this.drawer = false;
    },
    openDrawer(type) {
      this.tempSelectedAgent = {};
      this.changeAgentType = type;
      this.drawer = true;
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
    changeProject() {
      this.rentAgent = {};
      this.requestObj.rentAgentId = "";
      this.sellAgent = {};
      this.requestObj.sellAgentId = "";
      this.requestObj.towerNoOrName = null;
      this.requestObj.floorNo = null;
      this.floorList = [];
      this.requestObj.yearOfConstruction = null;
      this.age = 0;
      this.towerList = [];
      if (this.sell) {
        this.requestObj.sellInformation.deedStatus = "";
      }
      if (this.requestObj.projectId && this.projectsList.length > 0) {
        // var findObj = this.projectsList.find(
        //   (obj) => obj.projectId == this.requestObj.projectId
        // );
        this.getProjectDetails(this.requestObj.projectId);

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

        // console.log(findObj);
      } else {
        this.requestObj.locationLatitude = null;
        this.requestObj.locationLongitude = null;
        this.requestObj.locationCity = "";
      }
    },
    getProjectDetails(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getApartmentProject(
        options,
        (res) => {
          console.log(res.data);
          this.selectedProject = res.data;
          this.towerList = [];
          this.requestObj.locationCity = this.selectedProject.locationCity;
          this.requestObj.province = this.selectedProject.province;
          this.requestObj.district = this.selectedProject.district;
          this.requestObj.dsDivision = this.selectedProject.dsDivision;
          this.requestObj.locationLatitude =
            this.selectedProject.locationLatitude;
          this.requestObj.locationLongitude =
            this.selectedProject.locationLongitude;
          this.requestObj.localAuthorityArea =
            this.selectedProject.localAuthorityArea;
          this.requestObj.addressTown = this.selectedProject.addressTown;
          for (
            let index = 0;
            index < this.selectedProject.towers.length;
            index++
          ) {
            const element = this.selectedProject.towers[index];
            this.towerList.push(element.name);
          }
          this.getNoOfFloorsAndUnits(true);
          console.log("selectedProject", this.selectedProject);
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    tempSelectAgent(item) {
      this.tempSelectedAgent = item;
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
    toggleProjectDetails() {
      this.showProjectDetails = !this.showProjectDetails;
      // console.log("hdsh: ", this.showProjectDetails);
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
        this.$refs.formApartmentProperty.validate();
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
              this.requestObj.rentInformation.negotiable !== null &&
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
              this.requestObj.sellInformation.negotiable !== null &&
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
    getNoOfFloorsAndUnits(created) {
      // console.log("created", created);
      // this.showProjectDetails = false;

      if (
        Object.keys(this.selectedProject).length > 0 &&
        this.selectedProject.towers.length > 0 &&
        this.requestObj.towerNoOrName
      ) {
        this.floorList = [];
        if (!created) {
          this.requestObj.floorNo = null;
          if (this.sell) {
            this.requestObj.sellInformation.deedStatus = "";
          }
        }
        var tower = this.selectedProject.towers.find(
          (e) => e.name === this.requestObj.towerNoOrName
        );
        this.requestObj.yearOfConstruction = tower.yearOfConstruction;
        this.age = this.claculateAge(this.requestObj.yearOfConstruction);
        console.log(
          "tower",
          tower,
          this.requestObj.towerNoOrName,
          this.selectedProject.towers
        );
        if (tower.noOfFloors > 0) {
          this.floorList.push("G");
        }
        for (let index = 0; index < tower.noOfFloors; index++) {
          this.floorList.push(index + 1);
        }
      }
    },
    setContactPerson(val) {
      if (val) {
        if (this.requestObj.sellerId) {
          // var seller = this.sellerList.find(
          //   (e) => e.sellerId == this.requestObj.sellerId
          // );
          //  console.log("seller", seller);
          if (this.sellerObj.type == "COOPERATE") {
            this.requestObj.inspectionPersonName =
              this.sellerObj.authorizedPerson;
          } else {
            this.requestObj.inspectionPersonName = this.sellerObj.fullName;
          }
          this.requestObj.inspectionPersonContact =
            this.sellerObj.primaryContactNumber;
        }
      } else {
        this.requestObj.inspectionPersonName = "";
        this.requestObj.inspectionPersonContact = "";
      }
    },
    splitId(val) {
      console.log("before split", val);
      const input = val;
      const match = input.match(/^([A-Za-z]+)(\d+(?:-\d+)?)$/);

      if (match) {
        const part1 = match[1]; // Letters (e.g., "LA")
        const part2 = match[2]; // Numbers + optional "-number" (e.g., "00123" or "00123-1")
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
        if (!/^\d{5}(-\d+)?$/.test(value)) {
          return "ID value must be a 5-digit number, optionally followed by -number.";
        }
        return true;
      } else {
        if (value && !/^\d{5}(-\d+)?$/.test(value)) {
          return "ID value must be a 5-digit number, optionally followed by -number.";
        }
        return true;
      }
    },
    restrictInput(event) {
      let input = event.target.value;

      // Remove invalid characters (allow digits and hyphen only)
      input = input.replace(/[^0-9-]/g, "");

      // Prevent multiple hyphens
      const hyphenCount = (input.match(/-/g) || []).length;
      if (hyphenCount > 1) {
        input = input.replace(/-/g, (match, offset) =>
          offset === input.indexOf("-") ? "-" : ""
        );
      }

      // Separate digits and optional hyphen
      const parts = input.split("-");
      const digits = parts[0].slice(0, 5); // Limit first part to 5 digits

      if (parts.length === 1) {
        // No hyphen — allow only up to 5 digits
        input = digits;
      } else {
        const suffix = parts[1].replace(/[^0-9]/g, "").slice(0, 2); // Limit to 2 digits after hyphen
        // Only allow entering digits after hyphen if 5-digit prefix exists
        input = digits.length === 5 ? `${digits}-${suffix}` : digits;
      }

      this.idValue = input;
    },
    claculateAge(year) {
      if (year === 0) return "---";
      if (!year) return null;
      const currentDate = new Date();
      var diffYears = currentDate.getFullYear() - year;
      if (diffYears == 0) {
        diffYears = "< 1";
      }
      return diffYears + " Years";
    },
    isFloatNumber(e) {
      let char = String.fromCharCode(e.keyCode);
      let inputValue = e.target.value;
      if (/^[0-9]$/.test(char)) {
        if (inputValue.length === 0 && char === "0") {
          e.preventDefault();
        }
        return true;
      }
      if (char === "." && inputValue.length > 0 && !inputValue.includes(".")) {
        return true;
      }
      e.preventDefault();
    },
    updateCommissionAgreementMethod(val, type) {
      if (type == "Informed") {
        this.validateCommissionAgreementInformedMethod();
      }
      if (val) {
        this.requestObj.commissionAgreementStatus = type;
      } else if (!val) {
        if (this.isCommissionAgreementInformed) {
          this.requestObj.commissionAgreementStatus = "Informed";
        } else if (this.isCommissionAgreementSent) {
          this.requestObj.commissionAgreementStatus = "Sent";
        } else {
          this.requestObj.commissionAgreementStatus = "";
        }
      }
      if (type === "Informed") {
        this.requestObj.commissionAgreementInformedMethod = null;
      }
    },
    setCommissionAgreementMethod(status) {
      if (status == "Sent") {
        this.isCommissionAgreementSent = true;
      } else if (status == "Informed") {
        this.isCommissionAgreementSent = true;
        this.isCommissionAgreementInformed = true;
      } else if (status == "Signed") {
        this.isCommissionAgreementSent = true;
        this.isCommissionAgreementInformed = true;
        this.isCommissionAgreementSigned = true;
      }
    },
    validateCommissionAgreementInformedMethod() {
      if (this.isCommissionAgreementInformed) {
        if (this.requestObj.commissionAgreementInformedMethod) {
          this.commissionAgreementInformedMethodError = false;
        } else {
          this.commissionAgreementInformedMethodError = true;
        }
      } else {
        this.commissionAgreementInformedMethodError = false;
      }
    },
    createCommunicationTrail(action, comment, time, { type = "Self" } = {}) {
      this.circularLoading = true;
      const options = {
        data: {
          propertyId: this.requestObj.pid,
          type: type,
          // ownerId: this.propertyDetailObj.sellerId,

          // ownerName: this.propertyDetailObj.sellerName,
          ownerId: this.getUser.id,
          ownerName: this.getUserDetails.fullName,
          action: action,
          comment: comment,
          actionAt: time,
          attachments: [],
        },
      };
      console.log(options.data);
      this.setProcessing(false);

      Service.createCommunicationTrail(
        options,
        (response) => {
          console.log(response);
          this.circularLoading = false;
        },
        (error) => {
          console.log(error);
          EventBus.emit("showToast", {
            type: "error",
            message: error.response.data.fault.description,
            toastId: "00002",
          });
          this.circularLoading = false;
        }
      );
    },
    enforceMinValue(val) {
      if (!val) {
        if (this.requestObj.rentInformation.minimumTermMonths < 12) {
          this.requestObj.rentInformation.minimumTermMonths = 12;
        }
      }
    },
    addNewItem(type, isDescriptionAvailable = false) {
      this.addItemObj.title = type;
      this.addItemObj.showDescription = isDescriptionAvailable;
      this.viewDialog = true;
    },
    pushAddItem(val, obj, dst, desc) {
      dst;
      switch (obj.title) {
        // case "Landmark":
        //   this.requestObj.landmarks.push({
        //     name: val,
        //     distance: dst,
        //   });
        //   break;

        // case "Town":
        //   this.requestObj.towns.push({
        //     name: val,
        //     distance: dst,
        //   });
        //   break;

        // case "Bus Stop":
        //   this.requestObj.busStops.push({
        //     name: val,
        //     distance: dst,
        //   });
        //   break;

        // case "Railway Station":
        //   this.requestObj.railwayStations.push({
        //     name: val,
        //     distance: dst,
        //   });
        //   break;

        // case "Metro Station":
        //   this.requestObj.metroStations.push({
        //     name: val,
        //     distance: dst,
        //   });
        //   break;

        case "Promotion":
          if (!Array.isArray(this.requestObj.data.promotionItems)) {
            this.requestObj.data.promotionItems = [];
          }
          this.requestObj.data.promotionItems.push({
            name: val,
            description: desc,
          });
          break;
        case "Source":
          this.createCommon(val);
          break;

        default:
          break;
      }
      this.closeAddItem();
    },
    deletePromotionItem(item, arrayName) {
      const index = this.requestObj.data[arrayName].findIndex(
        (obj) => obj === item
      );
      if (index !== -1) {
        this.requestObj.data[arrayName].splice(index, 1);
      }
    },
    closeAddItem() {
      this.viewDialog = false;
      this.addItemObj = {};
    },
    getReadableDateTime(timestamp) {
      // const commonFunctions = new CommonFunctions();
      return CommonFunctions.getReadableDateTime(timestamp);
    },
    validateAllData() {
      let changedData = [];

      const validation = new PropertyValidation("APARTMENT");

      try {
        changedData = validation.validateApartment(
          this.requestObj,
          this.tempRequestObj,
          {
            filterCategoryList: this.filterCategoryList,
            applicationList: [],
            conditionList: [],
            directionList: [],
            solarTypeList: [],
            categoryList: [],
          }
        );

        this.changedData = changedData;

        // --------------------------
        let price;

        if (this.requestObj.rentOrSell == "SELL") {
          price = this.changedData.filter((e) => e.key === "Price");
        } else {
          price = this.changedData.filter((e) => e.key === "Rent Fee");
        }

        this.changedData = this.changedData.filter(
          (e) => e.key !== "Price" && e.key !== "Rent Fee"
        );

        console.log("price", price, "\n ->", this.changedData);

        if (this.changedData.length > 0) {
          const action = "Property Details Updated";
          const comment = this.changedData
            .map(
              (item) =>
                `${item.key} Updated (  ${item.oldValue ?? "---"} ⮕ ${
                  item.newValue
                } )`
            )
            .join(", \n \n");

          this.createCommunicationTrail(
            action,
            comment,
            Math.floor(new Date().getTime() / 1000),
            { type: "System" }
          );
        }

        if (price.length > 0) {
          const action =
            this.requestObj.rentOrSell == "SELL"
              ? "Price Changed"
              : "Rent Fee Changed";
          const comment = `${
            this.requestObj.rentOrSell == "SELL" ? "Price" : "Rent Fee"
          } changed from ${price[0].oldValue} to ${price[0].newValue}`;

          this.createCommunicationTrail(
            action,
            comment,
            Math.floor(new Date().getTime() / 1000),
            { type: "System" }
          );
        }
      } catch (error) {
        console.error("Validation error:", error);
        this.Alert.error("Validation failed: " + error.message, true);
      }
    },
    setDefaultZero(propertyName) {
      if (
        this.requestObj[propertyName] === null ||
        this.requestObj[propertyName] === ""
      ) {
        this.requestObj[propertyName] = 0;
      }
    },
    addOwners() {
      if (this.isOwnersValuesEmpty() == false) {
        this.owners.push({
          salutation: "",
          name: "",
          contactNumber: "",
          email: "",
          primarySeller: false,
        });
      } else {
        this.Alert.info(
          "Fill Existing other contacts text box to add new",
          false
        );
      }
    },
    isOwnersValuesEmpty() {
      var returnVal = false;
      if (Array.isArray(this.owners) && this.owners.length === 0) {
        returnVal = false;
      } else {
        for (let index = 0; index < this.owners.length; index++) {
          const element = this.owners[index];
          if (element.name) returnVal = false;
          else {
            returnVal = true;
            break;
          }
        }
      }
      return returnVal;
    },
    clearOwner(index) {
      this.owners.splice(index, 1);
    },
    getStaffList() {
      const options = {
        data: {},
      };
      Service.getFieldOfficersList(
        options,

        (response) => {
          console.log("STAFF List", response);
          this.staffList = response.data
            .map((staff) => ({
              id:staff.id, 
              staffEmails: staff.emails,
              displayText: `${staff.fullName} - ${staff.mobileNumber}`, // Combine full name and mobile number
              fullName: staff.fullName,
            }))
            .sort((a, b) => a.fullName.localeCompare(b.fullName)); // Sort A-Z;
        },
        (error) => {
          console.log(error);
        }
      );
    },
    checkPrimarySellerDetails(isPrimarySeller) {
      if (
        isPrimarySeller &&
        (!this.sellerPrimaryEmail ||
          !this.sellerName ||
          !this.sellerObj.primaryContactNumbe)
      )
        EventBus.emit("alert", {
          type: "warning",
          message: "You can’t edit seller information on this page.",
          toastId: "00003",
        });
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

.flash-error {
  animation: flashBorder 1.5s ease-in-out;
}

@keyframes flashBorder {
  0% {
    box-shadow: 0 0 0 2px rgba(255, 0, 0, 0.8);
  }
  50% {
    box-shadow: 0 0 0 4px rgba(255, 0, 0, 0.4);
  }
  100% {
    box-shadow: 0 0 0 2px rgba(255, 0, 0, 0.8);
  }
}
</style>
