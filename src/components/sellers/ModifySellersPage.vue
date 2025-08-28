<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper">
      <v-col cols="12" class="colContainerWrapper pa-0">
        <v-row class="rowContainerWrapper" style="flex: 0">
          <v-col cols="12" class="colContainerWrapper px-3 pb-0">
            <div
              style="
                display: flex;
                justify-content: space-between;
                align-items: center;
              "
            >
              <div style="display: flex; align-items: center">
                <!-- <v-btn
                  class="mr-2 main-border-color-class"
                  icon
                  style="border-radius: 15px; background-color: transparent"
                  
                >
                  
                </v-btn> -->
                <v-icon
                  class="mr-3 pa-4 main-txt-color-class main-border-color-class"
                  @click="goToSellersPage"
                  size="30"
                  style="border-radius: 8px"
                >
                  mdi-chevron-left
                </v-icon>
                <div
                  style="font-size: 23px; font-weight: bold"
                  class="main-txt-color-class"
                >
                  {{
                    $route.params.id != "x"
                      ? "Update " + getTitle("Seller")
                      : "Add New " + getTitle("Seller")
                  }}
                </div>
              </div>
            </div>
          </v-col>
        </v-row>
        <div
          style="height: 100px; overflow-y: auto; flex: 1 0 auto"
          class="my-2"
        >
          <v-row
            class="rowContainerWrapper secondary-txt-color"
            style="font-weight: bold; font-size: 16px"
          >
            <v-col class="px-3 py-0">
              <v-form ref="formSeller">
                <v-row
                  class="rowContainerWrapper main-v-card-border-color-class"
                  style="border-radius: 10px; background-color: white"
                >
                  <v-col cols="12" md="5" class="pb-0">
                    <div style="display: flex; align-items: center; gap: 3%">
                      <div
                        class="pb-2 label-text-style"
                        style="display: flex; gap: 5px"
                      >
                        Source
                        <div style="color: red">*</div>
                      </div>
                      <v-select
                        class="custom-error-field text-body-2"
                        v-model="sourceType"
                        :items="sourceList"
                        placeholder="Select the source"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                        max-width="140px"
                        @update:modelValue="sourceChanged"
                        :rules="requiredRule"
                        required
                      ></v-select>
                      <v-icon
                        v-if="checkUserPermissions([UserRoleEnums.CEO])"
                        :color="primaryColor"
                        size="30"
                        @click="addNewItem"
                        >mdi-plus</v-icon
                      >
                    </div>
                  </v-col>
                  <v-col cols="12" md="12" class="pb-0">
                    <v-row class="rowContainerWrapper">
                      <v-col
                        cols="12"
                        md="9"
                        class="pa-0"
                        v-if="sourceType == 'Referral'"
                      >
                        <div
                          style="display: flex; align-items: center; gap: 10px"
                        >
                          <div
                            class="pb-2 mr-4 label-text-style"
                            style="display: flex; gap: 5px"
                          >
                            Referral Name & Mobile
                          </div>
                          <v-select
                            v-if="type == 'PERSONAL'"
                            class="custom-error-field"
                            :items="salutationList"
                            v-model="sourceData.salutation"
                            density="compact"
                            variant="outlined"
                            bg-color="white"
                            hide-details
                            style="max-width: max-content"
                            :rules="[(value) => !!value || 'Required']"
                            required
                          ></v-select>
                          <v-text-field
                            placeholder="Name"
                            density="compact"
                            variant="outlined"
                            bg-color="white"
                            v-model="sourceData.name"
                            hide-details
                          ></v-text-field>
                          <v-text-field
                            placeholder="Phone Number"
                            density="compact"
                            variant="outlined"
                            bg-color="white"
                            v-model="sourceData.contactNumber"
                            hide-details
                            max-width="125px"
                            v-on:keypress="isNumberPhoneNumber($event)"
                            @paste="
                              (e) =>
                                onPastePhoneNumber(
                                  e,
                                  'sourceData.contactNumber'
                                )
                            "
                          ></v-text-field>
                        </div>
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col cols="12" md="12" class="pb-0">
                    <div style="display: flex; flex-wrap: wrap; gap: 3%">
                      <div
                        class="pb-2 label-text-style"
                        style="display: flex; gap: 5px"
                      >
                        Type
                        <div style="color: red">*</div>
                      </div>
                      <div>
                        <v-radio-group
                          v-model="type"
                          inline
                          hide-details
                          density="compact"
                          :color="primaryColor"
                          @update:modelValue="typeChanged"
                        >
                          <div
                            style="
                              display: flex;
                              gap: 5px;
                              flex-wrap: wrap;
                              align-items: center;
                              font-size: 14px;
                            "
                          >
                            <v-radio
                              :color="primaryColor"
                              value="PERSONAL"
                              hide-details
                              density="compact"
                            ></v-radio>
                            <div style="font-weight: bold" class="mr-2">
                              Personal
                            </div>
                            <v-radio
                              :color="primaryColor"
                              value="COOPERATE"
                              hide-details
                              density="compact"
                            ></v-radio>
                            <div style="font-weight: bold" class="mr-2">
                              Cooperate
                            </div>
                          </div>
                        </v-radio-group>
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="12" md="12" class="pb-0">
                    <div
                      style="
                        display: flex;
                        flex-wrap: wrap;
                        align-items: center;
                        gap: 3%;
                      "
                    >
                      <div
                        class="label-text-style"
                        style="display: flex; gap: 5px"
                      >
                        Broker
                      </div>
                      <div>
                        <v-checkbox
                          :color="primaryColor"
                          v-model="broker"
                          hide-details
                          density="compact"
                        ></v-checkbox>
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="12" md="12" class="pb-0">
                    <div style="display: flex; align-items: center; gap: 3%">
                      <div
                        class="pb-2 label-text-style"
                        style="display: flex; gap: 5px"
                      >
                        Name
                        <!-- <div style="color: red">*</div> -->
                      </div>
                      <v-select
                        v-if="type == 'PERSONAL'"
                        class="custom-error-field"
                        :items="salutationList"
                        v-model="salutation"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                        style="max-width: max-content"
                        :rules="[(value) => !!value || 'Required']"
                        required
                      ></v-select>
                      <v-text-field
                        class="custom-error-field"
                        :placeholder="
                          type == 'PERSONAL'
                            ? 'First Name Last Name'
                            : 'Cooperate Name'
                        "
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        v-model="fullName"
                        hide-details
                      ></v-text-field>
                    </div>
                  </v-col>
                  <v-col
                    v-if="type == 'COOPERATE'"
                    cols="12"
                    md="12"
                    class="pb-0"
                  >
                    <div style="display: flex; align-items: center; gap: 10px">
                      <div
                        class="pb-2 mr-4 label-text-style"
                        style="display: flex; gap: 5px"
                      >
                        Authorized Person
                        <!-- <div style="color: red">*</div> -->
                      </div>
                      <v-select
                        class="custom-error-field"
                        :items="salutationList"
                        v-model="salutation"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                        style="max-width: max-content"
                        :rules="[(value) => !!value || 'Required']"
                        required
                      ></v-select>
                      <v-text-field
                        class="custom-error-field"
                        placeholder="First Name Last Name"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        v-model="authorizedPerson"
                        hide-details
                      ></v-text-field>
                    </div>
                  </v-col>
                  <v-col cols="12" md="12" class="pb-0">
                    <v-row class="d-flex align-center flex-wrap">
                      <v-col cols="12" md="8">
                        <div
                          style="display: flex; align-items: center; gap: 10px"
                        >
                          <div
                            class="pb-2 mr-4 label-text-style"
                            style="display: flex; gap: 5px"
                          >
                            Primary Contact Number
                            <div style="color: red">*</div>
                          </div>
                          <div style="width: 200px">
                            <v-text-field
                              class="custom-error-field"
                              placeholder="Primary Contact"
                              density="compact"
                              variant="outlined"
                              bg-color="white"
                              v-model="primaryContact"
                              hide-details
                              :rules="requiredRule"
                              required
                              @update:modelValue="primaryContactChanged"
                              v-on:keypress="isNumberPhoneNumber($event)"
                              @paste="
                                (e) => onPastePhoneNumber(e, 'primaryContact')
                              "
                            ></v-text-field>
                          </div>
                          <v-btn
                            :color="primaryColor"
                            style="color: white"
                            size="small"
                            @click="validatePhoneNumberClicked"
                            outlined
                            :disabled="primaryContact === '' || validateButtonDisabled"
                          >
                            Validate
                          </v-btn>
                        </div>
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col cols="12" md="12" class="pb-0">
                    <v-row class="d-flex align-center flex-wrap">
                      <v-col cols="12" md="8">
                        <div
                          style="
                            display: flex;
                            flex-wrap: wrap;
                            align-items: center;
                            gap: 10px;
                          "
                          
                        >
                          <div
                            class="pb-2 mr-4 label-text-style"
                            :class="{ 'disabled-text': !newSellerValidated }"
                            style="display: flex; gap: 5px"
                          >
                            Whatsapp Number
                            <!-- <div style="color: red">*</div> -->
                          </div>
                          <div
                            style="
                              margin-left: 8%;
                              width: 400px;
                              display: flex;
                              align-items: center;
                              justify-content: start;
                            "
                          >
                            <v-text-field
                              class="custom-error-field"
                              v-model="whatsAppNumber"
                              placeholder="Whatsapp"
                              density="compact"
                              variant="outlined"
                              bg-color="white"
                              hide-details
                              :readonly="sameAsMobile"
                              :disabled="!newSellerValidated"
                              v-on:keypress="isNumberPhoneNumber($event)"
                              @paste="
                                (e) => onPastePhoneNumber(e, 'whatsAppNumber')
                              "
                            ></v-text-field>
                            <div
                              style="
                                display: flex;
                                gap: 5%;
                                align-items: center;
                                justify-content: flex-end;
                                width: 180px;
                                text-align: end;
                              "
                            >
                              <v-checkbox
                                :color="primaryColor"
                                v-model="sameAsMobile"
                                hide-details
                                density="compact"
                                @update:modelValue="sameAsMobileChanged"
                                :disabled="!newSellerValidated"
                              ></v-checkbox>
                              <div class="label-text-style" :class="{ 'disabled-text': !newSellerValidated }">Same as Mobile</div>
                            </div>
                          </div>
                        </div>
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col cols="12" md="7" class="pb-0">
                    <div
                      class="pb-2"
                      style="display: flex; align-items: center; gap: 3%"
                    >
                      <div class="label-text-style" :class="{ 'disabled-text': !newSellerValidated }">Other Numbers</div>
                      <v-icon
                        :color="primaryColor"
                        style="cursor: pointer"
                        @click="addOtherContacts"
                        :disabled="!newSellerValidated"
                        >mdi-plus</v-icon
                      >
                    </div>
                    <div
                      v-for="(item, index) in contactNumbers"
                      :key="index"
                      style="display: flex; align-items: center; gap: 10px"
                    >
                      <v-select
                        class="mb-2"
                        :items="salutationList"
                        v-model="item.salutation"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                        style="max-width: 100px"
                        :disabled="!newSellerValidated"
                      ></v-select>
                      <v-text-field
                        class="mb-2"
                        placeholder="Contact Person Name"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        v-model="item.name"
                        hide-details
                        style="max-width: 300px"
                        :disabled="!newSellerValidated"
                      ></v-text-field>
                      <v-text-field
                        class="mb-2"
                        :placeholder="'Contact Number ' + (index + 1)"
                        density="compact"
                        variant="outlined"
                        v-model="item.contactNumber"
                        bg-color="white"
                        hide-details
                        style="max-width: 200px"
                        v-on:keypress="isNumberPhoneNumber($event)"
                        @paste="
                          (e) =>
                            onPastePhoneNumber(
                              e,
                              `contactNumbers[${index}].contactNumber`
                            )
                        "
                        :disabled="!newSellerValidated"
                      ></v-text-field>
                      <v-icon
                        class="mb-2"
                        :color="primaryColor"
                        @click="clearContactNumbers(index)"
                        :disabled="contactNumbers.length < 2 || !newSellerValidated"
                        >mdi-close</v-icon
                      >
                    </div>
                  </v-col>
                  <v-col cols="12" md="2" class="pb-0"></v-col>
                  <v-col cols="12" md="7" class="pb-0">
                    <div
                      class="pb-2 label-text-style"
                      style="display: flex; gap: 3%; align-items: center"
                    >
                      <div :class="{ 'disabled-text': !newSellerValidated }">Emails</div>
                      <v-icon
                        :color="primaryColor"
                        style="cursor: pointer"
                        @click="addEmails"
                        :disabled="!newSellerValidated"
                        >mdi-plus</v-icon
                      >
                    </div>
                    <div
                      v-for="(item, index) in emails"
                      :key="index"
                      style="display: flex; align-items: center; gap: 10px"
                    >
                      <v-text-field
                        class="custom-error-field mb-2"
                        v-model="item.name"
                        type="email"
                        placeholder="Email"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                        :rules="[emailRule]"
                        @update:modelValue="emailChanged(item)"
                        :disabled="!newSellerValidated"
                      ></v-text-field>
                      <v-select
                        class="custom-error-field mb-2"
                        :items="['Primary', 'CC']"
                        v-model="item.type"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                        clearable
                        placeholder="Select email type"
                        style="max-width: 170px; width: min-content"
                        :disabled="!item.name || !newSellerValidated"
                        :rules="getEmailTypeRules(item)"
                      ></v-select>
                      <!-- :rules="requiredRule"
                        required -->
                      <v-icon
                        class="mb-2"
                        :color="primaryColor"
                        @click="clearEmails(index)"
                        :disabled="emails.length < 2 || !newSellerValidated"
                        >mdi-close</v-icon
                      >
                    </div>
                  </v-col>
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col cols="4" class="pb-0">
                      <div
                        style="display: flex; gap: 10px; align-items: center"
                      >
                        <div style="flex: 0;" class="pb-2 label-text-style" :class="{ 'disabled-text': !newSellerValidated }">Overseas Number</div>
                        <vue-tel-input
                          style="width: min-content"
                          v-model="overseasNumber.countryCode"
                          :inputOptions="{ showDialCode: false, tabindex: 0 }"
                          :defaultCountry="overseasNumber.iso2"
                          @country-changed="onCountryChange"
                          :key="overseasNumber.iso2"
                          :disabled="!newSellerValidated"
                        ></vue-tel-input>
                        <v-text-field
                          class="custom-prefix-text"
                          v-model="overseasNumber.contactNumber"
                          placeholder="Enter Overseas Number"
                          density="compact"
                          variant="outlined"
                          bg-color="white"
                          hide-details
                          :prefix="overseasNumber.countryCode"
                          active
                          @update:modelValue="overseasContactNumberChaged"
                          @update:focused="overseasContactNumberFocused"
                          v-on:keypress="isNumberPositive($event)"
                          :disabled="!newSellerValidated"
                        ></v-text-field>
                      </div>
                    </v-col>
                    <v-col cols="4" mb="12" class="pb-0">
                      <div
                        style="display: flex; gap: 10px; align-items: center"
                      >
                        <div style="flex: 0;" class="pb-2 label-text-style" :class="{ 'disabled-text': !newSellerValidated }">
                          Overseas Time Zone
                        </div>
                        <v-autocomplete
                          :items="timeZonesList"
                          v-model="overseasNumber.timeZone"
                          density="compact"
                          variant="outlined"
                          bg-color="white"
                          item-title="label"
                          item-value="value"
                          hide-details
                          :disabled="!overseasNumber.contactNumber || !newSellerValidated"
                          :rules="[(value) => !!value || 'Required']"
                          class="custom-error-field"
                          required
                          
                        ></v-autocomplete>
                      </div>
                    </v-col>
                    <v-col cols="4" class="pb-0">
                      <div
                        style="display: flex; gap: 10px; align-items: center"
                      >
                        <div style="flex: 0;" class="pb-2 label-text-style" :class="{ 'disabled-text': !newSellerValidated }">Country</div>
                        <v-text-field
                          v-model="overseasNumber.country"
                          placeholder="Country Auto Generated"
                          density="compact"
                          variant="outlined"
                          bg-color="white"
                          hide-details
                          readonly
                          :disabled="!overseasNumber.contactNumber || !newSellerValidated"
                          :rules="[(value) => !!value || 'Required']"
                          class="custom-prefix-text custom-error-field"
                          required
                        ></v-text-field>
                      </div>
                    </v-col>
                  </v-row>

                  <!-- <v-col cols="6" class="pb-0">
                    <div class="pb-2">Second Email</div>
                    <v-text-field
                      v-model="secondEmail"
                      placeholder="Second Email"
                      density="compact"
                      variant="outlined"
                      bg-color="white"
                      hide-details
                    ></v-text-field>
                  </v-col> -->
                  <v-col cols="12" mb="12" class="pb-0">
                    <div style="display: flex; gap: 3%">
                      <div
                        class="pb-2 mr-4 label-text-style"
                        style="display: flex; gap: 5px"
                        :class="{ 'disabled-text': !newSellerValidated }"
                      >
                        Address
                        <!-- <div style="color: red">*</div> -->
                      </div>
                      <v-textarea
                        v-model="ownersAddress"
                        placeholder="Address"
                        density="compact"
                        rows="2"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                        :disabled="!newSellerValidated"
                      ></v-textarea>
                    </div>
                  </v-col>
                  <!-- <v-col cols="3" class="pb-0">
                    <div class="pb-2" style="display: flex; gap: 5px">
                      City
                    </div>
                    <v-text-field
                      v-model="city"
                      placeholder="City"
                      density="compact"
                      variant="outlined"
                      bg-color="white"
                      hide-details
                    ></v-text-field>
                  </v-col> -->
                  <!-- <v-col cols="3" class="pb-0">
                    <div class="pb-2" style="display: flex; gap: 5px">
                      Country
                    </div>
                    <v-text-field
                      v-model="country"
                      placeholder="Country"
                      density="compact"
                      variant="outlined"
                      bg-color="white"
                      hide-details
                    ></v-text-field>
                  </v-col> -->
                  <v-col cols="12" class="pb-0">
                    <div
                      style="
                        display: flex;
                        align-items: center;
                        gap: 2%;
                        width: 100%;
                      "
                    >
                      <v-checkbox
                        :color="primaryColor"
                        v-model="isIdNumberAvailable"
                        hide-details
                        density="compact"
                        @update:modelValue="isIdNumberAvailableChanged"
                        :disabled="!newSellerValidated"
                      ></v-checkbox>
                      <div
                        style="display: flex; gap: 5px"
                        class="label-text-style"
                        :class="{ 'disabled-text': !newSellerValidated }"
                      >
                        NIC / Passport Number / Business Registration Number
                        <!-- <div style="color: red">*</div> -->
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="12" md="6">
                    <div
                      v-if="isIdNumberAvailable"
                      style="display: flex; align-items: center; width: 100%"
                    >
                      <v-radio-group
                        inline
                        hide-details
                        v-model="idType"
                        style="width: min-content"
                        @update:modelValue="idTypeChanged"
                        :disabled="!newSellerValidated"
                      >
                        <div
                          style="
                            display: flex;
                            gap: 5px;
                            flex-wrap: wrap;
                            align-items: center;
                          "
                          v-for="(item, idx) in idTypes"
                          :key="idx"
                        >
                          <v-radio
                            :color="primaryColor"
                            :value="item"
                            hide-details
                            density="compact"
                          ></v-radio>
                          <div style="font-weight: bold" class="mr-2">
                            {{ item }}
                          </div>
                        </div>
                      </v-radio-group>
                      <v-text-field
                        style="flex: 1 0 auto"
                        v-model="idNumber"
                        :placeholder="'Enter ' + idType"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                        :disabled="!newSellerValidated"
                      ></v-text-field>
                    </div>
                  </v-col>
                  <!-- <v-col cols="7" class="pb-0">
                    <div
                      style="
                        display: flex;
                        justify-content: space-between;
                        flex-wrap: wrap;
                        gap: 3%;
                      "
                    >
                      <div class="pb-2" style="display: flex; gap: 5px">
                        Contact Source
                      </div>
                      <div>
                        <v-radio-group
                          v-model="directContact"
                          inline
                          hide-details
                          density="compact"
                          :color="primaryColor"
                          @update:modelValue="methodOfContactChanged"
                        >
                          <div
                            style="
                              display: flex;
                              gap: 5px;
                              flex-wrap: wrap;
                              align-items: center;
                            "
                          >
                            <v-radio
                              :color="primaryColor"
                              :value="true"
                              hide-details
                              density="compact"
                            ></v-radio>
                            <div style="font-weight: bold" class="mr-2">
                              Direct Contact
                            </div>
                            <v-radio
                              :color="primaryColor"
                              :value="false"
                              hide-details
                              density="compact"
                            ></v-radio>
                            <div style="font-weight: bold" class="mr-2">
                              Through an Advertisement
                            </div>
                          </div>
                        </v-radio-group>
                      </div>
                    </div>
                  </v-col> -->
                  <!-- <v-col cols="7" v-if="directContact" class="pb-3">
                    <div class="pb-2" style="display: flex; gap: 5px">
                      Remark
                    </div>
                    <v-textarea
                      placeholder="Remark"
                      density="compact"
                      variant="outlined"
                      bg-color="white"
                      v-model="remark"
                      hide-details
                      rows="2"
                    ></v-textarea>
                  </v-col> -->

                  <!-- <v-col cols="6" v-if="!directContact" class="pb-0">
                    <div class="pb-2" style="display: flex; gap: 5px">
                      Date of Advertsement
                    </div>
                    <v-date-input
                      placeholder="Date of Advertsement"
                      density="compact"
                      variant="outlined"
                      bg-color="white"
                      :color="primaryColor"
                      v-model="dateOfAdvertisement"
                      prepend-icon=""
                      :hide-actions="true"
                      append-inner-icon="$calendar"
                      hide-details
                    ></v-date-input>
                  </v-col> -->
                  <v-col cols="12" md="12" class="pb-3">
                    <div class="pb-2" style="display: flex; gap: 5px" :class="{ 'disabled-text': !newSellerValidated }">Note</div>
                    <v-textarea
                      placeholder="Note"
                      density="compact"
                      variant="outlined"
                      bg-color="white"
                      v-model="note"
                      hide-details
                      rows="2"
                      :disabled="!newSellerValidated"
                    ></v-textarea>
                  </v-col>
                </v-row>
              </v-form>
            </v-col>
          </v-row>
          <v-row
            class="rowContainerWrapper px-3 pt-3 pb-1"
            v-if="isIdNumberAvailable"
          >
            <v-col
              cols="12"
              md="12"
              class="main-v-card-border-color-class"
              style="border-radius: 10px; background-color: white"
            >
              <div
                style="font-size: 18px; font-weight: bold"
                class="secondary-txt-color mb-2 label-text-style"
                :class="{ 'disabled-text': !newSellerValidated }"
              >
                NIC / Passport Number / Business Registration Number
              </div>
              <div
                class="pb-2"
                style="
                  display: flex;
                  gap: 5px;
                  font-weight: bold;
                  font-size: 16px;
                "
              >
                <!-- {{ idType }} -->
                <!-- <div style="color: red">*</div> -->
              </div>
              <div
                style="
                  display: flex;
                  flex-wrap: wrap;
                  align-items: center;
                  gap: 5%;
                "
              >
                <div
                  style="
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                  "
                >
                  <input
                    type="file"
                    ref="nicFrontUpload"
                    accept="image/*"
                    style="display: none"
                    @change="
                      (event) =>
                        handleFileUpload(
                          event,
                          'FRONT',
                          Object.keys(frontObj).length > 0
                            ? 'REPLACE'
                            : 'UPLOAD'
                        )
                    "
                    :disabled="!newSellerValidated"
                  />
                  <v-img
                    class="main-v-card-border-color-class"
                    style="border-radius: 10px; position: relative"
                    :src="frontObj.documentUrl ? frontObj.documentUrl : ''"
                    lazy-src="@/assets/placeholder.png"
                    height="200"
                    width="200"
                    background-color="white"
                  >
                    <div
                      v-if="Object.keys(frontObj).length > 0"
                      class="pa-1"
                      style="
                        background-color: #b12721de;
                        position: absolute;
                        top: 3%;
                        right: 3%;
                        border-radius: 50%;
                      "
                    >
                      <v-icon size="30" @click="removeFront" :color="'white'"
                      :disabled="!newSellerValidated"
                        >mdi-close</v-icon
                      >
                    </div>
                  </v-img>
                  <v-btn
                    class="mt-3"
                    style="
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      cursor: pointer;
                    "
                    variant="outlined"
                    :color="btnColor"
                    @click="$refs.nicFrontUpload.click()"
                    :disabled="!newSellerValidated"
                  >
                    <div style="text-align: center">
                      <v-icon :disabled="!newSellerValidated"> mdi-upload </v-icon>
                      {{
                        Object.keys(frontObj).length > 0
                          ? idType == "NIC"
                            ? "Replace Front"
                            : "Replace"
                          : idType == "NIC"
                          ? "Upload Front"
                          : "Upload"
                      }}
                    </div>
                  </v-btn>
                </div>
                <div
                  v-if="idType == 'NIC'"
                  style="
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                  "
                >
                  <input
                    type="file"
                    ref="nicBackUpload"
                    accept="image/*"
                    style="display: none"
                    @change="
                      (event) =>
                        handleFileUpload(
                          event,
                          'BACK',
                          Object.keys(backObj).length > 0 ? 'REPLACE' : 'UPLOAD'
                        )
                    "
                    :disabled="!newSellerValidated"
                  />
                  <v-img
                    class="main-v-card-border-color-class"
                    style="border-radius: 10px; position: relative"
                    :src="backObj.documentUrl ? backObj.documentUrl : ''"
                    lazy-src="@/assets/placeholder.png"
                    height="200"
                    width="200"
                    background-color="white"
                  >
                    <div
                      v-if="Object.keys(backObj).length > 0"
                      class="pa-1"
                      style="
                        background-color: #b12721de;
                        position: absolute;
                        top: 3%;
                        right: 3%;
                        border-radius: 50%;
                      "
                    >
                      <v-icon @click="removeBack" size="30" :color="'white'" :disabled="!newSellerValidated"
                        >mdi-close</v-icon
                      >
                    </div>
                  </v-img>
                  <v-btn
                    class="mt-3"
                    style="
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      cursor: pointer;
                    "
                    :color="btnColor"
                    variant="outlined"
                    @click="$refs.nicBackUpload.click()"
                    :disabled="!newSellerValidated"
                  >
                    <div style="text-align: center">
                      <v-icon :disabled="!newSellerValidated"> mdi-upload </v-icon>
                      {{
                        Object.keys(backObj).length > 0
                          ? idType == "NIC"
                            ? "Replace Back"
                            : "Replace"
                          : idType == "NIC"
                          ? "Upload Back"
                          : "Upload"
                      }}
                    </div>
                  </v-btn>
                </div>
              </div>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper px-3 pt-3 pb-1">
            <v-col
              cols="12"
              md="12"
              class="main-v-card-border-color-class"
              style="border-radius: 10px; background-color: white"
            >
              <div
                style="
                  font-size: 18px;
                  font-weight: bold;
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                "
                class="secondary-txt-color mb-2"
              >
                <div class="label-text-style" :class="{ 'disabled-text': !newSellerValidated }">Related Documents</div>
                <div>
                  <v-btn
                    @click="openDrawerNavigation"
                    class="main-btn-theme-class"
                    variant="outlined"
                    style="
                      font-weight: 600;
                      display: flex;
                      background-color: white;
                    "
                    :disabled="!newSellerValidated"
                  >
                    <v-icon class="mr-3" :disabled="!newSellerValidated">mdi-upload</v-icon>
                    Upload
                  </v-btn>
                </div>
              </div>
              <div
                class="pb-2"
                style="
                  display: flex;
                  gap: 5px;
                  font-weight: bold;
                  font-size: 16px;
                "
              >
                <!-- {{ idType }} -->
                <!-- <div style="color: red">*</div> -->
              </div>
              <div
                style="border-radius: 10px"
                class="main-v-card-border-color-class mt-2"
              >
                <v-data-table
                  :headers="headers"
                  :loading="loading"
                  :items="otherRelatedItems"
                  :fixed-header="true"
                  item-value="adGroupID"
                  :items-per-page="itemsPerPage"
                  class="custom-table"
                  @click:row="selectedRow"
                  hide-default-footer
                  :class="{ 'disabled-text': !newSellerValidated }"
                >
                  <!-- <template v-slot:[`item.docLink`]="props">
          <div v-for="(item, index) in props.item.docLink" :key="index">
            <a :href="props.item.docLink">{{ item }}</a>
          </div>
        </template> -->
                  <template v-slot:[`item.docIcon`]="props">
                    <v-img
                      width="50"
                      v-if="
                        props.item.status == 'NEW' &&
                        props.item.received == false
                      "
                      src="@/assets/img/emptyDocIcon.svg"
                    ></v-img>
                    <v-img
                      width="50"
                      v-else-if="props.item.mediaType == 'pdf'"
                      src="@/assets/img/pdfIcon.svg"
                    ></v-img>
                    <v-img
                      width="50"
                      v-else-if="props.item.mediaType == 'image'"
                      src="@/assets/img/docIcon.svg"
                    ></v-img>
                  </template>
                  <template v-slot:[`item.action`]="props">
                    <div
                      v-if="props"
                      style="
                        display: flex;
                        align-items: center;
                        gap: 5%;
                        flex-wrap: wrap;
                        justify-content: center;
                      "
                    >
                      <v-btn
                        v-if="
                          checkUserPermissions([
                            UserRoleEnums.CEO,
                            UserRoleEnums.MANAGER,
                            UserRoleEnums.BDE,
                            UserRoleEnums.FRANCHISEE,
                            UserRoleEnums.TC,
                          ]) &&
                          ((props.item.status == DocumentStatusEnums.NEW &&
                            props.item.received == true) ||
                            (props.item.status ==
                              DocumentStatusEnums.REJECTED &&
                              props.item.received == true) ||
                            (props.item.status ==
                              DocumentStatusEnums.ACCEPTED &&
                              props.item.received == true))
                        "
                        rounded
                        variant="outlined"
                        :color="btnColor"
                        width="100px"
                        @click.stop="viewDocument(props.item)"
                        :disabled="!newSellerValidated"
                        >View</v-btn
                      >
                      <!-- <v-btn
                        v-if="
                          checkUserPermissions([
                            UserRoleEnums.CEO,
                            UserRoleEnums.MANAGER,
                            UserRoleEnums.BDE,
                            UserRoleEnums.FRANCHISEE,
                            UserRoleEnums.TC,
                          ]) &&
                          ((props.item.status == DocumentStatusEnums.NEW &&
                            props.item.received == true) ||
                            (props.item.status ==
                              DocumentStatusEnums.REJECTED &&
                              props.item.received == true) ||
                            (props.item.status ==
                              DocumentStatusEnums.ACCEPTED &&
                              props.item.received == true))
                        "
                        rounded
                        variant="outlined"
                        :color="btnColor"
                        width="100px"
                        @click.stop="editDocument(props.item)"
                        >Edit</v-btn
                      > -->
                      <v-btn
                        rounded
                        variant="outlined"
                        :color="primaryColor"
                        width="100px"
                        v-if="
                          checkUserPermissions([
                            UserRoleEnums.CEO,
                            UserRoleEnums.MANAGER,
                            UserRoleEnums.BDE,
                            UserRoleEnums.FRANCHISEE,
                            UserRoleEnums.TC,
                          ]) &&
                          ((props.item.status == DocumentStatusEnums.NEW &&
                            props.item.received == true) ||
                            (props.item.status ==
                              DocumentStatusEnums.REJECTED &&
                              props.item.received == true) ||
                            (props.item.status ==
                              DocumentStatusEnums.ACCEPTED &&
                              props.item.received == true))
                        "
                        @click.stop="deleteDocument(props.item)"
                        :disabled="!newSellerValidated"
                        >Delete</v-btn
                      >
                    </div>
                  </template>
                </v-data-table>
              </div>
            </v-col>
          </v-row>
        </div>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center py-3 list-wrapper-background-color"
          style="flex: 0"
        >
          <v-btn
            @click="actionButtonClicked"
            :color="primaryColor"
            variant="outlined"
            style="font-weight: bold"
            :disabled="!newSellerValidated"
            >{{
              $route.params.id != "x"
                ? "Update " + getTitle("Seller")
                : "Create " + getTitle("Seller")
            }}</v-btn
          >
        </v-row>
      </v-col>
    </v-row>
    <OtherRelatedDocumentUploadNavigationDrawer
      :documentType="'Seller Other Related'"
    />
    <PdfViewerDialog
      :title="'View PDF'"
      :viewItem="viewItem"
      :showDialog="showPdfDialog"
      @close-dialog="closePdfDialog"
    />
    <ImageViewerDialog
      :title="'View Image'"
      :viewItem="viewItem"
      :showDialog="showImageDialog"
      @close-dialog="closeImageDialog"
    />
    <AddItemDialog
      :addItemObj="addItemObj"
      :viewDialog="viewDialog"
      @cancel-clicked="closeAddItem"
      @confirm-clicked="pushAddItem"
    />
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "../../commons/EventBus";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import { mapActions } from "vuex";
import CommonFunctions from "@/commons/CommonFunctions";
import {
  UserRoleEnums,
  DocumentStatusEnums,
  CommonEnums,
  StaffTypesEnums,
} from "@/commons/enums";
import { mapGetters } from "vuex";
import OtherRelatedDocumentUploadNavigationDrawer from "@/components/OtherRelatedDocumentUploadNavigationDrawer.vue";
import PdfViewerDialog from "@/components/mediaViewers/PdfViewerDialog.vue";
import ImageViewerDialog from "@/components/mediaViewers/ImageViewerDialog.vue";
import moment from "moment-timezone";
import AddItemDialog from "@/components/AddItemDialogComponent.vue";
import parsePhoneNumber from "libphonenumber-js";

export default {
  data() {
    return {
      UserRoleEnums,
      DocumentStatusEnums,
      itemsPerPage: -1,
      primaryColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      fullName: "",
      dateOfAdvertisement: null,
      primaryContact: "",
      contactNumbers: [
        {
          salutation: "Mr.",
          contactNumber: "",
          name: "",
        },
      ],
      whatsAppNumber: "",
      emails: [
        {
          name: "",
          type: null,
        },
      ],
      ownersAddress: "",
      overseasNumber: {
        countryCode: "",
        contactNumber: "",
        timeZone: "",
        country: "",
        iso2: "US",
      },
      timeZonesList: [],
      skipTimezoneReset: false,
      // secondEmail: "",
      sourceType: null,
      note: "",
      remark: "",
      directContact: true,
      documents: [],
      frontObj: {},
      backObj: {},
      city: "",
      country: "",
      idNumber: "",
      idType: "NIC",
      idTypes: ["NIC", "Passport Number", "BR"],
      requiredRule: [(v) => !!v || "*Required"],
      type: "PERSONAL",
      broker: false,
      salutation: "Mr.",
      authorizedPerson: "",
      salutationList: CommonFunctions.getSalutationsList(),
      sameAsMobile: false,
      isIdNumberAvailable: false,
      headers: [
        {
          title: "",
          key: "docIcon",
          width: "5px",
        },
        {
          title: "Name",
          key: "name",
        },
        {
          title: "Description",
          key: "description",
          width: "300px",
        },
        {
          title: "Actions",
          align: "center",
          key: "action",
        },
      ],
      loading: false,
      otherRelatedItems: [],
      viewItem: {},
      showImageDialog: false,
      showPdfDialog: false,
      phone: null,
      refreshkey: Math.random(),
      sourceList: [],
      viewDialog: false,
      addItemObj: {},
      sourceData: {
        salutation: "Mr.",
        name: "",
        contactNumber: "",
      },
      emailRule: (value) =>
        !value ||
        /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(value) ||
        "Please enter a valid email",
        newSellerValidated: true, 
      validateButtonDisabled: true,
    };
  },
  created() {
    if (this.$route.params.id != "x") {
      this.getSeller(this.$route.params.id);
      this.newSellerValidated = true;
    }
    this.getCommon();
    this.validateButtonDisabled = true;
  },
  mounted() {
    EventBus.on("other-document-upload-data-emitted", this.otherDocumentsAdded);
  },
  beforeUnmount() {
    EventBus.off(
      "other-document-upload-data-emitted",
      this.otherDocumentsAdded
    );
  },
  components: {
    OtherRelatedDocumentUploadNavigationDrawer,
    PdfViewerDialog,
    ImageViewerDialog,
    AddItemDialog,
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  methods: {
    ...mapActions(["setProcessing"]),
    emailChanged(item) {
      if (!item.name) item.type = "";
    },
    isNumberPositive(e) {
      let char = String.fromCharCode(e.keyCode);
      if (/^[0-9]+$/.test(char)) return true;
      else e.preventDefault();
    },
    isNumberPhoneNumber(e) {
      const char = String.fromCharCode(e.keyCode);
      if (/^[0-9+]$/.test(char)) return true;
      e.preventDefault();
    },
    sanitizePhoneNumberInput(value) {
      return value.replace(/[^\d+]/g, "");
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
    overseasContactNumberFocused() {
      console.log(this.overseasNumber);
      const phoneNumber = parsePhoneNumber(
        "+" +
          this.overseasNumber.countryCode +
          "" +
          this.overseasNumber.contactNumber
      );
      // if (phoneNumber) {
      console.log(phoneNumber);
      // }
    },
    sourceChanged() {
      this.sourceData = {
        salutation: "Mr.",
        name: "",
        contactNumber: "",
      };
    },
    addNewItem() {
      this.addItemObj.title = "Source";
      this.addItemObj.showDistance = false;
      this.viewDialog = true;
    },
    pushAddItem(val, obj, dst) {
      dst;
      switch (obj.title) {
        case "Source":
          this.createCommon(val);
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
    getCommon() {
      this.setProcessing(true);
      const options = {
        data: {
          type: CommonEnums.SELLER_CONTACT_SOURCE,
        },
      };

      Service.getCommon(
        options,
        (res) => {
          this.sourceList = [];
          if (res.data.length > 0) {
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
            this.getCommon();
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
    overseasContactNumberChaged() {
      if (!this.overseasNumber.contactNumber) {
        this.overseasNumber.timeZone = "";
        this.country = "";
      } else {
        this.country = this.overseasNumber.country;
      }
    },
    // countryChanged(country) {
    //   // console.log("COUNTRY", country);
    //   this.onCountryChange(country);
    // },
    onCountryChange(country) {
      const countryCode = country.iso2;
      const timezones = moment.tz.zonesForCountry(countryCode) || [];

      const seenLabels = new Set();
      const formattedTimezones = [];

      const exampleDate = new Date();

      timezones.forEach((tz) => {
        const offset = moment.tz(tz).format("Z"); // e.g., +05:30

        // Format full long name
        const formatter = new Intl.DateTimeFormat(undefined, {
          timeZone: tz,
          timeZoneName: "long",
        });

        const parts = formatter.formatToParts(exampleDate);
        const longName =
          parts.find((p) => p.type === "timeZoneName")?.value || tz;

        // Get abbreviation (like EDT, PST) via Moment
        const abbreviation = moment.tz(exampleDate, tz).format("z"); // e.g., EDT

        // Final label: "EDT (Eastern Daylight Time, UTC-04:00)"
        const label = `${abbreviation} (${longName}, UTC${offset})`;

        if (!seenLabels.has(label)) {
          seenLabels.add(label);
          formattedTimezones.push({
            value: tz,
            label,
            offsetMinutes: moment.tz(tz).utcOffset(), // used for sorting
          });
        }
      });

      // Sort by UTC offset
      formattedTimezones.sort((a, b) => a.offsetMinutes - b.offsetMinutes);

      // Drop `offsetMinutes` from final result
      const finalList = formattedTimezones.map(({ value, label }) => ({
        value,
        label,
      }));

      // Reset timeZone if list changes
      if (
        !this.skipTimezoneReset &&
        JSON.stringify(this.timeZonesList) !== JSON.stringify(finalList)
      ) {
        this.overseasNumber.timeZone = "";
      }

      console.log("TIMEZONES", finalList);
      this.timeZonesList = finalList;
      this.overseasNumber.countryCode = country.dialCode;
      this.overseasNumber.country = country.name;
      this.overseasNumber.iso2 = country.iso2;

      if (this.overseasNumber.contactNumber) {
        this.country = country.name;
      }
    },
    // onCountryChange(country) {
    //   console.log(country);
    //   const countryCode = country.iso2;
    //   const timezones = moment.tz.zonesForCountry(countryCode);
    //   console.log("TIMEZONES", timezones);
    //   // if (countryCode === "US") {
    //   //   // Keep only the major US time zones
    //   //   const primaryUSTimezones = [
    //   //     "America/New_York",
    //   //     "America/Chicago",
    //   //     "America/Denver",
    //   //     "America/Los_Angeles",
    //   //     "America/Anchorage",
    //   //     "Pacific/Honolulu",
    //   //   ];
    //   //   timezones = timezones.filter((zone) =>
    //   //     primaryUSTimezones.includes(zone)
    //   //   );
    //   // }
    //   this.overseasNumber.countryCode = country.dialCode;
    //   if (
    //     JSON.stringify(this.overseasNumber.timeZonesList) !=
    //     JSON.stringify(timezones)
    //   ) {
    //     this.overseasNumber.timeZone = "";
    //   }
    //   this.overseasNumber.timeZonesList = timezones;
    //   this.overseasNumber.country = country.name;
    //   this.overseasNumber.iso2 = country.iso2;
    //   if (this.overseasNumber.contactNumber) this.country = country.name;
    // },
    viewDocument(item) {
      this.viewItem = item;
      if (item.mediaType == "image") {
        this.showImageDialog = true;
      } else if (item.mediaType == "pdf") {
        this.showPdfDialog = true;
      }
    },
    closeImageDialog() {
      this.showImageDialog = false;
      this.viewItem = {};
    },
    closePdfDialog() {
      this.showPdfDialog = false;
      this.viewItem = {};
    },
    deleteDocument(document) {
      this.loading = true;
      this.setProcessing(true);
      const options = {
        id: document.documentId,
        data: {},
      };

      Service.deleteDocument(
        options,
        (res) => {
          if (res.status == 204) {
            this.Alert.success("Document deleted successfully!", false);
            this.otherRelatedItems = this.otherRelatedItems.filter(
              (x) => x.documentId != options.id
            );
            this.documents = this.documents.filter(
              (x) => x.documentId != options.id
            );
            this.setProcessing(false);
            this.loading = false;
          }
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
          this.loading = false;
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    otherDocumentsAdded(document) {
      this.loading = true;
      const options = {
        isThumb: true,
        id: document.documentId,
      };
      const optionsOriginal = {
        isThumb: false,
        id: document.documentId,
      };
      document.documentUrl = document.received
        ? Service.getMedia(options) + "&random=" + Math.random()
        : "";
      document.documentUrlOriginal = document.received
        ? Service.getMedia(optionsOriginal) + "&random=" + Math.random()
        : "";
      var findIndex = this.otherRelatedItems.findIndex(
        (x) => x.documentId == document.documentId
      );
      if (findIndex != -1) {
        this.otherRelatedItems[findIndex] = document;
        this.documents[findIndex] = document;
      } else {
        this.otherRelatedItems.push(document);
        this.documents.push(document);
      }
      this.loading = false;
    },
    openDrawerNavigation() {
      EventBus.emit("open-drawer-other-related-document-upload", {});
    },
    selectedRow() {
      console.log("selectedRow");
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    addEmails() {
      if (this.isEmailValuesEmpty() == false) {
        this.emails.push({
          name: "",
          type: null,
        });
      } else {
        this.Alert.info("Fill Existing email text box to add new", false);
      }
    },
    isIdNumberAvailableChanged() {
      this.idTypeChanged();
    },
    primaryContactChanged() {
      if (this.sameAsMobile) {
        this.whatsAppNumber = this.primaryContact;
      }
      this.validateButtonDisabled = false;
    },
    sameAsMobileChanged() {
      if (this.sameAsMobile && this.primaryContact) {
        this.whatsAppNumber = this.primaryContact;
      }
    },
    typeChanged() {
      this.fullName = "";
      this.authorizedPerson = "";
      this.salutation = "Mr.";
    },
    idTypeChanged() {
      this.idNumber = "";
      this.documents = [];
      this.frontObj = {};
      this.backObj = {};
    },
    methodOfContactChanged() {
      if (this.directContact) {
        this.note = "";
        this.sourceType = null;
        this.dateOfAdvertisement = null;
      } else {
        this.remark = "";
      }
    },
    clearContactNumbers(index) {
      this.contactNumbers.splice(index, 1);
    },
    clearEmails(index) {
      this.emails.splice(index, 1);
    },
    isOtherContactsValuesEmpty() {
      var returnVal = false;
      for (let index = 0; index < this.contactNumbers.length; index++) {
        const element = this.contactNumbers[index];
        if (element.salutation && element.contactNumber && element.name)
          returnVal = false;
        else {
          returnVal = true;
          break;
        }
      }
      return returnVal;
    },
    isEmailValuesEmpty() {
      var returnVal = false;
      for (let index = 0; index < this.emails.length; index++) {
        const element = this.emails[index];
        if (element.name) returnVal = false;
        else {
          returnVal = true;
          break;
        }
      }
      return returnVal;
    },
    addOtherContacts() {
      if (this.isOtherContactsValuesEmpty() == false) {
        this.contactNumbers.push({
          salutation: "Mr.",
          contactNumber: "",
          name: "",
        });
      } else {
        this.Alert.info(
          "Fill Existing other contacts text box to add new",
          false
        );
      }
    },
    getSeller(id) {
      this.loading = true;
      this.skipTimezoneReset = true;
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getSeller(
        options,
        (res) => {
          this.type = res.data.type;
          this.salutation = res.data.salutation;
          this.authorizedPerson = res.data.authorizedPerson;
          this.broker = res.data.broker;
          this.fullName = res.data.fullName;
          this.primaryContact = res.data.primaryContactNumber;
          this.whatsAppNumber = res.data.whatsAppNumber;
          this.contactNumbers = res.data.otherContactNumbers;
          if (this.contactNumbers.length == 0) {
            this.contactNumbers.push({
              salutation: "Mr.",
              contactNumber: "",
              name: "",
            });
          }
          if (Object.keys(res.data.sourceData).length > 0) {
            this.sourceData = res.data.sourceData;
          } else {
            this.sourceData = {
              salutation: "Mr.",
              name: "",
              contactNumber: "",
            };
          }
          this.isIdNumberAvailable = res.data.isIdNumberAvailable;
          this.sameAsMobile = res.data.sameAsMobile;
          this.emails = res.data.emails;
          if (this.emails.length == 0) {
            this.emails.push({
              name: "",
              type: null,
            });
          }
          this.ownersAddress = res.data.address;
          this.sourceType =
            res.data.sourceType == "null" ? null : res.data.sourceType;
          this.dateOfAdvertisement =
            res.data.dateOfAdvertisement != 0
              ? new Date(res.data.dateOfAdvertisement)
              : null;
          this.overseasNumber = res.data.overseasNumber;
          this.$nextTick(() => {
            this.skipTimezoneReset = false;
          });

          // this.secondEmail = res.data.secondEmail;
          this.directContact = res.data.directContact;
          this.note = res.data.note;
          this.remark = res.data.remark;
          this.city = res.data.city;
          this.country = res.data.country;
          this.idNumber = res.data.idNumber;
          this.idType = res.data.idType;
          if (res.data.documents.length > 0) {
            res.data.documents.forEach((element) => {
              const options = {
                isThumb: true,
                id: element.documentId,
              };
              const optionsOriginal = {
                isThumb: false,
                id: element.documentId,
              };
              element.documentUrl = element.received
                ? Service.getMedia(options) + "&random=" + Math.random()
                : "";
              element.documentUrlOriginal = element.received
                ? Service.getMedia(optionsOriginal) + "&random=" + Math.random()
                : "";
              if (element.name == "Seller NIC Front" && element.type == "NIC") {
                this.frontObj = element;
              } else if (
                element.name == "Seller NIC Back" &&
                element.type == "NIC"
              ) {
                this.backObj = element;
              } else if (
                element.name == "Seller Passport Number Identification" &&
                element.type == "Passport Number"
              ) {
                this.frontObj = element;
              } else if (
                element.name == "Seller BR Identification" &&
                element.type == "BR"
              ) {
                this.frontObj = element;
              } else if (element.type == "Seller Other Related") {
                this.otherRelatedItems.push(element);
              }
            });
          }
          this.documents = res.data.documents;
          this.setProcessing(false);
          this.loading = false;
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
          this.loading = false;
          this.skipTimezoneReset = false;
        }
      );
    },
    isValidEmail(value) {
      if (!value) {
        return false;
      }
      const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
      return emailRegex.test(value);
    },
    updateSeller() {
      this.$refs.formSeller.validate();
      this.scrollIntoErrorField();
      if (
        this.primaryContact &&
        this.salutation &&
        // (this.type == "PERSONAL" ||
        //   (this.type == "COOPERATE" && this.authorizedPerson)) &&
        (!this.overseasNumber.contactNumber ||
          (this.overseasNumber.contactNumber &&
            this.overseasNumber.timeZone)) &&
        (this.emails.length === 0 ||
          this.emails.every(
            (x) =>
              (!x.name && !x.type) || // skip blank row
              (this.isValidEmail(x.name) && !!x.type) // validate if filled
          ))
      ) {
        this.setProcessing(true);
        const dateEpoch = new Date(this.dateOfAdvertisement).getTime();
        const contactNumbers = this.contactNumbers.filter(
          (x) => x.contactNumber != ""
        );
        const emails = this.emails.filter((x) => x.name != "");

        const options = {
          data: {
            type: this.type,
            sellerId: this.$route.params.id,
            salutation: this.salutation,
            authorizedPerson: this.authorizedPerson,
            broker: this.broker,
            fullName:
              this.type == "PERSONAL"
                ? this.capitalizeName(this.fullName)
                : this.fullName,
            primaryContactNumber: this.primaryContact,
            whatsAppNumber: this.whatsAppNumber,
            otherContactNumbers: contactNumbers ?? [],
            emails: emails ?? [],
            isIdNumberAvailable: this.isIdNumberAvailable,
            sameAsMobile: this.sameAsMobile,
            address: this.ownersAddress,
            sourceType: this.sourceType,
            dateOfAdvertisement: dateEpoch,
            overseasNumber: this.overseasNumber,
            // secondEmail: this.secondEmail,
            directContact: this.directContact,
            note: this.note,
            remark: this.remark,
            city: this.city,
            country: this.country,
            idNumber: this.idNumber,
            idType: this.idType,
            sourceData: this.sourceData,
            documents: this.documents,
          },
        };

        Service.updateSeller(
          options,
          (res) => {
            console.log(res.data);
            this.Alert.success(this.getTitle("Seller") + " updated!", true);
            this.setProcessing(false);
            this.goToSellersPage();
            // if (this.$route.query.last == "m_p") {
            //   this.$router.back();
            // } else {
            //   this.$router.push("/sellers/" + this.$route.params.id);
            // }

            // setTimeout(() => {
            //   this.resetData();
            // }, 1000);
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
    capitalizeName(name) {
      return name
        .split(" ")
        .map(
          (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .join(" ");
    },
    createSeller() {
      this.$refs.formSeller.validate();
      this.scrollIntoErrorField();
      if (
        this.sourceType &&
        this.primaryContact &&
        this.salutation &&
        // (this.type == "PERSONAL" ||
        //   (this.type == "COOPERATE" && this.authorizedPerson)) &&
        (!this.overseasNumber.contactNumber ||
          (this.overseasNumber.contactNumber &&
            this.overseasNumber.timeZone)) &&
        (this.emails.length === 0 ||
          this.emails.every(
            (x) =>
              (!x.name && !x.type) || // skip blank row
              (this.isValidEmail(x.name) && !!x.type) // validate if filled
          ))
      ) {
        this.setProcessing(true);
        const dateEpoch = new Date(this.dateOfAdvertisement).getTime();
        const contactNumbers = this.contactNumbers.filter(
          (x) => x.contactNumber != ""
        );
        const emails = this.emails.filter((x) => x.name != "");

        const options = {
          data: {
            type: this.type,
            salutation: this.salutation,
            fullName:
              this.type == "PERSONAL"
                ? this.capitalizeName(this.fullName)
                : this.fullName,
            authorizedPerson: this.authorizedPerson,
            broker: this.broker,
            primaryContactNumber: this.primaryContact,
            whatsAppNumber: this.whatsAppNumber,
            otherContactNumbers: contactNumbers ?? [],
            emails: emails ?? [],
            isIdNumberAvailable: this.isIdNumberAvailable,
            sameAsMobile: this.sameAsMobile,
            address: this.ownersAddress,
            sourceType: this.sourceType,
            dateOfAdvertisement: dateEpoch,
            overseasNumber: this.overseasNumber,
            // secondEmail: this.secondEmail,
            directContact: this.directContact,
            note: this.note,
            city: this.city,
            country: this.country,
            idNumber: this.idNumber,
            idType: this.idType,
            remark: this.remark,
            sourceData: this.sourceData,
            documents: this.documents,
          },
        };

        Service.createSeller(
          options,
          (response) => {
            this.$router.push("/sellers/" + response.data.sellerId);
            setTimeout(() => {
              this.resetData();
            }, 1000);
            this.setProcessing(false);
          },
          (error) => {
            console.log("error", error);
            this.Alert.error(
              error.response
                ? error.response.data.fault.description
                : "Something went wrong !",
              true
            );
            this.setProcessing(false);
          }
        );
      }
    },
    actionButtonClicked() {
      if (this.$route.params.id != "x") {
        this.updateSeller();
      } else {
        this.createSeller();
      }
    },

    resetData() {
      this.type = "PERSONAL";
      this.salutation = "Mr.";
      this.fullName = "";
      this.dateOfAdvertisement = null;
      this.contactNumbers = [
        {
          salutation: "Mr.",
          contactNumber: "",
          name: "",
        },
      ];
      this.isIdNumberAvailable = false;
      this.sameAsMobile = false;
      this.whatsAppNumber = "";
      this.emails = [
        {
          name: "",
          type: null,
        },
      ];
      this.ownersAddress = "";
      this.overseasNumber = {
        countryCode: "",
        contactNumber: "",
        timeZone: "",
        country: "",
        iso2: "US",
      };
      (this.timeZonesList = []),
        // this.secondEmail = "";
        (this.sourceType = "");
      this.city = "";
      this.country = "";
      this.idNumber = "";
      this.documents = [];
      this.primaryContact = "";
      this.directContact = true;
      this.note = "";
      this.remark = "";
      this.idType = "NIC";
      this.frontObj = {};
      this.backObj = {};
      this.otherRelatedItems = [];
      this.sourceData = {
        salutation: "Mr.",
        name: "",
        contactNumber: "",
      };
    },
    goToSellersPage() {
      if (this.$route.query.last == "m_p") {
        this.$router.back();
      } else if (this.$route.params.id != "x") {
        this.$router.push("/sellers/" + this.$route.params.id);
      } else {
        this.$router.push("/sellers");
      }
    },
    handleFileUpload(e, side, type) {
      var files = e.target.files || e.dataTransfer.files;

      if (!files.length) return;
      const element = files[0];
      const reader = new FileReader();
      reader.onload = () => {
        if (CommonFunctions.isAllowedMediaType(element, "IMAGE_DOCUMENT")) {
          if (type == "UPLOAD") this.uploadImage(element, side);
          else if (type == "REPLACE") this.replaceImage(element, side);
        } else {
          this.Alert.error(
            "Only support for ( image/png, image/jpg, image/jpeg, image/webp )",
            true
          );
        }
      };
      reader.readAsDataURL(element);
      if (side == "FRONT") this.$refs.nicFrontUpload.value = null;
      else if (side == "BACK") this.$refs.nicBackUpload.value = null;
    },
    getMediaType(file) {
      return CommonFunctions.getMediaType(file);
    },
    setNameDecription(side, idType) {
      var returnVal = "";
      switch (idType) {
        case "NIC":
          if (side == "FRONT") returnVal = "Seller NIC Front";
          else returnVal = "Seller NIC Back";
          break;
        case "Passport Number":
          if (side == "FRONT")
            returnVal = "Seller Passport Number Identification";
          break;

        case "BR":
          if (side == "FRONT") returnVal = "Seller BR Identification";
          break;

        default:
          break;
      }
      return returnVal;
    },
    uploadImage(image, side) {
      this.setProcessing(true);
      let formData = new FormData();
      formData.append("name", this.setNameDecription(side, this.idType));
      formData.append("description", this.setNameDecription(side, this.idType));
      if (image) {
        formData.append("file", image);
        formData.append("mediaType", this.getMediaType(image));
      }
      formData.append("type", this.idType);
      const options = {
        data: formData,
      };
      Service.createDocument(
        options,
        (response) => {
          if (response.status === 200) {
            var obj = response.data;
            const options = {
              isThumb: true,
              id: response.data.documentId,
            };
            obj.documentUrl =
              Service.getMedia(options) + "&random=" + Math.random();
            if (side == "FRONT") this.frontObj = obj;
            else this.backObj = obj;
            this.documents.push(obj);
            this.setProcessing(false);
            obj = {};
          }
        },
        (error) => {
          this.setProcessing(false);
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    replaceImage(image, side) {
      this.setProcessing(true);
      let formData = new FormData();
      formData.append("name", this.setNameDecription(side, this.idType));
      formData.append("description", this.setNameDecription(side, this.idType));
      if (image) {
        formData.append("file", image);
        formData.append("mediaType", this.getMediaType(image));
      }
      formData.append("type", this.idType);
      const options = {
        data: formData,
        id:
          side == "FRONT" ? this.frontObj.documentId : this.backObj.documentId,
      };
      Service.uploadForExistDocument(
        options,
        (response) => {
          if (response.status === 200) {
            var obj = response.data;
            const options = {
              isThumb: true,
              id: response.data.documentId,
            };
            obj.documentUrl =
              Service.getMedia(options) + "&random=" + Math.random();
            if (side == "FRONT") this.frontObj = obj;
            else this.backObj = obj;
            var index = this.documents.findIndex(
              (x) => x.documentId == options.id
            );
            if (index != -1) {
              this.documents[index].documentUrl = obj.documentUrl;
            }
            this.setProcessing(false);
            obj = {};
          }
        },
        (error) => {
          this.setProcessing(false);
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    removeBack() {
      this.documents = this.documents.filter(
        (x) => x.documentId != this.backObj.documentId
      );
      this.backObj = {};
      this.$refs.nicBackUpload.value = null;
    },
    removeFront() {
      this.documents = this.documents.filter(
        (x) => x.documentId != this.frontObj.documentId
      );
      this.frontObj = {};
      this.$refs.nicFrontUpload.value = null;
    },
    getTitle(title) {
      if (
        this.getUser &&
        (this.getUser.type == "AGENT" ||
          (this.getUser.type == "STAFF" &&
            this.getUser.roles.some((role) => role === StaffTypesEnums.BDE)))
      ) {
        if (this.getUserDetails.transactionType == "RENT") {
          return "Landlord";
        } else if (this.getUserDetails.transactionType == "SELL") {
          return "Seller";
        } else {
          return title;
        }
      } else {
        return title;
      }
    },
    getEmailTypeRules(item) {
      return [
        (v) => {
          if (!item.name) return true; // No email input — skip validation
          return !!v || "Select email type";
        },
      ];
    },
    validatePhoneNumberClicked() {
      this.getSellersCount();
    },
    getSellersCount() {
      const options = {
        data: {
          filterData: [
            {
              property: "primaryContactNumber",
              value: this.primaryContact,
              operator: this.FilteringOperators.STRING_EQUAL,
              groupingOperator: "AND",
              group: "search",
            },
               {
              property:"otherContactNumbers",
              value: this.primaryContact,
              operator: this.FilteringOperators.CONTAINS,
              groupingOperator: "OR",
              group: "search",
            },
            
          ],
        },
      };

      Service.getSellersCount(
        options,
        (response) => {
          if(response.data.count === 0) {
            this.newSellerValidated = true;
            this.Alert.success("New seller",true);
          }
          else {
            this.Alert.error( "Phone number already registered with another seller!",
            true
          );
          }
          this.totalCount = response.data.count;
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

  },
};
</script>

<style scoped>
.Header {
  font-size: 24px;
  font-weight: bold;
}

.advertisement-note {
  background-color: rgb(252, 200, 69);
  padding: 5px;
}

::v-deep(.v-select__selection) {
  font-size: 14px;
}

.label-text-style {
  font-size: 15px;
}
.disabled-text {
  color: rgba(0, 0, 0, 0.38); /* Vuetify's disabled text color */
  pointer-events: none;
}

</style>