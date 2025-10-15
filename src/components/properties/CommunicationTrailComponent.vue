<template>
  <div
    v-if="activeTab === tabType.COMMUNICATION_TRAIL"
    
    style="display: flex; flex-direction: column; flex: 1 0 auto"
  >
    <v-row class="rowContainerWrapper" style="display: flex; flex: 1 0 auto">
      <!-- change the Communication Trail card -->
      <v-col
        cols="4"
        class="pl-0 pr-1"
        style="display: flex; flex-direction: column; flex: 1 0 auto"
      >
        <v-card class="mb-4" elevation="2" style="border-radius: 15px">
          <v-card-title
            class="d-flex justify-space-between align-center"
            style="background-color: #eae0d5"
          >
            <div>
              <!-- <v-icon color="grey mr-2">mdi-file-document</v-icon> -->
              <span style="font-size: 18px">Communication Trail </span>
            </div>

            <v-btn
              v-if="
                (selectedAppointment != null &&
                  newCommunicationTrailEntry == null) ||
                (selectedCommunicationTrailEntry != null &&
                  newCommunicationTrailEntry == null &&
                  !updatedOn &&
                  checkUserPermissions([
                    UserRoleEnums.CEO,
                    UserRoleEnums.MANAGER,
                    UserRoleEnums.BDE,
                    UserRoleEnums.FRANCHISEE,
                    UserRoleEnums.STAFF,
                    UserRoleEnums.TC,
                  ]))
              "
              @click="addNewCommunicationTrailEntry()"
              size="25"
              class="rounded-lg"
            >
              <v-icon color="grey-1">mdi-plus</v-icon>
            </v-btn>
          </v-card-title>
          <v-tabs v-model="activeListTab" :items="tabs" :color="primaryColor">
            <template v-slot:tab="{ item }">
              <v-tab :value="item.value" @click="changeTab(item.value)">
                <div class="d-flex flex-column">
                  <span>{{ item.name }}</span>
                </div>
              </v-tab>
            </template>
          </v-tabs>
        </v-card>
        <v-card
          outlined
          class="px-0 py-0"
          style="flex: 1 0 auto; overflow-y: auto; height: 100px"
          v-if="activeListTab == tabType.COMMUNICATION_TRAIL"
        >
          <template
            v-for="(data, actionAt) in communicationTrailData"
            :key="actionAt"
          >
            <div
              style="padding: 20px 20px 0 20px; border-bottom: 1px solid #ccc"
            >
              <v-row>
                <v-col cols="12">
                  <strong>{{ actionAt }}</strong>
                </v-col>
              </v-row>
              <v-row
                class="align-top mb-3"
                :style="{
                  backgroundColor:
                    selectedCommunicationTrailEntry === item
                      ? '#E4E6F0'
                      : '#F9FAFC',
                }"
                style="border-radius: 10px"
                v-for="(item, index) in data"
                :key="index"
                @click="
                  selectedCommunicationTrailEntry = item;
                  newCommunicationTrailEntry = null;
                  updatedOn = false;
                  this.attachments = [];
                "
              >
                <v-col cols="12">
                  <v-row
                    class="d-flex align-center justify-space-between"
                    no-gutters
                  >
                    <v-col
                      cols="auto"
                      style="display: flex; align-items: center; gap: 4px"
                    >
                      <p
                        :style="{
                          color: item.type === 'Buyer' ? '#42a5f5' : '#ef5350',
                        }"
                      >
                        <v-chip
                          color="#1A237E"
                          v-if="item.type === 'Property State'"
                        >
                          <span style="font-size: 14px">
                            {{ item.type }} :
                          </span>
                        </v-chip>
                        <span style="font-size: 14px" v-else>
                          {{ item.type }} :
                        </span>
                      </p>
                    </v-col>
                    <v-col cols="auto" class="ml-3">
                      <span style="font-size: 14px">
                        {{ item.ownerName }}
                      </span>
                    </v-col>

                    <v-col cols="auto" class="d-flex flex-column ml-auto">
                      <!-- Top Row -->
                      <v-row no-gutters>
                        <div
                          v-for="(count, mediaType) in groupAttachments(
                            item.attachments
                          )"
                          :key="mediaType"
                        >
                          <v-badge
                            v-if="count > 0"
                            :value="count"
                            color="white"
                            overlap
                            bottom
                            right
                          >
                            <template v-slot:badge>
                              <span
                                style="font-size: 12px; font-weight: bold"
                                >{{ count }}</span
                              >
                            </template>
                            <v-icon color="green" size="26px">
                              {{
                                mediaType === "audio"
                                  ? "mdi-headphones"
                                  : mediaType === "image"
                                  ? "mdi-image"
                                  : "mdi-link-variant"
                                  ? "mdi-image"
                                  : "mdi-link-variant"
                              }}
                            </v-icon>
                          </v-badge>
                        </div>
                      </v-row>
                    </v-col>
                  </v-row>
                  <v-row
                    class="d-flex align-center mb-2"
                    no-gutters
                    v-if="item.action !== 'State' && item.type != 'Promotion'"
                  >
                    <v-col cols="auto">
                      <v-chip
                        :color="getChipColor(item.type, item.action)"
                        text-color="amber darken-2"
                        >{{ item.action }}</v-chip
                      >
                    </v-col>

                    <v-col cols="auto" class="ml-3">
                      {{ getReadableTime(item.actionAt) }}
                    </v-col>
                  </v-row>
                  <v-row no-gutters>
                    <v-col cols="auto"
                      >{{
                        item.comment?.length > 34
                          ? item.comment.slice(0, 34) + " ..."
                          : item.comment
                      }}
                    </v-col>
                  </v-row>
                </v-col>
                <v-row no-gutters>
                  <v-col cols="auto" class="d-flex flex-column ml-auto">
                    <span style="font-size: 12px; color: #7925ea"
                      >Created at :
                      {{ getReadableDateTime(item.createdAt) }}</span
                    >
                  </v-col>
                  <v-col
                    v-if="item.updatedAt"
                    cols="auto"
                    class="d-flex flex-column ml-auto"
                  >
                    <span style="font-size: 12px"
                      >Updated At :
                      {{ getReadableDateTime(item.updatedAt) }}</span
                    >
                  </v-col>
                </v-row>
              </v-row>
            </div>
          </template>
        </v-card>
        <v-card
          outlined
          class="px-0 py-0"
          style="flex: 1 0 auto; overflow-y: auto; height: 100px"
          v-else
          @scroll="handleScroll"
        >
          <v-container class="pa-2">
            <v-card flat class="pa-0">
              <v-select
                v-model="calendar"
                :items="calendarList"
                item-title="summary"
                label="Select a calenda "
                return-object
                dense
                variant="outlined"
                density="compact"
                hide-details
                class="pa-2"
                @click="onClendarSelectClick"
              ></v-select>
            </v-card>
          </v-container>

          <div>
            <!-- <v-list class="appointment-list">
              <h4 class="appointment-list-title">Appointments</h4>

              <template
                v-for="(appointmentsList, groupedDate) in sortedAppointments"
                :key="groupedDate"
              >
                <div class="date-group">
                  <h5 class="appointment-list-title">
                    {{ getReadableDate(groupedDate) }} 
                                                     </h5>
                  <v-list-item
                    v-for="(appointment, index) in appointmentsList"
                    :key="index"
                    class="appointment-item"
                  >
                    <v-card class="w-100">
                      <v-card-text>
                        <div class="d-flex justify-space-between align-center">
                          <div>
                         
                            <span>{{
                              formattedAppointment(appointment).time
                            }}</span>
                          </div>
                          <v-chip
                            color="blue lighten-4"
                            text-color="blue"
                            small
                            >{{ appointment.eventType }}</v-chip
                          >
                        </div>
                        <div class="mt-2">
                          <strong>{{ appointment.summary }}</strong>
                        </div>
                        <div
                          class="pa-2 rounded-lg mt-2 ml-5"
                          style="
                            border: gainsboro solid 1px;
                            min-height: 50px;
                            font-size: 12px;
                          "
                        >
                          {{ getLastSegment(appointment.description) }}
                        </div>
                      </v-card-text>
                    </v-card>
                  </v-list-item>
                </div>
              </template>
            </v-list> -->

            <v-list>
              <h4 class="appointment-list-title">Appointments</h4>

              <div class="date-group">
                <v-list-item
                  v-for="(appointment, index) in appointments"
                  :key="index"
                  class="appointment-item"
                  @click="setSelecedAppontment(appointment)"
                  :class="{
                    'selected-appointment': isSelectedAppointment(appointment),
                  }"
                >
                  <div class="d-flex justify-space-between align-center">
                    <div>
                      <h5>
                        <span>{{
                          formattedAppointment(appointment).date
                        }}</span>
                        at
                       <span>
  {{ appointment.isAllDay ? "Allday" : formattedAppointment(appointment).time }}
</span>
                      </h5>
                    </div>
                  </div>
                  <div>
                    {{ appointment.appointmentType }}
                  </div>
                  <!-- <div>
                    {{
                      appointment.summary.length > 45
                        ? appointment.summary.slice(0, 42) + "....."
                        : appointment.summary
                    }}
                  </div> -->
                </v-list-item>
              </div>
            </v-list>
          </div>
        </v-card>
      </v-col>
      <v-col
        cols="8"
        class="pl-1 pr-0"
        style="display: flex; flex-direction: column; flex: 1 0 auto"
      >
        <div
          class="pa-3"
          style="
            border: gainsboro solid 1px;
            flex: 1 0 auto;
            overflow-y: auto;
            height: 100px;
          "
        >
          <div
            v-if="
              selectedCommunicationTrailEntry == null &&
              newCommunicationTrailEntry == null &&
              selectedAppointment !== null
            "
          >
            <v-row no-gutters align="center" justify="space-between">
              <v-col cols="auto">
                <h4 style="margin: 0">Appointment Details</h4>
              </v-col>
              <v-col cols="auto">
                <v-icon
                  :color="primaryColor"
                  @click="
                    selectedCommunicationTrailEntry = null;
                    selectedAppointment = null;
                  "
                >
                  mdi-close
                </v-icon>
              </v-col>
            </v-row>

            <div>
              <div class="ml-3 mt-1" hide-details>
                <span
                  ><strong>Summary :</strong>
                  {{
                    selectedAppointment.summary
                      ? selectedAppointment.summary.charAt(0).toUpperCase() +
                        selectedAppointment.summary.slice(1)
                      : ""
                  }}</span
                >
              </div>

              <div class="ml-3 mt-1" hide-details>
                <span
                  ><strong>Property ID :</strong>
                  {{ selectedAppointment.propertyId }}</span
                >
              </div>

              <div class="ml-3 mt-1">
                <strong>Location: </strong>
                <span v-if="selectedAppointment.location === noLocationMsg">
                  {{ selectedAppointment.location }}
                </span>
                <a
                  v-else
                  :href="selectedAppointment.location"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ selectedAppointment.location }}
                </a>
              </div>

              <div class="ml-3 mt-1">
                <span
                  ><strong>Role Type :</strong>
                  {{ selectedAppointment.roleType }}</span
                >
              </div>

              <div class="ml-3 mt-1">
                <span
                  ><strong>Appointment Type :</strong>
                  {{ selectedAppointment.appointmentType }}</span
                >
              </div>

              <div class="ml-3 mt-1">
                <span>
                  <strong>Start Time :</strong>
                  {{ formattedAppointment(selectedAppointment).date }}
                  at
                
                  {{ selectedAppointment.isAllDay ? "AllDay" : formattedAppointment(selectedAppointment).time }}
                </span>
              </div>

              <div class="ml-3 mt-1">
                <span><strong>Calendar :</strong> {{ calendar.summary }}</span>
              </div>

              <div class="ml-3 mt-1">
                <span><strong>Attendees :</strong></span>
                <template v-if="selectedAppointment.attendees.length > 0">
                  <v-chip
                    v-for="(attendee, i) in selectedAppointment.attendees"
                    :key="i"
                    class="ma-1"
                    color="blue-darken-4"
                    dark
                    size="small"
                  >
                    {{ attendee.email }}
                  </v-chip>
                </template>
                <template v-else>
                  <span class="ml-2">-</span>
                </template>
              </div>

              <!-- <v-list-item class="d-flex align-center" style="min-height: auto">
  <v-list-item-title class="d-inline">End Time :</v-list-item-title>
  <v-list-item-subtitle class="d-inline ml-1"> <span>{{
                          formattedAppointment(selectedAppointment.endDateTime).date
                        }}</span>
                        At
                        <span>{{
                          formattedAppointment(selectedAppointment.endDateTime).time
                        }}</span></v-list-item-subtitle>
</v-list-item> -->

              <div class="align-center ml-3" style="min-height: auto">
                <div class="d-inline"><strong>Description :</strong></div>
                <!-- <v-list-item-subtitle class="d-inline ml-1">{{ selectedAppointment.description }}</v-list-item-subtitle> -->
                <div
                  v-html="selectedAppointment.description"
                  style="
                    padding: 2px;
                    white-space: normal;
                    background-color: rgba(245, 245, 245);
                  "
                ></div>
              </div>
            </div>
          </div>

          <div
            v-if="
              selectedCommunicationTrailEntry != null &&
              newCommunicationTrailEntry == null
            "
          >
           <!-- <v-row no-gutters  style="background-color: #eae0d5; "> -->
                <v-row
              no-gutter
               style="background-color: #eae0d5" 
                class="pa-0"
              
            >
            <v-col>
              <span class="font-weight-black"> Preview </span>
            </v-col>
            <v-col style="
                display: flex;
                align-items: center;
                justify-content: flex-end;
              ">
              <v-btn  size="25">
               <v-icon
                :color="primaryColor"
                @click="
                  selectedCommunicationTrailEntry = null;
                  selectedAppointment = null;
                "
              >
                mdi-close
              </v-icon>
            </v-btn>
            </v-col>
             
            </v-row>

            <div v-if="!updatedOn">
              <!-- <span class="font-weight-black"> Preview </span> -->

              <div>
                <v-row class="d-flex align-start pa-0">
                  <v-col md="8">
                    <v-row class="d-flex align-center pa-0 ma-1">
                      <p
                        :style="{
                          color:
                            selectedCommunicationTrailEntry.type === 'Buyer'
                              ? '#42a5f5'
                              : '#ef5350',
                        }"
                      >
                        {{ selectedCommunicationTrailEntry.type }} :
                      </p>
                      <!-- <span v-if="selectedCommunicationTrailEntry.type=='Property State'" class="ml-1">
                        {{ underScoreRemove(PropertyStatusEnums[selectedCommunicationTrailEntry.ownerName]) }}
                        </span> -->
                      <span class="ml-1">{{
                        underScoreRemove(
                          selectedCommunicationTrailEntry.ownerName
                        )
                      }}</span>
                    </v-row>
                    <v-row class="d-flex align-center pa-0 ma-1">
                      <v-chip
                        color="amber lighten-4 mr-1"
                        text-color="amber darken-2"
                        >{{ selectedCommunicationTrailEntry.action }}</v-chip
                      >
                      <span>{{
                        getReadableDateTime(
                          selectedCommunicationTrailEntry.actionAt
                        )
                      }}</span>
                    </v-row>
                    <v-row class="d-flex align-center mt-1 mb-1" no-gutters>
                      <v-col>
                        <div style="white-space: pre-wrap">
                          {{ selectedCommunicationTrailEntry.comment }}
                        </div>
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col
                    cols="2"
                    v-if="
                      checkUserPermissions([
                        UserRoleEnums.CEO,
                        UserRoleEnums.MANAGER,
                        UserRoleEnums.BDE,
                        UserRoleEnums.FRANCHISEE,
                        UserRoleEnums.STAFF,
                      ])
                    "
                    class="ml-auto"
                  >
                    <v-btn
                      v-show="
                        selectedCommunicationTrailEntry.type === 'Self' ||
                        selectedCommunicationTrailEntry.type === 'Seller' ||
                        selectedCommunicationTrailEntry.type === 'Buyer'
                      "
                      style="color: #0000a0; padding: 3px"
                      min-width="100px"
                      @click="(updatedOn = true), getEnrty()"
                      >Update Entry</v-btn
                    >
                  </v-col>
                  <v-col
                    cols="2"
                    v-if="
                      checkUserPermissions([UserRoleEnums.TC]) &&
                      (propertyDetailObj.status ===
                        PropertyStatusEnums.TRANSACTION_PENDING ||
                        propertyDetailObj.status ===
                          PropertyStatusEnums.TRANSACTION_COMPLETED)
                    "
                    class="ml-auto"
                  >
                    <v-btn
                      v-show="
                        selectedCommunicationTrailEntry.type === 'Self' ||
                        selectedCommunicationTrailEntry.type === 'Seller' ||
                        selectedCommunicationTrailEntry.type === 'Buyer'
                      "
                      style="color: #0000a0"
                      min-width="100px"
                      @click="(updatedOn = true), getEnrty()"
                      >Update Entry</v-btn
                    >
                  </v-col>
                  <v-col
                    cols="2"
                    v-if="
                      checkUserPermissions([
                        UserRoleEnums.CEO,
                        UserRoleEnums.MANAGER,
                      ])
                    "
                  >
                    <v-btn
                      v-show="
                        selectedCommunicationTrailEntry.type === 'Self' ||
                        selectedCommunicationTrailEntry.type === 'Seller' ||
                        selectedCommunicationTrailEntry.type === 'Buyer'
                      "
                      style="color: red"
                      @click="updatedOn = false"
                      min-width="100px"
                      >Delete Entry</v-btn
                    >
                  </v-col>
                </v-row>
              </div>
            </div>

            <div class="mt-1" v-if="updatedOn">
              <div class="font-weight-black">Update Entry</div>
              <div v-if="newEntryUserType != 'State Change'">
                <v-row class="d-flex align-cente mt-2">
                  <v-col cols="6" class="ma-0 pr-0 no-gutters">
                    <div class="d-flex" v-if="newEntryUserType === 'Buyer'">
                      <v-chip
                        color="blue lighten-4 mb-1 mr-2"
                        text-color="red darken-2"
                        v-if="newEntryUserType === 'Buyer'"
                      >
                        Buyer
                      </v-chip>
                      <p>{{ selectedCommunicationTrailEntry.ownerName }}</p>
                    </div>

                    <div class="d-flex" v-if="newEntryUserType === 'Seller'">
                      <v-chip
                        color="red lighten-4 mb-1 mr-2"
                        text-color="red darken-2"
                      >
                        Seller
                      </v-chip>
                      <!-- <v-btn>Add Call Record</v-btn> -->
                    </div>
                    <v-chip
                      color="blue lighten-4 ma-1"
                      text-color="red darken-2"
                      v-if="newEntryUserType === 'Self'"
                    >
                      {{ this.getUser.roles[0] }}
                    </v-chip>
                  </v-col>
                </v-row>

                <AddAppoinment
                  v-if="newEntryUserType != 'Buyer'"
                  :dialogVisible="dialogVisible"
                  :propertyDetailObj="propertyDetailObj"
                  :newEntryUserType="newEntryUserType"
                  @appointment-create-clicked="handleCreate"
                 
                  ref="childRef"
                  @logged-in="handleGoogleLogin"
                >
                </AddAppoinment>

                <!-- <AddBuyerAppointment 
                  v-if="newEntryUserType == 'Buyer' && propertyDetailObj.rentOrSell==='RENT'"
                  :calendarList="calendarList"
                  :dialogVisible="dialogVisible"
                  :propertyDetailObj="propertyDetailObj"
                  :selectedBuyer="selectedBuyer"
                  ref="childRef"
                  @buyer-appointment-create-clicked="
                    handleCreateBuyerAppointment
                  "
                  @lease-agreement-appointment-create-clicked="
                    handleCreateLeaseAgreementAppointment
                  "
                >
                </AddBuyerAppointment> -->

                <AddAction
                  :newEntryUserType="newEntryUserType"
                  :resetKey="resetKey"
                  :selectedCommunicationTrailEntry="
                    selectedCommunicationTrailEntry
                  "
                  EntryAction="UPDATE"
                  @logged-in="handleGoogleLogin"
                />
                <div class=" align-center">
                  <h4 class="mt-3 mr-3">Attachments</h4>
                    <div class="d-flex align-center ml-2">
                  <div class="mr-3">
                    <strong>Call Recordings:</strong>
                  </div>
                   <div class="mr-2" style="margin-top: 10px">
                  <v-btn
                    @click="triggerFileInput('audioUploader')"
                    style="height: 28px"
                  >
                    <v-img
                      src="@/assets/img/communicationTrailAddAttachmentAudio.svg"
                      width="25"
                      height="25"
                      contain
                    />
                  </v-btn>
                  <input
                    ref="audioUploader"
                    type="file"
                    accept="audio/*"
                    multiple
                    style="display: none"
                    @change="handleFileUpload($event, 'audio')"
                  />
                </div>

                </div>

               <div class="d-flex align-center ml-2">
                <div>
                  <strong class="mr-3">Screenshorts:</strong>
                </div>
                 <div class="mr-2" style="margin-top: 10px">
                  <v-btn
                    @click="triggerFileInput('imageUploader')"
                    multiple
                    style="height: 28px"
                  >
                    <v-img
                      src="@/assets/img/communicationTrailAddAttachmentImage.svg"
                      width="25"
                      height="25"
                      contain
                    />
                  </v-btn>
                  <input
                    ref="imageUploader"
                    type="file"
                    accept="image/*"
                    multiple
                    style="display: none"
                    @change="
                      handleFileUpload($event, 'image'), (attachment = 'image')
                    "
                  />
                </div>


               </div>

                  <!-- <div class="mr-2">
                    <v-btn
                      @click="triggerFileInput('audioUploader')"
                      style="height: 28px"
                    >
                      <v-img
                        src="@/assets/img/communicationTrailAddAttachmentAudio.svg"
                        width="25"
                        height="25"
                        contain
                      />
                    </v-btn>

                    <input
                      ref="audioUploader"
                      type="file"
                      accept="audio/*"
                      style="display: none"
                      @change="handleFileUpload($event, 'audio')"
                    />
                  </div>
                  <div class="mr-2">
                    <v-btn
                      @click="triggerFileInput('imageUploader')"
                      style="height: 28px"
                    >
                      <v-img
                        src="@/assets/img/communicationTrailAddAttachmentImage.svg"
                        width="25"
                        height="25"
                        contain
                      />
                    </v-btn>
                    <input
                      ref="imageUploader"
                      type="file"
                      accept="image/*"
                      multiple
                      style="display: none"
                      @change="handleFileUpload($event, 'image')"
                    />
                  </div> -->
                  <!-- <div class="mr-2">
                    <v-btn
                      @click="triggerFileInput('linkUploader')"
                      style="height: 28px"
                    >
                      <v-img
                        src="@/assets/img/communicationTrailAddAttachmentLink.svg"
                        width="25"
                        height="25"
                        contain
                      />
                    </v-btn>
                    <input
                      ref="linkUploader"
                      type="file"
                      accept=".url,.webloc"
                      style="display: none"
                      @change="handleFileUpload($event, 'link')"
                    />
                  </div> -->
                </div>

                <div class="d-flex align-center" style="margin-top: 10px">
                  <div
                    class="pa-2 rounded-lg mt-2 ml-5"
                    style="
                      border: gainsboro solid 1px;
                      min-height: 100px;
                      width: 600px;
                      font-size: 12px;
                    "
                  >
                    <v-row>
                      <v-col
                        v-for="(document, index) in attachments"
                        :key="index"
                        cols="2"
                        class="position-relative"
                      >
                        <v-btn
                          icon
                          size="small"
                          class="position-absolute top-1 right-0"
                          @click="removeAttachment(index)"
                          style="z-index: 1; width: 25px; height: 25px"
                        >
                          <v-icon>mdi-close</v-icon>
                        </v-btn>
                        <div
                          v-if="document.mediaType === 'audio'"
                          class="audio-thumbnail"
                          @click="
                            handleMediaPreview(document.documentId, 'audio')
                          "
                        >
                          <div class="audio-thumbnail-inner">
                            <v-icon size="40" class="audio-icon"
                              >mdi-play-circle</v-icon
                            >
                            <!-- <p>{{ document.name }}</p> -->
                          </div>
                        </div>
                        <div>
                          <v-img
                            v-if="document.mediaType === 'image'"
                            :src="getMedia(document.documentId, true)"
                            aspect-ratio="1.5"
                            class="rounded-lg"
                          >
                          </v-img>
                          <p>{{ document.name }}</p>
                        </div>
                      </v-col>
                    </v-row>
                  </div>
                </div>

                <div>
                  <v-btn class="mt-2" @click="handleUpdate"> Update</v-btn>
                </div>
              </div>
            </div>

            <div v-if="!updatedOn">
              <span class="font-weight-black text-caption">Attachments</span>

              <div v-if="selectedCommunicationTrailEntry.attachments != null">
                <div class="d-flex align-center">
                  <div v-if="isMediaTypePresent('audio')">
                    <v-btn class="ma-1" @click="attachment = 'audio'">
                      <v-img
                        src="@/assets/img/audioAttahment.svg"
                        width="32"
                        height="32"
                        contain
                      />
                    </v-btn>
                  </div>

                  <div v-if="isMediaTypePresent('image')">
                    <v-btn class="ma-1" @click="attachment = 'image'">
                      <v-img
                        src="@/assets/img/imageAttachment.svg"
                        width="32"
                        height="32"
                        contain
                      />
                    </v-btn>
                  </div>

                  <!-- <div v-if="isMediaTypePresent('link')">
                    <v-btn class="ma-1" @click="attachment = 'link'">
                      <v-img
                        src="@/assets/img/linkAttachment.svg"
                        width="32"
                        height="32"
                        contain
                      />
                    </v-btn>
                  </div> -->
                </div>
              </div>
              <div v-else>
                <div>
                  <v-btn class="ma-1" @click="attachment = 'audio'">
                    <v-img
                      src="@/assets/img/audioAttahment.svg"
                      width="32"
                      height="32"
                      contain
                    />
                  </v-btn>
                </div>

                <div>
                  <v-btn class="ma-1" @click="attachment = 'image'">
                    <v-img
                      src="@/assets/img/imageAttachment.svg"
                      width="32"
                      height="32"
                      contain
                    />
                  </v-btn>
                </div>

                <div>
                  <v-btn class="ma-1" @click="attachment = 'link'">
                    <v-img
                      src="@/assets/img/linkAttachment.svg"
                      width="32"
                      height="32"
                      contain
                    />
                  </v-btn>
                </div>
              </div>
              <div
                class="pa-2 rounded-lg mt-2 ml-5"
                style="
                  border: gainsboro solid 1px;
                  min-height: 100px;
                  width: 600px;
                  font-size: 12px;
                "
              >
                <v-row>
                  <template
                    v-for="(
                      document, index
                    ) in selectedCommunicationTrailEntry.attachments"
                    :key="index"
                  >
                    <v-col
                      cols="2"
                      v-if="
                        attachment == 'image' && document.mediaType === 'image'
                      "
                      class="position-relative"
                    >
                      <div>
                        <v-img
                          :src="getMedia(document.documentId, true)"
                          aspect-ratio="1.5"
                          class="rounded-lg"
                          @click="
                            handleMediaPreview(document.documentId, 'image')
                          "
                          style="cursor: pointer"
                        ></v-img>
                        <p>{{ document.name }}</p>
                      </div>
                    </v-col>

                    <!-- Audio Thumbnails with Play Button -->
                    <v-col
                      cols="2"
                      v-if="
                        attachment == 'audio' && document.mediaType === 'audio'
                      "
                    >
                      <div
                        class="audio-thumbnail"
                        @click="
                          handleMediaPreview(document.documentId, 'audio')
                        "
                        style="cursor: pointer"
                      >
                        <div class="audio-thumbnail-inner">
                          <!-- <v-icon size="48" class="audio-icon"
                            >mdi-play-circle</v-icon
                          > -->
                          <v-icon size="48" class="audio-icon"
                            >mdi-play-circle</v-icon
                          >
                          <p>{{ document.name }}</p>
                        </div>
                      </div>
                    </v-col>
                  </template>
                </v-row>
                <!-- Popup (Modal) -->
                <v-dialog v-model="mediaPreviewDialog" max-width="1024">
                  <v-card>
                    <!-- Dialog Close Button -->
                    <v-card-actions>
                      <v-spacer></v-spacer>
                      <v-btn icon @click="mediaPreviewDialog = false">
                        <v-icon>mdi-close</v-icon>
                      </v-btn>
                    </v-card-actions>
                    <v-card-text class="d-flex justify-center">
                      <!-- <v-progress-circular
      v-if="loadingAudio"
      indeterminate
      color="red"
      size="60"
      class="audio-spinner"
    /> -->

                      <!-- Image Viewer -->

                      <img
                        v-if="selectedMedia.type === 'image'"
                        :src="selectedMedia.src"
                        alt="Full View"
                        style="max-width: 100%; height: auto"
                      />
                      <!-- Audio Player -->

                      <AudioPlay
                        :audioSrc="this.selectedMedia.src"
                        v-else-if="
                          selectedMedia.type === 'audio' &&
                          this.selectedMedia.src
                        "
                      ></AudioPlay>

                      <!-- Audio Player -->
                      <!-- <audio style="width: 100%;" v-else-if="selectedMedia.type === 'audio'"
                        
                        ref="dialogAudioPlayer"
                        controls
                      >                    
                        Your browser does not support the audio element.
                      </audio> -->

                      <!-- Vuetify Loading Spinner Overlay -->

                      <!-- Vuetify Loading Spinner Overlay -->

                      <!-- <AudioPlay v-else-if="selectedMedia.type === 'audio'" :audioSrc="selectedMedia1"></AudioPlay> -->
                    </v-card-text>
                  </v-card>
                </v-dialog>
                <!-- </div> -->
              </div>
            </div>
          </div>
          <div
            v-else-if="
              selectedCommunicationTrailEntry == null &&
              newCommunicationTrailEntry != null
            "
          >
            <!-- change New Entry -->
             <v-row style="background-color: #eae0d5;" class="pa-3" >
<!-- <div class="font-weight-black ma-0"  >New Entry</div> -->
<span class="font-weight-black"> New Entry </span>
             </v-row>
            
            <div class="d-flex align-center justify-left pt-2 mt-3">
              <v-btn
                class="mx-1"
                :class="
                  newEntryUserType == CommunicationTrailStateEnums.SELLER
                    ? 'selectedNewEntryUserType'
                    : ''
                "
                @click="newEntryUserType = CommunicationTrailStateEnums.SELLER"
                >Seller</v-btn
              >
              <v-btn
                class="mx-1"
                @click="
                  () => {
                    newEntryUserType = CommunicationTrailStateEnums.BUYER;
                    getPopertiBuyerList();
                  }
                "
                :class="
                  newEntryUserType == CommunicationTrailStateEnums.BUYER
                    ? 'selectedNewEntryUserType'
                    : ''
                "
                >Buyer</v-btn
              >
              <v-btn
                class="mx-1"
                @click="newEntryUserType = CommunicationTrailStateEnums.SELF"
                :class="
                  newEntryUserType == CommunicationTrailStateEnums.SELF
                    ? 'selectedNewEntryUserType'
                    : ''
                "
                >Self</v-btn
              >
            </div>

            <div>
              <v-row class="d-flex align-cente mt-2">
                <v-col cols="6" class="ma-0 pr-0 no-gutters">
                  <div class="d-flex" v-if="newEntryUserType === 'Buyer'">
                    <v-chip
                      color="blue lighten-4 mb-1 mr-2"
                      text-color="red darken-2"
                      v-if="newEntryUserType === 'Buyer'"
                    >
                      Buyer
                    </v-chip>
                    <!--            
                <v-combobox
  v-model="selectedBuyer"
  :items="buyerList"
  style="width: 250px"
  item-value="buyerId"
  item-title="displayText"
  label="Select Buyer"
  hide-details
  density="compact"
  variant="outlined"
 
></v-combobox> -->

                    <v-select
                      v-model="selectedBuyerId"
                      :items="buyerList"
                      style="width: 250px"
                      item-value="buyerId"
                      item-title="displayText"
                      label="Select Buyer"
                      hide-details
                      density="compact"
                      variant="outlined"
                      @mousedown.prevent="handleSelectClick"
                      v-model:menu="selectMenu"
                    />
                  </div>

                  <div class="d-flex" v-if="newEntryUserType === 'Seller'">
                    <v-chip
                      color="red lighten-4 mb-1 mr-2"
                      text-color="red darken-2"
                    >
                      Seller
                    </v-chip>
                    <strong>{{ this.propertyDetailObj.sellerName }}</strong>
                  </div>
                  <v-chip
                    color="blue lighten-4 ma-1"
                    text-color="red darken-2"
                    v-if="newEntryUserType === 'Self'"
                  >
                    {{ this.getUser.roles[0] }}
                  </v-chip>
                  <v-chip
                    text-color="red darken-2"
                    v-if="newEntryUserType === 'Self'"
                  >
                    {{ this.user.fullName }}
                  </v-chip>
                </v-col>
                <v-col cols="6" class="d-flex justify-end">
                  <!-- <v-btn  @click="callerListDialog=true">Add Call Recording</v-btn> -->
                </v-col>
              </v-row>
              <!-- Appointment -->

              <AddAppoinment
                v-if="newEntryUserType != 'Buyer'"
                :calendarList="calendarList"
                :dialogVisible="dialogVisible"
                :propertyDetailObj="propertyDetailObj"
                :newEntryUserType="newEntryUserType"
                @appointment-create-clicked="handleCreate"
                ref="childRef"
                @logged-in="handleGoogleLogin"
              >
              </AddAppoinment>

              <AddBuyerAppointment
                v-if="
                  newEntryUserType == 'Buyer' &&
                  propertyDetailObj.rentOrSell === 'RENT'
                "
                :calendarList="calendarList"
                :dialogVisible="dialogVisible"
                :propertyDetailObj="propertyDetailObj"
                :selectedBuyer="selectedBuyer"
                @buyer-appointment-create-clicked="handleCreateBuyerAppointment"
                @get-Tratil-count="getCommunicationTrailsCount"
                @lease-agreement-appointment-create-clicked="
                  handleCreateLeaseAgreementAppointment
                "
                ref="childRef"
                @logged-in="handleGoogleLogin"
              >
              </AddBuyerAppointment>

              <AddBuyerAppointmentSell
                v-if="
                  newEntryUserType == 'Buyer' &&
                  propertyDetailObj.rentOrSell === 'SELL'
                "
                :calendarList="calendarList"
                :dialogVisible="dialogVisible"
                :propertyDetailObj="propertyDetailObj"
                :selectedBuyer="selectedBuyer"
                @buyer-appointment-create-clicked="handleCreateBuyerAppointment"
                @lease-agreement-appointment-create-clicked="
                  handleCreateLeaseAgreementAppointment
                "
                @get-Tratil-count="getCommunicationTrailsCount"
                ref="childRef"
              >
              </AddBuyerAppointmentSell>

              <!-- Add -->
              <AddAction
                :newEntryUserType="newEntryUserType"
                :resetKey="resetKey"
                EntryAction="ADD"
              />

              <!-- Attachments -->
              <div class="align-center">
                <h3 class="mt-3 mr-3">Attachments </h3>

                <div class="d-flex align-center ml-2">
                  <div class="mr-3">
                    <strong>Call Recordings:</strong>
                  </div>
                   <div class="mr-2" style="margin-top: 10px">
                  <v-btn
                    @click="triggerFileInput('audioUploader')"
                    style="height: 28px"
                  >
                    <v-img
                      src="@/assets/img/communicationTrailAddAttachmentAudio.svg"
                      width="25"
                      height="25"
                      contain
                    />
                  </v-btn>
                  <input
                    ref="audioUploader"
                    type="file"
                    accept="audio/*"
                    multiple
                    style="display: none"
                    @change="handleFileUpload($event, 'audio')"
                  />
                </div>

                </div>

               <div class="d-flex align-center ml-2">
                <div>
                  <strong class="mr-3">Screenshorts:</strong>
                </div>
                 <div class="mr-2" style="margin-top: 10px">
                  <v-btn
                    @click="triggerFileInput('imageUploader')"
                    multiple
                    style="height: 28px"
                  >
                    <v-img
                      src="@/assets/img/communicationTrailAddAttachmentImage.svg"
                      width="25"
                      height="25"
                      contain
                    />
                  </v-btn>
                  <input
                    ref="imageUploader"
                    type="file"
                    accept="image/*"
                    multiple
                    style="display: none"
                    @change="
                      handleFileUpload($event, 'image'), (attachment = 'image')
                    "
                  />
                </div>


               </div>
               
                <!-- <div class="mr-2" style="margin-top: 10px">
                  <v-btn
                    @click="triggerFileInput('linkUploader')"
                    multiple
                    style="height: 28px"
                    density="compact"
                  >
                    <v-img
                      src="@/assets/img/communicationTrailAddAttachmentLink.svg"
                      width="25"
                      height="25"
                      contain
                    />
                  </v-btn>
                  <input
                    ref="linkUploader"
                    type="file"
                    accept=".url,.webloc"
                    style="display: none"
                    @change="handleFileUpload($event, 'link')"
                  />
                </div> -->
              </div>

              <div class="d-flex align-center" style="margin-top: 10px">
                <div
                  class="pa-2 rounded-lg mt-2 ml-5"
                  style="
                    border: gainsboro solid 1px;
                    min-height: 150px;
                    width: 600px;
                    font-size: 12px;
                  "
                >
                  <div>
                    <v-row>
                      <v-col
                        v-for="(document, index) in attachments"
                        :key="index"
                        cols="2"
                        class="position-relative"
                      >
                        <v-btn
                          icon
                          size="small"
                          class="position-absolute top-1 right-0"
                          @click="removeAttachment(index)"
                          style="z-index: 1; width: 25px; height: 25px"
                        >
                          <v-icon>mdi-close</v-icon>
                        </v-btn>
                        <div
                          v-if="document.mediaType === 'audio'"
                          class="audio-thumbnail"
                          @click="
                            handleMediaPreview(document.documentId, 'audio')
                          "
                        >
                          <div
                            class="audio-thumbnail-inner"
                            style="cursor: pointer"
                          >
                            <v-icon size="40" class="audio-icon"
                              >mdi-play-circle</v-icon
                            >
                            <p>{{ document.name }}</p>
                          </div>
                        </div>
                        <div v-if="document.mediaType === 'image'">
                          <v-img
                            :src="getMedia(document.documentId, true)"
                            aspect-ratio="1.5"
                            class="rounded-lg"
                          >
                          </v-img>
                          <p>{{ document.name }}</p>
                        </div>
                      </v-col>
                    </v-row>
                  </div>
                </div>
              </div>

              <div>
                <v-btn
                  class="mt-2"
                  @click="handleAdd"
                  :disabled="disableAdd()"
                  id="attachmentAddButton"
                >
                  Add
                </v-btn>
              </div>
            </div>
          </div>
          <div
            v-else-if="
              checkUserPermissions([
                UserRoleEnums.CEO,
                UserRoleEnums.MANAGER,
                UserRoleEnums.BDE,
                UserRoleEnums.FRANCHISEE,
                UserRoleEnums.STAFF,
                UserRoleEnums.TC,
              ]) && selectedAppointment == null
            "
          >
            <div class="d-flex align-center justify-left pt-2">
              <v-btn
                class="mx-1"
                @click="
                  newEntryUserType = CommunicationTrailStateEnums.SELLER;
                  addNewCommunicationTrailEntry();
                "
                >Seller</v-btn
              >
              <v-btn
                class="mx-1"
                @click="
                  newEntryUserType = CommunicationTrailStateEnums.BUYER;
                  addNewCommunicationTrailEntry();
                  getPopertiBuyerList();
                "
                >Buyer</v-btn
              >
              <v-btn
                class="mx-1"
                @click="
                  newEntryUserType = CommunicationTrailStateEnums.SELF;
                  addNewCommunicationTrailEntry();
                "
                >Self</v-btn
              >
            </div>

            <div></div>
            <!-- <div>
    <button @click="fetchGoogleApiData">Fetch Data</button>
  </div> -->
            <!-- <div>
    <button @click="fetchGoogleApiData">Fetch Data</button>
  </div> -->
          </div>
        </div>
      </v-col>
    </v-row>
  </div>
  <v-dialog v-model="callerListDialog">
    <v-card>
      <v-card-title>Caller List</v-card-title>
      <v-card-text>
        <v-container>
          <v-text-field
            v-model="searchCaller"
            label="Search Caller"
            prepend-inner-icon="mdi-magnify"
            clearable
            variant="outlined"
            hide-details
            density="compact"
          ></v-text-field>
          <v-row
            v-for="(caller, index) in filteredCallers"
            :key="index"
            @click="selectedCaller = caller"
            class="caller-item"
            no-gutters
          >
            <v-col cols="2">
              <strong>{{
                caller.name ? caller.name : "Unsaved Number"
              }}</strong>
              <p>{{ caller.phone ? caller.phone : "" }}</p>
            </v-col>
            <v-col cols="9">
              <v-text-field
                :value="caller.note"
                readonly
                variant="solo"
              ></v-text-field>
            </v-col>
            <v-col cols="1" class="d-flex justify-end">
              <v-icon color="green" size="32px">{{ "mdi-headphones" }}</v-icon>
            </v-col>
          </v-row>
        </v-container>

        <v-divider class="my-3"></v-divider>
        <v-card v-if="selectedCaller" class="selected-caller pa-3">
          <v-card-title>Selected Caller</v-card-title>
          <v-card-text>
            <div class="d-flex">
              <div class="mr-3">
                <strong>{{ selectedCaller.name || "Unsaved Number" }}</strong>
                <p>{{ selectedCaller.phone || "No phone number" }}</p>
              </div>

              <v-text-field
                :value="selectedCaller.note"
                readonly
                variant="solo"
              ></v-text-field>
            </div>
          </v-card-text>
        </v-card>
      </v-card-text>
      <v-card-actions>
        <v-btn variant="text" @click="callerListDialog = false">OK</v-btn>
        <v-btn variant="text" @click="callerListDialog = false">Close</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
  <!-- <v-progress-circular
      v-if="uploading"
      indeterminate
      color="red"
      size="60"
      class="spinner"/> -->

  <v-dialog v-model="uploading" persistent class="top-right-dialog">
    <v-card color="white" dark width="200">
      <v-card-text>
        Please Wait...
        <v-progress-circular
          indeterminate
          color="blue"
          class="ml-3"
        ></v-progress-circular>
      </v-card-text>
    </v-card>
  </v-dialog>

  <LoadingComponent :loadingText="'Please Wait...'" :loading="loading" />
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import globals from "@/globals";
import {
  CommunicationTrailStateEnums,
  UserRoleEnums,
  PropertyStatusEnums,
  UserTypeEnums,
} from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapActions, mapGetters } from "vuex";
import AddAction from "./CommunicationTrail/AddAction.vue";
import AddAppoinment from "./CommunicationTrail/AddAppoinment.vue";
import AddBuyerAppointment from "./CommunicationTrail/AddBuyerAppointment.vue";
import AddBuyerAppointmentSell from "./CommunicationTrail/AddBuyerAppointmentSell.vue";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import { FilteringOperators } from "@/commons/enums";

import AudioPlay from "../mediaViewers/AudioPlay.vue";
import {
  buyerActions,
  sellerActions,
  selfActions as slfAc,
} from "@/commons/CommonChipStyles";

import LoadingComponent from "@/components/alerts/LoadingComponent.vue";

export default {
  components: {
    AddAction,
    AddAppoinment,
    AddBuyerAppointment,
    AddBuyerAppointmentSell,
    AudioPlay,
    LoadingComponent,
  },
  data() {
    return {
      loading: false,
      noLocationMsg: "<No location selected>",
      selectedAppointment: null,
      selectedCalendar: null,
      selectMenu: false,
      selectedCalendars: [],
      emailList: ["madu@gamil", "pasi@gail.com", "tharidu@gamail.com"],
      calendarList: [],
      CommunicationTrailStateEnums,
      communicationTrailData: [],
      UserRoleEnums,
      PropertyStatusEnums,
      loadingAudio: false,
      uploading: false,
      calendar: null,
      // images: [
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      // ],
      links: ["link1", "link2", "link3"],
      audios: ["audio1", " audio2", " audio3"],
      attachment: "image",
      action: null,
      comment: "",
      actionTime: Math.floor(new Date().getTime() / 1000),
      selectedLocation: "",
      attachments: [],
      resetKey: 0,
      updatedOn: false,
      buyerList: [],
      selectedBuyer: null,
      selectedBuyerId: null,

      selectedCommunicationTrailEntry: null,
      newCommunicationTrailEntry: null,
      newEntryUserType: CommunicationTrailStateEnums.SELLER,

      buyers: [
        { name: "Rohan", phone: "0778866554" },
        { name: "Ravi", phone: "0771234567" },
      ],

      txtComments: "",
      currentDate: new Date().toISOString().slice(0, 10),
      currentTime: new Date().toISOString().slice(11, 16),
      mediaPreviewDialog: false,
      selectedMedia: { src: "", type: "image" },
      //   selectedMedia1:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      //selectedMedia1:"https://propertyweb-api-d.microrsg.com/media?thumb=false&mediaId=bf6c8517-8e37-49b1-bf00-a45115398a35&random=0.2858062179291163",
      selectedMedia1:
        "https://propertyweb-api-s.microrsg.com/recording?recording=/recordings/211194df-0484-4344-a5f0-178d00946f72/45 min.mp4",
      appointments: [],
      tabs: [
        {
          name: "Communication Trail",
          value: "COMMUNICATION_TRAIL",
        },
        {
          name: "Appointments",
          value: "APPOINTMENTS",
        },
      ],
      activeListTab: "COMMUNICATION_TRAIL",
      primaryColor: ColorVariables.mainTxtColor,
      dialogVisible: false,
      calendarId: null,
      callerListDialog: false,
      callerList: [
        {
          name: "madushan",
          phone: "0756432788",
          note: "this is the call recordoing of madushan",
        },
        {
          name: "dasun",
          phone: "0777862788",
          note: "this is the call recordoing of dasun",
        },
        {
          name: "kalum",
          phone: "0787862788",
          note: "this is the call recordoing of kalum",
        },
        {
          name: "",
          phone: "077868700",
          note: "this is the call recordoing of Unkonwn",
        },
      ],
      selectedCaller: null,
      searchCaller: null,
      user: null,

      buyerActions,
      sellerActions,
      selfActions: [],
      appointmentSkip: 0,
      appointmentLimit: 10,
      appointmentLoading: false,
      appointmentAllLoaded: false,
    };
  },
  props: {
    activeTab: String,
    tabType: Object,
    propertyDetailObj: Object,
    isPublic: Boolean,
    isBuyerRequirementMode: Boolean, 
    
  },
  emits: ["logged-in"],
  watch: {
    propertyDetailObj: function (val) {
      if (Object.keys(val).length > 0 && !this.isPublic) {
        console.log("propertyDetailObj communication trail: ", val);
        this.clearDocumnts();
        this.getCommunicationTrailsCount();
      }
     
    },

    activeTab(val) {
      if (
        val !== this.tabType.COMMUNICATION_TRAIL ||
        this.isBuyerRequirementMode
      ) {
        return;
      }
      


      // this.initializeGapi();
    },
    activeListTab(val){
      if(val == "APPOINTMENTS"){
        this.onClendarSelectClick();
      }else if(val == "COMMUNICATION_TRAIL") {
        this.getCommunicationTrailsCount();


      }

    },
    selectedBuyerId: {
      handler() {
        this.selectedBuyer = this.buyerList.find(
          (buyer) => buyer.buyerId === this.selectedBuyerId
        );
      },
    },

    newEntryUserType(newValue, oldValue) {
      if (newValue !== oldValue) {
        if(newValue == "Buyer"){
           this.initializeGapi();

        }
       
        this.action = null;
        this.selectedBuyer = null;
        this.selectedBuyerId = null;
      }
    },
    selectedCalendars: {
      handler() {
        // this.fetchAppointments();
        this.clearAppomentpageination();
        this.getAppointmentdb();
      },
      deep: true,
      immediate: false, // set to true if you want to fetch on initial load too
    },
    calendar: {
      handler() {
        this.selectedCalendars = [];
        this.selectedCalendars.push(this.calendar);
        this.selectedAppointment = null;
      },
    },
  },

  computed: {
    ...mapGetters(["getUser"]),

    // sortedAppointments() {
    //   const prefix = this.propertyDetailObj.propertyId + ":"; // Replace with your desired prefix

    //   // Step 1: Filter appointments
    //   const filteredAppointments = this.appointments.filter((appointment) => {
    //     return appointment.description &&
    //       appointment.description.startsWith(prefix)
    //       ? appointment
    //       : "";
    //   });

    //   console.log("filteredAppointments", filteredAppointments, prefix);

    //   // Step 2: Sort appointments by date (descending order)
    //   const sortedAppointments = filteredAppointments.slice().sort((a, b) => {
    //     const dateA = a.start.dateTime
    //       ? new Date(a.start.dateTime)
    //       : new Date(a.start.date);
    //     const dateB = b.start.dateTime
    //       ? new Date(b.start.dateTime)
    //       : new Date(b.start.date);
    //     return dateB - dateA; // Descending order
    //   });

    //   // Step 3: Group appointments by startDate
    //   const groupedAppointments = sortedAppointments.reduce(
    //     (groups, appointment) => {
    //       const startDate = appointment.start.dateTime
    //         ? new Date(appointment.start.dateTime).toISOString().split("T")[0]
    //         : appointment.start.date;

    //       if (!groups[startDate]) {
    //         groups[startDate] = [];
    //       }
    //       groups[startDate].push(appointment);
    //       return groups;
    //     },
    //     {}
    //   );

    //   return groupedAppointments;
    // },

    sortedAppointments() {
      // Step 3: Group appointments by startDate
      const groupedAppointments = this.appointments.reduce(
        (groups, appointment) => {
          const startTime = appointment.startDateTime
            ? new Date(appointment.startDateTime).getTime() // Get epoch milliseconds
            : new Date(appointment.endDateTime).getTime(); // Fallback for all-day events

          if (!groups[startTime]) {
            groups[startTime] = [];
          }
          groups[startTime].push(appointment);
          return groups;
        },
        {}
      );
      console.log(groupedAppointments);
      return groupedAppointments;
    },

    filteredCallers() {
      if (!this.searchCaller) return this.callerList;
      const query = this.searchCaller.toLowerCase();
      return this.callerList.filter(
        (caller) =>
          caller.name?.toLowerCase().includes(query) ||
          caller.phone?.toLowerCase().includes(query)
      );
    },
  },

  created() {
    EventBus.on("actionEvent", this.handleAction);
    EventBus.on("commentSubmitted", this.handleComment);
    EventBus.on("actionTimeSubmitted", this.handleActionTime);
  },
  beforeUnmount() {
    EventBus.off("actionEvent", this.handleAction);
    EventBus.off("commentSubmitted", this.handleComment);
    EventBus.off("actionTimeSubmitted", this.handleActionTime);
    EventBus.off("property-status-change-emitted", this.statusChanged);
    EventBus.off(
      "offer-sheet-negotiate-terms-updated",
      this.getCommunicationTrailsCount
    );
    EventBus.off("promotion-entry-added", this.getCommunicationTrailsCount);
  },
  mounted() {
    console.log("property-status-change-emitted")
    // this.initializeGapi2();  
    this.selfActions = slfAc[this.getUser.roles[0]];
    this.newCommunicationTrailEntry = null;
    this.selectedCommunicationTrailEntry = null;
    this.attachments = [];
    EventBus.on("property-status-change-emitted", this.statusChanged);
    EventBus.on(
      "offer-sheet-negotiate-terms-updated",
      this.getCommunicationTrailsCount
    );

    console.log("USER>>>>>", this.getUser, this.activeTab);
    this.getUserDetails();
    EventBus.on("promotion-entry-added", this.getCommunicationTrailsCount);

    // if (this.activeTab === this.tabType.COMMUNICATION_TRAIL && !this.isBuyerRequirementMode) {
    //   this.initializeGapi();
    // }

    // this.fetchAppointments();

    // this.newCommunicationTrailEntry = {
    //   date: new Date(),
    //   message: `${CommunicationTrailStateEnums.PROMO} - 1`,
    // }
  },
  methods: {
    ...mapActions(["setProcessing"]),
    /*==================================================================================*/
    
  initializeGapi2() {
      console.log("Calling initializeGapi>>>>>>>");
      // Check if the user is already logged in
        this.getCommunicationTrailsCount();
        
      if (sessionStorage.getItem("loggedIn") == "true") {
        this.$emit("logged-in", "true");
        console.log("User is already signed in");
        
        return this.getCalendarsList();
      }
    

     
   
    },
    initializeGapi() {
      console.log("Calling initializeGapi>>>>>>>");
      // Check if the user is already logged in
      if (sessionStorage.getItem("loggedIn") == "true") {
        this.$emit("logged-in", "true");
        console.log("User is already signed in");
        return this.getCalendarsList();
      }

      // If GAPI is already initialized, attempt to sign in
      if (Service.initialized) {
        return Service.signIn(
          () => {
            this.$emit("logged-in", "true"); // Call your method AFTER successful sign-in
              this.getCalendarsList(); // Then call getCalendarsList()
             if( this.newEntryUserType == 'Buyer'){
            this.$refs.childRef.getOfferSheetTamplate();
            }
            
            
          
           
          },
          (error) => console.error("Sign-in error:", error)
        );
      }

      // // Initialize GAPI if not already done
      // Service.init(
      //   (user) => {
      //     console.log("GAPI initialized successfully");

      //     // If no user session exists, prompt for sign-in
      //     if (!user) {
      //       return Service.signIn(
      //         () => {
      //           this.$emit("logged-in",'true'); // Call your method AFTER successful sign-in
      //           this.getCalendarsList(); // Then call getCalendarsList()
      //         },
      //         (error) => console.error("Sign-in error:", error)
      //       );
      //     }

      //     // User is already signed in
      //     this.$emit("logged-in",'true');
      //     this.getCalendarsList();
      //   },
      //   (error) => console.error("Error initializing GAPI:", error)
      // );
    },
    handleScroll(event) {
      const el = event.target;
      const scrollTop = el.scrollTop;
      const scrollHeight = el.scrollHeight;
      const clientHeight = el.clientHeight;

      if (scrollTop + clientHeight >= scrollHeight - 10) {
        this.getAppointmentdb();
      }
    },
    clearAppomentpageination() {
      this.appointments = [];
      this.appointmentLoading = false;
      this.appointmentAllLoaded = false;
      this.appointmentSkip = 0;
      this.appointmentLimit = 10;
    },

    setSelecedAppontment(appointment) {
      this.selectedCommunicationTrailEntry = null;
      this.newCommunicationTrailEntry = null;
      this.selectedAppointment = appointment;
    },
    isSelectedAppointment(appointment) {
      return (
        this.selectedAppointment &&
        this.selectedAppointment.appointmentId === appointment.appointmentId
      );
    },
    getReadableDate(date) {
      return CommonFunctions.getReadableDate(date / 1000);
    },

    isSelected(calendar) {
      return this.selectedCalendars.some((c) => c.id === calendar.id);
    },
    toggleCalendar(calendar) {
      const index = this.selectedCalendars.findIndex(
        (c) => c.id === calendar.id
      );
      if (index === -1) {
        this.selectedCalendars.push(calendar);
      } else {
        this.selectedCalendars.splice(index, 1);
      }
    },

    disableAdd() {
      if (this.newEntryUserType === "Buyer" && !this.selectedBuyer) {
        console.log(this.selectedBuyer);

        return true;
      } else {
        return !this.action;
      }
    },

    sendEmail() {
      const email = [
        "To: ranga.welagedara@microrsg.com",
        "From: me",
        "Subject: Test Email",
        "MIME-Version: 1.0",
        "Content-Type: text/plain; charset=UTF-8",
        "",
        "Hello, this is a test email.",
      ].join("\n");

      // Encode email in Base64 URL-safe format
      const base64EncodedEmail = btoa(email)
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");

      const options = {
        data: JSON.stringify({
          raw: base64EncodedEmail,
        }),
      };

      Service.sendEmail(
        options,
        (response) => {
          EventBus.emit("showToast", {
            type: "success",
            message: "Email sent!",
            toastId: response.data.labelIds[0],
          });
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00003",
          });
          console.log("Error creating event:", error);
        }
      );
    },

    getCalendarsList() {
      const options = {};
      Service.getCalendarList(
        options,
        (response) => {
          console.log("Calendar list loaded>>>>>>");
          console.log(response.data.items);
          this.calendarList = response.data.items.filter(
            (cal) => cal.summary !== "Holidays in Sri Lanka"
          );

          // this.calendarId = this.getCalendarIdBySummary(
          //   response.data.items,
          //   "cal-prop-web"
          // );

          const defaulCalendarName = globals.DEFAULT_CALENDAR;
          this.calendarId = this.getCalendarIdBySummary(
            defaulCalendarName
            // "cal-prop-web"
          );
          // if (this.calendarId) {
          // this.fetchAppointments();
          // }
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
    // async fetchAppointments() {
    //   try {
    //     let allAppointments = [];
    //     let nextPageToken = null;

    //     do {
    //       const options = {
    //         data: {
    //           calendarId: this.calendarId,
    //           maxResults: 2500,
    //         },
    //       };

    //       // Include the pageToken if we have one
    //       if (nextPageToken) {
    //         options.data.pageToken = nextPageToken;
    //       }

    //       // Await the response from Service.getAppointmentsList
    //       const response = await new Promise((resolve, reject) => {
    //         Service.getAppointmentsList(
    //           options,
    //           (res) => resolve(res),
    //           (err) => reject(err)
    //         );
    //       });

    //       allAppointments = allAppointments.concat(response.data.items);
    //       nextPageToken = response.data.nextPageToken;
    //       console.log("nextPageToken", nextPageToken);
    //     } while (nextPageToken);

    //     // After all pages are fetched
    //     this.appointments = allAppointments;
    //     console.log("AppointmentsCount", allAppointments.length);
    //   } catch (error) {
    //     EventBus.emit("showToast", {
    //       type: "error",
    //       message: error,
    //       toastId: "00001",
    //     });
    //     console.log("error", error);
    //   }
    // },
    handleGoogleLogin(loggedIn) {
      this.$emit("logged-in", loggedIn);
    },
    handleSelectClick() {
      const loggedIn = sessionStorage.getItem("loggedIn") === "true";
      if (!loggedIn) {
        EventBus.emit("alert", {
          type: "warning",
          message: "You are not logged into your Gmail account.",
          toastId: "00003",
        });
        this.initializeGapi();
        this.selectMenu = false;
      } else {
        this.selectMenu = true;
      }
    },
    async fetchAppointments() {
      try {
        let allAppointments = [];

        for (const calendar of this.selectedCalendars) {
          let nextPageToken = null;

          do {
            const options = {
              data: {
                calendarId: calendar.id,
                maxResults: 2500,
              },
            };

            if (nextPageToken) {
              options.data.pageToken = nextPageToken;
            }

            const response = await new Promise((resolve, reject) => {
              Service.getAppointmentsList(
                options,
                (res) => resolve(res),
                (err) => reject(err)
              );
            });

            allAppointments = allAppointments.concat(response.data.items);
            nextPageToken = response.data.nextPageToken;
            console.log(
              `nextPageToken for ${calendar.summary}:`,
              nextPageToken
            );
          } while (nextPageToken);
        }

        this.appointments = allAppointments;
        console.log("Total Appointments Count:", allAppointments.length);
      } catch (error) {
        EventBus.emit("showToast", {
          type: "error",
          message: error,
          toastId: "00001",
        });
        console.error("Error fetching appointments:", error);
      }
    },

    getAppointmentdb() {
      if (this.appointmentLoading || this.appointmentAllLoaded) return;

      this.appointmentLoading = true;
      let filter = [
        {
          property: "propertyId",
          value: this.propertyDetailObj.propertyId,
          operator: FilteringOperators.STRING_EQUAL,
        },
      ];

      let index = 0;
      for (const calendar of this.selectedCalendars) {
        filter.push({
          property: "calendarId",
          value: calendar.id,
          operator: FilteringOperators.STRING_EQUAL,
          group: "calendar",
          groupingOperator: index === 0 ? "AND" : "OR",
        });
        index++;
      }

      const options = {
        data: {
          skip: this.appointmentSkip,
          limit: this.appointmentLimit,
          descending: false,
          filterData: filter,
          orderFields: ["createdAt desc"],
        },
      };
      Service.getAppointmentsdb(
        options,
        (response) => {
          // this.appointments = response.data;
          const newItems = response.data;
          if (newItems.length < this.appointmentLimit) {
            this.appointmentAllLoaded = true; // No more data to load
          }
          this.appointments.push(...newItems);
          this.appointmentSkip += this.appointmentLimit;
          this.appointmentLoading = false;
        },
        (error) => {
          console.error("Appointment list getting error", error);
          this.appointmentLoading = false;
        }
      );
    },
    createEvent(dbresponse, eventData, datetimeStart, datetimeEnd) {
      this.dialogVisible = true;
      // Combine start date and time into ISO format
      // let datetimeStart = `${eventData.startDate}T${eventData.startTime}:00`;
      // const currentTime = new Date().toLocaleString("en-US", {
      //   timeZone: "Asia/Colombo",
      // });

      // if (new Date(datetimeStart).getTime() < new Date(currentTime).getTime()) {
      //   EventBus.emit("showToast", {
      //     type: "error",
      //     message: "Selected time is in the past or now.",
      //     toastId: "00003",
      //   });
      //   return;
      // }
      // const date = new Date(datetimeStart);

      // date.setTime(date.getTime() + 3600000 * 6.5);
      // date.setTime(date.getTime() + 3600000 * 5.5 + 60000 * 45);

      // let datetimeEnd = eventData.endTime
      //   ? `${eventData.startDate}T${eventData.endTime}:00`
      //   : date.toISOString().slice(0, 19).replace("T", "T");

      // if (new Date(datetimeStart).getTime() > new Date(datetimeEnd).getTime()) {
      //   EventBus.emit("showToast", {
      //     type: "error",
      //     message: "Invalid End Time",
      //     toastId: "00003",
      //   });
      //   return;
      // }

      const options = {
        calendarId: eventData.selectedCalendar
          ? eventData.selectedCalendar
          : this.calendarId,
        data: {
          summary: eventData.title, // Event title
          description: `${this.propertyDetailObj.propertyId}:\n`+`${eventData.description}`, // Event description
          start: {
            dateTime: datetimeStart, // Replace with dynamic start time
            timeZone: "Asia/Colombo", // Adjust timezone as needed
          },
          end: {
            dateTime: datetimeEnd, // Replace with dynamic end time
            timeZone: "Asia/Colombo", // Adjust timezone as needed
          },
          ...(eventData.requestObj.locationLatitude &&
            eventData.requestObj.locationLongitude && {
              location: `https://maps.google.com/?q=${eventData.requestObj.locationLatitude},${eventData.requestObj.locationLongitude}`,
            }),
          // location:  this.eventData.requestObj.province +
          // " " +
          // this.eventData.requestObj.district +
          // "  " +
          // this.eventData.requestObj.locationCity +
          // " " +
          // this.eventData.requestObj.dsDivision ,
          ...(eventData.inviteesList?.length > 0 && {
            attendees: eventData.inviteesList,
          }),
          // sendUpdates: "all"
        },
      };
      console.log(eventData.requestObj);
      console.log(JSON.stringify(options));
      Service.createEvent(
        options,
        (response) => {
          console.log("Event created:", response);
          this.createCommunicationTrailAppointment(
            dbresponse.appointmentId,
            dbresponse.appointmentType,
            dbresponse.startDateTime
          );

          EventBus.emit("showToast", {
            type: "success",
            message: "Successfully created the calendar event",
            toastId: "00002",
          });
          try {
            this.$refs.childRef.resetForm();
          } catch (error) {
            EventBus.emit("showToast", {
              type: "error",
              message: error,
              toastId: "00002",
            });
            this.loading = false;
            console.error("Error resetting form:", error);
          }

          // this.dialogVisible = false;
          // this.fetchAppointments();
          this.clearAppomentpageination();
          this.getAppointmentdb();

          if (this.newEntryUserType === "Buyer") {
            console.log("BeforecreateDBEntrey");
            this.createDBEntrey(eventData, response.data);
            if (eventData.title != "Lease Agreement Appointment") {
              this.$refs.childRef.closePanal();
              this.$refs.childRef.clearAddBuyer();
            }
          }
        },
        (error) => {
          this.deleteAppointment(dbresponse.appointmentId);
          EventBus.emit("showToast", {
            type: "error",
            message:
              "Calendar appointment has not been created. Please try again in a few seconds.",
            toastId: "00003",
          });
this.loading = false;
          console.log("Error creating event:", error);
        }
      );
      // this.dialogVisible = false;
      // this.$refs.childRef.resetForm();
    },
    createDBEntrey(eventData, response) {
      console.log("createDBEntreyStart", eventData, response);
      console.log("apoinmentType", eventData.appointmentType);

      try {
        console.log("TRY_CATCH");
        var tempOptions = null;
        if (eventData.appointmentType === "Accompanied") {
          tempOptions = {
            data: {
              pid: eventData.pid,
              buyerId: eventData.buyerId,
              sellerId: eventData.sellerId,
              name: "appointment",
              data: {
                summary: response.summary,
                description: response.description,
                buyerMsg: eventData.buyerMsg,
                sellerMsg: eventData.sellerMsg,
                startTime: Math.floor(new Date(response.start.dateTime) / 1000),
                endTime: Math.floor(new Date(response.end.dateTime) / 1000),
                location: response.location,
                attendees: response.attendees,
                type: eventData.appointmentType,
                accompaniedInfo: {
                  isDateSet: eventData.accompaniedInfo.isDateSet,
                  isLandlordAvaliable:
                    eventData.accompaniedInfo.isLandlordAvaliable,
                  isTenantAvailable:
                    eventData.accompaniedInfo.isTenantAvailable,
                  isFieldOfficerAvailable:
                    eventData.accompaniedInfo.isFieldOfficerAvailable,
                  fieldOfficer: eventData.accompaniedInfo.fieldOfficer,
                  isKeyWithUs: eventData.accompaniedInfo.isKeyWithUs,
                  isKeyWithLandlord:
                    eventData.accompaniedInfo.isKeyWithLandlord,
                },
                isLandlordTenantsContactsChecked:
                  eventData.isLandlordTenantsContactsChecked,
                isPropertyRefIdChecked: eventData.isPropertyRefIdChecked,
                isGooglePinChecked: eventData.isGooglePinChecked,
                landlordConfirmedViaEmail: eventData.landlordConfirmedViaEmail,
                tenantConfirmedViaEmail: eventData.tenantConfirmedViaEmail,
                fieldOfficerConfirmedViaEmail:
                  eventData.fieldOfficerConfirmedViaEmai,
                fieldOfficerConfirmedViaMobile:
                  eventData.fieldOfficerConfirmedViaMobile,
                landlordConfirmedViaMobile:
                  eventData.landlordConfirmedViaMobile,
                tenantConfirmedViaMobile: eventData.tenantConfirmedViaMobile,
                appointmetStatus: eventData.tenantConfirmedViaMobile,
              },
            },
          };
        } else if (eventData.appointmentType === "Unaccompanied") {
          tempOptions = {
            data: {
              pid: eventData.pid,
              buyerId: eventData.buyerId,
              sellerId: eventData.sellerId,
              name: "appointment",
              data: {
                summary: response.summary,
                description: response.description,
                buyerMsg: eventData.buyerMsg,
                sellerMsg: eventData.sellerMsg,
                startTime: Math.floor(new Date(response.start.dateTime) / 1000),
                endTime: Math.floor(new Date(response.end.dateTime) / 1000),
                location: response.location,
                attendees: response.attendees,
                type: eventData.appointmentType,
                unaccompaniedInfo: {
                  tenantName: eventData.unaccompaniedInfo?.tenantName || "",
                  isTenantNameChecked:
                    eventData.unaccompaniedInfo?.isTenantNameChecked || false,
                  tenantNIC: eventData.unaccompaniedInfo?.tenantNIC || "",
                  isTenantNICChecked:
                    eventData.unaccompaniedInfo?.isTenantNICChecked || false,
                  vehicleNumber:
                    eventData.unaccompaniedInfo?.vehicleNumber || "",
                  isVehicleNumberChecked:
                    eventData.unaccompaniedInfo?.isVehicleNumberChecked ||
                    false,

                  landlordInformed: {},

                  isLandlordInformed:
                    eventData.unaccompaniedInfo?.isLandlordInformed || false,
                  isTenantInformed:
                    eventData.unaccompaniedInfo?.isTenantInformed || false,
                  tenantInformed:
                    eventData.unaccompaniedInfo?.tenantInformed || "",
                },

                isLandlordTenantsContactsChecked:
                  eventData.isLandlordTenantsContactsChecked,
                isPropertyRefIdChecked: eventData.isPropertyRefIdChecked,
                isGooglePinChecked: eventData.isGooglePinChecked,
                landlordConfirmedViaEmail: eventData.landlordConfirmedViaEmail,
                tenantConfirmedViaEmail: eventData.tenantConfirmedViaEmail,
                fieldOfficerConfirmedViaEmail:
                  eventData.fieldOfficerConfirmedViaEmai,
                fieldOfficerConfirmedViaMobile:
                  eventData.fieldOfficerConfirmedViaMobile,
                landlordConfirmedViaMobile:
                  eventData.landlordConfirmedViaMobile,
                tenantConfirmedViaMobile: eventData.tenantConfirmedViaMobile,
                appointmetStatus: eventData.tenantConfirmedViaMobile,
              },
            },
          };
        } else {
          tempOptions = {
            data: {
              pid: eventData.pid,
              buyerId: eventData.buyerId,
              sellerId: eventData.sellerId,
              name: "transactionCoordination",
              data: {
                transactionDetails: {
                  startTime: new Date(
                    response.start.dateTime
                  ).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  }),
                  endTime: new Date(response.end.dateTime).toLocaleTimeString(
                    "en-US",
                    {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    }
                  ),
                  date: eventData.startDate,
                  venue: response.location,
                  title: response.summary,
                  description: response.description,
                  inviteesList: response.attendees,
                  appointmentType: eventData.appointmentType,
                },
                // isSharedConfirmationEmail: false,
                // isPaymentCollected: false,
                // paymentCollectedAmount: 0,
                // paymentCollectedDate: null,
                // isInvoicesGenerated: false,
                // isCommissionAgreementDetailsShared: false,
                // isLandlordPaymentDone: false,
                // isPostTransactionFollowupDone: false,
                // lesserEmailWithTags: null,
                // lesserEmailText: null,
                // lesseeEmailWithTags: null,
                // lesseeEmailText: null,
              },
            },
          };
        }
        const options = tempOptions;
        console.log("OPTIONS1111", options);
        Service.AddAppointmentEvent(
          options,
          (response) => {
            console.log("createDBEntrey");
            console.log(response);
            if (eventData.title === "Lease Agreement Appointment") {
              this.$refs.childRef.openTransactionCoordination =
                "transactionCoordination";
              this.$refs.childRef.loadWorkflow("transactionCoordination");
              EventBus.emit("get-lease-agreement-appointment-details");
            } else {
              this.$refs.childRef.getWorkFlows("appointment");
            }
          },
          (error) => {
            this.loading = false;
            console.log("createDBEntreyError");
            EventBus.emit("showToast", {
              type: "error",
              message: error,
              toastId: "00001",
            });
          }
        );
      } catch (error) {
        console.log("ERROR", error);
        this.loading = false;
      }
    },

    getCalendarIdBySummary(summary) {
      const calendar = this.calendarList.find(
        (calendar) => calendar.summary.toLowerCase() === summary.toLowerCase()
      );
      // this.selectedCalendar = calendar;
      this.calendar = calendar;
      this.selectedCalendars = [calendar]; // 👈 pre-select
      return calendar ? calendar.id : null; // Return the ID or null if not found
    },

    /*==================================================================================*/
    changeTab(type) {
      // console.log("type", type);
     
      
      this.activeListTab = type;
    },
    // formattedAppointment(appointment) {
    //   return {
    //     date: appointment.start.dateTime
    //       ? new Date(appointment.start.dateTime).toLocaleDateString("en-CA")
    //       : appointment.start.date,
    //     time: appointment.start.dateTime
    //       ? new Date(appointment.start.dateTime).toLocaleTimeString([], {
    //           hour: "2-digit",
    //           minute: "2-digit",
    //         })
    //       : "All Day",
    //   };
    // },

    formattedAppointment(appointment) {
      return {
        date: appointment.startDateTime
          ? new Date(
              appointment.startDateTime < 1e12
                ? appointment.startDateTime * 1000
                : appointment.startDateTime
            ).toLocaleDateString("en-CA")
          : "-",
        time: appointment.startDateTime
          ? new Date(
              appointment.startDateTime < 1e12
                ? appointment.startDateTime * 1000
                : appointment.startDateTime
            ).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })
          : "All Day",
      };
    },
    statusChanged(status) {
      if (status) {
        this.getCommunicationTrailsCount();
      }
    },
    isMediaTypePresent(mediaType) {
      return this.selectedCommunicationTrailEntry.attachments.some(
        (doc) => doc.mediaType === mediaType
      );
    },

    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },

    handleMediaPreview(docId, type) {
      this.selectedMedia.type = type;
      this.selectedMedia.src = this.getMedia(docId, false);
      // if (type === "audio") {

      //   this.loadAndPlay();

      //   // Play the audio immediately when clicked
      //   // this.$nextTick(() => {
      //   //   const audioElement = this.$refs.dialogAudioPlayer;
      //   //   if (audioElement) {
      //   //     audioElement.play();
      //   //   }
      //   // });
      // }
      this.mediaPreviewDialog = true;
    },
    groupAttachments(attachments) {
      if (!attachments || attachments.length === 0) {
        // Return an empty object if attachments is null/undefined or empty
        return {};
      }
      return attachments.reduce((acc, att) => {
        acc[att.mediaType] = (acc[att.mediaType] || 0) + 1;
        console.log(acc);
        return acc;
      }, {});
    },
    groupByActionAt(data) {
      const grouped = data.reduce((acc, item) => {
        const date = new Date(item.actionAt * 1000).toISOString().split("T")[0]; // Extract just the date part

        if (!acc[date]) {
          acc[date] = []; // Initialize an array if key doesn't exist
        }
        acc[date].push(item); // Add the current item to the group
        return acc;
      }, {});

      // Sort the objects inside each group by "createdAt"
      // Object.keys(grouped).forEach((date) => {
      //   grouped[date].sort((a, b) => a.actionAt - b.actionAt);
      // });
      Object.keys(grouped).forEach((date) => {
        grouped[date].sort((a, b) => b.actionAt - a.actionAt);
      });

      // Sort the keys (dates) in descending order
      // const sortedKeys = Object.keys(grouped).sort(
      //   (a, b) => new Date(b) - new Date(a)
      // );
      const sortedKeys = Object.keys(grouped).sort(
        (a, b) => new Date(a) - new Date(b)
      );

      // Rebuild the object with sorted keys
      let sortedGrouped = {};
      sortedKeys.forEach((key) => {
        sortedGrouped[key] = grouped[key];
      });

      //Reverse the object
      sortedGrouped = Object.keys(sortedGrouped)
        .reverse()
        .reduce((acc, key) => {
          acc[key] = sortedGrouped[key];
          return acc;
        }, {});

      return sortedGrouped;
    },

    getReadableDateTime(timestamp) {
      // const commonFunctions = new CommonFunctions();
      return CommonFunctions.getReadableDateTime(timestamp);
    },
    getReadableTime(timestamp) {
      return CommonFunctions.getReadableTime(timestamp);
    },

    addNewCommunicationTrailEntry() {
      this.selectedCommunicationTrailEntry = null;
      this.newCommunicationTrailEntry = {
        date: new Date(),
        message: `${CommunicationTrailStateEnums.PROMO} - 1`,
      };
    },

    triggerFileInput(refName) {
      this.$refs[refName].click();
    },
    // handleFileUpload(event, type) {
    //   const file = event.target.files[0];
    //   if (file) {
    //     console.log(`Uploaded ${type}:`, file);
    //     // Add your upload handling logic here
    //   }
    // },

    handleCreate(eventData) {
      if( !this.calendarId && eventData.calendarList.length > 0){
      
        this.calendarList=eventData.calendarList;
        const defaulCalendarName = globals.DEFAULT_CALENDAR;
        this.calendarId = this.getCalendarIdBySummary(
            defaulCalendarName
            // "cal-prop-web"
          );

      }

   
      if (this.calendarId) {
        this.createAppointment(eventData, "Seller-Sellf");
      }else{
        console.error("Calender ID could not be found.")
        this.Alert.error(
            "Something went wrong.",
            true
          );

      }
    },
    // handleSelectedCalandar(selectedCalendar){
    // this.selectedCalandar=selectedCalendar;
    // },

    handleCreateBuyerAppointment(eventData) {
      console.log("handleCreateBuyerAppointment");
      console.log(eventData);

      if (this.calendarId) {
        this.createAppointment(eventData, "Buyer-Appointment");
      }
    },
    handleCreateLeaseAgreementAppointment(eventData) {
      console.log("handleCreateLeaseAgreementAppointment");
      console.log(eventData);

      if (this.calendarId) {
        this.createAppointment(eventData, "Buyer-LeaseAgreement");
      }
    },

    handleAdd() {
      if (this.action.type === "Call Recording") {
        this.updateRecordingSate();
      }
      this.createCommunicationTrail();
      this.clearDocumnts();
    },
    handleUpdate() {
      this.updateCommunicationTrail();
      this.clearDocumnts();
    },
    clearDocumnts() {
      this.selectedCommunicationTrailEntry = null;
      this.resetKey += 1;
      this.attachment = "image";
      this.action = null;
      this.comment = "";
      this.actionTime = Math.floor(new Date().getTime() / 1000);
      this.selectedLocation = "";
      this.attachments = [];
      this.newEntryUserType = CommunicationTrailStateEnums.SELLER;
      this.updatedOn = false;
      this.newCommunicationTrailEntry = null;
      this.selectedBuyer = null;
    },
    removeAttachment(index) {
      this.attachments.splice(index, 1);
    },

    handleAction(action) {
      this.action = action;

      if (
        this.action?.type === "Call Recording" &&
        this.action.selectedCaller
      ) {
        // console.log(this.action.selectedCaller.recordingFile);
        this.uploadImage(this.action.selectedCaller?.recordingFile, "audio");
      }
    },
    handleComment(comment) {
      this.comment = comment;
      console.log(this.comment);
    },
    handleActionTime(actionTime) {
      this.actionTime = new Date(actionTime).getTime() / 1000;
      console.log(this.actionTime);
    },
    getEnrty() {
      console.log(this.selectedCommunicationTrailEntry);
      this.attachments = this.selectedCommunicationTrailEntry.attachments;
      this.newEntryUserType = this.selectedCommunicationTrailEntry.type;
      this.action = { type: this.selectedCommunicationTrailEntry.type };
    },
    setPopertiBuyerList(data) {
      console.log(data);
    },

    getPopertiBuyerList() {
      
      const options = {
        id: this.propertyDetailObj.pid,
        data: {},
      };

      Service.getPopertiBuyerList(
        options,
        (response) => {
          console.log(response.data);
          this.buyerList = response.data.map((buyer) => ({
            buyerId: buyer.buyerId,
            buyerEmails: buyer.emails,
            displayText: `${buyer.salutation}${buyer.fullName} - ${buyer.mobileNumber}`,
            idNumber: buyer.idNumber,
            idType: buyer.idType,
            salutation: buyer.salutation,
          }));
          // this.buyerList = JSON.parse(JSON.stringify(response.data));
          // console.log("@@@@@@@@@", this.buyerList);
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

    createCommunicationTrail() {
      this.setProcessing(true);
      const options = {
        data: {
          propertyId: this.propertyDetailObj.pid,
          type: this.newEntryUserType,
          // ownerId: this.propertyDetailObj.sellerId,

          // ownerName: this.propertyDetailObj.sellerName,
          ownerId:
            this.newEntryUserType === "Seller"
              ? this.propertyDetailObj.sellerId
              : this.newEntryUserType === "Buyer"
              ? this.selectedBuyer.buyerId
              : this.getUser.id,
          ownerName:
            this.newEntryUserType === "Seller"
              ? this.propertyDetailObj.sellerName
              : this.newEntryUserType === "Buyer"
              ? this.selectedBuyer.displayText.split(" - ")[0]
              : this.user.fullName,
          action: this.action.type,
          comment: this.comment,
          actionAt: this.actionTime,
          attachments: this.attachments,

          //  [
          //   {
          //     documentId: "ad4d7dba-12db-49f4-a76b-46cbe5ee8cbf",
          //     referenceId: "AU_0000000004",
          //     name: "Plan",
          //     description: "Plan",
          //     type: "APARTMENT_SELL",
          //     accepted: false,
          //     received: false,
          //     sortIndex: 0
          //   }
          // ],
        },
      };

      console.log(options.data);
      // this.setProcessing(false);

      Service.createCommunicationTrail(
        options,
        (response) => {
          console.log(response);
          this.getCommunicationTrailsCount();
          this.setProcessing(false);
        },
        (error) => {
          console.log(error);
          EventBus.emit("showToast", {
            type: "error",
            message: error.response.data.fault.description,
            toastId: "00002",
          });
          this.setProcessing(false);
        }
      );
      this.clearDocumnts();
    },
    createCommunicationTrailAppointment(id, action, time) {
      console.log(this.newEntryUserType);
      let comment ="";
      if(this.newEntryUserType === 'Buyer'){
        comment =`Appointment Date : ${this.getReadableDateTime(time)} \n Buyer : ${this.selectedBuyer.displayText}`;

      }else{
        comment = `Appointment Date : ${this.getReadableDateTime(time)}`;
      }    
      const options = {
        data: {
          propertyId: this.propertyDetailObj.pid,
          type: "Appointment",
          ownerId: id,
          ownerName: "Appointment Created",
          action: action,
          comment:comment,
          actionAt: Math.floor(new Date().getTime() / 1000),
          attachments: [],
        },
      };
      console.log(options.data);
      this.setProcessing(false);

      Service.createCommunicationTrail(
        options,
        (response) => {
          console.log(response);
          this.getCommunicationTrailsCount();
          this.loading = false;
        },
        (error) => {
          console.error(error);
          this.loading = false;
          EventBus.emit("showToast", {
            type: "error",
            message: error.response.data.fault.description,
            toastId: "00002",
          });
        }
      );
    },
    updateCommunicationTrail() {
        
      console.log(this.action.type);
      this.setProcessing(true);
      const options = {
        data: {
          communicationTrailId:
            this.selectedCommunicationTrailEntry.communicationTrailId,
          propertyId: this.propertyDetailObj.pid,
          type: this.newEntryUserType,
          ownerId:
            this.newEntryUserType === "Seller"
              ? this.propertyDetailObj.sellerId
              : this.newEntryUserType === "Buyer"
              ? this.selectedCommunicationTrailEntry.ownerId
              : this.getUser.id,
          ownerName:
            this.newEntryUserType === "Seller"
              ? this.propertyDetailObj.sellerName
              : this.newEntryUserType === "Buyer"
              ? this.selectedCommunicationTrailEntry.ownerName
              : this.user.fullName,
          action: this.action.type,
          comment: this.comment,
          actionAt: new Date(this.actionTime).getTime(),
          attachments: this.attachments,
        },
      };

      // this.setProcessing(false);

      console.log(this.selectedCommunicationTrailEntry);

      Service.updateCommunicationTrail(
        options,
        (response) => {
          console.log(response);
          this.getCommunicationTrailsCount();
          this.setProcessing(false);
        },
        (error) => {
          console.log(error);
          EventBus.emit("showToast", {
            type: "error",
            message: error.response.data.fault.description,
            toastId: "00002",
          });
          this.setProcessing(false);
        }
      );
      this.clearDocumnts();
    },

    //API calls

    getCommunicationTrailsCount() {
    this.loading=true;
      
      const options = {
        data: {
          filterData: [
            {
              property: "propertyId",
              value: this.propertyDetailObj.pid,
              operator: "CONTAINS",
            },
          ],
        },
      };

      Service.getCommunicationTrailsCount(
        options,
        (response) => {
          this.getCommunicationTrailsList(response.data.count);
          
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00001",
          });
           this.loading=false;
        }
      );
    },

    getCommunicationTrailsList(totalCount) {
    this.loading=true;
      const options = {
        data: {
          skip: 0,
          limit: totalCount,
          descending: false,
          filterData: [
            {
              property: "propertyId",
              value: this.propertyDetailObj.pid,
              operator: "CONTAINS",
            },
          ],
          orderFields: ["createdAt desc"],
        },
      };

      Service.getCommunicationTrailsList(
        options,
        (response) => {
          this.communicationTrailData = this.groupByActionAt(response.data);

          console.log(
            "Com Trail List>>>>",
            typeof this.communicationTrailData,
            " = ",
            this.communicationTrailData.length
          );
          this.loading=false;
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00001",
          });
          this.loading=false;
          console.log("error", error);
        }
      );
    },
    createAppointment(eventData, AppoinmentType) {
      const appointmentTypeMap = {
        "Buyer-Appointment": "Buyer Appointment",
        "Buyer-LeaseAgreement": "Buyer Appointment-LeaseAgreement",
      };

      let datetimeStart = `${eventData.startDate}T${eventData.startTime}:00`;
      const currentTime = new Date().toLocaleString("en-US", {
        timeZone: "Asia/Colombo",
      });

      if (new Date(datetimeStart).getTime() < new Date(currentTime).getTime()) {
        EventBus.emit("showToast", {
          type: "error",
          message: "Selected time is in the past or now.",
          toastId: "00003",
        });
        return;
      }
      const date = new Date(datetimeStart);

      // date.setTime(date.getTime() + 3600000 * 6.5);
      date.setTime(date.getTime() + 3600000 * 5.5 + 60000 * 45);

      let datetimeEnd = eventData.endTime
        ? `${eventData.startDate}T${eventData.endTime}:00`
        : date.toISOString().slice(0, 19).replace("T", "T");

      if (new Date(datetimeStart).getTime() > new Date(datetimeEnd).getTime()) {
        EventBus.emit("showToast", {
          type: "error",
          message: "Invalid End Time",
          toastId: "00003",
        });
        return;
      }

      const options = {
        data: {
          propertyId: this.propertyDetailObj.propertyId,
          calendarId: eventData.selectedCalendar
            ? eventData.selectedCalendar
            : this.calendarId,
          summary: eventData.title,
          description: `${this.propertyDetailObj.propertyId}:${eventData.description}`,
          sellerMsg: `${eventData.sellerMsg}`,
          buyerMsg: `${eventData.buyerMsg}`,
          timeZone: "Asia/Colombo",
          startDateTime: new Date(datetimeStart).getTime() / 1000,
          endDateTime: new Date(datetimeEnd).getTime() / 1000,
          location:
            eventData.requestObj.locationLatitude &&
            eventData.requestObj.locationLongitude
              ? `https://maps.google.com/?q=${eventData.requestObj.locationLatitude},${eventData.requestObj.locationLongitude}`
              : this.noLocationMsg,

          attendees: eventData.inviteesList
            ? eventData.inviteesList.map((invitee) => ({
                ...invitee,
                role: invitee.role || "",
              }))
            : [],
          eventType: "default",
          creator: sessionStorage.getItem("userEmail"),
          organizer: eventData.selectedCalendar
            ? eventData.selectedCalendar
            : this.calendarId,
          roleType: this.newEntryUserType,
          appointmentType:
            AppoinmentType === "Buyer-Appointment"
              ? `${appointmentTypeMap[AppoinmentType]}-${eventData.appointmentType}`
              : appointmentTypeMap[AppoinmentType] ||
                `${this.newEntryUserType} Appointment`,
        },
      };
      this.loading = true;
      console.log("BEFORE APPOINMENT CREATE DATA_____",options);
      Service.createAppointment(
        options,
        (response) => {
          console.log(response);
          this.createEvent(
            response.data,
            eventData,
            datetimeStart,
            datetimeEnd
          );
        },
        (error) => {
          this.loading = false;
          EventBus.emit("showToast", {
            type: "error",
            message:
              "Calendar appointment has not been created. Please try again in a few seconds.",
            toastId: "00002",
          });
          console.error("Appointment Crate error", error);
        }
      );
    },

    deleteAppointment(appoimentId) {
      const options = {
        id: appoimentId,
        data: {},
      };

      Service.deleteAppointment(
        options,
        (response) => {
          console.log("Appointment deleted successfuly", response);
        },
        (error) => {
          console.error("Error Deleting Appointment", error);
        }
      );
    },

    // handleFileUpload(e, mediaType, type = "UPLOAD") {
    //   var files = e.target.files || e.dataTransfer.files;

    //   if (!files.length) return;
    //   const element = files[0];
    //   const reader = new FileReader();
    //   reader.onload = () => {
    //     // if (CommonFunctions.isAllowedMediaType(element, "IMAGE_DOCUMENT")) {
    //     if (type == "UPLOAD") this.uploadImage(element, mediaType);
    //     else if (type == "REPLACE") this.replaceImage(element, mediaType);
    //     // } else {
    //     //   this.Alert.error(
    //     //     "Only support for ( image/png, image/jpg, image/jpeg )",
    //     //     true
    //     //   );
    //     // }
    //   };
    //   reader.readAsDataURL(element);
    // },

    handleFileUpload(e, mediaType, type = "UPLOAD") {
      const files = Array.from(e.target.files || e.dataTransfer.files); // Convert FileList to Array

      if (!files.length) return;

      files.forEach((file) => {
        // console.log(file.name, file.type);
        const reader = new FileReader();
        reader.onload = () => {
          // Add media type checks here if needed
          if (type === "UPLOAD") {
            this.uploadImage(file, mediaType);
          } else if (type === "REPLACE") {
            this.replaceImage(file, mediaType);
          }
        };
        reader.readAsDataURL(file);
      });
      document.getElementById("attachmentAddButton").scrollIntoView();
      // Reset the input so that re-selecting the same files triggers the change event again
      e.target.value = "";
    },

    getMediaType(file) {
      return CommonFunctions.getMediaType(file);
    },

    uploadImage(image, mediaType) {
      this.setProcessing(true);
      this.uploading = true;
      let formData = new FormData();
      formData.append("name", image.name.slice(0, 17) + "...");
      formData.append("description", "sample description");
      if (image) {
        formData.append("file", image);
        formData.append("mediaType", mediaType);
      }
      formData.append("type", "COM_TRAIL_DOC");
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

            this.attachments.push(obj);
            console.log(this.attachments);
            this.setProcessing(false);
            this.uploading = false;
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

    replaceImage(image, mediaType) {
      this.setProcessing(true);
      let formData = new FormData();
      formData.append("name", "sample");
      formData.append("description", "sample description");
      if (image) {
        formData.append("file", image);
        formData.append("mediaType", mediaType);
      }
      formData.append("type", "COM_TRAIL_DOC");
      const options = {
        data: formData,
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

    underScoreRemove(item) {
      return CommonFunctions.underScoreRemove(item);
    },

    getMedia(docId, isThumb) {
      const options = {
        isThumb: isThumb,
        id: docId,
      };

      return Service.getMedia(options) + "&random=" + Math.random();
    },
    // getAppointmentsList() {
    //   const options = {
    //     data: {},
    //   };

    //   Service.getAppointmentsList(
    //     options,
    //     (response) => {
    //       this.appointments = response.data.items;
    //     },
    //     (error) => {
    //       EventBus.emit("showToast", {
    //         type: "error",
    //         message: error,
    //         toastId: "00001",
    //       });
    //       console.log("error", error);
    //     }
    //   );
    // },
    filterEventsByDate(events, selectedDate) {
      return events.filter((event) => {
        const startDate = event.start?.dateTime
          ? new Date(event.start.dateTime).toISOString().split("T")[0]
          : event.start?.date; // Use 'date' if 'dateTime' is not available
        const endDate = event.end?.dateTime
          ? new Date(event.end.dateTime).toISOString().split("T")[0]
          : event.end?.date;

        // Check if the selected date falls within the event's date range
        return selectedDate >= startDate && selectedDate <= endDate;
      });
    },
    getLastSegment(description) {
      // Split the description by ":" and return the last segment
      const segments = description.split(":");
      return segments.length > 1
        ? segments[segments.length - 1].trim()
        : description;
    },
    updateRecordingSate() {
      const options = {
        id: this.action.selectedCaller.recordingId,
        data: {
          attach: true,
        },
      };

      Service.updateRecodingState(
        options,
        (response) => {
          console.log(
            "updated the Sate of Recording " + response.data.recordingId
          );
        },
        (error) => {
          console.log("error", error);
        }
      );
    },
    getUserDetails() {
      const options = {
        id: this.getUser.id,
      };
      // console.log("USERRRRRRRRRRRR---",this.getUser.type);

      if (this.getUser.type === UserTypeEnums.AGENT) {
        Service.getAgent(
          options,
          (response) => {
            this.user = response.data;
            console.log(this.user);
          },
          (error) => {
            console.log("error", error);
          }
        );
      } else {
        Service.getStaff(
          options,
          (response) => {
            this.user = response.data;
            console.log(this.user);
          },
          (error) => {
            console.log("error", error);
          }
        );
      }
    },
    testMethod() {
      console.log("this is a test method");
    },

    getChipColor(type, action) {
      if (type === "Buyer") {
        const res = buyerActions.find((item) => item.action === action);
        if (res) {
          return res.color;
        }
      } else if (type === "Seller") {
        const res = sellerActions.find((item) => item.action === action);
        if (res) {
          return res.color;
        }
      } else if (type === "Self") {
        const res = this.selfActions.find((item) => item.action === action);
        if (res) {
          return res.color;
        }
      }
      return "#37474f";
    },

    async loadAndPlay() {
      // this.setProcessing(true);
      this.loadingAudio = true; // show spinner
      try {
        const url = this.selectedMedia.src;

        const file = await this.urlToFile(url, "audio.mp3", "audio/mpeg");
        const blobUrl = URL.createObjectURL(file);

        const audio = this.$refs.dialogAudioPlayer;

        audio.src = blobUrl;
        audio.load(); // Ensures audio is reloaded before playing

        // Optionally auto-play after load:
        // await audio.play();
      } catch (error) {
        console.error("Error loading audio:", error);
      } finally {
        this.loadingAudio = false;
        // this.setProcessing(false);
      }
    },

    async urlToFile(url, filename, mimeType) {
      const response = await fetch(url);
      const blob = await response.blob();
      return new File([blob], filename, { type: mimeType });
    },
    onClendarSelectClick(){
   
    if(!(this.calendarList.length >0)){
     
      this.initializeGapi();
    }
  }
  },
  
};
</script>

<style scoped>
.selectedNewEntryUserType {
  background-color: rgb(95, 158, 160);
}

custom-combobox-container {
  margin: 10px;
}

.custom-combobox {
  margin-bottom: 10px;

  padding: 3px;
  font-size: 14px;
  border: 1px solid #ccc;
  border-radius: 4px;
  background-color: #fff;
  height: 30px;
}

.custom-combobox:focus {
  outline: none;
  border-color: balck;
}

.custom-combobox option {
  padding: 25px;
}

.appointment-list {
  background-color: #e3f2fd;
  /* Light blue background similar to your sample */
  margin-top: 5px;
  border-radius: 8px;
}

.appointment-item {
  margin: 5px;
  padding: 3px;
  background-color: #ffffff;
  border-radius: 10px !important;
  border: 1px solid #8080804f;
}

/* .appointment-item:hover {
background-color: #d5f3fa;
} */
.appointment-item:hover {
  background-color: #f5f5f5;
  /* Optional: hover effect */
  cursor: pointer;
}

.appointment-list-title {
  padding-left: 15px;
}

.date-group {
  border-radius: 10px;
  border: 1px solid #8080804f;
  margin-top: 1px;
}

.caller-item {
  cursor: pointer;
  transition: background-color 0.3s ease-in-out;
  background-color: #f0f0f0;
}

.caller-item:hover {
  background-color: #f0f0f0;
}

.fullscreen-loader {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(255, 255, 255, 0.7);
  /* Optional light overlay */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  /* Make sure it’s above other content */
}

.audio-spinner {
  top: 10px;
  bottom: 10px;
  /* adjust based on your browser’s progress bar height */
  left: 50%;

  z-index: 5;
}

.spinner {
  /* top :50%; */

  left: 50%;
}

.top-right-dialog {
  position: fixed;

  top: 10px;
  width: auto;
  width: 280px;
}

.selected-appointment {
  background-color: #e3f2fd;
  /* Light blue background */
  border-left: 5px solid #1976d2;
  /* Blue accent border */
}
</style>
