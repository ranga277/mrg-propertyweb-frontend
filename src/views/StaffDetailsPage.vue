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
              Staff Member Details
            </div>
          </div>
          <div style="display: flex; gap: 20px">
            <v-btn
              v-if="
                checkUserPermissions([UserRoleEnums.CEO, UserRoleEnums.MANAGER])
              "
              class="main-btn-theme-class"
              variant="outlined"
              style="font-weight: 600; display: flex; background-color: white"
              @click="openAddRolesDialog"
            >
              <v-icon class="mr-1">mdi-plus</v-icon>
              Add Roles
            </v-btn>
            <v-btn
              v-if="
                checkUserPermissions([UserRoleEnums.CEO, UserRoleEnums.MANAGER])
                  ? true
                  : checkUserPermissions([
                      UserRoleEnums.STAFF,
                      UserRoleEnums.BDE,
                      UserRoleEnums.DATA_ENTRY,
                      UserRoleEnums.TC,
                    ])
                  ? getUser && getUser.id == staffId
                    ? true
                    : false
                  : false
              "
              @click="editStaff"
              class="main-btn-theme-class"
              variant="outlined"
              style="font-weight: 600; display: flex; background-color: white"
            >
              <v-icon class="mr-3">mdi-pencil</v-icon>
              Edit Staff Member
            </v-btn>
            <v-btn
              v-if="
                ((checkUserPermissions([
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                ]) &&
                  !checkUserAccount(staffId)) ||
                  (((getUser && getUser.id == staffId) ||
                    checkUserPermissions([
                      UserRoleEnums.CEO,
                      UserRoleEnums.MANAGER,
                    ])) &&
                    checkUserAccount(staffId))) &&
                !hideAccountBtn
              "
              @click="openAccountDrawer"
              class="main-btn-theme-class"
              variant="outlined"
              style="font-weight: 600; display: flex; background-color: white"
            >
              <v-icon class="mr-3">mdi-pencil</v-icon>
              {{
                ((getUser && getUser.id == staffId) ||
                  checkUserPermissions([
                    UserRoleEnums.CEO,
                    UserRoleEnums.MANAGER,
                  ])) &&
                checkUserAccount(staffId)
                  ? "Change Password"
                  : "Create Account"
              }}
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
                <div class="px-3 pt-3" :class="!showDetails ? 'pb-3' : ''">
                  <!-- Bold title + name -->
                  <span style="font-weight: bold">
                    Staff Member Information
                    <span v-if="!showDetails">
                      &nbsp; : &nbsp;
                      {{
                        staffObj.fullName && staffObj.salutation
                          ? staffObj.salutation + " " + staffObj.fullName
                          : "---"
                      }}
                    </span>
                  </span>

                  <!-- Roles, not bold, inside brackets -->
                  <span>
                    &nbsp;
                    {{
                      staffObj.hasAccount && account?.roles?.length
                        ? "(" +
                          account.roles
                            .map((r) => underScoreRemove(r))
                            .join(", ") +
                          ")"
                        : ""
                    }}
                  </span>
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
              <div v-if="showDetails" style="flex: 0">
                <v-row class="rowContainerWrapper">
                  <v-col cols="6" style="padding-top: 0px">
                    <div style="display: flex; gap: 3%; align-items: center">
                      <div class="info-header">Name :</div>
                      <div class="info-text">
                        {{
                          staffObj.fullName && staffObj.salutation
                            ? staffObj.salutation + " " + staffObj.fullName
                            : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" style="padding-top: 0px">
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
                        v-if="staffObj.emails.length > 0"
                        class="info-text"
                        style="
                          display: flex;
                          align-items: center;
                          column-gap: 10px;
                          flex-wrap: wrap;
                        "
                      >
                        <div v-for="(item, idx) in staffObj.emails" :key="idx">
                          {{
                            idx == staffObj.emails.length - 1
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
                  <v-col cols="6" style="padding-top: 0px">
                    <div style="display: flex; gap: 3%; align-items: center">
                      <div class="info-header">Field Officer :</div>
                      <div class="info-text">
                        {{ staffObj.fieldOfficer ? "Yes" : "No" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" style="padding-top: 0px">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Mobile Number :</div>
                      <div class="info-text">
                        {{
                          staffObj.mobileNumber ? staffObj.mobileNumber : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" style="padding-top: 0px">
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
                          staffObj.whatsAppNumber
                            ? staffObj.whatsAppNumber
                            : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" style="padding-top: 0px">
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
                        {{ staffObj.address ? staffObj.address : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" style="padding-top: 0px">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Property Category :</div>
                      <div class="info-text">
                        {{
                          staffObj.propertyClass
                            ? staffObj.propertyClass
                            : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" style="padding-top: 0px">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Sales Division :</div>
                      <div class="info-text">
                        {{
                          staffObj.transactionType
                            ? staffObj.transactionType
                            : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="6" style="padding-top: 0px"></v-col>
                  <v-col cols="6" style="padding-top: 0px">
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
                        {{ staffObj.idNumber ? staffObj.idNumber : "---" }}
                        <div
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
                </v-row>
              </div>
            </div>
            <StateChangeComponent
              stateChangeType="STAFF"
              :item="staffObj"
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
                    justify-content: center;
                    align-items: center;
                  "
                >
                  <!-- <v-btn
                    class="pa-3 main-btn-theme-class"
                    variant="outlined"
                    style="
                      font-weight: 600;
                      display: flex;
                      background-color: white;
                    "
                  >
                    <v-icon class="mr-3">mdi-plus-box</v-icon>
                    Add New Property
                  </v-btn> -->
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
  <!-- <v-navigation-drawer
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
    <PropertyDetailsComponent
      :selectedProperty="selectedProperty"
      :isPublic="false"
      :scrollNotNeeded="false"
    />
  </v-navigation-drawer> -->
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
      class="rowContainerWrapper px-1 pt-2 pb-0"
      style="
        display: flex;
        gap: 10px;
        flex: 0;
        align-items: center;
        font-weight: bold;
      "
    >
      <v-icon @click="closeAccountDrawer"> mdi-close </v-icon>
      <div class="main-txt-color-class" style="font-size: 18px">
        {{
          ((getUser && getUser.id == staffId) ||
            checkUserPermissions([UserRoleEnums.CEO, UserRoleEnums.MANAGER])) &&
          checkUserAccount(staffId)
            ? "Change Password"
            : "Create Account"
        }}
      </div>
    </v-row>
    <v-row
      class="rowContainerWrapper"
      style="
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 0;
      "
    >
      <v-icon size="200" color="#ababab"> mdi-account-circle </v-icon>
    </v-row>
    <v-row class="rowContainerWrapper" style="flex: 1">
      <v-col>
        <v-row
          class="rowContainerWrapper pb-4"
          style="
            display: flex;
            gap: 20px;
            align-items: center;
            justify-content: center;
          "
        >
          <div style="font-weight: bold; font-size: 18px">
            User Account - {{ underScoreRemove(staffObj.type) }}
          </div>
        </v-row>

        <v-form ref="formUserAccount">
          <v-row
            v-if="!checkUserAccount(staffId)"
            class="rowContainerWrapper pt-4"
            style="display: flex; gap: 20px; align-items: center"
          >
            <v-col>
              <div>Username :</div>
              <v-text-field
                v-model="username"
                inline
                hide-details
                placeholder="Enter Username"
                density="compact"
                variant="outlined"
              >
              </v-text-field>
            </v-col>
          </v-row>
          <v-row
            v-if="checkUserAccount(staffId)"
            class="rowContainerWrapper pt-4"
            style="
              display: flex;
              gap: 20px;
              align-items: center;
              justify-content: center;
            "
          >
            <v-col>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; gap: 20px; align-items: center"
              >
                <div style="font-weight: bold">Username :</div>
                <div :style="{ fontWeight: 'bold', color: primaryColor }">
                  {{ account.username }}
                </div>
              </v-row>
            </v-col>
          </v-row>
          <v-row
            v-if="checkUserAccount(staffId)"
            class="rowContainerWrapper"
            style="display: flex; gap: 20px; align-items: center"
          >
            <v-col>
              <div class="" style="display: flex; gap: 5px">
                Password
                <div style="color: red">*</div>
              </div>
              <v-text-field
                v-model="password"
                class="custom-error-field"
                :append-icon="showPwd ? 'mdi-eye' : 'mdi-eye-off'"
                @click:append="showPwd = !showPwd"
                :type="showPwd ? 'text' : 'password'"
                inline
                hide-details
                placeholder="Enter Password"
                density="compact"
                variant="outlined"
                required
                :rules="[rules.required]"
              >
              </v-text-field>
            </v-col>
          </v-row>
          <v-row
            v-if="checkUserAccount(staffId)"
            class="rowContainerWrapper pt-4"
            style="display: flex; gap: 20px; align-items: center"
          >
            <v-col>
              <div class="" style="display: flex; gap: 5px">
                Re-type Password
                <div style="color: red">*</div>
              </div>
              <v-text-field
                class="custom-error-field"
                v-model="confirmPassword"
                :append-icon="showConfPwd ? 'mdi-eye' : 'mdi-eye-off'"
                @click:append="showConfPwd = !showConfPwd"
                :type="showConfPwd ? 'text' : 'password'"
                inline
                hide-details
                placeholder="Enter Confirm Password"
                density="compact"
                variant="outlined"
                required
                :rules="[rules.required, rules.checkPasswordMatch]"
              >
              </v-text-field>
            </v-col>
          </v-row>
        </v-form>
      </v-col>
    </v-row>

    <v-row
      class="rowContainerWrapper pb-4"
      style="
        flex: 0;
        display: flex;
        gap: 20px;
        align-items: center;
        justify-content: center;
      "
    >
      <v-btn @click="acoountActionButton">
        {{
          ((getUser && getUser.id == staffId) ||
            checkUserPermissions([UserRoleEnums.CEO, UserRoleEnums.MANAGER])) &&
          checkUserAccount(staffId)
            ? "Change Password"
            : "Create Account"
        }}
      </v-btn>
    </v-row>
  </v-navigation-drawer>

  <v-dialog
    v-model="showAddRolesDialog"
    max-width="500px"
    transition="dialog-transition"
  >
    <v-card>
      <v-card-title class="text-h5"> Add Roles to Staff Member </v-card-title>
      <v-card-text>
        <v-checkbox
          v-for="(role, index) in allRoles"
          :key="index"
          multiple
          :label="role"
          v-model="userRoles"
          :value="role"
          hide-details
          density="compact"
        />
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn
          color="primary"
          @click="updateRoles"
          :disabled="userRoles.length === 0"
        >
          Save
        </v-btn>
        <v-btn color="error" @click="showAddRolesDialog = false" class="mr-4">
          Close
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import { mapActions } from "vuex";
import Service from "@/services/api.service";
import CommonFunctions from "@/commons/CommonFunctions";
import StateChangeComponent from "@/components/StateChangeComponent.vue";
import globals from "@/globals";
import TableThumbnailImageComponent from "@/components/TableThumbnailImageComponent.vue";
// import PropertyDetailsComponent from "@/components/properties/PropertyDetailsComponent.vue";
import NewDocumentUploadNavigationDrawer from "@/components/NewDocumentUploadNavigationDrawer.vue";
import ImageUploadNavigationDrawer from "@/components/ImageUploadNavigationDrawer.vue";
import VideoUploadNavigationDrawer from "@/components/VideoUploadNavigationDrawer.vue";
import ImageChangeOrderNavigationDrawer from "@/components/ImageChangeOrderNavigationDrawer.vue";
import VideoChangeOrderNavigationDrawer from "@/components/VideoChangeOrderNavigationDrawer.vue";
import { mapGetters } from "vuex";
import {
  PropertyStatusEnums,
  StaffTypesEnums,
  UserRoleEnums,
} from "@/commons/enums";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";

export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      UserRoleEnums,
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
      staffId: null,
      staffObj: {
        saluation: "Mr.",
        staffId: "",
        fullName: "",
        emails: [],
        mobileNumber: "",
        whatsAppNumber: "",
        address: "",
        idNumber: "",
        propertyClass: "",
        transactionType: "",
        status: "",
        createdAt: 0,
        updatedAt: 0,
        allocateAreas: [],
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
      itemsPerPage: 5,
      loading: false,
      loadingData: false,
      items: [],
      currentPage: 1,
      drawer: false,
      showDetails: false,
      searchStr: "",
      totalCount: 0,
      selectedProperty: {},
      account: {},
      username: null,
      password: null,
      confirmPassword: null,
      showPwd: false,
      showConfPwd: false,
      requiredRule: [(v) => !!v || "*Required"],
      rules: {
        required: (value) => !!value || "Required.",
        checkPasswordMatch: (value) =>
          value == this.password || "Passwords Must Match",
      },
      hideAccountBtn: true,

      showAddRolesDialog: false,
      userRoles: [],
      allRoles: [
        UserRoleEnums.CEO,
        UserRoleEnums.MANAGER,
        UserRoleEnums.BDE,
        UserRoleEnums.DATA_ENTRY,
        UserRoleEnums.FRANCHISEE,
        UserRoleEnums.STAFF,
        UserRoleEnums.TC,
      ],
    };
  },

  components: {
    StateChangeComponent,
    TableThumbnailImageComponent,
    // PropertyDetailsComponent,
    NewDocumentUploadNavigationDrawer,
    ImageUploadNavigationDrawer,
    VideoUploadNavigationDrawer,
    ImageChangeOrderNavigationDrawer,
    VideoChangeOrderNavigationDrawer,
  },
  computed: {
    totalPages() {
      return Math.ceil(this.totalCount / this.itemsPerPage);
    },
    ...mapGetters(["getUser"]),
  },

  created() {
    this.setData();
  },

  methods: {
    ...mapActions(["setProcessing"]),
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    setData() {
      let staffId = this.$route.params.id;

      if (staffId && staffId !== "x") {
        this.staffId = staffId;
        this.getStaff();
      } else {
        this.Alert.error("Agent ID not found !", true);
      }
    },
    refreshStatusChanges() {
      this.setData();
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
    editStaff() {
      this.$router.push("/staff/modify/" + this.$route.params.id);
    },
    openSelectedRowDialog(event, row) {
      event;
      //if open in new route page below code should enable
      this.$router.push({
        path: "/properties/" + row.item.pid + "/" + row.item.propertyClass,
        query: { id: this.$route.params.id, last: "sf_d" },
      });

      //if open in drawer below code should enable
      // this.selectedProperty = row.item;
      // this.drawer = true;
    },
    goToStaffPage() {
      this.$router.push("/staff");
    },
    getStaff() {
      this.setProcessing(true);
      this.loadingData = true;
      const options = {
        id: this.staffId,
        data: {},
      };

      Service.getStaff(
        options,
        (response) => {
          this.loadingData = false;
          this.staffObj = response.data;
          this.setProcessing(false);
          this.getPropertiesCount();
          this.getPropertiesList(this.currentPage, this.itemsPerPage);
          if (this.staffObj.hasAccount) {
            this.getAccount();
          } else {
            this.hideAccountBtn = false;
          }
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
    isfilterByOwn(permission) {
      if (CommonFunctions.checkUserPermissions(this.getUser, permission))
        return true;
      else return false;
    },
    getPropertiesCount() {
      var options = {
        data: {
          filterData: [],
        },
      };

      if (this.staffObj.type == StaffTypesEnums.BDE) {
        if (this.staffObj.transactionType == "RENT") {
          options.data.filterData.push(
            {
              property: "rentAgentId",
              value: this.staffId,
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
            }
          );
        } else if (this.staffObj.transactionType == "SELL") {
          options.data.filterData.push(
            {
              property: "sellAgentId",
              value: this.staffId,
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
            }
          );
        }
      } else if (
        this.staffObj.type == StaffTypesEnums.CEO ||
        this.staffObj.type == StaffTypesEnums.MANAGER ||
        this.staffObj.type == StaffTypesEnums.STAFF
      ) {
        options.data.filterData.push(
          {
            property: "propertyId",
            value: this.searchStr,
            operator: "CONTAINS",
            group: "search",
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
            property: "locationCity",
            value: this.searchStr,
            operator: "CONTAINS",
            groupingOperator: "OR",
            group: "search",
          }
        );
      } else if (this.staffObj.type == StaffTypesEnums.DATA_ENTRY) {
        options.data.filterData.push(
          {
            property: "createdBy",
            value: this.staffObj.staffId,
            operator: this.FilteringOperators.STRING_EQUAL,
          },
          {
            property: "status",
            value: PropertyStatusEnums.REGISTERED,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          },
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
          }
        );
      } else {
        options.data.filterData.push(
          {
            property: "status",
            value: PropertyStatusEnums.TRANSACTION_PENDING,
            operator: this.FilteringOperators.STRING_EQUAL,

            group: "status",
          },
          {
            property: "status",
            value: PropertyStatusEnums.TRANSACTION_COMPLETED,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "OR",
            group: "status",
          },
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
          }
        );
      }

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
      var options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          descending: false,
          filterData: [],
          orderFields: ["createdAt desc"],
        },
      };

      if (this.staffObj.type == StaffTypesEnums.BDE) {
        if (this.staffObj.transactionType == "RENT") {
          options.data.filterData.push(
            {
              property: "rentAgentId",
              value: this.staffId,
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
            }
          );
        } else if (this.staffObj.transactionType == "SELL") {
          options.data.filterData.push(
            {
              property: "sellAgentId",
              value: this.staffId,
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
            }
          );
        }
      } else if (
        this.staffObj.type == StaffTypesEnums.CEO ||
        this.staffObj.type == StaffTypesEnums.MANAGER ||
        this.staffObj.type == StaffTypesEnums.STAFF
      ) {
        options.data.filterData.push(
          {
            property: "propertyId",
            value: this.searchStr,
            operator: "CONTAINS",
            group: "search",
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
            property: "locationCity",
            value: this.searchStr,
            operator: "CONTAINS",
            groupingOperator: "OR",
            group: "search",
          }
        );
      } else if (this.staffObj.type == StaffTypesEnums.DATA_ENTRY) {
        options.data.filterData.push(
          {
            property: "createdBy",
            value: this.staffObj.staffId,
            operator: this.FilteringOperators.STRING_EQUAL,
          },
          {
            property: "status",
            value: PropertyStatusEnums.REGISTERED,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "AND",
          },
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
          }
        );
      } else {
        options.data.filterData.push(
          {
            property: "status",
            value: PropertyStatusEnums.TRANSACTION_PENDING,
            operator: this.FilteringOperators.STRING_EQUAL,

            group: "status",
          },
          {
            property: "status",
            value: PropertyStatusEnums.TRANSACTION_COMPLETED,
            operator: this.FilteringOperators.STRING_EQUAL,
            groupingOperator: "OR",
            group: "status",
          },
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
          }
        );
      }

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
    // closeNaviationDrawer() {
    //   this.drawer = false;
    //   EventBus.emit("close-property-detail-navigation-drawer");
    //   this.selectedProperty = {};
    //   this.reloadList();
    // },
    toggleDetails() {
      this.showDetails = !this.showDetails;
    },
    checkUserAccount(id) {
      // console.log(id);
      if (Object.keys(this.account).length > 0 && this.account.id == id) {
        return true;
      } else {
        return false;
      }
    },
    openAccountDrawer() {
      this.drawer = true;
    },
    closeAccountDrawer() {
      this.drawer = false;
    },
    acoountActionButton() {
      this.$refs.formUserAccount.validate();
      if (
        this.checkUserAccount(this.staffId) &&
        this.password &&
        this.confirmPassword &&
        this.password == this.confirmPassword
      ) {
        // console.log("Valid");
        this.changePassword();
      } else if (!this.checkUserAccount(this.staffId) && this.username) {
        this.createAccount();
      } else {
        // console.log("Invalid");
      }
    },
    getAccount() {
      this.setProcessing(true);
      this.loadingData = true;
      const options = {
        id: this.staffId,
        data: {},
      };

      Service.getAccount(
        options,
        (response) => {
          this.loadingData = false;
          this.account = response.data;
          this.hideAccountBtn = false;
          this.setProcessing(false);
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
    createAccount() {
      this.setProcessing(true);
      this.loadingData = true;
      const options = {
        data: {
          id: this.staffId,
          type: "STAFF",
          roles: [this.staffObj.type],
          username: this.username,
          password: this.username,
        },
      };

      Service.createAccount(
        options,
        (response) => {
          this.loadingData = false;
          this.account = response.data;
          this.drawer = false;
          this.setProcessing(false);
          this.Alert.success("Account Created Successfully !", false);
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
    changePassword() {
      this.setProcessing(true);
      this.loadingData = true;
      const options = {
        data: {
          id: this.account.id,
          username: this.account.username,
          password: this.password,
        },
      };

      Service.changePassword(
        options,
        (response) => {
          this.loadingData = false;
          response.data;
          // this.account = response.data;

          this.drawer = false;
          this.setProcessing(false);
          this.Alert.success("Password Changed Successfully !", false);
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
    underScoreRemove(item) {
      return CommonFunctions.underScoreRemove(item);
    },
    openAddRolesDialog() {
      console.log("this.getUser", this.account);
      this.userRoles = this.account.roles;
      this.showAddRolesDialog = true;
    },
    updateRoles() {
      const options = {
        data: {
          id: this.account.id,
          roles: this.userRoles,
        },
      };
      Service.updateRoles(
        options,
        (response) => {
          response;
          this.showAddRolesDialog = false;
          this.setData();
          this.Alert.success("Roles Updated Successfully !", false);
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

.info-header {
  font-size: 12px;
  font-weight: bold;
}

.info-text {
  font-size: 14px;
}

.advertisement-note {
  background-color: rgb(252, 200, 69);
  padding: 5px;
}

.v-navigation-drawer__content {
  display: flex !important;
  flex-direction: column !important;
  flex: 1 !important;
}
</style>
