<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper">
      <v-col cols="12" class="colContainerWrapper pa-3">
        <v-row
          class="rowContainerWrapper pb-2"
          style="
            display: flex;
            flex: 0;
            justify-content: space-between;
            align-items: center;
          "
        >
          <div style="display: flex; align-items: center">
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
              {{ getTitle("Seller") }} Details
            </div>
          </div>
          <div>
            <v-btn
              v-if="
                checkUserPermissions([
                  UserRoleEnums.STAFF,
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.FRANCHISEE,
                  UserRoleEnums.BDE,
                ])
              "
              @click="editSeller"
              class="main-btn-theme-class"
              variant="outlined"
              style="font-weight: 600; display: flex; background-color: white"
            >
              <v-icon class="mr-3">mdi-pencil</v-icon>
              Edit {{ getTitle("Seller") }}
            </v-btn>
          </div>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" style="display: flex; flex-direction: column">
            <div
              class="main-v-card-border-color-class"
              style="border-radius: 10px; background-color: white"
            >
              <v-row
                class="rowContainerWrapper"
                style="
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  flex: 0;
                "
              >
                <div
                  style="font-weight: bold"
                  class="px-3 pt-3 d-flex align-center"
                >
                  <span> {{ getTitle("Seller") }} Information </span>
                  <div v-if="!showDetails" class="d-flex align-center">
                    : &nbsp;
                    <div v-if="sellerObj.type == 'PERSONAL'">
                      {{
                        sellerObj.fullName && sellerObj.salutation
                          ? sellerObj.salutation + " " + sellerObj.fullName
                          : "---"
                      }}
                    </div>
                    <div v-if="sellerObj.type == 'COOPERATE'">
                      {{ sellerObj.fullName ? sellerObj.fullName : "---" }}
                    </div>
                  </div>

                  <div></div>
                </div>
                <v-icon
                  v-if="showDetails"
                  style="border-radius: 5px; cursor: pointer"
                  size="30"
                  @click="toggleDetails"
                  class="pr-3"
                  >mdi-chevron-up</v-icon
                >
                <v-icon
                  v-if="!showDetails"
                  style="border-radius: 5px; cursor: pointer"
                  size="30"
                  class="pr-3"
                  @click="toggleDetails"
                  >mdi-chevron-down</v-icon
                >
              </v-row>
              <div style="flex: 0" v-if="showDetails">
                <v-row class="rowContainerWrapper pb-3">
                  <v-col cols="6" class="pb-0">
                    <div style="display: flex; gap: 3%; align-items: center">
                      <div class="info-header">Name :</div>
                      <div
                        class="info-text"
                        v-if="sellerObj.type == 'PERSONAL'"
                      >
                        {{
                          sellerObj.fullName && sellerObj.salutation
                            ? sellerObj.salutation + " " + sellerObj.fullName
                            : "---"
                        }}
                      </div>
                      <div
                        class="info-text"
                        v-if="sellerObj.type == 'COOPERATE'"
                      >
                        {{ sellerObj.fullName ? sellerObj.fullName : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" class="pb-0">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Cooperate :</div>
                      <div class="info-text">
                        {{ sellerObj.type ? sellerObj.type : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" class="pb-0">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Emails :</div>
                      <div
                        class="info-text"
                        style="
                          display: flex;
                          align-items: center;
                          column-gap: 10px;
                          flex-wrap: wrap;
                        "
                        v-if="sellerObj.emails.length > 0"
                      >
                        <div v-for="(item, idx) in sellerObj.emails" :key="idx">
                          {{
                            idx == sellerObj.emails.length - 1
                              ? item.type
                                ? item.name + " - " + item.type
                                : item.name
                              : item.type
                              ? item.name + " - " + item.type + ","
                              : item.name + ","
                          }}
                        </div>
                      </div>
                      <div
                        class="info-text"
                        style="
                          display: flex;
                          align-items: center;
                          column-gap: 10px;
                          flex-wrap: wrap;
                        "
                        v-else
                      >
                        ---
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" class="pb-0">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Primary Contact Number :</div>
                      <div class="info-text">
                        {{
                          sellerObj.primaryContactNumber
                            ? sellerObj.primaryContactNumber
                            : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" class="pb-0">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Whatsapp Number :</div>
                      <div class="info-text">
                        {{
                          sellerObj.whatsAppNumber
                            ? sellerObj.whatsAppNumber
                            : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" class="pb-0">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Address :</div>
                      <div class="info-text">
                        {{ sellerObj.address ? sellerObj.address : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" class="pb-0">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Country :</div>
                      <div class="info-text">
                        {{
                          sellerObj.country ? sellerObj.country : "Sri Lanka"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" class="pb-0">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Overseas Current Time :</div>
                      <div class="info-text">
                        {{
                          sellerObj.overseasNumber
                            ? getCurrentTime(sellerObj.overseasNumber.timeZone)
                            : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" class="pb-0">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">NIC / Passport Number :</div>
                      <div
                        class="info-text"
                        style="
                          display: flex;
                          justify-content: space-between;
                          flex-wrap: wrap;
                          align-items: center;
                          flex: 1 0 auto;
                        "
                      >
                        {{ sellerObj.idNumber ? sellerObj.idNumber : "---" }}
                        <div
                          v-if="sellerObj.idNumber"
                          :disabled="loadingData"
                          style="
                            cursor: pointer;
                            text-decoration: underline;
                            color: #366bfd;
                            font-size: 14px;
                          "
                        >
                          view
                        </div>
                      </div>
                    </div>
                  </v-col>
                  <v-col
                    cols="6"
                    class="pb-0"
                    v-if="showDetails && sellerObj.type == 'COOPERATE'"
                  >
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Authorized Person :</div>
                      <div class="info-text">
                        {{
                          sellerObj.authorizedPerson && sellerObj.salutation
                            ? sellerObj.salutation +
                              " " +
                              sellerObj.authorizedPerson
                            : "---"
                        }}
                      </div>
                    </div>
                  </v-col>

                  <!-- <v-col cols="6" class="pb-0" v-if="showDetails">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Direct Contact :</div>
                      <div class="info-text">
                        {{ sellerObj.directContact ? "YES" : "NO" }}
                      </div>
                    </div>
                  </v-col> -->
                  <!-- <v-col
                    cols="6"
                    class="pb-0"
                    v-if="showDetails && sellerObj && !sellerObj.directContact"
                  >
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Date of Advertisement :</div>
                      <div class="info-text">
                        {{
                          sellerObj.dateOfAdvertisement
                            ? getDate(sellerObj.dateOfAdvertisement)
                            : "---"
                        }}
                      </div>
                    </div>
                  </v-col> -->
                  <v-col cols="6" class="pb-0" v-if="showDetails && sellerObj">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Source Type :</div>
                      <div class="info-text">
                        {{
                          sellerObj.sourceType ? sellerObj.sourceType : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col
                    cols="6"
                    class="pb-0"
                    v-if="
                      showDetails &&
                      sellerObj &&
                      sellerObj.sourceType == 'Referral'
                        ? true
                        : false
                    "
                  >
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Referral Name :</div>
                      <div class="info-text">
                        {{
                          sellerObj.sourceData.name
                            ? sellerObj.sourceData.name
                            : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" class="pb-0" v-if="showDetails && sellerObj">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Note :</div>
                      <div class="info-text">
                        {{ sellerObj.note ? sellerObj.note : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <!-- <v-col
                    cols="6"
                    class="pb-0"
                    v-if="showDetails && sellerObj && sellerObj.directContact"
                  >
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Remark :</div>
                      <div class="info-text">
                        {{ sellerObj.remark ? sellerObj.remark : "---" }}
                      </div>
                    </div>
                  </v-col> -->
                  <v-col cols="6" class="pb-0" v-if="showDetails">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Overseas Contact Number :</div>
                      <div class="info-text">
                        {{
                          sellerObj.overseasNumber &&
                          sellerObj.overseasNumber.contactNumber
                            ? sellerObj.overseasNumber.countryCode +
                              "" +
                              sellerObj.overseasNumber.contactNumber
                            : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" class="pb-0" v-if="showDetails">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Other Contact Numbers :</div>
                      <div
                        class="info-text"
                        style="
                          display: flex;
                          align-items: center;
                          column-gap: 10px;
                          flex-wrap: wrap;
                        "
                      >
                        <div
                          v-for="(item, idx) in sellerObj.otherContactNumbers"
                          :key="idx"
                        >
                          {{
                            idx == sellerObj.otherContactNumbers.length - 1
                              ? item.salutation +
                                " " +
                                item.name +
                                " - " +
                                item.contactNumber
                              : item.salutation +
                                " " +
                                item.name +
                                " - " +
                                item.contactNumber +
                                ","
                          }}
                        </div>
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" class="pb-0" v-if="showDetails && sellerObj">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Broker :</div>
                      <div class="info-text">
                        {{ sellerObj.broker ? "Yes" : "No" }}
                      </div>
                    </div>
                  </v-col>
                </v-row>
              </div>
            </div>

            <StateChangeComponent
              stateChangeType="SELLERS"
              :item="sellerObj"
              :itemId="$route.params.id"
              @refresh-status-changes-emitted="refreshStatusChanges"
            />
            <v-row
              class="mx-0 pb-2 px-3 my-2 main-v-card-border-color-class"
              style="
                padding-top: 5px;
                font-weight: bold;
                flex: 0;
                border-radius: 10px;
                background-color: white;
              "
            >
              Property list
            </v-row>
            <v-row class="rowContainerWrapper">
              <div
                style="
                  display: flex;
                  flex-direction: column;
                  flex: 1 0 auto;
                  width: 100%;
                  border-radius: 10px;
                "
                class="main-v-card-border-color-class list-wrapper-background-color"
              >
                <!-- <div
          style="display: grid; grid-template-columns: 50% 50%"
          class="px-3 pt-4"
        >
          <div
            style="font-size: 20px; font-weight: 600"
            class="v-card-content-txt-color"
          >
            Manage Sellers
          </div>
          <div
            style="display: flex; gap: 5px; align-items: center"
            class="v-card-content-txt-color"
          >
            <v-date-input
              v-model="date1"
              label="Select a date"
              prepend-icon=""
              variant="solo"
              density="compact"
              append-inner-icon="$calendar"
              hide-details
              :hide-actions="true"
              class="v-card-calendar-border"
              style="font-weight: bold; border-radius: 5px"
              @update:modelValue="dateInputChanged('From', date1)"
            ></v-date-input>
            <div style="color: black">to</div>

            <v-date-input
              v-model="date2"
              label="Select a date"
              prepend-icon=""
              append-inner-icon="$calendar"
              variant="solo"
              density="compact"
              hide-details
              :hide-actions="true"
              class="v-card-calendar-border"
              style="font-weight: bold; border-radius: 5px"
              @update:modelValue="dateInputChanged('To', date2)"
            ></v-date-input>
          </div>
        </div> -->
                <div
                  class="pb-4 px-3 pt-2"
                  style="
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                  "
                >
                  <v-btn
                    v-if="
                      checkUserPermissions([
                        UserRoleEnums.CEO,
                        UserRoleEnums.MANAGER,
                        UserRoleEnums.BDE,
                        UserRoleEnums.STAFF,
                        UserRoleEnums.FRANCHISEE,
                        UserRoleEnums.DATA_ENTRY,
                      ])
                    "
                    class="pa-3 main-btn-theme-class"
                    variant="outlined"
                    style="
                      font-weight: 600;
                      display: flex;
                      background-color: white;
                    "
                    @click="addNewProperty"
                    :disabled="
                      Object.keys(sellerObj).length > 0
                        ? sellerObj.status == SellerStatusEnums.REGISTERED ||
                          sellerObj.status == SellerStatusEnums.ACTIVE ||
                          sellerObj.status == SellerStatusEnums.ACTIVE_SELLER
                          ? false
                          : true
                        : true
                    "
                  >
                    <v-icon class="mr-3">mdi-plus-box</v-icon>
                    Add New Property
                  </v-btn>
                  <div v-else></div>
                  <div
                    class="mt-2"
                    style="
                      border: 2px solid #cbcbcb;
                      border-radius: 10px;
                      width: 60%;
                    "
                  >
                    <div
                      style="
                        display: flex;
                        flex-direction: row;
                        border-radius: 5px;
                        background-color: white;
                        width: 100%;
                        border-radius: 10px;
                      "
                      class="pa-2 v-card-content-txt-color"
                    >
                      <div
                        class="pr-2"
                        style="
                          border-right: 1px solid #cbcbcb;
                          display: flex;
                          align-items: center;
                        "
                      >
                        <div
                          style="
                            display: flex;
                            align-items: center;
                            font-weight: 700;
                          "
                          variant="text"
                        >
                          <v-icon style="color: #0b2f74" class="pr-2"
                            >mdi-filter-outline</v-icon
                          >Filter by
                        </div>
                      </div>
                      <div class="px-2" style="border-right: 1px solid #cbcbcb">
                        <v-select
                          :items="statuses"
                          min-width="130"
                          variant="plain"
                          density="compact"
                          hide-details
                          label="State"
                          v-model="filteredStatus"
                          @update:modelValue="filterStatusValueChanged"
                        ></v-select>
                      </div>

                      <div
                        class="px-2"
                        style="border-right: 1px solid #cbcbcb; flex: 1 0 auto"
                      >
                        <v-text-field
                          variant="plain"
                          density="compact"
                          hide-details
                          v-model="searchStr"
                          @keydown.enter="searchEnterClicked"
                          @click:append-inner="searchEnterClicked"
                          placeholder="ID | Area/City"
                          append-inner-icon="mdi-magnify"
                        >
                        </v-text-field>
                      </div>
                      <!-- <div class="px-2" style="border-right: 1px solid #cbcbcb">
                                <v-select min-width="130" variant="plain" density="compact" hide-details
                                    label="Type"></v-select>
                            </div> -->
                      <div
                        class="pl-2"
                        style="display: flex; align-items: center"
                      >
                        <v-btn
                          style="color: #ea0234; font-weight: 700"
                          variant="text"
                          @click="resetFilter"
                          ><v-icon style="color: #ea0234" class="pr-2"
                            >mdi-replay</v-icon
                          >Reset Filter</v-btn
                        >
                      </div>
                    </div>
                  </div>
                </div>
                <!-- <div> -->

                <!-- </div> -->
                <!-- <v-row class="rowContainerWrapper pr-4 pb-4"> -->
                <v-card
                  variant="outlined"
                  color="#cbcbcb"
                  style="
                    background-color: white;
                    display: flex;
                    flex-direction: column;
                    flex: 1 0 auto;
                  "
                  class="mx-3"
                  rounded="lg"
                >
                  <div
                    style="
                      display: flex;
                      flex-direction: column;
                      flex: 1 0 auto;
                    "
                    class="main-txt-color-class"
                  >
                    <v-data-table
                      style="flex: 1 0 auto; overflow-y: auto; height: 200px"
                      :headers="headers"
                      :loading="loading"
                      :items="items"
                      :fixed-header="true"
                      density="compact"
                      item-value="adGroupID"
                      :items-per-page="itemsPerPage"
                      class="custom-table"
                      @click:row="openSelectedRowDialog"
                      hide-default-footer
                    >
                      <template v-slot:[`item.imageUrl`]="{ item }">
                        <TableThumbnailImageComponent :item="item" />
                      </template>
                    </v-data-table>

                    <!-- <v-row> -->
                  </div>
                </v-card>
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                  "
                  class="main-btn-theme-class"
                >
                  <div>
                    <v-btn
                      density="compact"
                      style="min-width: 0; padding: 0; margin: 5px"
                    >
                      <v-icon style="min-width: 0; padding: 0">mdi-tune</v-icon>
                    </v-btn>

                    <v-btn
                      density="compact"
                      style="min-width: 0; padding: 0; margin: 5px"
                      @click="reloadList"
                    >
                      <v-icon style="min-width: 0; padding: 0"
                        >mdi-refresh</v-icon
                      >
                    </v-btn>
                  </div>

                  <div>
                    <div class="pagination">
                      <v-btn
                        variant="text"
                        @click="firstPage"
                        :disabled="currentPage === 1"
                      >
                        <v-icon>mdi-page-first</v-icon>
                      </v-btn>
                      <v-btn
                        variant="text"
                        @click="prevPage"
                        :disabled="currentPage === 1"
                      >
                        <v-icon>mdi-chevron-left</v-icon>
                      </v-btn>
                      <span> {{ currentPage }} of {{ totalPages }}</span>
                      <v-btn
                        variant="text"
                        @click="nextPage"
                        :disabled="currentPage === totalPages"
                      >
                        <v-icon>mdi-chevron-right</v-icon>
                      </v-btn>
                      <v-btn
                        variant="text"
                        @click="lastPage"
                        :disabled="currentPage === totalPages"
                      >
                        <v-icon>mdi-page-last</v-icon>
                      </v-btn>
                    </div>
                  </div>
                </div>
              </div>
            </v-row>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </div>
  <NewDocumentUploadNavigationDrawer />
  <ImageUploadNavigationDrawer />
  <VideoUploadNavigationDrawer />
  <ImageChangeOrderNavigationDrawer />
  <VideoChangeOrderNavigationDrawer />
  <v-navigation-drawer
    class="customNavigationDrawer navigation-drawer-background-class"
    v-model="drawer"
    location="right"
    app
    temporary
    persistent
    width="1500"
    style="display: flex; flex-direction: column"
  >
    <v-row
      class="rowContainerWrapper px-1 pt-2 pb-0"
      style="
        display: flex;
        gap: 10px;
        flex: 0;
        align-items: center;
        font-weight: bold;
      "
    >
      <v-icon @click="closeNaviationDrawer"> mdi-close </v-icon>
      <div class="main-txt-color-class" style="font-size: 18px">
        Property Details 
      </div>
    </v-row>
    <!-- <PropertyDetailsComponent
      :selectedProperty="selectedProperty"
      :isPublic="false"
      :scrollNotNeeded="false"
    /> -->
  </v-navigation-drawer>
</template>

<script>
import EventBus from "../commons/EventBus";
// import PropertyDetailsComponent from "@/components/properties/PropertyDetailsComponent.vue";
import Service from "@/services/api.service";
import { mapActions } from "vuex";
import CommonFunctions from "@/commons/CommonFunctions";
import NewDocumentUploadNavigationDrawer from "@/components/NewDocumentUploadNavigationDrawer.vue";
import ImageUploadNavigationDrawer from "@/components/ImageUploadNavigationDrawer.vue";
import VideoUploadNavigationDrawer from "@/components/VideoUploadNavigationDrawer.vue";
import ImageChangeOrderNavigationDrawer from "@/components/ImageChangeOrderNavigationDrawer.vue";
import VideoChangeOrderNavigationDrawer from "@/components/VideoChangeOrderNavigationDrawer.vue";
import StateChangeComponent from "@/components/StateChangeComponent.vue";
import globals from "@/globals";
import TableThumbnailImageComponent from "@/components/TableThumbnailImageComponent.vue";
import {
  PropertyStatusEnums,
  PropertyTypeEnums,
  SellerStatusEnums,
  StaffTypesEnums,
  UserRoleEnums,
} from "@/commons/enums";
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      UserRoleEnums,
      SellerStatusEnums,
      statuses: [
        "READY_TO_SELL",
        "REGISTERED",
        "PENDING",
        "INACTIVE",
        "TRANSACTION_PENDING",
        "TRANSACTION_COMPLETED",
        "SALE_CONFIRMED",
        "BUYER_DECLINED",
        "SOLD",
      ],
      filteredStatus: null,
      sellerId: null,
      sellerObj: {
        type: "",
        salutation: "",
        authorizedPerson: "",
        fullName: "",
        primaryContactNumber: "",
        sameAsMobile: false,
        whatsAppNumber: "",
        otherContactNumbers: [],
        emails: [],
        address: "",
        sourceType: "",
        dateOfAdvertisement: 0,
        overseasNumber: {},
        directContact: false,
        note: "",
        city: "",
        country: "",
        isIdNumberAvailable: false,
        idNumber: "",
        idType: "",
        remark: "",
        documents: [],
      },

      headers: [
        { title: "Image", key: "imageUrl", width: "120px" },
        { title: "ID", key: "propertyId" },
        { title: "Date", key: "createdAtReadable" },
        {
          title: "Property Category",
          key: "propertyClass",
          minWidth: "150px",
        },
        {
          title: "Sales Division",
          key: "rentOrSell",
          minWidth: "150px",
        },
        {
          title: "Area / City",
          key: "locationCity",
          minWidth: "150px",
        },
        {
          title: "State",
          key: "status",
          minWidth: "150px",
        },
        // {
        //   title: "Last Com. Trail Note",
        //   key: "lastCom.TrailNote",
        //   minWidth: "150px",
        // },
      ],
      itemsPerPage: 6,
      loading: false,
      loadingData: false,
      items: [],
      currentPage: 1,
      drawer: false,
      showDetails: false,
      searchStr: "",
      totalCount: 0,
      selectedProperty: {},
    };
  },

  components: {
    // PropertyDetailsComponent,
    NewDocumentUploadNavigationDrawer,
    ImageUploadNavigationDrawer,
    VideoUploadNavigationDrawer,
    ImageChangeOrderNavigationDrawer,
    VideoChangeOrderNavigationDrawer,
    StateChangeComponent,
    TableThumbnailImageComponent,
  },

  created() {
    this.setData();
  },
  computed: {
    totalPages() {
      return Math.ceil(this.totalCount / this.itemsPerPage);
    },
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  mounted() {
    EventBus.on("refresh-data-after-defaultImageUploaderOpen", this.reloadList);
  },
  beforeUnmount() {
    EventBus.off(
      "refresh-data-after-defaultImageUploaderOpen",
      this.reloadList
    );
  },

  methods: {
    ...mapActions(["setProcessing"]),
    getDate(time) {
      return CommonFunctions.getReadableDateTime(time);
    },
    getCurrentTime(timeZone) {
      try {
        const formatter = new Intl.DateTimeFormat("en-US", {
          timeZone,
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          // second: "2-digit",
          hour12: true,
        });

        const parts = formatter.formatToParts(new Date());
        const year = parts.find((part) => part.type === "year").value;
        const month = parts.find((part) => part.type === "month").value;
        const day = parts.find((part) => part.type === "day").value;
        const hour = parts.find((part) => part.type === "hour").value;
        const minute = parts.find((part) => part.type === "minute").value;
        // const second = parts.find((part) => part.type === "second").value;
        const period = parts.find((part) => part.type === "dayPeriod").value;

        // Combine into desired format
        return `${year}-${month}-${day} ${hour}:${minute} ${period}`;
      } catch {
        return "---";
      }
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    setData() {
      let sellerId = this.$route.params.id;

      if (sellerId && sellerId !== "x") {
        this.sellerId = sellerId;
        this.getSeller();
      } else {
        var errmsg = this.getTitle("Seller") + " ID not found !";
        this.Alert.error(errmsg, true);
      }
    },
    refreshStatusChanges() {
      this.setData();
    },
    addNewProperty() {
      this.$router.push({
        path: "/properties/modify/x",
        query: {
          type: this.checkUserPermissions([
            UserRoleEnums.BDE,
            UserRoleEnums.FRANCHISEE,
          ])
            ? this.getUserDetails.propertyClass
            : PropertyTypeEnums.APARTMENT,
          id: this.$route.params.id,
          last: "s_d",
        },
      });
    },
    searchEnterClicked() {
      this.currentPage = 1;
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    resetFilter() {
      this.currentPage = 1;
      this.searchStr = "";
      this.filteredStatus = null;
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    reloadList() {
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    firstPage() {
      this.currentPage = 1;
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.getPropertiesList(this.currentPage, this.itemsPerPage);
        this.getPropertiesCount();
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.getPropertiesCount();
        this.getPropertiesList(this.currentPage, this.itemsPerPage);
      }
    },
    lastPage() {
      this.currentPage = this.totalPages;
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    filterStatusValueChanged() {
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    editSeller() {
      this.$router.push("/sellers/modify/" + this.$route.params.id);
    },
    openSelectedRowDialog(event, row) {
      event;
      //if open in new route page below code should enable
      this.$router.push({
        path: "/properties/" + row.item.pid + "/" + row.item.propertyClass,
        query: { id: this.$route.params.id, last: "s_d" },
      });

      //if open in drawer below code should enable
      // this.selectedProperty = row.item;
      // this.drawer = true;
    },
    isfilterByOwn(permission) {
      if (CommonFunctions.checkUserPermissions(this.getUser, permission))
        return true;
      else return false;
    },
    getPropertiesCount() {
      const options = {
        data: {
          filterData: [
            {
              property: "sellerId",
              value: this.sellerId,
              operator: this.FilteringOperators.STRING_EQUAL,
            },
            this.filteredStatus
              ? {
                  property: "status",
                  value: this.filteredStatus,
                  operator: this.FilteringOperators.STRING_EQUAL,
                  groupingOperator: "AND",
                }
              : {
                  property: "status",
                  value: PropertyStatusEnums.INACTIVE,
                  operator: this.FilteringOperators.STRING_NOT_EQUAL,
                  groupingOperator: "AND",
                },
            {
              property: "own",
              value: this.isfilterByOwn([
                UserRoleEnums.BDE,
                UserRoleEnums.FRANCHISEE,
              ]),
              operator: this.FilteringOperators.CUSTOM,
              groupingOperator: "AND",
            },
            {
              property: "createdBy",
              value: this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
                ? this.getUser.id
                : null,
              operator: this.FilteringOperators.STRING_EQUAL,
              groupingOperator: "AND",
            },
            ...(this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
              ? [
                  {
                    property: "status",
                    value: PropertyStatusEnums.REGISTERED,
                    operator: this.FilteringOperators.STRING_EQUAL,
                    groupingOperator: "AND",
                  },
                ]
              : []),
            {
              property: "propertyId",
              value: this.searchStr,
              operator: "CONTAINS",
              group: "search",
              groupingOperator: "AND",
            },
            {
              property: "locationCity",
              value: this.searchStr,
              operator: "CONTAINS",
              groupingOperator: "OR",
              group: "search",
            },
          ],
        },
      };

      Service.getPropertiesCount(
        options,
        (response) => {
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

    getPropertiesList(currentPage, itemsPerPage) {
      this.loading = true;
      const options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          descending: false,
          filterData: [
            {
              property: "sellerId",
              value: this.sellerId,
              operator: this.FilteringOperators.STRING_EQUAL,
            },
            this.filteredStatus
              ? {
                  property: "status",
                  value: this.filteredStatus,
                  operator: this.FilteringOperators.STRING_EQUAL,
                  groupingOperator: "AND",
                }
              : {
                  property: "status",
                  value: PropertyStatusEnums.INACTIVE,
                  operator: this.FilteringOperators.STRING_NOT_EQUAL,
                  groupingOperator: "AND",
                },
            {
              property: "own",
              value: this.isfilterByOwn([
                UserRoleEnums.BDE,
                UserRoleEnums.FRANCHISEE,
              ]),
              operator: this.FilteringOperators.CUSTOM,
              groupingOperator: "AND",
            },
            {
              property: "createdBy",
              value: this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
                ? this.getUser.id
                : null,
              operator: this.FilteringOperators.STRING_EQUAL,
              groupingOperator: "AND",
            },
            ...(this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
              ? [
                  {
                    property: "status",
                    value: PropertyStatusEnums.REGISTERED,
                    operator: this.FilteringOperators.STRING_EQUAL,
                    groupingOperator: "AND",
                  },
                ]
              : []),
            {
              property: "propertyId",
              value: this.searchStr,
              operator: "CONTAINS",
              group: "search",
              groupingOperator: "AND",
            },
            {
              property: "locationCity",
              value: this.searchStr,
              operator: "CONTAINS",
              groupingOperator: "OR",
              group: "search",
            },
          ],
          orderFields: ["createdAt desc"],
        },
      };

      Service.getPropertiesList(
        options,
        (response) => {
          if (response.data.length > 0) {
            response.data.forEach((element) => {
              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
              if (element.previewImageUrl)
                element.imageUrl = globals.API_URL + element.previewImageUrl;
            });
          }
          this.items = response.data;
          this.loading = false;
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          console.log("error", error);
          this.loading = false;
        }
      );
    },
    goToSellersPage() {
      this.$router.push("/sellers");
    },
    getSeller() {
      this.setProcessing(true);
      this.loadingData = true;
      const options = {
        id: this.sellerId,
        data: {},
      };

      Service.getSeller(
        options,
        (response) => {
          this.loadingData = false;
          this.sellerObj = response.data;
          this.setProcessing(false);
          this.getPropertiesCount();
          this.getPropertiesList(this.currentPage, this.itemsPerPage);
        },
        (error) => {
          this.loadingData = false;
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
    closeNaviationDrawer() {
      this.drawer = false;
      EventBus.emit("close-property-detail-navigation-drawer");
      this.selectedProperty = {};
      this.reloadList();
    },
    toggleDetails() {
      this.showDetails = !this.showDetails;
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
  },
};
</script>

<style scoped>
.v-data-table table tr th,
.v-data-table table tr td {
  padding: 0 8px !important;
}

.Header {
  font-size: 24px;
  font-weight: bold;
}

.info-header {
  font-size: 14px;
  font-weight: bold;
}

.info-text {
  font-size: 14px;
}

.advertisement-note {
  background-color: rgb(252, 200, 69);
  padding: 5px;
}
</style>
<style>
.customNavigationDrawer .v-navigation-drawer__content {
  display: flex !important;
  flex-direction: column !important;
  flex: 1 !important;
}
.pending-status-preview {
  background-color: #f9c05d4d;
  color: #e19511 !important;
  font-weight: 700;
}
</style>
