<template>
  <div class="content-wrap">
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
            <v-icon
              class="mr-3 pa-4 main-txt-color-class main-border-color-class"
              @click="goToStaffPage"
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
                  ? "Update Staff Member"
                  : "Add New Staff Member"
              }}
            </div>
          </div>
        </div>
      </v-col>
    </v-row>
    <!-- <v-row class="mb-5 rowContainerWrapper" style="flex: 0">
      <v-spacer></v-spacer>
      <v-tabs
        v-model="tabValue"
        :items="tabs"
        :color="primaryColor"
        style="background-color: white; border-radius: 10px"
      >
        <template v-slot:tab="{ item }">
          <v-tab
            :value="item.value"
            @click="tabValueChanged(item.value)"
            :disabled="item.disabled"
          >
            <div class="d-flex flex-column" style="font-weight: bold">
              <span>{{ item.name }}</span>
            </div>
          </v-tab>
        </template>
      </v-tabs>
      <v-spacer></v-spacer>
    </v-row> -->
    <div style="height: 100px; overflow-y: auto; flex: 1 0 auto" class="my-2">
      <v-row
        class="rowContainerWrapper secondary-txt-color"
        style="font-weight: bold; font-size: 16px"
      >
        <v-col class="px-3 py-0">
          <v-form ref="formStaff">
            <v-row
              class="rowContainerWrapper main-v-card-border-color-class"
              style="border-radius: 10px; background-color: white"
            >
              <v-col cols="12" md="12" class="pb-0">
                <div style="display: flex; align-items: center; gap: 10px">
                  <div
                    class="pb-2 mr-4 label-text-style"
                    style="display: flex; gap: 5px"
                  >
                    Name
                    <div style="color: red">*</div>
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
                    v-model="fullName"
                    type="text"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder="First Name Last Name"
                    bg-color="white"
                    hide-details
                    :rules="requiredRule"
                    required
                  ></v-text-field>
                </div>
              </v-col>
              <v-col cols="12" md="6" class="pb-0">
                <div style="display: flex; align-items: center; gap: 10px">
                  <div
                    class="pb-2 mr-4 label-text-style"
                    style="display: flex; gap: 5px"
                  >
                    Role Type
                    <div style="color: red">*</div>
                  </div>
                  <v-select
                    class="custom-error-field"
                    :items="tabs"
                    v-model="tabValue"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                    placeholder="Select Role Type"
                    item-title="name"
                    item-value="value"
                    :rules="[(value) => !!value || 'Required']"
                    required
                    @update:modelValue="tabValueChanged"
                    :readonly="$route.params.id != 'x'"
                  ></v-select>
                  <v-checkbox
                    class="mt-2"
                    :color="primaryColor"
                    v-model="fieldOfficer"
                    hide-details
                    density="compact"
                    label="Field Officer"
                  >
                  </v-checkbox>
                </div>
              </v-col>

              <v-col cols="12" md="12" class="pb-0">
                <v-row class="d-flex align-center flex-wrap">
                  <v-col cols="12" md="4">
                    <div style="display: flex; align-items: center; gap: 20px">
                      <div
                        class="pb-2 label-text-style"
                        style="display: flex; gap: 5px"
                      >
                        Mobile Number
                        <div style="color: red">*</div>
                      </div>
                      <v-text-field
                        class="custom-error-field"
                        v-model="mobileNumber"
                        type="number"
                        variant="outlined"
                        density="compact"
                        persistent-counter
                        placeholder="Mobile Number"
                        bg-color="white"
                        hide-details
                        :rules="requiredRule"
                        required
                        max-width="140"
                        @update:modelValue="mobileNumberChanged"
                        v-on:keypress="isNumberPhoneNumber($event)"
                      ></v-text-field>
                    </div>
                  </v-col>
                </v-row>
              </v-col>
              <v-col cols="12" md="12" class="pb-0">
                <v-row class="d-flex align-center flex-wrap">
                  <v-col cols="12" md="6">
                    <div
                      style="
                        display: flex;
                        flex-wrap: wrap;
                        align-items: center;
                        gap: 2px;
                      "
                    >
                      <div
                        class="pb-2 mr-2 label-text-style"
                        style="display: flex; gap: 5px"
                      >
                        Whatsapp Number
                        <!-- <div style="color: red">*</div> -->
                      </div>
                      <v-text-field
                        class="custom-error-field"
                        v-model="whatsAppNumber"
                        placeholder="Whatsapp Number"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                        max-width="140"
                        :readonly="sameAsMobile"
                        v-on:keypress="isNumberPhoneNumber($event)"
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
                        ></v-checkbox>
                        <div>Same as Mobile</div>
                      </div>
                    </div>
                  </v-col>
                </v-row>
              </v-col>
              <v-col cols="12" md="8" class="pb-0">
                <div
                  class="pb-2 label-text-style"
                  style="display: flex; gap: 3%; align-items: center"
                >
                  <div>Other Numbers</div>
                  <v-icon
                    :color="primaryColor"
                    style="cursor: pointer"
                    @click="addOtherContacts"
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
                  ></v-select>
                  <v-text-field
                    class="mb-2"
                    placeholder="Contact Person Name"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    v-model="item.name"
                    hide-details
                  ></v-text-field>
                  <v-text-field
                    class="mb-2"
                    :placeholder="'Contact Number ' + (index + 1)"
                    density="compact"
                    variant="outlined"
                    v-model="item.contactNumber"
                    bg-color="white"
                    hide-details
                    max-width="160"
                    v-on:keypress="isNumberPhoneNumber($event)"
                  ></v-text-field>
                  <v-icon
                    class="mb-2"
                    :color="primaryColor"
                    @click="clearContactNumbers(index)"
                    :disabled="contactNumbers.length < 2"
                    >mdi-close</v-icon
                  >
                </div>
              </v-col>
              <v-col cols="12" md="8" class="pb-0">
                <div
                  class="pb-2 label-text-style"
                  style="display: flex; gap: 3%; align-items: center"
                >
                  <div>Emails</div>
                  <v-icon
                    :color="primaryColor"
                    style="cursor: pointer"
                    @click="addEmails"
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
                    max-width="160"
                    placeholder="Select email type"
                    style="width: min-content"
                    :disabled="!item.name"
                    :rules="getEmailTypeRules(item)"
                  ></v-select>
                  <!-- :rules="requiredRule"
                    required -->
                  <v-icon
                    class="mb-2"
                    :color="primaryColor"
                    @click="clearEmails(index)"
                    :disabled="emails.length < 2"
                    >mdi-close</v-icon
                  >
                </div>
              </v-col>
              <v-col cols="12" md="12" class="pb-0">
                <div style="display: flex; gap: 3%">
                  <div
                    class="pb-2 mr-4 label-text-style"
                    style="display: flex; gap: 5px"
                  >
                    Address
                    <!-- <div style="color: red">*</div> -->
                  </div>
                  <v-textarea
                    v-model="address"
                    placeholder="Address"
                    rows="2"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-textarea>
                </div>
              </v-col>
              <v-col
                cols="12"
                md="12"
                class="pb-0"
                :class="tabValue == StaffTypesEnums.BDE ? 'pb-0' : 'pb-3'"
              >
                <v-row class="d-flex align-center flex-wrap">
                  <v-col cols="12" md="6">
                    <div
                      class="pb-2 label-text-style"
                      style="display: flex; gap: 5px"
                    >
                      NIC / Passport Number / Business Registration Number
                      <!-- <div style="color: red">*</div> -->
                    </div>
                    <div style="display: flex; align-items: center; gap: 5px">
                      <v-radio-group
                        inline
                        hide-details
                        v-model="idType"
                        style="width: min-content"
                        @update:modelValue="idTypeChanged"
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
                      ></v-text-field>
                    </div>
                  </v-col>
                </v-row>
              </v-col>

              <!-- <v-col cols="4" class="pb-3">
              <div class="pb-2" style="display: flex; gap: 5px">
                City
                <div style="color: red">*</div>
              </div>
              <v-text-field
                v-model="city"
                placeholder="City"
                density="compact"
                variant="outlined"
                bg-color="white"
                hide-details
              ></v-text-field>
            </v-col>
            <v-col cols="4" class="pb-3">
              <div class="pb-2" style="display: flex; gap: 5px">
                Country
                <div style="color: red">*</div>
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
              <v-col
                cols="6"
                class="pb-0"
                v-if="tabValue == StaffTypesEnums.BDE"
              >
                <div
                  class="pb-2 label-text-style"
                  style="display: flex; gap: 5px"
                >
                  Sales Division
                  <div style="color: red">*</div>
                </div>
                <v-radio-group
                  class="custom-error-field"
                  inline
                  hide-details
                  v-model="transactionType"
                  :rules="requiredRule"
                  required
                >
                  <div
                    style="
                      display: flex;
                      gap: 5px;
                      flex-wrap: wrap;
                      align-items: center;
                    "
                    v-for="(item, idx) in transactionTypes"
                    :key="idx"
                  >
                    <v-radio
                      :color="primaryColor"
                      :value="item.value"
                      hide-details
                    ></v-radio>
                    {{ item.name }}
                  </div>
                </v-radio-group>
              </v-col>
              <v-col
                cols="12"
                class="pb-0"
                v-if="tabValue == StaffTypesEnums.BDE"
              >
                <div
                  class="pb-2 label-text-style"
                  style="display: flex; gap: 5px"
                >
                  Property Category
                  <div style="color: red">*</div>
                </div>
                <v-radio-group
                  class="custom-error-field"
                  inline
                  hide-details
                  v-model="propertyClass"
                  :rules="requiredRule"
                  required
                  @update:modelValue="changeCategoryList"
                >
                  <div
                    style="
                      display: flex;
                      gap: 5px;
                      flex-wrap: wrap;
                      align-items: center;
                    "
                    v-for="(item, idx) in propertyClasses"
                    :key="idx"
                  >
                    <v-radio
                      :color="primaryColor"
                      :value="item.value"
                      hide-details
                    ></v-radio>
                    {{ item.name }}
                  </div>
                </v-radio-group>
              </v-col>
              <v-col
                cols="12"
                class="pb-0"
                v-if="tabValue == StaffTypesEnums.BDE"
              >
                <div
                  class="pb-2 label-text-style"
                  style="display: flex; gap: 5px"
                >
                  Property Sub Categories
                  <div style="color: red">*</div>
                </div>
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
                      v-model="categories"
                      :value="item.value"
                      hide-details
                      density="compact"
                    ></v-checkbox>
                    <div style="width: 100%">
                      {{ item.name }}
                    </div>
                  </div>
                </div>
              </v-col>
              <v-col
                cols="6"
                class="pb-0"
                v-if="tabValue == StaffTypesEnums.BDE"
              >
                <div
                  class="pb-2 label-text-style"
                  style="display: flex; gap: 5px"
                >
                  Assign Price Range
                  <div style="color: red">*</div>
                </div>
                <div
                  style="
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    align-items: center;
                    gap: 10px;
                  "
                >
                  <div
                    class="label-text-style"
                    style="display: flex; align-items: center; gap: 10px"
                  >
                    Min
                    <v-text-field
                      class="custom-error-field"
                      v-model="formattedPriceMin"
                      type="text"
                      variant="outlined"
                      density="compact"
                      placeholder="Min Price"
                      bg-color="white"
                      hide-details
                      :rules="requiredRule"
                      required
                      @input="onInputPriceMin"
                      v-on:keypress="blockFirstZeroMin"
                    ></v-text-field>
                  </div>
                  <div
                    class="label-text-style"
                    style="display: flex; align-items: center; gap: 10px"
                  >
                    Max
                    <v-text-field
                      class="custom-error-field"
                      v-model="formattedPriceMax"
                      type="text"
                      variant="outlined"
                      density="compact"
                      placeholder="Max Price"
                      bg-color="white"
                      hide-details
                      :rules="requiredRule"
                      required
                      @input="onInputPriceMax"
                      v-on:keypress="blockFirstZeroMax"
                    ></v-text-field>
                  </div>
                </div>
              </v-col>
              <v-col
                cols="12"
                class="pb-3 pt-5 label-text-style"
                v-if="tabValue == StaffTypesEnums.BDE"
              >
                <div
                  style="
                    font-size: 16px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                    gap: 5px;
                  "
                >
                  Assign Locations
                  <div style="color: red">*</div>
                </div>
                <v-radio-group
                  class="custom-error-field"
                  hide-details
                  inline
                  v-model="wholeCountry"
                  :rules="requiredRule"
                  required
                  @update:modelValue="wholeCountryChanged"
                >
                  <div
                    style="
                      display: flex;
                      gap: 5px;
                      flex-wrap: wrap;
                      align-items: center;
                    "
                    v-for="(item, idx) in wholeCountryTypes"
                    :key="idx"
                    class="mr-10"
                  >
                    <v-radio
                      :color="primaryColor"
                      :value="item.value"
                      hide-details
                    ></v-radio>
                    {{ item.name }}
                  </div>
                </v-radio-group>
                <!-- {{ allocatedAreasArray }} -->
                <Treeselect
                  v-if="options.length > 0 && wholeCountry == false"
                  ref="treeselect"
                  v-model="allocatedAreasArray"
                  :multiple="true"
                  :options="options"
                  value-format="object"
                  :key="refreshKeyTreeview"
                  placeholder="Select Areas to continue"
                />
              </v-col>
            </v-row>
          </v-form>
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
            style="font-weight: bold"
            class="secondary-txt-color mb-2 label-text-style"
          >
            NIC / Passport Number / Business Registration Number
          </div>
          <div
            class="pb-2"
            style="display: flex; gap: 5px; font-weight: bold; font-size: 16px"
          >
            <!-- {{ idType }} -->
            <!-- <div style="color: red">*</div> -->
          </div>
          <div
            style="display: flex; flex-wrap: wrap; align-items: center; gap: 5%"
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
                      Object.keys(frontObj).length > 0 ? 'REPLACE' : 'UPLOAD'
                    )
                "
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
              >
                <div style="text-align: center">
                  <v-icon> mdi-upload </v-icon>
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
                  <v-icon @click="removeBack" size="30" :color="'white'"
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
              >
                <div style="text-align: center">
                  <v-icon> mdi-upload </v-icon>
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
            <div class="label-text-style">Related Documents</div>
            <div>
              <v-btn
                @click="openDrawerNavigation"
                class="main-btn-theme-class"
                variant="outlined"
                style="font-weight: 600; display: flex; background-color: white"
              >
                <v-icon class="mr-3">mdi-upload</v-icon>
                Upload
              </v-btn>
            </div>
          </div>
          <div
            class="pb-2"
            style="display: flex; gap: 5px; font-weight: bold; font-size: 16px"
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
                    props.item.status == 'NEW' && props.item.received == false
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
                        (props.item.status == DocumentStatusEnums.REJECTED &&
                          props.item.received == true) ||
                        (props.item.status == DocumentStatusEnums.ACCEPTED &&
                          props.item.received == true))
                    "
                    rounded
                    variant="outlined"
                    :color="btnColor"
                    width="100px"
                    @click.stop="viewDocument(props.item)"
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
                        (props.item.status == DocumentStatusEnums.REJECTED &&
                          props.item.received == true) ||
                        (props.item.status == DocumentStatusEnums.ACCEPTED &&
                          props.item.received == true))
                    "
                    @click.stop="deleteDocument(props.item)"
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
        >{{
          $route.params.id != "x"
            ? "Update Staff Member"
            : "Create Staff Member"
        }}</v-btn
      >
    </v-row>
    <!-- <SetAcceptableLocation
      :title="'Set Allocated Areas'"
      :locationSelectTopic="'Select Locations'"
      :isRadiusInputAvailable="true"
      :showLoactionsDialog="showLoactionsDialog"
      :locationPinsLimit="1"
      :allocatedAreas="allocatedAreasArray"
      @close-dialog-set-location="closeAddLocationsDialog"
      @set-locations-emitted="setLocationsTriggered"
    /> -->
    <SetAcceptableLocation
      :title="'Set Allocated Areas'"
      :locationSelectTopic="'Select Locations'"
      :isRadiusInputAvailable="true"
      :showLoactionsDialog="showLoactionsDialog"
      :locationPinsLimit="1"
      :selectedLocationObj="selectedLocationObj"
      @close-dialog-set-location="closeAddLocationsDialog"
      @set-locations-emitted="setLocationsTriggered"
    />
    <OtherRelatedDocumentUploadNavigationDrawer
      :documentType="'Staff Other Related'"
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
    <v-dialog v-model="showFODialog" max-width="368px">
      <v-card class="pa-2" style="border-radius: 5px">
        <v-col
          class="colContainerWrapper d-flex align-center justify-center pt-2"
          style="flex: 0"
        >
          <div
            class="mb-5"
            style="font-size: 18px; display: flex; font-weight: bold"
          >
            Primary email is required for a field officer
          </div>
          <v-row
            class="rowContainerWrapper d-flex align-center justify-center"
            style="flex: 0"
          >
            <v-btn
              color="white"
              class="warning-button pl-8 pr-8 mx-2"
              @click="closeFODialog"
            >
              OK
            </v-btn>
          </v-row>
        </v-col>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "../../commons/EventBus";
import { mapActions } from "vuex";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import SetAcceptableLocation from "@/components/SetAcceptableLocation.vue";
import { PropertyTypeEnums, StaffTypesEnums } from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";
import SubCategoriesJson from "@/components/defaultJsons/subCategoriesJson.json";
import Treeselect from "vue3-treeselect";
import "vue3-treeselect/dist/vue3-treeselect.css";
import AreasJson from "@/components/defaultJsons/areasJson.json";
import { UserRoleEnums, DocumentStatusEnums } from "@/commons/enums";
import OtherRelatedDocumentUploadNavigationDrawer from "@/components/OtherRelatedDocumentUploadNavigationDrawer.vue";
import PdfViewerDialog from "@/components/mediaViewers/PdfViewerDialog.vue";
import ImageViewerDialog from "@/components/mediaViewers/ImageViewerDialog.vue";
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      StaffTypesEnums,
      UserRoleEnums,
      DocumentStatusEnums,
      itemsPerPage: -1,
      primaryColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      showLoactionsDialog: false,
      fullName: "",
      mobileNumber: "",
      emails: [
        {
          name: "",
          type: null,
        },
      ],
      contactNumbers: [
        {
          salutation: "Mr.",
          contactNumber: "",
          name: "",
        },
      ],
      fieldOfficer: false,
      whatsAppNumber: "",
      address: "",
      idNumber: "",
      allocatedAreasArray: [],
      documents: [],
      frontObj: {},
      backObj: {},
      transactionType: "",
      propertyClass: "",
      categories: [],
      categoryList: [],
      transactionTypes: [
        {
          name: "Rent",
          value: "RENT",
        },
        {
          name: "Sell",
          value: "SELL",
        },
      ],
      propertyClasses: [
        {
          name: "Land",
          value: PropertyTypeEnums.LAND,
        },
        {
          name: "Commercial Property",
          value: PropertyTypeEnums.COMMERCIAL_PROPERTY,
        },
        {
          name: "House",
          value: PropertyTypeEnums.HOUSE,
        },
        {
          name: "Apartment",
          value: PropertyTypeEnums.APARTMENT,
        },
      ],
      tabValue: null,
      tabs: [
        {
          name: "CEO",
          value: StaffTypesEnums.CEO,
          disabled: false,
        },
        {
          name: "Manager",
          value: StaffTypesEnums.MANAGER,
          disabled: false,
        },
        {
          name: "Transaction Coordinator",
          value: StaffTypesEnums.TC,
          disabled: false,
        },
        { name: "BDE", value: StaffTypesEnums.BDE, disabled: false },
        {
          name: "Data Entry Operator",
          value: StaffTypesEnums.DATA_ENTRY,
          disabled: false,
        },
        {
          name: "General Staff",
          value: StaffTypesEnums.STAFF,
          disabled: false,
        },
      ],
      selectedLocationObj: {},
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
      idType: "NIC",
      idTypes: ["NIC", "Passport Number", "BR"],
      requiredRule: [(v) => !!v || "*Required"],
      salutationList: CommonFunctions.getSalutationsList(),
      salutation: "Mr.",
      sameAsMobile: false,
      priceRangeMin: 0,
      priceRangeMax: 0,
      wholeCountryTypes: [
        {
          name: "Whole Country",
          value: true,
        },
        {
          name: "By Area",
          value: false,
        },
      ],
      wholeCountry: false,
      loading: false,
      otherRelatedItems: [],
      viewItem: {},
      showImageDialog: false,
      showPdfDialog: false,
      phone: null,
      refreshkey: Math.random(),
      options: JSON.parse(JSON.stringify(AreasJson)),
      refreshKeyTreeview: Math.random(),
      emailRule: (value) =>
        !value ||
        /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(value) ||
        "Please enter a valid email",
      formattedPriceMin: "",
      formattedPriceMax: "",
      showFODialog: false,
    };
  },
  components: {
    SetAcceptableLocation,
    Treeselect,
    OtherRelatedDocumentUploadNavigationDrawer,
    PdfViewerDialog,
    ImageViewerDialog,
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
  computed: {
    ...mapGetters(["getUser"]),
  },
  created() {
    if (this.$route.params.id != "x") {
      this.getStaff(this.$route.params.id);
    }
  },
  methods: {
    ...mapActions(["setProcessing", "setUserDetails"]),
    blockFirstZeroMax(event) {
      if (this.formattedPriceMax.length === 0 && event.key === "0") {
        event.preventDefault();
      }
    },
    blockFirstZeroMin(event) {
      if (this.formattedPriceMin.length === 0 && event.key === "0") {
        event.preventDefault();
      }
    },
    onInputPriceMax(event) {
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
      this.formattedPriceMax = decimal ? `${integer}.${decimal}` : integer;
      this.priceRangeMax = parseFloat(input) || 0;
    },
    onInputPriceMin(event) {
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
      this.formattedPriceMin = decimal ? `${integer}.${decimal}` : integer;
      this.priceRangeMin = parseFloat(input) || 0;
    },
    formatPrice(value) {
      return Math.round(value).toLocaleString("en-US");
    },
    emailChanged(item) {
      if (!item.name) item.type = "";
    },
    isNumberPhoneNumber(e) {
      const char = String.fromCharCode(e.keyCode);
      if (/^[0-9+]$/.test(char)) return true;
      e.preventDefault();
    },
    wholeCountryChanged() {
      if (this.wholeCountry) {
        this.allocatedAreasArray = [];
        this.refreshKeyTreeview = Math.random();
      }
    },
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
    mobileNumberChanged() {
      if (this.sameAsMobile) {
        this.whatsAppNumber = this.mobileNumber;
      }
    },
    sameAsMobileChanged() {
      if (this.sameAsMobile && this.mobileNumber) {
        this.whatsAppNumber = this.mobileNumber;
      }
    },
    idTypeChanged() {
      this.idNumber = "";
      this.documents = [];
      this.frontObj = {};
      this.backObj = {};
    },
    tabValueChanged() {
      if (this.tabValue == StaffTypesEnums.BDE) {
        this.propertyClass = PropertyTypeEnums.APARTMENT;
        this.transactionType = "RENT";
        this.priceRangeMax = 0;
        this.priceRangeMin = 0;
        this.formattedPriceMin = "";
        this.formattedPriceMax = "";
        this.wholeCountry = true;
        this.categoryList = JSON.parse(JSON.stringify(SubCategoriesJson))[
          this.propertyClass
        ];
        this.categories = [];
        for (let index = 0; index < this.categoryList.length; index++) {
          const element = this.categoryList[index];
          this.categories.push(element.value);
        }
      } else {
        this.propertyClass = "";
        this.transactionType = "";
        this.wholeCountry = false;
        this.priceRangeMax = 0;
        this.priceRangeMin = 0;
        this.formattedPriceMin = "";
        this.formattedPriceMax = "";
        this.categories = [];
        this.categoryList = [];
        this.allocatedAreasArray = [];
      }
    },
    getStaff(id) {
      this.loading = true;
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getStaff(
        options,
        (res) => {
          this.salutation = res.data.salutation;
          this.fullName = res.data.fullName;
          this.tabValue = res.data.type;
          this.whatsAppNumber = res.data.whatsAppNumber;
          this.email = res.data.email;
          this.address = res.data.address;
          this.mobileNumber = res.data.mobileNumber;
          this.sameAsMobile = res.data.sameAsMobile;
          this.propertyClass = res.data.propertyClass;
          this.transactionType = res.data.transactionType;
          this.idNumber = res.data.idNumber;
          this.idType = res.data.idType;
          this.categories = res.data.categories;
          this.fieldOfficer = res.data.fieldOfficer ?? false;
          if (this.propertyClass) {
            this.categoryList = JSON.parse(JSON.stringify(SubCategoriesJson))[
              this.propertyClass
            ];
          } else {
            this.categoryList = [];
          }
          if (res.data.categories.length > 0) {
            this.categories = res.data.categories;
          } else {
            if (this.tabValue == StaffTypesEnums.BDE && this.propertyClass) {
              var array = JSON.parse(JSON.stringify(SubCategoriesJson))[
                this.propertyClass
              ];
              for (let index = 0; index < array.length; index++) {
                const element = array[index];
                this.categories.push(element.value);
              }
            }
          }
          this.wholeCountry = res.data.wholeCountry;
          this.priceRangeMax = res.data.priceRangeMax;
          this.priceRangeMin = res.data.priceRangeMin;
          this.formattedPriceMin = this.formatPrice(this.priceRangeMin);
          this.formattedPriceMax = this.formatPrice(this.priceRangeMax);
          this.contactNumbers = res.data.otherContactNumbers;
          if (this.contactNumbers.length == 0) {
            this.contactNumbers.push({
              salutation: "Mr.",
              contactNumber: "",
              name: "",
            });
          }
          this.emails = res.data.emails;
          if (this.emails.length == 0) {
            this.emails.push({
              name: "",
              type: null,
            });
          }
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
              if (element.name == "Staff NIC Front" && element.type == "NIC") {
                this.frontObj = element;
              } else if (
                element.name == "Staff NIC Back" &&
                element.type == "NIC"
              ) {
                this.backObj = element;
              } else if (
                element.name == "Staff Passport Number Identification" &&
                element.type == "Passport Number"
              ) {
                this.frontObj = element;
              } else if (
                element.name == "Staff BR Identification" &&
                element.type == "BR"
              ) {
                this.frontObj = element;
              } else if (element.type == "Staff Other Related") {
                this.otherRelatedItems.push(element);
              }
            });
          }
          this.documents = res.data.documents;
          this.allocatedAreasArray = [];
          if (res.data.allocateAreas.length > 0) {
            res.data.allocateAreas.forEach((element) => {
              this.allocatedAreasArray.push(element);
            });
          }
          this.refreshKeyTreeview = Math.random();
          this.setProcessing(false);
          this.loading = false;
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
          this.loading = false;
        }
      );
    },
    actionButtonClicked() {
      if (this.$route.params.id != "x") {
        this.updateStaff();
      } else {
        this.createStaff();
      }
    },
    goToStaffPage() {
      if (this.$route.params.id != "x") {
        this.$router.push("/staff/" + this.$route.params.id);
      } else {
        this.$router.push("/staff");
      }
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
    removeSelectedArea(item) {
      console.log(item, this.allocatedAreasArray);
      var allocatedAreasArray = JSON.parse(
        JSON.stringify(this.allocatedAreasArray)
      );
      var findIndex = allocatedAreasArray.findIndex(
        (x) => x.sortIndex == item.sortIndex
      );
      if (findIndex != -1) {
        this.allocatedAreasArray.splice(findIndex, 1);
      }
    },
    setLocationsTriggered(item) {
      if (item.locations.length > 0) {
        if (Object.keys(item.selectedLocationObj).length == 0) {
          item.locations.forEach((element) => {
            element.latitude = element.lat;
            element.longitude = element.lng;
            element.sortIndex = this.allocatedAreasArray.length;
            this.allocatedAreasArray.push(element);
          });
        } else {
          item.locations.forEach((element) => {
            element.latitude = element.lat;
            element.longitude = element.lng;
            element.sortIndex = item.selectedLocationObj.sortIndex;
            var findIndex = this.allocatedAreasArray.findIndex(
              (x) => x.sortIndex == item.selectedLocationObj.sortIndex
            );
            if (findIndex != -1) {
              this.allocatedAreasArray[findIndex] = element;
            }
          });
        }
      }
    },
    isValidEmail(value) {
      if (!value) {
        return false;
      }
      const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
      return emailRegex.test(value);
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
    hasAccess() {
      if (this.tabValue != StaffTypesEnums.BDE) {
        return true;
      } else {
        if (
          this.propertyClass &&
          this.transactionType &&
          this.categories.length > 0 &&
          this.priceRangeMax > 0 &&
          this.priceRangeMin > 0
        ) {
          return true;
        } else return false;
      }
    },
    capitalizeName(name) {
      return name
        .split(" ")
        .map(
          (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .join(" ");
    },
    createStaff() {
      this.$refs.formStaff.validate();
      this.scrollIntoErrorField();
      if (
        this.salutation &&
        this.fullName &&
        this.mobileNumber &&
        this.tabValue &&
        this.hasAccess() &&
        (this.emails.length === 0 ||
          this.emails.every(
            (x) =>
              (!x.name && !x.type) || // skip blank row
              (this.isValidEmail(x.name) && !!x.type) // validate if filled
          )) &&
        this.validateFieldOfficer()
      ) {
        if (
          (this.tabValue == StaffTypesEnums.BDE &&
            ((this.wholeCountry == false &&
              this.allocatedAreasArray.length > 0) ||
              this.wholeCountry)) ||
          this.tabValue != StaffTypesEnums.BDE
        ) {
          this.setProcessing(true);
          const contactNumbers = this.contactNumbers.filter(
            (x) => x.contactNumber != ""
          );
          const emails = this.emails.filter((x) => x.name != "");
          const options = {
            data: {
              salutation: this.salutation,
              type: this.tabValue,
              fullName: this.capitalizeName(this.fullName),
              mobileNumber: this.mobileNumber,
              sameAsMobile: this.sameAsMobile,
              whatsAppNumber: this.whatsAppNumber,
              otherContactNumbers: contactNumbers ?? [],
              emails: emails ?? [],
              address: this.address,
              idNumber: this.idNumber,
              idType: this.idType,
              priceRangeMax: this.priceRangeMax,
              priceRangeMin: this.priceRangeMin,
              wholeCountry: this.wholeCountry,
              allocateAreas: this.allocatedAreasArray,
              documents: this.documents,
              propertyClass: this.propertyClass,
              transactionType: this.transactionType,
              categories: this.categories,
              fieldOfficer: this.fieldOfficer,
            },
          };

          Service.createStaff(
            options,
            (response) => {
              this.$router.push("/staff/" + response.data.staffId);
              setTimeout(() => {
                this.resetData();
              }, 1000);
              this.setProcessing(false);
            },
            (error) => {
              console.log(error);
              this.Alert.error(
                error.response
                  ? error.response.data.fault.description
                  : "Something went wrong !",
                true
              );
              this.setProcessing(false);
            }
          );
        } else {
          this.Alert.warning("Allocated Areas required!", false);
        }
      }
    },
    updateStaff() {
      this.$refs.formStaff.validate();
      this.scrollIntoErrorField();
      if (
        this.salutation &&
        this.fullName &&
        this.mobileNumber &&
        this.tabValue &&
        this.hasAccess() &&
        (this.emails.length === 0 ||
          this.emails.every(
            (x) =>
              (!x.name && !x.type) || // skip blank row
              (this.isValidEmail(x.name) && !!x.type) // validate if filled
          )) &&
        this.validateFieldOfficer()
      ) {
        if (
          (this.tabValue == StaffTypesEnums.BDE &&
            ((this.wholeCountry == false &&
              this.allocatedAreasArray.length > 0) ||
              this.wholeCountry)) ||
          this.tabValue != StaffTypesEnums.BDE
        ) {
          this.setProcessing(true);
          const contactNumbers = this.contactNumbers.filter(
            (x) => x.contactNumber != ""
          );
          const emails = this.emails.filter((x) => x.name != "");
          const options = {
            data: {
              staffId: this.$route.params.id,
              salutation: this.salutation,
              type: this.tabValue,
              fullName: this.capitalizeName(this.fullName),
              mobileNumber: this.mobileNumber,
              sameAsMobile: this.sameAsMobile,
              whatsAppNumber: this.whatsAppNumber,
              otherContactNumbers: contactNumbers ?? [],
              emails: emails ?? [],
              address: this.address,
              idNumber: this.idNumber,
              idType: this.idType,
              priceRangeMax: this.priceRangeMax,
              priceRangeMin: this.priceRangeMin,
              wholeCountry: this.wholeCountry,
              allocateAreas: this.allocatedAreasArray,
              documents: this.documents,
              propertyClass: this.propertyClass,
              transactionType: this.transactionType,
              categories: this.categories,
              fieldOfficer: this.fieldOfficer,
            },
          };

          Service.updateStaff(
            options,
            (response) => {
              if (this.getUser && this.getUser.id == options.data.staffId) {
                this.setUserDetails(response.data);
              }
              this.$router.push("/staff/" + response.data.staffId);
              setTimeout(() => {
                this.resetData();
              }, 1000);
              this.setProcessing(false);
            },
            (error) => {
              console.log(error);
              this.Alert.error(
                error.response
                  ? error.response.data.fault.description
                  : "Something went wrong !",
                true
              );
              this.setProcessing(false);
            }
          );
        } else {
          this.Alert.warning("Allocated Areas required!", false);
        }
      }
    },
    resetData() {
      this.salutation = "Mr.";
      this.fullName = "";
      this.whatsAppNumber = "";
      this.sameAsMobile = false;
      this.contactNumbers = [
        {
          salutation: "Mr.",
          contactNumber: "",
          name: "",
        },
      ];
      this.emails = [
        {
          name: "",
          type: null,
        },
      ];
      this.address = "";
      this.mobileNumber = "";
      this.transactionType = "";
      this.propertyClass = "";
      this.country = "";
      this.idNumber = "";
      this.documents = [];
      this.frontObj = {};
      this.backObj = {};
      this.idType = "NIC";
      this.allocatedAreasArray = [];
      this.tabValue = null;
      this.categories = [];
      this.wholeCountry = false;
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
          if (side == "FRONT") returnVal = "Staff NIC Front";
          else returnVal = "Staff NIC Back";
          break;
        case "Passport Number":
          if (side == "FRONT")
            returnVal = "Staff Passport Number Identification";
          break;

        case "BR":
          if (side == "FRONT") returnVal = "Staff BR Identification";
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
      formData.append("type", "NIC");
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
      formData.append("type", "NIC");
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
    changeCategoryList() {
      this.categoryList = JSON.parse(JSON.stringify(SubCategoriesJson))[
        this.propertyClass
      ];
      this.categories = [];
      for (let index = 0; index < this.categoryList.length; index++) {
        const element = this.categoryList[index];
        this.categories.push(element.value);
      }
    },
    validateFieldOfficer() {
      if (this.fieldOfficer === true) {
        if (
          this.emails.length > 0 &&
          this.emails.filter((x) => x.type == "Primary").length > 0
        ) {
          return true;
        } else {
          this.showFODialog = true;
          return false;
        }
      } else {
        return true;
      }
    },
    closeFODialog(){
      this.showFODialog = false;
    },
    getEmailTypeRules(item) {
      return [
        (v) => {
          if (!item.name) return true; // No email input — skip validation
          return !!v || "Select email type";
        },
      ];
    },
  },
};
</script>

<style scoped>
.active-button {
  background-color: white !important;
  color: #0b2f74 !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}

.not-active-button {
  background-color: #b2b2b7 !important;
  color: white !important;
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

<style lang="scss" scoped>
@import "@/assets/styles/common-scss-variables.scss";

.selectedTab {
  background-color: $main-txt-color !important;
  /* border: 1px solid #0b2f74 !important; */
  border-radius: 10px !important;
  color: white;
}

.label-text-style {
  font-size: 15px;
}
</style>