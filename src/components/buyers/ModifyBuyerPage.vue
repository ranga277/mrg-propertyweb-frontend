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
              @click="goToBuyersPage"
              size="30"
              style="border-radius: 8px"
              v-if="!componentMode"
            >
              mdi-chevron-left
            </v-icon>
            <div
              style="font-size: 23px; font-weight: bold"
              class="main-txt-color-class"
            >
              {{
                componentMode || $route.params.id == "x"
                  ? "Add New " + getTitle("Buyer")
                  : "Update " + getTitle("Buyer")
              }}
            </div>
          </div>
        </div>
      </v-col>
    </v-row>
    <div style="height: 100px; overflow-y: auto; flex: 1 0 auto" class="my-2">
      <v-row
        class="rowContainerWrapper secondary-txt-color"
        style="font-weight: bold; font-size: 16px"
      >
        <v-col class="px-3 py-0">
          <v-form ref="formBuyer">
            <v-row
              class="rowContainerWrapper main-v-card-border-color-class"
              style="border-radius: 10px; background-color: white"
            >
              <v-col cols="12" mb="12" class="pb-0">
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
              <v-col cols="12" md="12" class="pb-0">
                <v-row class="d-flex align-center flex-wrap">
                  <v-col cols="12" md="5">
                    <div style="display: flex; align-items: center; gap: 18px">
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
                        variant="outlined"
                        density="compact"
                        persistent-counter
                        placeholder="Mobile Number"
                        bg-color="white"
                        hide-details
                        :rules="requiredRule"
                        required
                        max-width="200"
                        @update:modelValue="mobileNumberChanged"
                        v-on:keypress="isNumberPhoneNumber($event)"
                        @paste="preventNonNumericPaste"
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
                        max-width="200"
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
                        <div class="label-text-style">Same as Mobile</div>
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
                    max-width="200"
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
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col cols="4" class="pb-0">
                  <div style="display: flex; gap: 5px; align-items: center">
                    <div style="flex: 0;" class="pb-2 label-text-style">
                      {{ getTitle("Buyer") + "'s Overseas Number" }}
                    </div>
                    <vue-tel-input
                      style="width: min-content"
                      v-model="overseasNumber.countryCode"
                      :inputOptions="{ showDialCode: false, tabindex: 0 }"
                      :defaultCountry="overseasNumber.iso2"
                      @country-changed="onCountryChange"
                      :key="overseasNumber.iso2"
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
                      v-on:keypress="isNumberPositive($event)"
                    ></v-text-field>
                  </div>
                </v-col>
                <v-col cols="4" class="pb-0">
                  <div style="display: flex; gap: 10px; align-items: center">
                    <div style="flex: 0;" class="pb-2 label-text-style">Overseas Time Zone</div>
                    <v-autocomplete
                      style="flex: 1;"
                      :items="timeZonesList"
                      v-model="overseasNumber.timeZone"
                      density="compact"
                      variant="outlined"
                      bg-color="white"
                      item-title="label"
                      item-value="value"
                      hide-details
                      :disabled="!overseasNumber.contactNumber"
                      :rules="[(value) => !!value || 'Required']"
                      class="custom-error-field"
                      required
                    ></v-autocomplete>
                  </div>
                </v-col>
                <v-col cols="4" class="pb-0">
                  <div style="display: flex; gap: 10px; align-items: center">
                    <div style="flex: 0;" class="pb-2 label-text-style">Country</div>
                    <v-text-field
                      v-model="overseasNumber.country"
                      placeholder="Country Auto Generated"
                      density="compact"
                      variant="outlined"
                      bg-color="white"
                      hide-details
                      readonly
                      :disabled="!overseasNumber.contactNumber"
                      :rules="[(value) => !!value || 'Required']"
                      class="custom-prefix-text custom-error-field"
                      required
                    ></v-text-field>
                  </div>
                </v-col>
              </v-row>

              <v-col cols="12" mb="12" class="pb-0">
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
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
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
            class="secondary-txt-color mb-2"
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
          componentMode || $route.params.id == "x"
            ? "Create " + getTitle("Buyer")
            : "Update " + getTitle("Buyer")
        }}</v-btn
      >
    </v-row>
    <OtherRelatedDocumentUploadNavigationDrawer
      :documentType="'Buyer Other Related'"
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
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "../../commons/EventBus";
import { mapActions } from "vuex";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import CommonFunctions from "@/commons/CommonFunctions";
import OtherRelatedDocumentUploadNavigationDrawer from "@/components/OtherRelatedDocumentUploadNavigationDrawer.vue";
import PdfViewerDialog from "@/components/mediaViewers/PdfViewerDialog.vue";
import ImageViewerDialog from "@/components/mediaViewers/ImageViewerDialog.vue";
import moment from "moment-timezone";
import {
  UserRoleEnums,
  DocumentStatusEnums,
  PropertyTypeEnums,
  StaffTypesEnums,
} from "@/commons/enums";
import { mapGetters } from "vuex";
import ApartmentBuyerRequirementCreateJson from "@/components/defaultJsons/apartmentBuyerRequirementCreateJson.json";
import HouseBuyerRequirementCreateJson from "@/components/defaultJsons/houseBuyerRequirementCreateJson.json";
import LandBuyerRequirementCreateJson from "@/components/defaultJsons/landBuyerRequirementCreateJson.json";

export default {
  data() {
    return {
      UserRoleEnums,
      DocumentStatusEnums,
      itemsPerPage: -1,
      primaryColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      fullName: "",
      mobileNumber: "",
      whatsAppNumber: "",
      contactNumbers: [
        {
          salutation: "Mr.",
          contactNumber: "",
          name: "",
        },
      ],
      emails: [
        {
          name: "",
          type: null,
        },
      ],
      timeZonesList: [],
      overseasNumber: {
        countryCode: "",
        contactNumber: "",
        timeZone: "",
        country: "",
        iso2: "",
      },
      skipTimezoneReset: false,
      address: "",
      city: "",
      country: "",
      frontObj: {},
      backObj: {},
      idNumber: "",
      documents: [],
      idType: "NIC",
      idTypes: ["NIC", "Passport Number", "BR"],
      requiredRule: [(v) => !!v || "*Required"],
      salutation: "Mr.",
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
      componentMode: false,
      emailRule: (value) =>
        !value ||
        /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(value) ||
        "Please enter a valid email",
    };
  },
  components: {
    OtherRelatedDocumentUploadNavigationDrawer,
    PdfViewerDialog,
    ImageViewerDialog,
  },
  props: {
    isComponent: Boolean,
    pid: String,
    pClass: String,
    pTransactionType: String,
    bSalutation: String,
    bName: String,
    bMobile: String,
  },
  created() {
    if (this.isComponent) {
      this.componentMode = this.isComponent;
      this.salutation = this.bSalutation;
      this.fullName = this.bName;
      this.mobileNumber = this.bMobile;
    }
    if (this.$route.params.id != "x" && !this.componentMode) {
      this.getBuyer(this.$route.params.id);
    }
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
    // isNumberPhoneNumber(e) {
    //   const char = String.fromCharCode(e.keyCode);
    //   if (/^[0-9+]$/.test(char)) return true;
    //   e.preventDefault();
    // },
    isNumberPhoneNumber(e) {
      const char = String.fromCharCode(e.keyCode || e.which);
      const currentValue = e.target.value;

      if (char >= "0" && char <= "9") {
        return true; // allow digits
      }

      if (
        char === "+" &&
        currentValue.length === 0 &&
        !currentValue.includes("+")
      ) {
        return true; // allow only one '+' at the beginning
      }

      e.preventDefault(); // block everything else
    },

    preventNonNumericPaste(event) {
      const pastedText = (event.clipboardData || window.clipboardData).getData(
        "text"
      );
      if (!/^\+?\d+$/.test(pastedText)) {
        event.preventDefault(); // Block the paste
      }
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
    //   const countryCode = country.iso2;
    //   const timezones = moment.tz.zonesForCountry(countryCode);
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
    idTypeChanged() {
      this.idNumber = "";
      this.documents = [];
      this.frontObj = {};
      this.backObj = {};
    },
    getBuyer(id) {
      this.loading = true;
      this.skipTimezoneReset = true; // prevent timezone reset
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getBuyer(
        options,
        (res) => {
          this.salutation = res.data.salutation;
          this.fullName = res.data.fullName;
          this.whatsAppNumber = res.data.whatsAppNumber;
          this.email = res.data.email;
          this.address = res.data.address;
          this.mobileNumber = res.data.mobileNumber;
          this.contactNumbers = res.data.otherContactNumbers;
          if (this.contactNumbers.length == 0) {
            this.contactNumbers.push({
              salutation: "Mr.",
              contactNumber: "",
              name: "",
            });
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
          this.city = res.data.city;
          this.country = res.data.country;
          this.idNumber = res.data.idNumber;
          this.idType = res.data.idType;
          this.overseasNumber = res.data.overseasNumber;
          this.$nextTick(() => {
            this.skipTimezoneReset = false;
          });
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
              if (element.name == "Buyer NIC Front" && element.type == "NIC") {
                this.frontObj = element;
              } else if (
                element.name == "Buyer NIC Back" &&
                element.type == "NIC"
              ) {
                this.backObj = element;
              } else if (
                element.name == "Buyer Passport Number Identification" &&
                element.type == "Passport Number"
              ) {
                this.frontObj = element;
              } else if (
                element.name == "Buyer BR Identification" &&
                element.type == "BR"
              ) {
                this.frontObj = element;
              } else if (element.type == "Buyer Other Related") {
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
    goToBuyersPage() {
      if (this.$route.params.id != "x") {
        this.$router.push("/buyers/" + this.$route.params.id);
      } else {
        this.$router.push("/buyers");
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
    capitalizeName(name) {
      return name
        .split(" ")
        .map(
          (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .join(" ");
    },
    createBuyer() {
      this.$refs.formBuyer.validate();
      this.scrollIntoErrorField();
      if (
        this.fullName &&
        this.salutation &&
        this.mobileNumber &&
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
        const contactNumbers = this.contactNumbers.filter(
          (x) => x.contactNumber != ""
        );
        const emails = this.emails.filter((x) => x.name != "");

        const options = {
          data: {
            salutation: this.salutation,
            fullName: this.capitalizeName(this.fullName),
            mobileNumber: this.mobileNumber,
            whatsAppNumber: this.whatsAppNumber,
            otherContactNumbers: contactNumbers ?? [],
            emails: emails ?? [],
            isIdNumberAvailable: this.isIdNumberAvailable,
            sameAsMobile: this.sameAsMobile,
            overseasNumber: this.overseasNumber,
            address: this.address,
            city: this.city,
            country: this.country,
            idNumber: this.idNumber,
            idType: this.idType,
            documents: this.documents,
          },
        };

        Service.createBuyer(
          options,
          (response) => {
            if (this.componentMode) {
              // console.log("BUYER_CREATED");
              var reqObj = this.propertyClassChanged(response.data.buyerId);
              this.createBuyerRequirement(reqObj);
            } else {
              this.$router.push("/buyers/" + response.data.buyerId);
              setTimeout(() => {
                this.resetData();
              }, 1000);
            }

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
      }
    },
    updateBuyer() {
      this.$refs.formBuyer.validate();
      this.scrollIntoErrorField();
      if (
        this.fullName &&
        this.salutation &&
        this.mobileNumber &&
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
        const contactNumbers = this.contactNumbers.filter(
          (x) => x.contactNumber != ""
        );
        const emails = this.emails.filter((x) => x.name != "");

        const options = {
          data: {
            buyerId: this.$route.params.id,
            salutation: this.salutation,
            fullName: this.capitalizeName(this.fullName),
            mobileNumber: this.mobileNumber,
            whatsAppNumber: this.whatsAppNumber,
            otherContactNumbers: contactNumbers ?? [],
            emails: emails ?? [],
            isIdNumberAvailable: this.isIdNumberAvailable,
            sameAsMobile: this.sameAsMobile,
            overseasNumber: this.overseasNumber,
            address: this.address,
            city: this.city,
            country: this.country,
            idNumber: this.idNumber,
            idType: this.idType,
            documents: this.documents,
          },
        };

        Service.updateBuyer(
          options,
          (response) => {
            this.$router.push("/buyers/" + response.data.buyerId);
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
      }
    },
    actionButtonClicked() {
      if (this.componentMode || this.$route.params.id == "x") {
        this.createBuyer();
      } else {
        this.updateBuyer();
      }
    },
    resetData() {
      this.salutation = "Mr.";
      this.fullName = "";
      this.whatsAppNumber = "";
      this.contactNumbers = [
        {
          salutation: "Mr.",
          contactNumber: "",
          name: "",
        },
      ];
      this.isIdNumberAvailable = false;
      this.sameAsMobile = false;
      this.emails = [
        {
          name: "",
          type: null,
        },
      ];
      this.timeZonesList = [];
      this.overseasNumber = {
        countryCode: "",
        contactNumber: "",
        timeZone: "",
        country: "",
        iso2: "US",
      };
      this.address = "";
      this.mobileNumber = "";
      this.city = "";
      this.country = "";
      this.idNumber = "";
      this.documents = [];
      this.frontObj = {};
      this.backObj = {};
      this.idType = "NIC";
      this.otherRelatedItems = [];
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
          if (side == "FRONT") returnVal = "Buyer NIC Front";
          else returnVal = "Buyer NIC Back";
          break;
        case "Passport Number":
          if (side == "FRONT")
            returnVal = "Buyer Passport Number Identification";
          break;

        case "BR":
          if (side == "FRONT") returnVal = "Buyer BR Identification";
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
    propertyClassChanged(bid) {
      var requestObj = {};
      if (this.pClass == PropertyTypeEnums.APARTMENT) {
        requestObj = JSON.parse(
          JSON.stringify(ApartmentBuyerRequirementCreateJson)
        );
      } else if (this.pClass == PropertyTypeEnums.HOUSE) {
        requestObj = JSON.parse(
          JSON.stringify(HouseBuyerRequirementCreateJson)
        );
      } else if (this.pClass == PropertyTypeEnums.LAND) {
        requestObj = JSON.parse(JSON.stringify(LandBuyerRequirementCreateJson));
      }
      requestObj.buyerId = bid;
      requestObj.transactionType =
        this.pTransactionType == "SELL" ? "BUY" : "RENT";
      // console.log("PROPERTY_CLASS_SET",requestObj);
      return requestObj;
    },
    createBuyerRequirement(reqObj) {
      // console.log("CREATE_BUYER_REQUIREMENT_STARTED");
      this.setProcessing(true);
      reqObj.name = "RQ 1";
      const options = {
        data: reqObj,
      };

      Service.createBuyerRequirement(
        options,
        (response) => {
          if (response.data) {
            // console.log("BUYER_REQUIREMENT_CREATED");
            this.shareProperties(response.data.buyerRequirementId);
            this.setProcessing(false);
          }
        },
        (error) => {
          console.log("error", error);
          this.setProcessing(false);
        }
      );
    },
    shareProperties(brId) {
      // console.log("SHARE_PROPERTY_STARTED");
      this.setProcessing(true);
      var properties = [];
      properties.push({ pid: this.pid });
      const options = {
        id: brId,
        data: {
          properties: properties,
        },
      };

      Service.shareBuyerRequirement(
        options,
        (response) => {
          if (response) {
            this.Alert.success(
              this.getTitle("Buyer") +
                "created and requirement shared successfully!",
              false
            );
            EventBus.emit("new-buyer-create-emitted", true);
            this.setProcessing(false);
          }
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
    },
    getTitle(title) {
      if (
        this.getUser &&
        (this.getUser.type == "AGENT" ||
          (this.getUser.type == "STAFF" &&
            this.getUser.roles.some((role) => role === StaffTypesEnums.BDE)))
      ) {
        if (this.getUserDetails.transactionType == "RENT") {
          return "Tenant";
        } else if (this.getUserDetails.transactionType == "SELL") {
          return "Buyer";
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

.warning-button {
  background-color: white !important;
  color: #aa0011 !important;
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

.label-text-style {
  font-size: 15px;
}
</style>
