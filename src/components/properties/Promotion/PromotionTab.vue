<template>
  <v-form
    ref="formPromotion"
    style="display: flex; flex-direction: column; flex: 1 0 auto"
  >
    <v-row class="mx-0 mb-0">
      <v-col class="pa-0" style="display: flex; flex-direction: column">
        <v-row
          class="rowContainerWrapper py-2 mt-1"
          style="
            display: flex;
            flex: 0;
            justify-content: end;
            align-items: center;
          "
          v-if="!isSTAFF"
        >
          <v-btn
            @click="cancel"
            class="main-txt-color-class"
            variant="outlined"
            style="
              font-weight: 600;
              display: flex;
              background-color: white;
              border-color: #e6e8eb;
            "
            :disabled="!isPromotionChanged"
          >
            <v-icon class="mr-3">mdi-window-close</v-icon>
            Cancel
          </v-btn>
          <v-btn
            v-if="
              item.promotionId != 1 &&
              !(
                promotionObj.checklist.readyToPublish ||
                promotionObj.checklist.readyToPost
              ) &&
              canUpdate
            "
            @click="deletePromotion"
            class="main-txt-color-class"
            variant="outlined"
            style="
              font-weight: 600;
              display: flex;
              background-color: white;
              border-color: #e6e8eb;
            "
          >
            <v-icon class="mr-3">mdi-delete</v-icon>
            Delete
          </v-btn>
          <v-btn
            @click="actionButtonClicked"
            variant="outlined"
            style="
              font-weight: 600;
              display: flex;
              background-color: white;
              border-color: #e6e8eb;
              color: #556b78;
            "
            :disabled="!isPromotionChanged"
          >
            <v-icon class="mr-3">mdi-content-save</v-icon>
            {{ item.promotionId != 1 ? "Update" : "Save" }}
          </v-btn>
        </v-row>
        <v-row
          class="rowContainerWrapper py-0 mt-1"
          style="
            display: flex;
            flex: 0;
            justify-content: end;
            align-items: center;
          "
          v-if="!isSTAFF && isLatest && item.promotionId != 1"
        >
          <v-btn
            @click="
              (showAddToCommunicationTrailDrawer =
                !showAddToCommunicationTrailDrawer),
                initializeGapi()
            "
            class="main-txt-color-class"
            variant="outlined"
            style="
              font-weight: 600;
              display: flex;
              background-color: white;
              border-color: #e6e8eb;
              color: #556b78;
            "
          >
            Communication Trail
          </v-btn></v-row
        >
        <div style="display: flex; flex: 1 0 auto; height: 100px">
          <v-row
            class="rowContainerWrapper"
            style="overflow-y: auto; height: 100%"
          >
            <v-col
              cols="7"
              style="
                border-right: 2px solid #e6e8eb;
                flex-direction: column;
                gap: 20px;
                flex: 1 0 auto;
              "
            >
              <div style="font-weight: bold" class="py-0">
                Promotion Item Details
              </div>
              <v-row
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Promotion Type </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-select
                    :readonly="item.promotionId != 1 || !canUpdate"
                    density="compact"
                    variant="outlined"
                    hide-details
                    v-model="promotionObj.promotionType"
                    :items="[
                      'Paper Advertisement',
                      'Website Advertisement',
                      'Website Advertisement Promotions',
                      'Social Media',
                      'Onsite-Sign Board',
                      'Brochure',
                      'E-flyer',
                      'Google Ads',
                    ]"
                    class="multi-line-select"
                  >
                  </v-select>
                </v-col>
              </v-row>
              <v-row
                v-if="promotionObj.promotionType == 'Paper Advertisement'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4">Paper Name</v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-row
                    class="rowContainerWrapper py-1"
                    align="center"
                    no-gutters
                  >
                    <v-col>
                      <v-select
                        v-model="promotionObj.paperName"
                        :readonly="!canUpdate"
                        hide-details
                        density="compact"
                        variant="outlined"
                        :items="paperNamesList"
                        placeholder="Select paper name"
                        :rules="[([v]) => !!v || 'This field is required']"
                        :error="isSubmitted"
                        :error-messages="
                          isSubmitted ? 'This field is required' : ''
                        "
                      ></v-select>
                    </v-col>
                    <v-col cols="auto">
                      <v-icon
                        :color="primaryColor"
                        :disabled="!canUpdate"
                        size="40"
                        @click="addNewItem('Paper Names')"
                      >
                        mdi-plus
                      </v-icon>
                    </v-col>
                  </v-row>
                </v-col>
                <!-- <v-col class="py-0" cols="12" md="2" style="align-self: center">
                  <v-icon
                    :color="primaryColor"
                    size="40"
                    @click="addNewItem('paper Names')"
                    >mdi-plus</v-icon
                  >
                </v-col> -->
                <!-- <v-col class="pa-0 pl-2" cols="7">
                  <v-select
                    density="compact"
                    variant="outlined"
                    :readonly="
                      this.promotionObj.status === 'Published' ||
                      this.promotionObj.status === 'Re-publish In Progress' ||
                      this.promotionObj.status === 'Republished'
                    "
                    hide-details
                    v-model="promotionObj.paperName"
                    :items="[paperNamesList]"
                  >
                  </v-select>
                </v-col> -->
              </v-row>
              <v-row
                v-if="promotionObj.promotionType == 'Website Advertisement'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Site Name </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-row class="rowContainerWrapper py-1">
                    <v-select
                      v-model="promotionObj.siteName"
                      :readonly="!canUpdate"
                      hide-details
                      density="compact"
                      variant="outlined"
                      :items="siteNamesList"
                      placeholder="Select site name"
                      :rules="[([v]) => !!v || 'This field is required']"
                      :error="isSubmitted"
                      :error-messages="
                        isSubmitted ? 'This field is required' : ''
                      "
                    ></v-select>
                    <v-icon
                      :color="primaryColor"
                      :disabled="!canUpdate"
                      size="40"
                      @click="addNewItem('Site Names')"
                      >mdi-plus</v-icon
                    >
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                v-if="
                  promotionObj.promotionType ==
                  'Website Advertisement Promotions'
                "
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Site Name </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-row class="rowContainerWrapper py-1">
                    <v-select
                      v-model="promotionObj.siteName"
                      :readonly="!canUpdate"
                      hide-details
                      density="compact"
                      variant="outlined"
                      :items="webPromotionsSiteNamesList"
                      placeholder="Select site name"
                      :rules="[([v]) => !!v || 'This field is required']"
                      :error="isSubmitted"
                      :error-messages="
                        isSubmitted ? 'This field is required' : ''
                      "
                    ></v-select>
                    <v-icon
                      :color="primaryColor"
                      :disabled="!canUpdate"
                      size="40"
                      @click="addNewItem('Site Names')"
                      >mdi-plus</v-icon
                    >
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                v-if="promotionObj.promotionType == 'Social Media'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Platform Name </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-row class="rowContainerWrapper py-1">
                    <div
                      style="
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        width: 100%;
                      "
                    >
                      <v-autocomplete
                        v-model="promotionObj.platformName"
                        :readonly="!canUpdate"
                        hide-details
                        density="compact"
                        variant="outlined"
                        :items="platformNamesList"
                        placeholder="Select platform"
                        :rules="[(v) => !!v || 'This field is required']"
                        :error="isSubmitted"
                        :error-messages="
                          isSubmitted ? 'This field is required' : ''
                        "
                      >
                      </v-autocomplete>
                      <v-icon
                        :color="primaryColor"
                        :disabled="!canUpdate"
                        size="40"
                        @click="addNewItem('Platform Names')"
                        >mdi-plus</v-icon
                      >
                    </div>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                v-if="promotionObj.promotionType == 'Paper Advertisement'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Duration in weeks </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-text-field
                    :readonly="!canUpdate"
                    hide-details
                    variant="outlined"
                    v-model.number="promotionObj.durationWeeks"
                    type="number"
                    density="compact"
                    @keypress="onKeyPress"
                    @input="onInput"
                    :rules="[numbersAndCommasRule]"
                  >
                  </v-text-field>
                </v-col>
              </v-row>
              <v-row
                v-if="promotionObj.promotionType == 'E-flyer'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2 text-wrap" cols="12">
                  Schedule Dates
                </v-col>
                <v-col class="pa-0 pl-2 pt-1" cols="12">
                  <v-row class="rowContainerWrapper py-1">
                    <v-table
                      density="compact"
                      style="
                        width: 100%;
                        table-layout: auto;
                        border-radius: 10px;
                        flex: 1 0 auto;
                        overflow-y: auto;
                        border: 1px solid #dcdcdc;
                      "
                    >
                      <thead>
                        <tr>
                          <th
                            class="text-left text-center"
                            style="width: 100%; table-layout: auto"
                          >
                            Date
                          </th>
                          <th class="text-left">Time</th>
                          <th class="text-left text-center">
                            <v-icon
                              :color="primaryColor"
                              :disabled="!canUpdate"
                              size="40"
                              @click="viewAddDateTimeDialog = true"
                            >
                              mdi-plus
                            </v-icon>
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        <tr
                          v-if="dateTimes.length == 0"
                          class="justify-center align-center"
                        >
                          <td></td>
                          <td>No data available</td>
                        </tr>
                        <tr
                          v-for="(row, index) in dateTimes"
                          :key="index"
                          class="justify-center align-center"
                        >
                          <td
                            style="white-space: nowrap; align-content: start"
                            class="ma-0 py-0 px-1 text-center align-center justify-center"
                          >
                            <input
                              type="date"
                              id="date"
                              name="date"
                              v-model="row.date"
                              :color="primaryColor"
                              class="mr-1 rounded-lg pa-2"
                              style="width: 100%; height: 40px"
                              :readonly="!canUpdate"
                            />
                            <!-- <v-date-input
                              density="compact"
                              placeholder="Set a date"
                              bg-color="white"
                              :color="primaryColor"
                              v-model="row.date"
                              prepend-icon=""
                              :hide-actions="true"
                              hide-details
                              required
                              variant="plain"
                              style="width: 100%"
                              :rules="[(v) => !!v || '*Required']"
                            ></v-date-input> -->
                          </td>

                          <td
                            style="white-space: nowrap"
                            class="ma-0 pa-0 text-center"
                          >
                            <input
                              type="time"
                              id="time"
                              name="time"
                              v-model="row.time"
                              class="mr-1 rounded-lg pa-2"
                              style="width: 100%; height: 40px"
                              :readonly="!canUpdate"
                            />
                          </td>

                          <td>
                            <v-btn
                              v-if="canUpdate"
                              @click="deleteRow('dateTimes', index)"
                              class="main-txt-color-class"
                              flat
                              style="
                                font-weight: 600;
                                display: flex;
                                background-color: white;
                                border-color: #e6e8eb;
                              "
                            >
                              <v-icon>mdi-delete</v-icon>
                            </v-btn>
                          </td>
                        </tr>
                      </tbody>
                    </v-table>
                  </v-row>
                </v-col>
                <!-- <v-col class="pa-0 pl-2 pt-1" cols="8">
                  
                  <v-date-input
                    v-model="dates"
                    label="Select Dates"
                    :readonly="!canUpdate"
                    multiple
                    variant="outlined"
                    density="compact"
                    hide-details
                    class="multi-line-dates mb-1"
                    prepend-icon=""
                    append-inner-icon="mdi-calendar"
                  ></v-date-input>
                  <v-combobox
                    v-if="formattedDates.length != 0"
                    v-model="formattedDates"
                    multiple
                    chips
                    small-chips
                    variant="outlined"
                    density="compact"
                    hide-details
                    :readonly="!canUpdate"
                    :disabled="!canUpdate"
                    v-on="on"
                  ></v-combobox>
                  
                </v-col> -->
              </v-row>

              <v-row
                v-if="promotionObj.promotionType == 'Paper Advertisement'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Ad Schedule </v-col>
                <v-col class="pa-0 pl-2 pt-1" cols="8">
                  <v-date-input
                    v-model="dates"
                    label="Select Dates"
                    multiple
                    variant="outlined"
                    density="compact"
                    hide-details
                    :readonly="!canUpdate"
                    class="multi-line-dates mb-1"
                    prepend-icon=""
                    append-inner-icon="mdi-calendar"
                    @update:modelValue="checkIsScheduleChanged"
                  ></v-date-input>
                  <v-combobox
                    v-if="formattedDates.length != 0"
                    v-model="formattedDates"
                    multiple
                    chips
                    small-chips
                    readonly
                    variant="outlined"
                    density="compact"
                    hide-details
                    v-on="on"
                  ></v-combobox>
                  <!-- <v-menu
                    ref="menu"
                    v-model="menu"
                    variant="outlined"
                    density="compact"
                    :readonly="!canUpdate"
                    :close-on-content-click="false"
                    transition="scale-transition"
                    offset-y
                    min-width="auto"
                  >
                    <template v-slot:activator="{ on, attrs }">
                      <v-combobox
                        v-model="formattedDates"
                        multiple
                        chips
                        small-chips
                        readonly
                        variant="outlined"
                        density="compact"
                        hide-details
                        v-bind="attrs"
                        v-on="on"
                      ></v-combobox>
                    </template>
                  </v-menu>
                  <div class="width:50px;">
                    <v-date-picker
                      v-model="dates"
                      multiple
                      :readonly="!canUpdate" 
                      :disabled="!canUpdate"
                      width="300px"
                    ></v-date-picker>
                  </div> -->
                </v-col>
              </v-row>
              <!-- <v-row
                v-if="
                  promotionObj.promotionType == 'Paper Advertisement' ||
                  promotionObj.promotionType == 'Website Advertisement' ||
                  promotionObj.promotionType == 'Social Media' ||
                  promotionObj.promotionType == 'E-flyer'
                "
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Set Date </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  <v-date-input
                    density="compact"
                    variant="outlined"
                    placeholder="Set a date"
                    bg-color="white"
                    :color="primaryColor"
                    :readonly="
                      this.promotionObj.status === 'Published' ||
                      this.promotionObj.status === 'Re-publish In Progress' ||
                      this.promotionObj.status === 'Republished'
                    "
                    v-model="promotionObj.publishDate"
                    prepend-icon=""
                    :hide-actions="true"
                    append-inner-icon="$calendar"
                    hide-details
                  ></v-date-input> -->
              <!-- <v-date-input
                    :readonly="this.promotionObj.status === 'Published'"
                    v-model="promotionObj.publishDate"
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
              <v-row
                v-if="promotionObj.promotionType == 'Onsite-Sign Board'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Number of Boards </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-text-field
                    hide-details
                    variant="outlined"
                    v-model.number="promotionObj.boardNumber"
                    :readonly="!canUpdate"
                    type="number"
                    density="compact"
                    @keypress="onKeyPress"
                    @input="onInput"
                    :rules="[numbersAndCommasRule]"
                  >
                  </v-text-field>
                </v-col>
              </v-row>
              <v-row
                v-if="promotionObj.promotionType == 'Social Media'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Duration </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-row class="rowContainerWrapper py-1">
                    <v-col class="pa-0 ma-0">
                      <v-autocomplete
                        hide-details
                        v-model="promotionObj.duration.type"
                        density="compact"
                        variant="outlined"
                        :items="['Days', 'Weeks']"
                        :readonly="!canUpdate"
                      >
                      </v-autocomplete>
                    </v-col>
                    <v-col v-col class="pa-0 ma-0">
                      <!-- <v-icon
                      :color="primaryColor"
                      size="40"
                      @click="addNewItem('Platform Names')"
                      >mdi-plus</v-icon
                    > -->
                      <v-text-field
                        hide-details
                        v-model.number="promotionObj.duration.times"
                        :readonly="!canUpdate"
                        variant="outlined"
                        type="number"
                        density="compact"
                        class="pl-2"
                        @keypress="onKeyPress"
                        @input="onInput"
                        :rules="[numbersAndCommasRule]"
                      >
                      </v-text-field>
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                v-if="
                  promotionObj.promotionType ==
                  'Website Advertisement Promotions'
                "
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Duration </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-row class="rowContainerWrapper py-1">
                    <v-col class="pa-0 ma-0">
                      <v-autocomplete
                        hide-details
                        v-model="promotionObj.duration.type"
                        :readonly="!canUpdate"
                        density="compact"
                        variant="outlined"
                        :items="['Days', 'Weeks']"
                      >
                      </v-autocomplete>
                      <!-- <v-icon
                      :color="primaryColor"
                      size="40"
                      @click="addNewItem('Platform Names')"
                      >mdi-plus</v-icon
                    > -->
                    </v-col>
                    <v-col class="pa-0 ma-0">
                      <v-text-field
                        hide-details
                        v-model.number="promotionObj.duration.times"
                        :readonly="!canUpdate"
                        variant="outlined"
                        type="number"
                        density="compact"
                        class="pl-2"
                        @keypress="onKeyPress"
                        @input="onInput"
                        :rules="[numbersAndCommasRule]"
                      >
                      </v-text-field>
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                v-if="promotionObj.promotionType == 'Social Media'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="12"> Frequency </v-col>
                <v-col class="pa-0 pl-2" cols="12">
                  <v-row class="rowContainerWrapper py-1">
                    <v-table
                      density="compact"
                      style="
                        width: 100%;
                        table-layout: auto;
                        border-radius: 10px;
                        flex: 1 0 auto;
                        overflow-y: auto;
                        border: 1px solid #dcdcdc;
                      "
                    >
                      <thead>
                        <tr>
                          <th
                            class="text-left text-center"
                            style="width: 100%; table-layout: auto"
                          >
                            Start Date
                          </th>
                          <th class="text-left">Number of Days</th>
                          <th class="text-left">Amount (USD)</th>
                          <th class="text-left text-center">
                            <v-icon
                              :color="primaryColor"
                              :disabled="!canUpdate"
                              size="40"
                              @click="viewAddFrequencyDialog = true"
                            >
                              mdi-plus
                            </v-icon>
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        <tr
                          v-if="frequencyList.length == 0"
                          class="justify-center align-center"
                        >
                          <td></td>
                          <td>No data available</td>
                        </tr>
                        <tr
                          v-for="(row, index) in frequencyList"
                          :key="index"
                          class="justify-center align-center"
                        >
                          <td
                            style="white-space: nowrap; align-content: start"
                            class="ma-0 py-0 px-1 text-center align-center justify-center"
                          >
                            <v-date-input
                              density="compact"
                              placeholder="Set a date"
                              bg-color="white"
                              :color="primaryColor"
                              v-model="row.startDate"
                              prepend-icon=""
                              :hide-actions="true"
                              hide-details
                              required
                              variant="plain"
                              style="width: 100%"
                              readonly
                              :rules="[(v) => !!v || '*Required']"
                            ></v-date-input>
                          </td>

                          <td
                            style="white-space: nowrap"
                            class="ma-0 pa-0 text-center"
                          >
                            <v-text-field
                              v-model="row.days"
                              type="number"
                              density="compact"
                              variant="plain"
                              placeholder="Number"
                              readonly
                            ></v-text-field>
                          </td>

                          <td
                            style="white-space: nowrap"
                            class="ma-0 pa-0 text-center"
                          >
                            <v-text-field
                              v-model="row.amount"
                              type="number"
                              density="compact"
                              variant="plain"
                              placeholder="Amount (USD)"
                              readonly
                            ></v-text-field>
                          </td>

                          <td>
                            <v-btn
                              @click="deleteRow('frequencyList', index)"
                              v-if="canUpdate"
                              class="main-txt-color-class"
                              flat
                              style="
                                font-weight: 600;
                                display: flex;
                                background-color: white;
                                border-color: #e6e8eb;
                              "
                            >
                              <v-icon>mdi-delete</v-icon>
                            </v-btn>
                          </td>
                        </tr>
                      </tbody>
                    </v-table>
                    <!-- <v-autocomplete
                      hide-details
                      :readonly="!canUpdate"
                      v-model="promotionObj.frequency"
                      density="compact"
                      variant="outlined"
                      :items="['Daily', 'Targeted Intervals']"
                    >
                    </v-autocomplete> -->
                    <!-- <v-icon
                      :color="primaryColor"
                      size="40"
                      @click="addNewItem('Platform Names')"
                      >mdi-plus</v-icon
                    > -->
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                v-if="
                  promotionObj.promotionType ==
                  'Website Advertisement Promotions'
                "
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Frequency </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-row class="rowContainerWrapper py-1">
                    <v-autocomplete
                      hide-details
                      :readonly="!canUpdate"
                      v-model="promotionObj.frequency"
                      density="compact"
                      variant="outlined"
                      :items="['Daily', 'Weekly']"
                    >
                    </v-autocomplete>
                    <!-- <v-icon
                      :color="primaryColor"
                      size="40"
                      @click="addNewItem('Platform Names')"
                      >mdi-plus</v-icon
                    > -->
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                v-if="promotionObj.promotionType == 'Social Media'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="12"> Demographics </v-col>
                <v-col class="pa-0 pl-2" cols="12">
                  <v-row class="rowContainerWrapper py-1">
                    <v-table
                      density="compact"
                      style="
                        width: 100%;
                        table-layout: auto;
                        border-radius: 10px;
                        flex: 1 0 auto;
                        overflow-y: auto;
                        border: 1px solid #dcdcdc;
                      "
                    >
                      <thead>
                        <tr>
                          <th
                            class="text-left text-center"
                            style="table-layout: auto"
                          >
                            Demographic
                          </th>
                          <th
                            class="text-left"
                            style="width: 100%; table-layout: auto"
                          >
                            Description
                          </th>
                          <th class="text-left text-center">
                            <v-icon
                              :color="primaryColor"
                              :disabled="!canUpdate"
                              size="40"
                              @click="viewAddDemographicDialog = true"
                            >
                              mdi-plus
                            </v-icon>
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        <tr
                          v-if="DemographicsEntryList.length == 0"
                          class="justify-center align-center"
                        >
                          <td></td>
                          <td>No data available</td>
                        </tr>
                        <tr
                          v-for="(row, index) in DemographicsEntryList"
                          :key="index"
                        >
                          <td
                            style="white-space: nowrap; align-content: start"
                            class="ma-0 py-0 px-1 text-center align-center justify-center"
                          >
                            <v-select
                              v-model="row.demographic"
                              :readonly="!canUpdate"
                              hide-details
                              density="compact"
                              variant="plain"
                              :items="demographicsList"
                            >
                            </v-select>
                          </td>

                          <td
                            style="white-space: nowrap"
                            class="ma-0 pa-0 text-center justify-center"
                          >
                            <v-textarea
                              :readonly="!canUpdate"
                              type="text"
                              v-model="row.description"
                              placeholder="Description"
                              density="compact"
                              rows="2"
                              variant="plain"
                              bg-color="white"
                              hide-details
                            ></v-textarea>
                          </td>

                          <td>
                            <v-btn
                              v-if="canUpdate"
                              @click="deleteRow('DemographicsEntryList', index)"
                              class="main-txt-color-class"
                              flat
                              style="
                                font-weight: 600;
                                display: flex;
                                background-color: white;
                                border-color: #e6e8eb;
                              "
                            >
                              <v-icon>mdi-delete</v-icon>
                            </v-btn>
                          </td>
                        </tr>
                      </tbody>
                    </v-table>
                    <!-- <v-autocomplete
                      hide-details
                      :readonly="!canUpdate"
                      v-model="promotionObj.frequency"
                      density="compact"
                      variant="outlined"
                      :items="['Daily', 'Targeted Intervals']"
                    >
                    </v-autocomplete> -->
                    <!-- <v-icon
                      :color="primaryColor"
                      size="40"
                      @click="addNewItem('Platform Names')"
                      >mdi-plus</v-icon
                    > -->
                  </v-row>
                </v-col>
                <!-- <v-col class="pa-0 pl-2" cols="8">
                  <v-row
                    class="rowContainerWrapper py-1"
                    align="center"
                    no-gutters
                  >
                    <v-col>
                      <v-select
                        multiple
                        chips
                        v-model="selectedDemographics"
                        :readonly="!canUpdate"
                        hide-details
                        density="compact"
                        variant="outlined"
                        :items="demographicsList"
                      >
                        <template v-slot:selection="{ item, index }">
                          <v-chip v-if="index < 1" :text="item.title"></v-chip>

                          <span
                            v-if="index === 1"
                            class="text-grey text-caption align-self-center"
                          >
                            (+{{ selectedDemographics.length - 1 }} others)
                          </span>
                        </template>
                      </v-select>
                    </v-col>
                    <v-col cols="auto">
                      <v-icon
                        :color="primaryColor"
                        :disabled="!canUpdate"
                        size="40"
                        @click="addNewItem('Demographics')"
                      >
                        mdi-plus
                      </v-icon>
                    </v-col>
                  </v-row>
                </v-col> -->
              </v-row>
              <!-- <v-row
                v-if="promotionObj.promotionType == 'E-flyer'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Schedule Time </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <input
                    type="time"
                    id="time"
                    name="time"
                    v-model="promotionObj.publishTime"
                    class="mr-3 rounded-lg pa-2"
                    style="width: 100%; height: 40px; border: 1px solid #556b78"
                    :readonly="!canUpdate"
                  />
                  
                </v-col>
              </v-row> -->
              <v-row
                v-if="promotionObj.promotionType == 'E-flyer'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Carrier </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-row
                    class="rowContainerWrapper py-1"
                    align="center"
                    no-gutters
                  >
                    <v-col>
                      <v-select
                        multiple
                        :readonly="!canUpdate"
                        chips
                        v-model="selectedCarrier"
                        hide-details
                        density="compact"
                        variant="outlined"
                        :items="CarrierList"
                        @update:modelValue="checkCarriersEqual"
                      >
                        <template v-slot:selection="{ item, index }">
                          <v-chip v-if="index < 1" :text="item.title"></v-chip>

                          <span
                            v-if="index === 1"
                            class="text-grey text-caption align-self-center"
                          >
                            (+{{ selectedCarrier.length - 1 }} others)
                          </span>
                        </template>
                      </v-select>
                    </v-col>
                    <v-col cols="auto">
                      <v-icon
                        :color="primaryColor"
                        :disabled="!canUpdate"
                        size="40"
                        @click="addNewItem('Carrier')"
                      >
                        mdi-plus
                      </v-icon>
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                v-if="
                  promotionObj.promotionType != 'E-flyer' &&
                  promotionObj.promotionType != 'Website Advertisement' &&
                  promotionObj.promotionType !=
                    'Website Advertisement Promotions' &&
                  promotionObj.promotionType != 'Social Media' &&
                  promotionObj.promotionType != 'Google Ads'
                "
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col
                  class="pa-0 pr-2"
                  cols="4"
                  v-if="promotionObj.promotionType == 'Paper Advertisement'"
                >
                  Ad Format
                </v-col>
                <v-col
                  class="pa-0 pr-2"
                  cols="4"
                  v-if="promotionObj.promotionType != 'Paper Advertisement'"
                >
                  Ad Size
                </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-row class="rowContainerWrapper py-1">
                    <v-autocomplete
                      v-model="promotionObj.adSize"
                      :readonly="!canUpdate"
                      hide-details
                      density="compact"
                      variant="outlined"
                      :items="adSizeList"
                      placeholder="Select ad size"
                    >
                    </v-autocomplete>
                    <v-icon
                      :color="primaryColor"
                      :disabled="!canUpdate"
                      size="40"
                      @click="addNewItem('Ad Size')"
                      >mdi-plus</v-icon
                    >
                  </v-row>
                </v-col>
                <!-- <v-col class="pa-0 pl-2" cols="7">
                  <v-select
                    :readonly="
                      this.promotionObj.status === 'Published' ||
                      this.promotionObj.status === 'Re-publish In Progress' ||
                      this.promotionObj.status === 'Republished'
                    "
                    v-model="promotionObj.adSize"
                    density="compact"
                    variant="outlined"
                    hide-details
                    :items="['Size 1', 'Size 2', 'Size 3']"
                  >
                  </v-select>
                </v-col> -->
              </v-row>
              <v-row
                v-if="promotionObj.promotionType == 'Brochure'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Distribution Method </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-row class="rowContainerWrapper py-1">
                    <v-autocomplete
                      hide-details
                      :readonly="!canUpdate"
                      v-model="promotionObj.destributionMethod"
                      density="compact"
                      variant="outlined"
                      :items="['Handouts at Events', 'Local Distribution']"
                    >
                    </v-autocomplete>
                    <!-- <v-icon
                      :color="primaryColor"
                      size="40"
                      @click="addNewItem('Platform Names')"
                      >mdi-plus</v-icon
                    > -->
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                v-if="promotionObj.promotionType == 'Brochure'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Target Audience </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-row
                    class="rowContainerWrapper py-1"
                    align="center"
                    no-gutters
                  >
                    <v-col>
                      <v-select
                        chips
                        v-model="selectedTargetAudience"
                        :readonly="!canUpdate"
                        hide-details
                        density="compact"
                        variant="outlined"
                        :items="targetAudienceList"
                      >
                        <template v-slot:selection="{ item, index }">
                          <v-chip v-if="index < 1" :text="item.title"></v-chip>

                          <span
                            v-if="index === 1"
                            class="text-grey text-caption align-self-center"
                          >
                            (+{{ selectedTargetAudience.length - 1 }} others)
                          </span>
                        </template>
                      </v-select>
                    </v-col>
                    <v-col cols="auto">
                      <v-icon
                        :color="primaryColor"
                        :disabled="!canUpdate"
                        size="40"
                        @click="addNewItem('Target Audience')"
                      >
                        mdi-plus
                      </v-icon>
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                v-if="promotionObj.promotionType == 'Brochure'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Quantity </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-text-field
                    :readonly="!canUpdate"
                    hide-details
                    variant="outlined"
                    v-model.number="promotionObj.quantity"
                    type="number"
                    density="compact"
                    @keypress="onKeyPress"
                    @input="onInput"
                    :rules="[numbersAndCommasRule]"
                  >
                  </v-text-field>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Design Cost </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-text-field
                    :readonly="!canUpdate"
                    hide-details
                    variant="outlined"
                    v-model="formattedTempDesignCost"
                    type="text"
                    density="compact"
                    @keypress="onKeyPress"
                    @input="onInput"
                    :rules="[numbersAndCommasRule]"
                  >
                  </v-text-field>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Publishing Cost </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-text-field
                    :readonly="!canUpdate"
                    hide-details
                    variant="outlined"
                    v-model="formattedTempPublishingCost"
                    type="text"
                    density="compact"
                    @keypress="onKeyPress"
                    @input="onInput"
                    :rules="[numbersAndCommasRule]"
                  >
                  </v-text-field>
                </v-col>
              </v-row>
              <v-col
                class="pa-2 ma-0 my-1"
                style="border-radius: 10px; border: 2px solid #e6e8eb"
              >
                <div style="font-weight: bold" class="pt-3">Ad Content</div>
                <v-row
                  v-if="
                    promotionObj.promotionType == 'Website Advertisement' ||
                    promotionObj.promotionType ==
                      'Website Advertisement Promotions'
                  "
                  class="rowContainerWrapper py-1"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2" cols="4"> Heading </v-col>
                  <v-col class="pa-0 pl-2" cols="8">
                    <v-text-field
                      :readonly="!canUpdate"
                      hide-details
                      variant="outlined"
                      v-model="promotionObj.adContent.heading"
                      type="text"
                      density="compact"
                    >
                    </v-text-field>
                  </v-col>
                </v-row>
                <v-row
                  class="rowContainerWrapper py-1"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2" cols="4"> Text </v-col>
                  <v-col class="pa-0 pl-2" cols="8">
                    <!-- <v-textarea
                    :readonly="!canUpdate"
                    type="text"
                    v-model="promotionObj.adContent.text"
                    placeholder="Ad text content"
                    density="compact"
                    rows="2"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-textarea> -->
                    <v-btn
                      @click="adTemplateDialog = true"
                      class="main-btn-theme-class mb-1"
                      variant="outlined"
                      style="
                        font-weight: 600;
                        display: flex;
                        background-color: white;
                      "
                    >
                      View
                    </v-btn>
                    <!-- <v-row no-gutters align="center" justify="center">
                    <v-btn
                      class="ml-2"
                      @click="openRichTextEditor(CommonEnums.LANDLORD_EMAIL)"
                    >
                      View & Edit
                    </v-btn>
                  </v-row> -->
                  </v-col>
                </v-row>
                <v-row
                  class="rowContainerWrapper py-1"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2" cols="12">
                    Attachments
                    <!-- <v-icon
                    class="mr-3"
                    style="color: #556b78"
                    @click="addDocument"
                    >mdi-upload</v-icon
                  > -->
                  </v-col>
                  <v-col class="pa-0 pl-0" cols="12">
                    <v-row
                      class="rowContainerWrapper mb-2"
                      style="display: flex; justify-content: flex-end; flex: 0"
                    >
                      <v-btn
                        @click="OpenViewAttachmentsDialog"
                        class="main-btn-theme-class mb-1"
                        variant="outlined"
                        style="
                          font-weight: 600;
                          display: flex;
                          background-color: white;
                        "
                      >
                        View
                      </v-btn>
                      <v-btn
                        @click="ViewPropertyImages"
                        :readonly="!canUpdate"
                        class="main-btn-theme-class mb-1"
                        variant="outlined"
                        style="
                          font-weight: 600;
                          display: flex;
                          background-color: white;
                        "
                      >
                        <v-icon class="mr-3">mdi-upload</v-icon>
                        Property Images
                      </v-btn>
                      <v-btn
                        @click="selectFiles"
                        :readonly="!canUpdate"
                        class="main-btn-theme-class mb-1"
                        variant="outlined"
                        style="
                          font-weight: 600;
                          display: flex;
                          background-color: white;
                        "
                      >
                        <v-icon class="mr-3">mdi-upload</v-icon>
                        Upload Images
                      </v-btn>
                      <v-btn
                        @click="downloadDocuments('adContent')"
                        class="main-btn-theme-class mb-1"
                        variant="outlined"
                        style="
                          font-weight: 600;
                          display: flex;
                          background-color: white;
                        "
                        :readonly="
                          isSTAFF &&
                          !(
                            promotionObj.checklist.readyToPublish ||
                            promotionObj.checklist.readyToPost
                          )
                        "
                      >
                        <v-icon class="mr-3">mdi-download</v-icon>
                        Download Images
                      </v-btn>
                    </v-row>

                    <!-- <input
                    type="file"
                    ref="existAdditionalDocUpload"
                    accept="application/pdf,image/jpg,image/jpeg,image/png"
                    style="display: none"
                    @change="(event) => handleFileUpload(event)"
                  /> -->
                    <input
                      ref="fileInputAddDocument"
                      type="file"
                      style="display: none"
                      @change="onFileChange"
                    />
                  </v-col>
                </v-row>
                <v-row
                  v-if="promotionObj.promotionType == 'Social Media'"
                  class="rowContainerWrapper py-1"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2" cols="4"> Link </v-col>
                  <v-col class="pa-0 pl-2" cols="8">
                    <v-text-field
                      :readonly="!canUpdate"
                      hide-details
                      variant="outlined"
                      v-model="promotionObj.adContent.link"
                      type="text"
                      label="Social Media Link"
                      density="compact"
                    >
                    </v-text-field>
                  </v-col>
                </v-row>
              </v-col>
              <v-row
                v-if="this.checkIsFilled()"
                class="rowContainerWrapper pa-2 ma-0 my-1"
                style="
                  display: flex;
                  align-items: center;
                  border-radius: 10px;
                  border: 2px solid #e6e8eb;
                "
              >
                <v-col
                  class="pa-0 pr-2 pt-3"
                  cols="12"
                  style="font-weight: bold"
                  >Final Advertisement Image</v-col
                >
                <v-col class="pa-0 pl-0" cols="12">
                  <v-row
                    class="rowContainerWrapper mb-0"
                    style="display: flex; justify-content: flex-end; flex: 0"
                  >
                    <v-btn
                      @click="viewFinalImagesDialog = true"
                      class="main-btn-theme-class mb-0"
                      variant="outlined"
                      style="
                        font-weight: 600;
                        display: flex;
                        background-color: white;
                      "
                    >
                      View
                    </v-btn>
                    <v-btn
                      :disabled="!canUpdate"
                      variant="outlined"
                      :color="btnColor"
                      width="200px"
                      class="main-btn-theme-class mb-1"
                      style="
                        font-weight: 600;
                        display: flex;
                        background-color: white;
                      "
                      @click="selectFinalImage"
                      >upload Advertisement
                    </v-btn>
                    <v-btn
                      @click="downloadDocuments('finalImages')"
                      class="main-btn-theme-class"
                      variant="outlined"
                      style="
                        font-weight: 600;
                        display: flex;
                        background-color: white;
                      "
                      :readonly="
                        isSTAFF &&
                        !(
                          promotionObj.checklist.readyToPublish ||
                          promotionObj.checklist.readyToPost
                        )
                      "
                    >
                      <v-icon class="mr-3">mdi-download</v-icon>
                      Download Images
                    </v-btn>

                    <input
                      ref="fileInputAddFinalImage"
                      type="file"
                      style="display: none"
                      @change="onFinalImageChange"
                    />
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                v-if="
                  promotionObj.promotionType == 'Website Advertisement' ||
                  promotionObj.promotionType == 'Social Media' ||
                  promotionObj.promotionType == 'E-flyer' ||
                  promotionObj.promotionType == 'Google Ads'
                "
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Ad Link </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-textarea
                    hide-details
                    variant="outlined"
                    v-model="promotionObj.adLink"
                    type="text"
                    density="compact"
                    :readonly="
                      !isLatest || item.promotionId == 1 || isCompletedPlan ||
                        !(promotionObj.checklist.readyToPublish === true ||
                        promotionObj.checklist.readyToPost === true)
                    "
                    :aria-disabled="item.promotionId == 1"
                  >
                  </v-textarea>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="4"> Comment </v-col>
                <v-col class="pa-0 pl-2" cols="8">
                  <v-text-field
                    :readonly="!canUpdate"
                    hide-details
                    variant="outlined"
                    v-model="promotionObj.comment"
                    type="text"
                    density="compact"
                  >
                  </v-text-field>
                </v-col>
              </v-row>
            </v-col>

            <!-- Checklists -->
            <v-col
              cols="5"
              v-if="promotionObj.promotionType == 'Paper Advertisement'"
              :class="{ 'disabled-text': item.promotionId == 1 }"
            >
              <div style="font-weight: bold" class="pa-0 my-3">
                <div class="d-flex align-center justify-space-between">
                  <span>Promotion Checklist</span>
                </div>
              </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.contentApproved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'contentApproved',
                        promotionObj.checklist.contentApproved,
                        0
                      )
                    "
                    :readonly="
                      promotionObj.checklist.artworkPrepared ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Content Approved
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.artworkPrepared"
                    @update:modelValue="
                      checkboxValueChanged(
                        'artworkPrepared',
                        promotionObj.checklist.artworkPrepared,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.contentApproved ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.advertisedWeeks.some(Boolean) ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Artwork Prepared and Approved
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.emailed"
                    @update:modelValue="
                      checkboxValueChanged(
                        'emailed',
                        promotionObj.checklist.emailed,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.artworkPrepared ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.advertisedWeeks.some(Boolean) ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Campaign Plan Emailed to Owners
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.readyToPublish"
                    @update:modelValue="
                      checkboxValueChanged(
                        'readyToPublish',
                        promotionObj.checklist.readyToPublish,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.artworkPrepared ||
                      !promotionObj.checklist.emailed ||
                      promotionObj.checklist.advertisedWeeks.some(Boolean) ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Campaign Ready to Publish
                  </div>
                </div>
              </v-col>
              <v-container v-if="promotionObj.checklist">
                <v-col
                  v-for="(item, index) in promotionObj.checklist
                    .advertisedWeeks"
                  :key="index"
                  cols="12"
                  class="pb-0"
                >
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
                      hide-details
                      density="compact"
                      v-model="promotionObj.checklist.advertisedWeeks[index]"
                      @update:modelValue="
                        checkboxValueChanged(
                          'advertisedWeeks',
                          promotionObj.checklist.advertisedWeeks[index],
                          index + 1
                        )
                      "
                      :readonly="
                        !promotionObj.checklist.contentApproved ||
                        !promotionObj.checklist.artworkPrepared ||
                        !promotionObj.checklist.emailed ||
                        !promotionObj.checklist.readyToPublish ||
                        !(
                          index === 0 ||
                          promotionObj.checklist.advertisedWeeks[index - 1]
                        ) ||
                        promotionObj.checklist.completed ||
                        isSTAFF ||
                        !isLatest ||
                        item.promotionId == 1 ||
                        isCompletedPlan
                      "
                      :disabled="item.promotionId == 1"
                    ></v-checkbox>
                    <div
                      class="label-text-style"
                      style="display: flex; gap: 5px"
                    >
                      Week {{ index + 1 }} Advertised
                    </div>
                  </div>
                </v-col>
              </v-container>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.completed"
                    @update:modelValue="
                      checkboxValueChanged(
                        'completed',
                        promotionObj.checklist.completed,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.artworkPrepared ||
                      !promotionObj.checklist.emailed ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.advertisedWeeks.every(Boolean) ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Campaign Completed
                  </div>
                </div>
              </v-col>
            </v-col>
            <v-col
              cols="5"
              v-if="promotionObj.promotionType == 'Website Advertisement'"
              :class="{ 'disabled-text': item.promotionId == 1 }"
            >
              <div style="font-weight: bold" class="pa-0 my-3">
                <span>Promotion Checklist</span>
              </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.headingApproved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'headingApproved',
                        promotionObj.checklist.headingApproved,
                        0
                      )
                    "
                    :readonly="
                      promotionObj.checklist.contentApproved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Headings Approved
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.contentApproved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'contentApproved',
                        promotionObj.checklist.contentApproved,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.headingApproved ||
                      promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.removeRequired ||
                      promotionObj.checklist.adRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Ad Content Approved
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.photographsSelected"
                    @update:modelValue="
                      checkboxValueChanged(
                        'photographsSelected',
                        promotionObj.checklist.photographsSelected,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.headingApproved ||
                      !promotionObj.checklist.contentApproved ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.removeRequired ||
                      promotionObj.checklist.adRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Photographs Selected
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.readyToPublish"
                    @update:modelValue="
                      checkboxValueChanged(
                        'readyToPublish',
                        promotionObj.checklist.readyToPublish,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.headingApproved ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.removeRequired ||
                      promotionObj.checklist.adRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Campaign Ready to Publish
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.published"
                    @update:modelValue="
                      checkboxValueChanged(
                        'published',
                        promotionObj.checklist.published,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.headingApproved ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.removeRequired ||
                      promotionObj.checklist.adRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Published
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.emailed"
                    @update:modelValue="
                      checkboxValueChanged(
                        'emailed',
                        promotionObj.checklist.emailed,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.headingApproved ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.published ||
                      promotionObj.checklist.removeRequired ||
                      promotionObj.checklist.adRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Links Emailed to Owners
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.removeRequired"
                    @update:modelValue="
                      checkboxValueChanged(
                        'removeRequired',
                        promotionObj.checklist.removeRequired,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.headingApproved ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.published ||
                      !promotionObj.checklist.emailed ||
                      promotionObj.checklist.adRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Remove Advertisement
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.adRemoved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'adRemoved',
                        promotionObj.checklist.adRemoved,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.headingApproved ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.published ||
                      !promotionObj.checklist.emailed ||
                      !promotionObj.checklist.removeRequired ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Ads Removed
                  </div>
                </div>
              </v-col>
            </v-col>
            <v-col
              cols="5"
              v-if="
                promotionObj.promotionType == 'Website Advertisement Promotions'
              "
              :class="{ 'disabled-text': item.promotionId == 1 }"
            >
              <div style="font-weight: bold" class="pa-0 my-3">
                <span>Promotion Checklist</span>
              </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.headingApproved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'headingApproved',
                        promotionObj.checklist.headingApproved,
                        0
                      )
                    "
                    :readonly="
                      promotionObj.checklist.contentApproved ||
                      promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.durationFrequencySet ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.campaignBoosted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Heading Approved
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.contentApproved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'contentApproved',
                        promotionObj.checklist.contentApproved,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.headingApproved ||
                      promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.durationFrequencySet ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.campaignBoosted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Ad Content Approved
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.photographsSelected"
                    @update:modelValue="
                      checkboxValueChanged(
                        'photographsSelected',
                        promotionObj.checklist.photographsSelected,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.headingApproved ||
                      !promotionObj.checklist.contentApproved ||
                      promotionObj.checklist.durationFrequencySet ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.campaignBoosted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Photographs Selected
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.durationFrequencySet"
                    @update:modelValue="
                      checkboxValueChanged(
                        'durationFrequencySet',
                        promotionObj.checklist.durationFrequencySet,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.headingApproved ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.campaignBoosted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Campaign Duration and Frequency Set
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.readyToPublish"
                    @update:modelValue="
                      checkboxValueChanged(
                        'readyToPublish',
                        promotionObj.checklist.readyToPublish,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.headingApproved ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.durationFrequencySet ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.campaignBoosted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Ready to Publish
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.published"
                    @update:modelValue="
                      checkboxValueChanged(
                        'published',
                        promotionObj.checklist.published,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.headingApproved ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.durationFrequencySet ||
                      !promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.campaignBoosted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Published
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.campaignStarted"
                    @update:modelValue="
                      checkboxValueChanged(
                        'campaignStarted',
                        promotionObj.checklist.campaignStarted,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.headingApproved ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.durationFrequencySet ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.published ||
                      promotionObj.checklist.campaignBoosted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Advertising Campaign Started
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.campaignBoosted"
                    @update:modelValue="
                      checkboxValueChanged(
                        'campaignBoosted',
                        promotionObj.checklist.campaignBoosted,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.headingApproved ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.durationFrequencySet ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.published ||
                      !promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Campaign Boosted
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.emailed"
                    @update:modelValue="
                      checkboxValueChanged(
                        'emailed',
                        promotionObj.checklist.emailed,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.headingApproved ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.durationFrequencySet ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.published ||
                      !promotionObj.checklist.campaignStarted ||
                      !promotionObj.checklist.campaignBoosted ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Emailed Final Updates to the Owner
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.completed"
                    @update:modelValue="
                      checkboxValueChanged(
                        'completed',
                        promotionObj.checklist.completed,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.headingApproved ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.durationFrequencySet ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.published ||
                      !promotionObj.checklist.campaignStarted ||
                      !promotionObj.checklist.campaignBoosted ||
                      !promotionObj.checklist.emailed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Campaign Completed
                  </div>
                </div>
              </v-col>
            </v-col>
            <v-col
              cols="5"
              v-if="promotionObj.promotionType == 'Social Media'"
              :class="{ 'disabled-text': item.promotionId == 1 }"
            >
              <div style="font-weight: bold" class="pa-0 my-3">
                <span>Promotion Checklist</span>
              </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.budgetChecked"
                    @update:modelValue="
                      checkboxValueChanged(
                        'budgetChecked',
                        promotionObj.checklist.budgetChecked,
                        0
                      )
                    "
                    :readonly="
                      promotionObj.checklist.duratinDefined ||
                      promotionObj.checklist.FrequencySet ||
                      promotionObj.checklist.demographicsDecided ||
                      promotionObj.checklist.contentApproved ||
                      promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPost ||
                      promotionObj.checklist.Posted ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.adRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Budget Checked
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.duratinDefined"
                    @update:modelValue="
                      checkboxValueChanged(
                        'duratinDefined',
                        promotionObj.checklist.duratinDefined,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.budgetChecked ||
                      promotionObj.checklist.FrequencySet ||
                      promotionObj.checklist.demographicsDecided ||
                      promotionObj.checklist.contentApproved ||
                      promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPost ||
                      promotionObj.checklist.Posted ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.adRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Duration Defined
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.FrequencySet"
                    @update:modelValue="
                      checkboxValueChanged(
                        'FrequencySet',
                        promotionObj.checklist.FrequencySet,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.budgetChecked ||
                      !promotionObj.checklist.duratinDefined ||
                      promotionObj.checklist.demographicsDecided ||
                      promotionObj.checklist.contentApproved ||
                      promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPost ||
                      promotionObj.checklist.Posted ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.adRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Frequency Set
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.demographicsDecided"
                    @update:modelValue="
                      checkboxValueChanged(
                        'demographicsDecided',
                        promotionObj.checklist.demographicsDecided,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.budgetChecked ||
                      !promotionObj.checklist.duratinDefined ||
                      !promotionObj.checklist.FrequencySet ||
                      promotionObj.checklist.contentApproved ||
                      promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPost ||
                      promotionObj.checklist.Posted ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.adRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Demographics Decided
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.contentApproved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'contentApproved',
                        promotionObj.checklist.contentApproved,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.budgetChecked ||
                      !promotionObj.checklist.duratinDefined ||
                      !promotionObj.checklist.FrequencySet ||
                      !promotionObj.checklist.demographicsDecided ||
                      promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPost ||
                      promotionObj.checklist.Posted ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.adRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Ad Content Approved
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.photographsSelected"
                    @update:modelValue="
                      checkboxValueChanged(
                        'photographsSelected',
                        promotionObj.checklist.photographsSelected,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.budgetChecked ||
                      !promotionObj.checklist.duratinDefined ||
                      !promotionObj.checklist.FrequencySet ||
                      !promotionObj.checklist.demographicsDecided ||
                      !promotionObj.checklist.contentApproved ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPost ||
                      promotionObj.checklist.Posted ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.adRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Photographs Selected
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.artworkApproved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'artworkApproved',
                        promotionObj.checklist.artworkApproved,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.budgetChecked ||
                      !promotionObj.checklist.duratinDefined ||
                      !promotionObj.checklist.FrequencySet ||
                      !promotionObj.checklist.demographicsDecided ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.readyToPost ||
                      promotionObj.checklist.Posted ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.adRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Artwork Approved
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.readyToPost"
                    @update:modelValue="
                      checkboxValueChanged(
                        'readyToPost',
                        promotionObj.checklist.readyToPost,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.budgetChecked ||
                      !promotionObj.checklist.duratinDefined ||
                      !promotionObj.checklist.FrequencySet ||
                      !promotionObj.checklist.demographicsDecided ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.Posted ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.adRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Advertising Ready to Post
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.Posted"
                    @update:modelValue="
                      checkboxValueChanged(
                        'Posted',
                        promotionObj.checklist.Posted,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.budgetChecked ||
                      !promotionObj.checklist.duratinDefined ||
                      !promotionObj.checklist.FrequencySet ||
                      !promotionObj.checklist.demographicsDecided ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPost ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.adRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Posted
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.campaignStarted"
                    @update:modelValue="
                      checkboxValueChanged(
                        'campaignStarted',
                        promotionObj.checklist.campaignStarted,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.budgetChecked ||
                      !promotionObj.checklist.duratinDefined ||
                      !promotionObj.checklist.FrequencySet ||
                      !promotionObj.checklist.demographicsDecided ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPost ||
                      !promotionObj.checklist.Posted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.adRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Paid Campaign Started
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.emailed"
                    @update:modelValue="
                      checkboxValueChanged(
                        'emailed',
                        promotionObj.checklist.emailed,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.budgetChecked ||
                      !promotionObj.checklist.duratinDefined ||
                      !promotionObj.checklist.FrequencySet ||
                      !promotionObj.checklist.demographicsDecided ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPost ||
                      !promotionObj.checklist.Posted ||
                      !promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.adRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Ad Link Emailed to Owners
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.adRemoved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'adRemoved',
                        promotionObj.checklist.adRemoved,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.budgetChecked ||
                      !promotionObj.checklist.duratinDefined ||
                      !promotionObj.checklist.FrequencySet ||
                      !promotionObj.checklist.demographicsDecided ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPost ||
                      !promotionObj.checklist.Posted ||
                      !promotionObj.checklist.campaignStarted ||
                      !promotionObj.checklist.emailed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Campaign Ended
                  </div>
                </div>
              </v-col>
            </v-col>
            <v-col
              cols="5"
              v-if="promotionObj.promotionType == 'Onsite-Sign Board'"
              :class="{ 'disabled-text': item.promotionId == 1 }"
            >
              <div style="font-weight: bold" class="pa-0 my-3">
                <div class="d-flex align-center justify-space-between">
                  <span>Promotion Checklist</span>
                </div>
              </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.siteInspected"
                    @update:modelValue="
                      checkboxValueChanged(
                        'siteInspected',
                        promotionObj.checklist.siteInspected,
                        0
                      )
                    "
                    :readonly="
                      promotionObj.checklist.measurementsTaken ||
                      promotionObj.checklist.numberAndSizeDecided ||
                      promotionObj.checklist.wordingApproved ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.quotationApproved ||
                      promotionObj.checklist.orderGiven ||
                      promotionObj.checklist.installed ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.boardsRemoved ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Site Inspected and Placement Decided
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.measurementsTaken"
                    @update:modelValue="
                      checkboxValueChanged(
                        'measurementsTaken',
                        promotionObj.checklist.measurementsTaken,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.siteInspected ||
                      promotionObj.checklist.numberAndSizeDecided ||
                      promotionObj.checklist.wordingApproved ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.quotationApproved ||
                      promotionObj.checklist.orderGiven ||
                      promotionObj.checklist.installed ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.boardsRemoved ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Measurements Taken
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.numberAndSizeDecided"
                    @update:modelValue="
                      checkboxValueChanged(
                        'numberAndSizeDecided',
                        promotionObj.checklist.numberAndSizeDecided,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.siteInspected ||
                      !promotionObj.checklist.measurementsTaken ||
                      promotionObj.checklist.wordingApproved ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.quotationApproved ||
                      promotionObj.checklist.orderGiven ||
                      promotionObj.checklist.installed ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.boardsRemoved ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Number of Boards and Size Decided
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.wordingApproved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'wordingApproved',
                        promotionObj.checklist.wordingApproved,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.siteInspected ||
                      !promotionObj.checklist.measurementsTaken ||
                      !promotionObj.checklist.numberAndSizeDecided ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.quotationApproved ||
                      promotionObj.checklist.orderGiven ||
                      promotionObj.checklist.installed ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.boardsRemoved ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Wording Approved
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.artworkApproved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'artworkApproved',
                        promotionObj.checklist.artworkApproved,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.siteInspected ||
                      !promotionObj.checklist.measurementsTaken ||
                      !promotionObj.checklist.numberAndSizeDecided ||
                      !promotionObj.checklist.wordingApproved ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.quotationApproved ||
                      promotionObj.checklist.orderGiven ||
                      promotionObj.checklist.installed ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.boardsRemoved ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Artwork Approved
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.quotationApproved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'quotationApproved',
                        promotionObj.checklist.quotationApproved,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.siteInspected ||
                      !promotionObj.checklist.measurementsTaken ||
                      !promotionObj.checklist.numberAndSizeDecided ||
                      !promotionObj.checklist.wordingApproved ||
                      !promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.orderGiven ||
                      promotionObj.checklist.installed ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.boardsRemoved ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Quotation Approved
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.readyToPublish"
                    @update:modelValue="
                      checkboxValueChanged(
                        'readyToPublish',
                        promotionObj.checklist.readyToPublish,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.siteInspected ||
                      !promotionObj.checklist.measurementsTaken ||
                      !promotionObj.checklist.numberAndSizeDecided ||
                      !promotionObj.checklist.wordingApproved ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.quotationApproved ||
                      promotionObj.checklist.orderGiven ||
                      promotionObj.checklist.installed ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.boardsRemoved ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Ready to Publish
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.orderGiven"
                    @update:modelValue="
                      checkboxValueChanged(
                        'orderGiven',
                        promotionObj.checklist.orderGiven,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.siteInspected ||
                      !promotionObj.checklist.measurementsTaken ||
                      !promotionObj.checklist.numberAndSizeDecided ||
                      !promotionObj.checklist.wordingApproved ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.quotationApproved ||
                      promotionObj.checklist.installed ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.boardsRemoved ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Print Order Given
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.installed"
                    @update:modelValue="
                      checkboxValueChanged(
                        'installed',
                        promotionObj.checklist.installed,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.siteInspected ||
                      !promotionObj.checklist.measurementsTaken ||
                      !promotionObj.checklist.numberAndSizeDecided ||
                      !promotionObj.checklist.wordingApproved ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.quotationApproved ||
                      !promotionObj.checklist.orderGiven ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.boardsRemoved ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Boards Installed
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.emailed"
                    @update:modelValue="
                      checkboxValueChanged(
                        'emailed',
                        promotionObj.checklist.emailed,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.siteInspected ||
                      !promotionObj.checklist.measurementsTaken ||
                      !promotionObj.checklist.numberAndSizeDecided ||
                      !promotionObj.checklist.wordingApproved ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.quotationApproved ||
                      !promotionObj.checklist.orderGiven ||
                      !promotionObj.checklist.installed ||
                      promotionObj.checklist.boardsRemoved ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Informed Owners by Email
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.boardsRemoved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'boardsRemoved',
                        promotionObj.checklist.boardsRemoved,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.siteInspected ||
                      !promotionObj.checklist.measurementsTaken ||
                      !promotionObj.checklist.numberAndSizeDecided ||
                      !promotionObj.checklist.wordingApproved ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.quotationApproved ||
                      !promotionObj.checklist.orderGiven ||
                      !promotionObj.checklist.installed ||
                      !promotionObj.checklist.emailed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Boards Removed
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.completed"
                    @update:modelValue="
                      checkboxValueChanged(
                        'completed',
                        promotionObj.checklist.completed,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.siteInspected ||
                      !promotionObj.checklist.measurementsTaken ||
                      !promotionObj.checklist.numberAndSizeDecided ||
                      !promotionObj.checklist.wordingApproved ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.quotationApproved ||
                      !promotionObj.checklist.orderGiven ||
                      !promotionObj.checklist.installed ||
                      !promotionObj.checklist.emailed ||
                      !promotionObj.checklist.boardsRemoved ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Campaign Completed
                  </div>
                </div>
              </v-col>
              <div style="font-weight: bold" class="pa-0 my-3">
                Optional Checklist
              </div>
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
                    hide-details
                    density="compact"
                    v-model="
                      promotionObj.checklist.weatherResistantMaterialConsidered
                    "
                    @update:modelValue="
                      checkboxValueChanged(
                        'weatherResistantMaterialConsidered',
                        promotionObj.checklist
                          .weatherResistantMaterialConsidered,
                        0
                      )
                    "
                    :readonly="
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Weather Resistant Material Considered
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.StandardsComplied"
                    @update:modelValue="
                      checkboxValueChanged(
                        'StandardsComplied',
                        promotionObj.checklist.StandardsComplied,
                        0
                      )
                    "
                    :readonly="
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Signage Complies with Local Regulatory Standards
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.linesEvaluated"
                    @update:modelValue="
                      checkboxValueChanged(
                        'linesEvaluated',
                        promotionObj.checklist.linesEvaluated,
                        0
                      )
                    "
                    :readonly="
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Sight Lines Evaluated for Maximum Efficiency
                  </div>
                </div>
              </v-col>
            </v-col>
            <v-col
              cols="5"
              v-if="promotionObj.promotionType == 'Brochure'"
              :class="{ 'disabled-text': item.promotionId == 1 }"
            >
              <div style="font-weight: bold" class="pa-0 my-3">
                <div class="d-flex align-center justify-space-between">
                  <span>Promotion Checklist</span>
                </div>
              </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.targetedAudienceDecided"
                    @update:modelValue="
                      checkboxValueChanged(
                        'targetedAudienceDecided',
                        promotionObj.checklist.targetedAudienceDecided,
                        0
                      )
                    "
                    :readonly="
                      promotionObj.checklist.quantityDecided ||
                      promotionObj.checklist.quotationCalled ||
                      promotionObj.checklist.contentApproved ||
                      promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.orderGiven ||
                      promotionObj.checklist.distributionPlanFinished ||
                      promotionObj.checklist.distributionStarted ||
                      promotionObj.checklist.ownersInformed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Method of Distribution and Targeted Audience Decided
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.quantityDecided"
                    @update:modelValue="
                      checkboxValueChanged(
                        'quantityDecided',
                        promotionObj.checklist.quantityDecided,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.targetedAudienceDecided ||
                      promotionObj.checklist.quotationCalled ||
                      promotionObj.checklist.contentApproved ||
                      promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.orderGiven ||
                      promotionObj.checklist.distributionPlanFinished ||
                      promotionObj.checklist.distributionStarted ||
                      promotionObj.checklist.ownersInformed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Quantity Decided
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.quotationCalled"
                    @update:modelValue="
                      checkboxValueChanged(
                        'quotationCalled',
                        promotionObj.checklist.quotationCalled,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.targetedAudienceDecided ||
                      !promotionObj.checklist.quantityDecided ||
                      promotionObj.checklist.contentApproved ||
                      promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.orderGiven ||
                      promotionObj.checklist.distributionPlanFinished ||
                      promotionObj.checklist.distributionStarted ||
                      promotionObj.checklist.ownersInformed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Quotation Called
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.contentApproved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'contentApproved',
                        promotionObj.checklist.contentApproved,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.targetedAudienceDecided ||
                      !promotionObj.checklist.quantityDecided ||
                      !promotionObj.checklist.quotationCalled ||
                      promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.orderGiven ||
                      promotionObj.checklist.distributionPlanFinished ||
                      promotionObj.checklist.distributionStarted ||
                      promotionObj.checklist.ownersInformed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Content Approved
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.photographsSelected"
                    @update:modelValue="
                      checkboxValueChanged(
                        'photographsSelected',
                        promotionObj.checklist.photographsSelected,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.targetedAudienceDecided ||
                      !promotionObj.checklist.quantityDecided ||
                      !promotionObj.checklist.quotationCalled ||
                      !promotionObj.checklist.contentApproved ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.orderGiven ||
                      promotionObj.checklist.distributionPlanFinished ||
                      promotionObj.checklist.distributionStarted ||
                      promotionObj.checklist.ownersInformed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Photographs Selected
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.artworkApproved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'artworkApproved',
                        promotionObj.checklist.artworkApproved,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.targetedAudienceDecided ||
                      !promotionObj.checklist.quantityDecided ||
                      !promotionObj.checklist.quotationCalled ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.orderGiven ||
                      promotionObj.checklist.distributionPlanFinished ||
                      promotionObj.checklist.distributionStarted ||
                      promotionObj.checklist.ownersInformed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Artwork Approved
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.readyToPublish"
                    @update:modelValue="
                      checkboxValueChanged(
                        'readyToPublish',
                        promotionObj.checklist.readyToPublish,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.targetedAudienceDecided ||
                      !promotionObj.checklist.quantityDecided ||
                      !promotionObj.checklist.quotationCalled ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.orderGiven ||
                      promotionObj.checklist.distributionPlanFinished ||
                      promotionObj.checklist.distributionStarted ||
                      promotionObj.checklist.ownersInformed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Ready to Publish
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.orderGiven"
                    @update:modelValue="
                      checkboxValueChanged(
                        'orderGiven',
                        promotionObj.checklist.orderGiven,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.targetedAudienceDecided ||
                      !promotionObj.checklist.quantityDecided ||
                      !promotionObj.checklist.quotationCalled ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.distributionPlanFinished ||
                      promotionObj.checklist.distributionStarted ||
                      promotionObj.checklist.ownersInformed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Print Order Given
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.distributionPlanFinished"
                    @update:modelValue="
                      checkboxValueChanged(
                        'distributionPlanFinished',
                        promotionObj.checklist.distributionPlanFinished,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.targetedAudienceDecided ||
                      !promotionObj.checklist.quantityDecided ||
                      !promotionObj.checklist.quotationCalled ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.orderGiven ||
                      promotionObj.checklist.distributionStarted ||
                      promotionObj.checklist.ownersInformed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Distribution Plan Finalised
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.distributionStarted"
                    @update:modelValue="
                      checkboxValueChanged(
                        'distributionStarted',
                        promotionObj.checklist.distributionStarted,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.targetedAudienceDecided ||
                      !promotionObj.checklist.quantityDecided ||
                      !promotionObj.checklist.quotationCalled ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.orderGiven ||
                      !promotionObj.checklist.distributionPlanFinished ||
                      promotionObj.checklist.ownersInformed ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Distribution Started
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.ownersInformed"
                    @update:modelValue="
                      checkboxValueChanged(
                        'ownersInformed',
                        promotionObj.checklist.ownersInformed,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.targetedAudienceDecided ||
                      !promotionObj.checklist.quantityDecided ||
                      !promotionObj.checklist.quotationCalled ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.orderGiven ||
                      !promotionObj.checklist.distributionPlanFinished ||
                      !promotionObj.checklist.distributionStarted ||
                      promotionObj.checklist.completed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Owners Informed
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.completed"
                    @update:modelValue="
                      checkboxValueChanged(
                        'completed',
                        promotionObj.checklist.completed,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.targetedAudienceDecided ||
                      !promotionObj.checklist.quantityDecided ||
                      !promotionObj.checklist.quotationCalled ||
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.orderGiven ||
                      !promotionObj.checklist.distributionPlanFinished ||
                      !promotionObj.checklist.distributionStarted ||
                      !promotionObj.checklist.ownersInformed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Campaign Completed
                  </div>
                </div>
              </v-col>
            </v-col>
            <v-col
              cols="5"
              v-if="promotionObj.promotionType == 'E-flyer'"
              :class="{ 'disabled-text': item.promotionId == 1 }"
            >
              <div style="font-weight: bold" class="pa-0 my-3">
                <div class="d-flex align-center justify-space-between">
                  <span>Promotion Checklist</span>
                </div>
              </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.adScheduled"
                    @update:modelValue="
                      checkboxValueChanged(
                        'adScheduled',
                        promotionObj.checklist.adScheduled,
                        0
                      )
                    "
                    :readonly="
                      promotionObj.checklist.quotationCalled ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Ads Scheduled
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.quotationCalled"
                    @update:modelValue="
                      checkboxValueChanged(
                        'quotationCalled',
                        promotionObj.checklist.quotationCalled,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.adScheduled ||
                      promotionObj.checklist.wordingApproved ||
                      promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.paidAndConfirmed ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Quotation Called
                  </div>
                </div>
              </v-col>
              <!-- <v-col cols="12" class="pb-0">
                <div
                  style="
                    display: flex;
                    align-items: center;
                    gap: 2%;
                    width: 100%;
                  "
                >
                  <div
                    class="label-text-style pl-9"
                    style="display: flex; gap: 5px"
                  >
                    Carrier Decided
                  </div>
                </div>
              </v-col> -->
              <!-- <v-container v-if="promotionObj.checklist">
                <v-col
                  v-for="(item, index) in promotionObj.checklist.carrierDecided"
                  :key="index"
                  cols="12"
                  class="pb-0"
                >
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
                      hide-details
                      density="compact"
                      v-model="promotionObj.checklist.carrierDecided[index]"
                      @update:modelValue="
                        checkboxValueChanged(
                          'carrierDecided',
                          promotionObj.checklist.carrierDecided[index],
                          index + 1
                        )
                      "
                      :readonly="
                        !promotionObj.checklist.adScheduled ||
                        !promotionObj.checklist.quotationCalled ||
                        promotionObj.checklist.wordingApproved ||
                        promotionObj.checklist.photographsSelected ||
                        promotionObj.checklist.artworkApproved ||
                        promotionObj.checklist.paidAndConfirmed ||
                        promotionObj.checklist.emailed ||
                        promotionObj.checklist.campaignEnded ||
                        isSTAFF || !isLatest || item.promotionId == 1 || isCompletedPlan
                      "
                    :disabled="item.promotionId == 1"></v-checkbox>
                    <div
                      class="label-text-style"
                      style="display: flex; gap: 5px"
                    >
                      {{
                        index == 0 ? "Email Distribution Services" : "Whatsapp"
                      }}
                    </div>
                  </div>
                </v-col>
              </v-container> -->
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.wordingApproved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'wordingApproved',
                        promotionObj.checklist.wordingApproved,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.adScheduled ||
                      !promotionObj.checklist.quotationCalled ||
                      promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.paidAndConfirmed ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Wording Approved
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.photographsSelected"
                    @update:modelValue="
                      checkboxValueChanged(
                        'photographsSelected',
                        promotionObj.checklist.photographsSelected,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.adScheduled ||
                      !promotionObj.checklist.quotationCalled ||
                      !promotionObj.checklist.wordingApproved ||
                      promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.paidAndConfirmed ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Photographs Selected
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.artworkApproved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'artworkApproved',
                        promotionObj.checklist.artworkApproved,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.adScheduled ||
                      !promotionObj.checklist.quotationCalled ||
                      !promotionObj.checklist.wordingApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.paidAndConfirmed ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Artwork Approved
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.readyToPublish"
                    @update:modelValue="
                      checkboxValueChanged(
                        'readyToPublish',
                        promotionObj.checklist.readyToPublish,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.adScheduled ||
                      !promotionObj.checklist.quotationCalled ||
                      !promotionObj.checklist.wordingApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.artworkApproved ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.paidAndConfirmed ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Ready to Publish
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.published"
                    @update:modelValue="
                      checkboxValueChanged(
                        'published',
                        promotionObj.checklist.published,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.adScheduled ||
                      !promotionObj.checklist.quotationCalled ||
                      !promotionObj.checklist.wordingApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.paidAndConfirmed ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Published
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.paidAndConfirmed"
                    @update:modelValue="
                      checkboxValueChanged(
                        'paidAndConfirmed',
                        promotionObj.checklist.paidAndConfirmed,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.adScheduled ||
                      !promotionObj.checklist.quotationCalled ||
                      !promotionObj.checklist.wordingApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.published ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Fees Paid and Schedule Confirmed
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.emailed"
                    @update:modelValue="
                      checkboxValueChanged(
                        'emailed',
                        promotionObj.checklist.emailed,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.adScheduled ||
                      !promotionObj.checklist.quotationCalled ||
                      !promotionObj.checklist.wordingApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.published ||
                      !promotionObj.checklist.paidAndConfirmed ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Ad Link/Flyer Emailed to Owners
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.campaignEnded"
                    @update:modelValue="
                      checkboxValueChanged(
                        'campaignEnded',
                        promotionObj.checklist.campaignEnded,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.adScheduled ||
                      !promotionObj.checklist.quotationCalled ||
                      !promotionObj.checklist.wordingApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.artworkApproved ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.published ||
                      !promotionObj.checklist.paidAndConfirmed ||
                      !promotionObj.checklist.emailed ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Campaign Ended
                  </div>
                </div>
              </v-col>
            </v-col>
            <v-col
              cols="5"
              v-if="promotionObj.promotionType == 'Google Ads'"
              :class="{ 'disabled-text': item.promotionId == 1 }"
            >
              <div style="font-weight: bold" class="pa-0 my-3">
                <div class="d-flex align-center justify-space-between">
                  <span>Promotion Checklist</span>
                </div>
              </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.contentApproved"
                    @update:modelValue="
                      checkboxValueChanged(
                        'contentApproved',
                        promotionObj.checklist.contentApproved,
                        0
                      )
                    "
                    :readonly="
                      promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.conversionTrackingSet ||
                      promotionObj.checklist.keywordTargetingSet ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.soldStatusUpdated ||
                      promotionObj.checklist.googleReviewIncluded ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Ad Content Approved
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.photographsSelected"
                    @update:modelValue="
                      checkboxValueChanged(
                        'photographsSelected',
                        promotionObj.checklist.photographsSelected,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.contentApproved ||
                      promotionObj.checklist.conversionTrackingSet ||
                      promotionObj.checklist.keywordTargetingSet ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.soldStatusUpdated ||
                      promotionObj.checklist.googleReviewIncluded ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Photographs Selected
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.conversionTrackingSet"
                    @update:modelValue="
                      checkboxValueChanged(
                        'conversionTrackingSet',
                        promotionObj.checklist.conversionTrackingSet,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      promotionObj.checklist.keywordTargetingSet ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.soldStatusUpdated ||
                      promotionObj.checklist.googleReviewIncluded ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Google Ads Conversion Tracking Set
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.keywordTargetingSet"
                    @update:modelValue="
                      checkboxValueChanged(
                        'keywordTargetingSet',
                        promotionObj.checklist.keywordTargetingSet,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.conversionTrackingSet ||
                      promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.soldStatusUpdated ||
                      promotionObj.checklist.googleReviewIncluded ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Relevant Keyword and Location Targeting Set
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.readyToPublish"
                    @update:modelValue="
                      checkboxValueChanged(
                        'readyToPublish',
                        promotionObj.checklist.readyToPublish,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.conversionTrackingSet ||
                      !promotionObj.checklist.keywordTargetingSet ||
                      promotionObj.checklist.published ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.soldStatusUpdated ||
                      promotionObj.checklist.googleReviewIncluded ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Ready to Publish
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.published"
                    @update:modelValue="
                      checkboxValueChanged(
                        'published',
                        promotionObj.checklist.published,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.conversionTrackingSet ||
                      !promotionObj.checklist.keywordTargetingSet ||
                      !promotionObj.checklist.readyToPublish ||
                      promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.soldStatusUpdated ||
                      promotionObj.checklist.googleReviewIncluded ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Published
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.campaignStarted"
                    @update:modelValue="
                      checkboxValueChanged(
                        'campaignStarted',
                        promotionObj.checklist.campaignStarted,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.conversionTrackingSet ||
                      !promotionObj.checklist.keywordTargetingSet ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.published ||
                      promotionObj.checklist.emailed ||
                      promotionObj.checklist.soldStatusUpdated ||
                      promotionObj.checklist.googleReviewIncluded ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Advertising Campaign Started
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.emailed"
                    @update:modelValue="
                      checkboxValueChanged(
                        'emailed',
                        promotionObj.checklist.emailed,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.conversionTrackingSet ||
                      !promotionObj.checklist.keywordTargetingSet ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.published ||
                      !promotionObj.checklist.campaignStarted ||
                      promotionObj.checklist.soldStatusUpdated ||
                      promotionObj.checklist.googleReviewIncluded ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Ad Link Emailed to Owners
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.soldStatusUpdated"
                    @update:modelValue="
                      checkboxValueChanged(
                        'soldStatusUpdated',
                        promotionObj.checklist.soldStatusUpdated,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.conversionTrackingSet ||
                      !promotionObj.checklist.keywordTargetingSet ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.published ||
                      !promotionObj.checklist.campaignStarted ||
                      !promotionObj.checklist.emailed ||
                      promotionObj.checklist.googleReviewIncluded ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Product Updated as ‘Sold’
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.googleReviewIncluded"
                    @update:modelValue="
                      checkboxValueChanged(
                        'googleReviewIncluded',
                        promotionObj.checklist.googleReviewIncluded,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.conversionTrackingSet ||
                      !promotionObj.checklist.keywordTargetingSet ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.published ||
                      !promotionObj.checklist.campaignStarted ||
                      !promotionObj.checklist.emailed ||
                      !promotionObj.checklist.soldStatusUpdated ||
                      promotionObj.checklist.campaignEnded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Google Review Included in Product Description
                  </div>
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
                    hide-details
                    density="compact"
                    v-model="promotionObj.checklist.campaignEnded"
                    @update:modelValue="
                      checkboxValueChanged(
                        'campaignEnded',
                        promotionObj.checklist.campaignEnded,
                        0
                      )
                    "
                    :readonly="
                      !promotionObj.checklist.contentApproved ||
                      !promotionObj.checklist.photographsSelected ||
                      !promotionObj.checklist.conversionTrackingSet ||
                      !promotionObj.checklist.keywordTargetingSet ||
                      !promotionObj.checklist.readyToPublish ||
                      !promotionObj.checklist.published ||
                      !promotionObj.checklist.campaignStarted ||
                      !promotionObj.checklist.emailed ||
                      !promotionObj.checklist.soldStatusUpdated ||
                      !promotionObj.checklist.googleReviewIncluded ||
                      isSTAFF ||
                      !isLatest ||
                      item.promotionId == 1 ||
                      isCompletedPlan
                    "
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>
                  <div class="label-text-style" style="display: flex; gap: 5px">
                    Campaign Ended
                  </div>
                </div>
              </v-col>
            </v-col>

            <!-- <v-col cols="6">
              <v-row
                v-if="
                  this.isUpdatedFinalAdImage &&
                  this.promotionObj.status != 'Published' &&
                  this.promotionObj.status != 'Re-publish In Progress' &&
                  this.promotionObj.status != 'Republished'
                "
                class="rowContainerWrapper pb-2"
                style="align-items: center"
              >
                <div
                  style="
                    display: grid;
                    grid-template-rows: 1fr 1fr;
                    row-gap: 5px;
                    column-gap: 5px;
                  "
                >
                  <div style="font-weight: bold" class="py-0">
                    Ad Publishing State
                  </div>
                  <div class="py-0 pr-3">Confirm ad publishing state</div>
                </div>
                <v-spacer></v-spacer>
                <v-btn
                  @click="publishPromotion"
                  :disabled="item.status == 'Published'"
                  style="color: #556b78; font-weight: bold"
                >
                  {{ item.status != "Published" ? "Publish" : "Published" }}
                </v-btn>
                <v-spacer></v-spacer>
              </v-row>

              <div
                v-if="
                  item.status == 'Published' || item.status == 'Republished'
                "
              >
                <div style="font-weight: bold" class="py-0">Re-publish</div>
                <v-row
                  class="rowContainerWrapper py-1"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2" cols="5"> Description </v-col>
                  <v-col class="pa-0 pl-2" cols="7">
                    <v-textarea
                      placeholder="Ad description"
                      v-model="republishObj.description"
                      density="compact"
                      rows="2"
                      variant="outlined"
                      bg-color="white"
                      hide-details
                    ></v-textarea>
                  </v-col>
                </v-row>
                <v-row
                  class="rowContainerWrapper py-1"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2" cols="5"> Set Date </v-col>
                  <v-col class="pa-0 pl-2" cols="7">
                    <v-date-input
                      v-model="republishObj.republishDate"
                      label="Select a date"
                      prepend-icon=""
                      variant="outlined"
                      density="compact"
                      append-inner-icon="$calendar"
                      hide-details
                      :hide-actions="true"
                      style="border-radius: 5px"
                      :rules="[(v) => !!v || 'This field is required']"
                      :error="isSubmitted && !selectedItem"
                      :error-messages="
                        isSubmitted && !selectedItem
                          ? 'This field is required'
                          : ''
                      "
                    ></v-date-input>
                  </v-col>
                </v-row>
                <v-row
                  class="rowContainerWrapper py-1"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2" cols="5"> Publishing Cost </v-col>
                  <v-col class="pa-0 pl-2" cols="7">
                    <v-text-field
                      hide-details
                      variant="outlined"
                      v-model="formattedTempRepublishingCost"
                      type="text"
                      density="compact"
                    >
                    </v-text-field>
                  </v-col>
                </v-row>
              </div>
              <v-row
                v-if="item.status == 'Re-publish In Progress'"
                class="rowContainerWrapper py-6"
                style="align-items: center"
              >
                <div
                  style="
                    display: grid;
                    grid-template-rows: 1fr 1fr;
                    row-gap: 5px;
                    column-gap: 5px;
                  "
                >
                  <div style="font-weight: bold" class="pa-0 ma-0">
                    Ad Re-publishing State
                  </div>
                  <div class="py-0 pr-3">Confirm ad re-publishing state</div>
                </div>
                <v-spacer></v-spacer>
                <v-btn
                  @click="rePublishPromotion"
                  style="color: #556b78; font-weight: bold"
                >
                  {{
                    item.status == "Re-publish In Progress"
                      ? "Re-publish"
                      : "Re-published"
                  }}
                </v-btn>
                <v-spacer></v-spacer>
              </v-row>
              <div style="font-weight: bold" class="pa-0 my-3">Summary</div>
              <v-row
                class="align-top mb-3"
                :style="{
                  backgroundColor: '#F4F6FB',
                }"
                v-for="(item, index) in (promotionObj?.summary || [])
                  .slice()
                  .reverse()"
                :key="index"
              >
                <v-col cols="12">
                  <v-row class="d-flex align-center mb-1" no-gutters>
                    <v-col cols="auto">
                      <v-chip
                        color="green lighten-4"
                        text-color="green darken-2"
                        >Promotion</v-chip
                      >
                    </v-col>

                    <v-col cols="auto" class="ml-3">
                      {{ item.referenceId }}
                    </v-col>
                  </v-row>

                  <v-row class="d-flex align-center mb-2" no-gutters>
                    <v-col cols="auto">
                      <v-chip
                        color="amber lighten-4"
                        text-color="amber darken-2"
                        >State</v-chip
                      >
                    </v-col>

                    <v-col cols="auto" class="ml-3">
                      {{ item.action }}
                    </v-col>
                  </v-row>
                  <v-row no-gutters>
                    <v-col cols="auto">{{ item.comment }} </v-col>
                  </v-row>
                </v-col>
                <v-row no-gutters>
                  <v-col cols="auto" class="d-flex flex-column ml-auto">
                    <span style="font-size: 12px; margin: 5px"
                      >Created at :
                      {{
                        getReadableDateTime(item.createdAt).slice(0, -3)
                      }}</span
                    >
                  </v-col>
                </v-row>
              </v-row>
            </v-col> -->
          </v-row>
        </div>
      </v-col>
    </v-row>
    <v-dialog
    :retain-focus="false"
    v-model="viewPropertyImagesDialog"
    persistent
    max-width="1000"
  >
    <v-card>
      <v-toolbar color="primaryColor" density="compact" :flat="true">
        <v-toolbar-title>Select Images</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon="mdi-close" @click="closePropertyImagesDialog"></v-btn>
        <!-- <v-icon size="25"  @click="cancel">mdi-close</v-icon> -->
      </v-toolbar>
      <v-card-text class="mt-4 pb-0">
        <div
          style="
            display: flex;
            flex-direction: column;
            flex: 1 0 auto;
            border-radius: 10px;
          "
          class="main-v-card-border-color-class mt-2"
        >
          <v-container fluid style="overflow-y: auto; height: 500px">
            <v-row dense>
              <v-col
                v-for="(item, index) in propertyImages"
                :key="item.documentId"
                cols="6"
                class="d-flex flex-column align-center"
              >
                <div style="position: relative; width: 100%">
                  <!-- Checkbox in top-left -->
                  <v-checkbox
                    v-model="selectedPropertyImages"
                    :value="item"
                    class="pa-0 ma-0"
                    style="
                      position: absolute;
                      top: 8px;
                      left: 8px;
                      z-index: 2;
                      background-color: white;
                      border-radius: 4px;
                    "
                    hide-details
                    multiple
                    :disabled="item.promotionId == 1"
                  ></v-checkbox>

                  <!-- Media rendering -->
                  <div
                    v-if="item.mediaType === 'image'"
                    @click.stop="viewDocument(item)"
                    style="cursor: pointer;display: flex; flex-direction: column"
                    class="align-center justify-center"
                  >
                    <v-img
                      :src="getMedia(item.documentId, true)"
                      aspect-ratio="1.5"
                      class="rounded-lg"
                      width="100%"
                    ></v-img>
                    <div>{{index+1}}</div>
                  </div>

                  <div v-else-if="item.mediaType === 'pdf'">
                    <v-img src="@/assets/img/pdfIcon.svg" width="100%"></v-img>
                    <p class="text-center">PDF</p>
                  </div>

                  <div v-else>
                    <v-img
                      src="@/assets/img/emptyDocIcon.svg"
                      width="100%"
                    ></v-img>
                    <p class="text-center">Doc</p>
                  </div>
                </div>
              </v-col>
            </v-row>
          </v-container>
        </div>
      </v-card-text>
      <v-card-actions class="px-9 pb-4 mt-5">
        <v-btn
          color="#B12721"
          width="200px"
          class="px-4"
          variant="outlined"
          rounded
          @click="closePropertyImagesDialog"
        >
          Cancel
        </v-btn>
        <v-spacer></v-spacer>
        <v-btn
          color="#B12721"
          class="px-4"
          width="200px"
          variant="flat"
          rounded
          @click="addPropertyImageToAttchments"
        >
          Confirm
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
  <v-dialog
    :retain-focus="false"
    v-model="viewAttachmentsDialog"
    persistent
    max-width="1000"
    max-height="600"
  >
    <v-card>
      <v-toolbar color="primaryColor" density="compact" :flat="true">
        <v-toolbar-title>Attachments</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon="mdi-close" @click="viewAttachmentsDialog = false"></v-btn>
        <!-- <v-icon size="25"  @click="cancel">mdi-close</v-icon> -->
      </v-toolbar>
      <v-card-text class="mt-4 pb-0 flex-grow-1" style="overflow-y: auto">
        <div
          style="
            display: flex;
            flex-direction: column;
            flex: 1 0 auto;
            border-radius: 10px;
          "
          class="main-v-card-border-color-class my-2"
        >
          <v-row
            class="rowContainerWrapper"
            style="display: flex; flex-direction: column; flex: 1 0 auto"
          >
            <v-col
              style="display: flex; flex-direction: column; flex: 1 0 auto"
            >
              <div class="image-uploader">
                <VueDraggable
                  v-if="OrderedAttachments.length > 0"
                  chosenClass="dragClass"
                  :bubbleScroll="true"
                  :scrollSensitivity="3000"
                  :animation="150"
                  v-model="OrderedAttachments"
                  item-key="id"
                  class="draggable-list"
                  @start="onStart"
                  @end="onEnd"
                  style="display: flex; flex-wrap: wrap; gap: 16px"
                  :disabled="!canUpdate"
                >
                  <div
                    class="image-container"
                    v-for="item in OrderedAttachments"
                    :key="item.sortIndex"
                    style="
                      flex: 0 1 calc(33.333% - 16px);
                      box-sizing: border-box;
                    "
                  >
                    <div class="position-relative">
                      <v-btn
                        v-if="canUpdate"
                        icon
                        size="small"
                        class="position-absolute top-1 right-0"
                        @click="deleteAttachmentTemp(item)"
                        style="z-index: 1; width: 25px; height: 25px"
                      >
                        <v-icon>mdi-close</v-icon>
                      </v-btn>
                      <v-img
                        :src="item.documentUrl"
                        alt="Uploaded image"
                        class="image-preview rounded-lg mr-1 mt-1"
                        lazy-src="@/assets/placeholder.png"
                        @click.stop="viewDocument(item)"
                      />
                    </div>
                  </div>
                </VueDraggable>

                <!-- {{ images }} -->
              </div>
            </v-col>
          </v-row>

          <!-- <div
            class="d-flex align-center"
            style="margin-top: 10px; margin-bottom: 10px"
          >
            <div
              class="pa-2 rounded-lg mt-2 ml-0"
              style="min-height: 500px; width: 100%; font-size: 12px"
            >
              <div>
                <v-row>
                  <v-col
                    v-for="(document, index) in attachments"
                    :key="index"
                    cols="6"
                    class="position-relative"
                  >
                    <v-btn
                      icon
                      size="small"
                      class="position-absolute top-1 right-0"
                      @click="deleteAttachmentTemp(document)"
                      style="z-index: 1; width: 25px; height: 25px"
                    >
                      <v-icon>mdi-close</v-icon>
                    </v-btn>
                    
                    <div v-if="document.mediaType === 'image'">
                      <v-img
                        :src="getMedia(document.documentId, true)"
                        aspect-ratio="1.5"
                        class="rounded-lg"
                        width="100%"
                      >
                      </v-img>
                      <p>Image {{ index + 1 }}</p>
                    </div>
                    <div v-else-if="document.mediaType === 'pdf'">
                      <v-img
                        src="@/assets/img/pdfIcon.svg"
                        width="100%"
                      ></v-img>
                      <p>Image {{ index + 1 }}</p>
                    </div>
                    <div v-else>
                      <v-img
                        width="100%"
                        src="@/assets/img/emptyDocIcon.svg"
                      ></v-img>
                      <p>Image {{ index + 1 }}</p>
                    </div>
                  </v-col>
                </v-row>
              </div>
            </div>
          </div> -->

          <!-- <v-data-table
                      style="flex: 1 0 auto; overflow-y: auto; height: 200px"
                      :headers="attachmentsTableHeaders"
                      :loading="loading"
                      :items="attachments"
                      :fixed-header="true"
                      item-value="adGroupID"
                      class="custom-table"
                      hide-default-footer
                      hide-default-header
                      :items-per-page="-1"
                    >
                      <template v-slot:[`item.name`]="props">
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
                          "
                        >
                          <v-btn
                            rounded
                            variant="outlined"
                            :color="btnColor"
                            width="100px"
                            @click.stop="viewDocument(props.item)"
                            >View</v-btn
                          >
                          <v-icon
                            class="mr-3"
                            @click.stop="deleteAttachmentTemp(props.item)"
                            :disabled="!canUpdate"
                            >mdi-window-close</v-icon
                          >  
                        </div>
                      </template>
                    </v-data-table> -->
        </div>
      </v-card-text>
      <v-card-actions class="px-9 pb-4 mt-5 justify-center">
        <v-btn
          variant="outlined"
          :color="btnColor"
          width="200px"
          style="background-color: white; font-weight: bold"
          @click="saveImageOrder"
          :disabled="!canUpdate"
          >Save Image Order</v-btn
        >
      </v-card-actions>
    </v-card>
  </v-dialog>
  <v-dialog
    :retain-focus="false"
    v-model="viewFinalImagesDialog"
    persistent
    max-width="1000"
  >
    <v-card>
      <v-toolbar color="primaryColor" density="compact" :flat="true">
        <v-toolbar-title>Final Ad Image</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon="mdi-close" @click="viewFinalImagesDialog = false"></v-btn>
        <!-- <v-icon size="25"  @click="cancel">mdi-close</v-icon> -->
      </v-toolbar>
      <v-card-text class="mt-4 pb-0">
        <div
          style="
            display: flex;
            flex-direction: column;
            flex: 1 0 auto;
            border-radius: 10px;
          "
          class="main-v-card-border-color-class mt-2"
        >
          <div
            class="d-flex align-center"
            style="margin-top: 10px; margin-bottom: 10px"
          >
            <div
              class="pa-2 rounded-lg mt-2 ml-0"
              style="min-height: 500px; width: 100%; font-size: 12px"
            >
              <div>
                <v-row>
                  <v-col
                    v-for="(document, index) in finalImage"
                    :key="index"
                    cols="6"
                    class="position-relative"
                  >
                    <v-btn
                      v-if="canUpdate"
                      icon
                      size="small"
                      class="position-absolute top-1 right-0"
                      @click="deleteFinalImageTemp(document)"
                      style="z-index: 1; width: 25px; height: 25px"
                    >
                      <v-icon>mdi-close</v-icon>
                    </v-btn>
                    <!-- <div
                        v-if="document.mediaType === 'audio'"
                        class="audio-thumbnail"
                        @click="handleMediaPreview(document.documentId, 'audio')"
                      >
                        <div class="audio-thumbnail-inner" style="cursor: pointer">
                          <v-icon size="40" class="audio-icon"
                            >mdi-play-circle</v-icon
                          >
                          <p>{{ document.name }}</p>
                        </div>
                      </div> -->
                    <div v-if="document.mediaType === 'image'">
                      <v-img
                        :src="getMedia(document.documentId, true)"
                        aspect-ratio="1.5"
                        class="rounded-lg"
                        width="100%"
                        @click.stop="viewDocument(document)"
                      >
                      </v-img>
                      <p>Final Image {{ index + 1 }}</p>
                    </div>
                    <div v-else-if="document.mediaType === 'pdf'">
                      <v-img
                        src="@/assets/img/pdfIcon.svg"
                        width="100%"
                      ></v-img>
                      <p>Image {{ index + 1 }}</p>
                    </div>
                    <div v-else>
                      <v-img
                        width="100%"
                        src="@/assets/img/emptyDocIcon.svg"
                      ></v-img>
                      <p>Image {{ index + 1 }}</p>
                    </div>
                  </v-col>
                </v-row>
              </div>
            </div>
          </div>
        </div>
      </v-card-text>
    </v-card>
  </v-dialog>
  <ImageViewerDialog
    :title="'View Image'"
    :viewItem="viewItem"
    :showDialog="showImageDialog"
    @close-dialog="closeImageDialog"
  />
  <PdfViewerDialog
    :title="'View PDF'"
    :viewItem="viewItem"
    :showDialog="showPdfDialog"
    @close-dialog="closePdfDialog"
  />
  <v-dialog
    :retain-focus="false"
    v-model="viewAddListItemDialog"
    persistent
    max-width="500"
  >
    <v-card>
      <v-toolbar color="primaryColor" density="compact" :flat="true">
        <v-toolbar-title
          >Add {{ addItemObj.title ? addItemObj.title : "" }}</v-toolbar-title
        >
        <v-spacer></v-spacer>
        <v-btn icon="mdi-close" @click="closeAddItem"></v-btn>
        <!-- <v-icon size="25"  @click="cancel">mdi-close</v-icon> -->
      </v-toolbar>
      <v-card-text class="mt-4 pb-0">
        <v-form ref="addItemRef">
          <v-container>
            <div>Name</div>
            <v-text-field
              class="custom-error-field"
              hide-details
              variant="outlined"
              density="compact"
              v-model="inputMsg"
              placeholder="Enter name"
              required
              :rules="[(v) => !!v || '*Required']"
            >
            </v-text-field>
          </v-container>
        </v-form>
      </v-card-text>

      <v-card-actions class="px-9 pb-4 mt-5">
        <v-btn
          color="#B12721"
          width="200px"
          class="px-4"
          variant="outlined"
          rounded
          @click="cancelAddItem"
        >
          Cancel
        </v-btn>
        <v-spacer></v-spacer>
        <v-btn
          color="#B12721"
          class="px-4"
          width="200px"
          variant="flat"
          rounded
          @click="pushAddItem"
        >
          Add
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
  <v-dialog v-model="adTemplateDialog" persistent max-width="1200px" scrollable>
    <v-card class="d-flex flex-column" style="max-height: 90vh">
      <!-- Toolbar -->
      <v-toolbar color="primaryColor" density="compact" flat>
        <v-toolbar-title>Ad Content</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon="mdi-close" @click="cancelAdTemplateDialog"></v-btn>
      </v-toolbar>

      <!-- Main content area (flex-grow container) -->
      <v-card-text class="flex-grow-1 pa-0" style="overflow: hidden">
        <v-form ref="adTemplateRef" class="h-100">
          <div class="d-flex flex-row" style="height: 100%">
            <!-- Left Scrollable Column -->
            <div
              class="pa-2"
              style="
                width: 40%;
                overflow-y: auto;
                border-right: 2px solid #e6e8eb;
                max-height: calc(90vh - 130px);
              "
            >
              <div style="font-weight: bold" class="mb-2">Property Info</div>
              <v-card>
                <AdContentPopup
                  :propertyDetailObj="newPropertyDetailObj"
                  :canUpdate="canUpdate"
                  @property-data-edited="getProperty"
                />
                <!-- <PropertyInfoComponent
                  :activeTab="tabType.INFO"
                  :tabType="tabType"
                  :isPublic="false"
                  :scrollNotNeeded="true"
                  :isBuyerRequirementMode="true"
                  :propertyDetailObj="propertyDetailObj"
                  :propertyProjectDetailObj="propertyProjectDetailObj"
                  :hideContactInfo="false"
                /> -->
              </v-card>
            </div>

            <!-- Right Scrollable Column -->
            <div
              class="pa-2"
              style="
                width: 60%;
                overflow-y: auto;
                max-height: calc(90vh - 130px);
              "
            >
              <div
                style="
                  display: flex;
                  flex-direction: row;
                  justify-content: space-between;
                "
              >
                <div>
                  <div style="font-weight: bold" class="mb-2">Ad Content</div>
                  <div class="mb-2">Type/Paste ad text here</div>
                </div>
                <v-btn
                  icon
                  color="#B12721"
                  @click="copyAdContentToClipboard"
                  title="Copy Content"
                >
                  <v-icon>mdi-content-copy</v-icon>
                </v-btn>
                <!-- <v-btn color="#B12721" @click="copyAdContentToClipboard">Copy Ad Content</v-btn> -->
              </div>

              <!-- <quill-editor
                v-model:content="editor"
                ref="qeditor"
                :content-type="'html'"
                theme="snow"
                style="min-height: 200px"
                :read-only="!canUpdate"
              /> -->
              <TipTap
                v-model="editorHtml"
                :readOnlyEditor="!canUpdate"
                @update:text="editorText = $event"
              />
            </div>
          </div>
        </v-form>
      </v-card-text>

      <!-- Footer -->
      <v-card-actions class="px-9 pb-4 mt-2 justify-center">
        <v-btn
          color="#B12721"
          class="px-4"
          width="200px"
          variant="flat"
          rounded
          :disabled="!canUpdate"
          @click="saveAdTemplateDialog"
        >
          Save
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
  <v-dialog
    :retain-focus="false"
    v-model="NotifyAgentDialog"
    persistent
    max-width="500"
  >
    <v-card>
      <v-toolbar color="primaryColor" density="compact" :flat="true">
        <v-toolbar-title>Notify Agent</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon="mdi-close" @click="closeNotifyAgentDialog"></v-btn>
        <!-- <v-icon size="25"  @click="cancel">mdi-close</v-icon> -->
      </v-toolbar>
      <v-card-text class="mt-4 pb-0">
        <v-form ref="addItemRef">
          <v-container>
            <div>Agent’s Email</div>
            <v-text-field
              class="custom-error-field"
              hide-details
              variant="outlined"
              density="compact"
              v-model="agentEmail"
              placeholder="Enter name"
              required
              :rules="[(v) => !!v || '*Required', emailRule]"
            >
            </v-text-field>
          </v-container>
        </v-form>
      </v-card-text>

      <v-card-actions class="px-9 pb-4 mt-5">
        <v-btn
          color="#B12721"
          width="200px"
          class="px-4"
          variant="outlined"
          rounded
          @click="cancelNotifyAgentDialog"
        >
          Cancel
        </v-btn>
        <v-spacer></v-spacer>
        <v-btn
          color="#B12721"
          class="px-4"
          width="200px"
          variant="flat"
          rounded
          @click="saveChangesEmail"
          :disabled="!isValidEmail(agentEmail) || !isGoogleLoggedIn"
        >
          Send
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
  <v-dialog
    :retain-focus="false"
    v-model="viewAddFrequencyDialog"
    persistent
    max-width="500"
  >
    <v-card>
      <v-toolbar color="primaryColor" density="compact" :flat="true">
        <v-toolbar-title>Add New Entry</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon="mdi-close" @click="closeAddFrequencyDialog"></v-btn>
        <!-- <v-icon size="25"  @click="cancel">mdi-close</v-icon> -->
      </v-toolbar>
      <v-card-text class="mt-4 pb-0">
        <v-form ref="addItemRef">
          <v-container>
            <div>Start Date</div>
            <v-date-input
              density="compact"
              variant="outlined"
              placeholder="Set a date"
              bg-color="white"
              :color="primaryColor"
              v-model="newFrequency.startDate"
              prepend-icon=""
              :hide-actions="true"
              append-inner-icon="$calendar"
              hide-details
              required
              :rules="[(v) => !!v || '*Required']"
            ></v-date-input>
          </v-container>
          <v-container>
            <div>Number of Days</div>
            <v-text-field
              class="custom-error-field"
              hide-details
              variant="outlined"
              density="compact"
              type="number"
              v-model.number="newFrequency.days"
              placeholder="Enter the number"
              required
              :rules="[(v) => !!v || '*Required']"
            >
            </v-text-field>
          </v-container>
          <v-container>
            <div>Amount (USD)</div>
            <v-text-field
              class="custom-error-field"
              hide-details
              variant="outlined"
              type="text"
              density="compact"
              @keypress="onKeyPress"
              @input="onInput"
              :rules="[numbersAndCommasRule] && [(v) => !!v || '*Required']"
              v-model="newFrequency.amount"
              placeholder="Enter amount"
              required
            >
            </v-text-field>
          </v-container>
        </v-form>
      </v-card-text>

      <v-card-actions class="px-9 pb-4 mt-5">
        <v-btn
          color="#B12721"
          width="200px"
          class="px-4"
          variant="outlined"
          rounded
          @click="cancelAddFrequencyDialog"
        >
          Cancel
        </v-btn>
        <v-spacer></v-spacer>
        <v-btn
          color="#B12721"
          class="px-4"
          width="200px"
          variant="flat"
          rounded
          @click="addFrequency"
        >
          Add
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
  <v-dialog
    :retain-focus="false"
    v-model="viewAddDateTimeDialog"
    persistent
    max-width="500"
  >
    <v-card>
      <v-toolbar color="primaryColor" density="compact" :flat="true">
        <v-toolbar-title>Add New Entry</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon="mdi-close" @click="closeDateTimeDialog"></v-btn>
        <!-- <v-icon size="25"  @click="cancel">mdi-close</v-icon> -->
      </v-toolbar>
      <v-card-text class="mt-4 pb-0">
        <v-form ref="addItemRef">
          <v-container>
            <div>Date</div>
            <input
              type="date"
              id="date"
              name="date"
              v-model="newDateTime.date"
              :color="primaryColor"
              class="mr-3 rounded-lg pa-2"
              style="width: 100%; height: 40px; border: 1px solid #556b78"
            />
            <!-- <v-date-input
              density="compact"
              variant="outlined"
              placeholder="Set a date"
              bg-color="white"
              :color="primaryColor"
              v-model="newDateTime.date"
              prepend-icon=""
              :hide-actions="true"
              append-inner-icon="$calendar"
              hide-details
              required
              :rules="[(v) => !!v || '*Required']"
            ></v-date-input> -->
          </v-container>
          <v-container>
            <div>Time</div>
            <input
              type="time"
              id="time"
              name="time"
              v-model="newDateTime.time"
              class="mr-3 rounded-lg pa-2"
              style="width: 100%; height: 40px; border: 1px solid #556b78"
            />
          </v-container>
        </v-form>
      </v-card-text>

      <v-card-actions class="px-9 pb-4 mt-5">
        <v-btn
          color="#B12721"
          width="200px"
          class="px-4"
          variant="outlined"
          rounded
          @click="cancelAddDateTimeDialog"
        >
          Cancel
        </v-btn>
        <v-spacer></v-spacer>
        <v-btn
          color="#B12721"
          class="px-4"
          width="200px"
          variant="flat"
          rounded
          @click="addDateTime"
        >
          Add
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
  <v-dialog
    :retain-focus="false"
    v-model="viewAddDemographicDialog"
    persistent
    max-width="500"
  >
    <v-card>
      <v-toolbar color="primaryColor" density="compact" :flat="true">
        <v-toolbar-title>Add New Entry</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon="mdi-close" @click="closeAddDemographicDialog"></v-btn>
        <!-- <v-icon size="25"  @click="cancel">mdi-close</v-icon> -->
      </v-toolbar>
      <v-card-text class="mt-4 pb-0">
        <v-form ref="addItemRef">
          <v-container>
            <div>Demographic</div>
            <v-row>
              <v-select
                v-model="newDemographic.demographic"
                :readonly="!canUpdate"
                hide-details
                density="compact"
                variant="outlined"
                :items="demographicsList"
                class="ma-2"
              >
              </v-select>
              <v-icon
                :color="primaryColor"
                :disabled="!canUpdate"
                size="40"
                @click="addNewItem('Demographics')"
              >
                mdi-plus
              </v-icon>
            </v-row>
          </v-container>
          <v-container>
            <div>Description</div>
            <v-textarea
              :readonly="!canUpdate"
              type="text"
              v-model="newDemographic.description"
              placeholder="Description"
              density="compact"
              rows="2"
              variant="outlined"
              bg-color="white"
              hide-details
            ></v-textarea>
          </v-container>
        </v-form>
      </v-card-text>

      <v-card-actions class="px-9 pb-4 mt-5">
        <v-btn
          color="#B12721"
          width="200px"
          class="px-4"
          variant="outlined"
          rounded
          @click="cancelAddDemographicDialog"
        >
          Cancel
        </v-btn>
        <v-spacer></v-spacer>
        <v-btn
          color="#B12721"
          class="px-4"
          width="200px"
          variant="flat"
          rounded
          @click="addDemographic"
        >
          Add
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
  <v-dialog
    :retain-focus="false"
    v-model="viewUnsavedPromotionAlertDialog"
    persistent
    max-width="500"
  >
    <v-card>
      <v-toolbar color="primaryColor" density="compact" :flat="true">
        <v-toolbar-title>Save Changes</v-toolbar-title>
        <v-spacer></v-spacer>
      </v-toolbar>
      <v-card-text class="mt-4 pb-0">
        <div>Do you want to save changes before leaving?</div>
      </v-card-text>

      <v-card-actions class="px-9 pb-4 mt-5">
        <v-btn
          color="#B12721"
          width="200px"
          class="px-4"
          variant="outlined"
          rounded
          @click="discardUnsavedPromotion"
        >
          Discard
        </v-btn>
        <v-spacer></v-spacer>
        <v-btn
          color="#B12721"
          class="px-4"
          width="200px"
          variant="flat"
          rounded
          @click="saveUnsavedPromotion"
        >
          Save Changes
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>

  <AddToCommunicationTrailDrawer
    :promotionObj="promotionObj"
    :propertyId="propertyDetailObj.propertyId"
    :showAddToCommunicationTrailDrawer="showAddToCommunicationTrailDrawer"
    :promotionsList="promotionsList"
    :promotionPlanIndex="promotionPlanIndex"
    @close-navigation-drawer-emitted="closeNavigation"
  />
  <!-- <RichTextEditorPopup
    v-model="showRichTextEditorPopup"
    :documentType="RichTextEditorEnums.DOCUMENT_VIEW"
    :readOnlyEditor="true"
    :items="selectedItem"
  /> -->
  <LoadingComponent :loadingText="'Please Wait...'" :loading="loading" />
  </v-form>
  
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import { mapActions } from "vuex";
//import globals from "@/globals";
import CommonFunctions from "@/commons/CommonFunctions";
//import { PropertyTypeEnums } from "@/commons/enums";
import { PropertyStatusEnums, ShareInterestStatusEnums } from "@/commons/enums";
import { DateTime } from "luxon";
import ImageViewerDialog from "@/components/mediaViewers/ImageViewerDialog.vue";
import PdfViewerDialog from "@/components/mediaViewers/PdfViewerDialog.vue";
import { CommonEnums, RichTextEditorEnums } from "@/commons/enums";
import AdContentPopup from "./AdContentPopup.vue";
//import PropertyInfoComponent from "@/components/properties/PropertyInfoComponent.vue";
// import { QuillEditor } from "@vueup/vue-quill";
import TipTap from "@/components/TipTap.vue";
import AddToCommunicationTrailDrawer from "./AddToCommunicationTrailDrawer.vue";
import { mapGetters } from "vuex";
import { VueDraggable } from "vue-draggable-plus";
import { PropertyTypeEnums } from "@/commons/enums";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";

//import ImageSortComponent from "@/components/ImageSortComponent.vue";
// import { UserRoleEnums } from "@/commons/enums";
//import { ref } from 'vue';

export default {
  data() {
    return {
      PropertyStatusEnums,
      RichTextEditorEnums,
      ShareInterestStatusEnums,
      primaryBtnColor: ColorVariables.mainTxtColor,
      primaryColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.btnTxtColor,
      promotionObj: {
        promotionId: null,
        promotionType: "Paper Advertisement",
        paperName: [],
        durationWeeks: 0,
        duration: {
          type: "",
          times: 0,
        },
        frequency: "",
        socialMediaFrequency: [],
        demographics: [],
        adSchedule: [],
        siteName: "",
        platformName: "",
        quantity: 0,
        publishTime: 0,
        adSize: "",
        boardNumber: 0,
        designCost: 0.0,
        publisingCost: 0.0,
        destributionMethod: "",
        targetAudience: [],
        carrier: [],
        adContent: {
          heading: "",
          text: "",
          attachments: [],
        },
        checklist: {},
        finalAdImages: [],
        adLink: "",
      },
      id: "",

      items: [],
      drawerNewDocument: false,
      dragging: false,
      loading: false,
      documentName: "",
      documentId: "",
      description: "",
      file: null,
      url: "",
      finalImageFile: null,
      finalImageUrl: "",
      detailObj: {},
      attachments: [],
      propertyImages: [],
      prevAttachments: null,
      prevFinalImages: null,
      attachmentsTableHeaders: [
        {
          title: "Name",
          key: "name",
          width: "5px",
        },
        {
          title: "Media Type",
          key: "mediaType",
        },
        {
          title: "",
          key: "action",
        },
      ],
      propertyImagesTableHeaders: [
        {
          title: "Name",
          key: "name",
          width: "300px",
        },
        {
          title: "",
          key: "action",
        },
      ],
      finalImage: [],
      finalImageTableHeaders: [
        {
          title: "Name",
          key: "name",
          width: "5px",
        },
        {
          title: "Media Type",
          key: "mediaType",
        },
        {
          title: "",
          key: "action",
        },
      ],
      dates: [],
      menu: false,
      isattachnemt: false,
      isFinalImage: false,
      deletedAttachments: [],
      showPdfDialog: false,
      showImageDialog: false,
      viewItem: {},
      communicationTrailData: [],
      isRequiredFilled: false,
      tempDesignCost: 0.0,
      tempPublishingCost: 0.0,
      tempRepublishCost: 0.0,
      isUpdatedFinalAdImage: false,
      prePromotionObj: {},
      prePublishTime: 0,
      viewAddListItemDialog: false,
      paperNamesList: [],
      selectedPaperNames: [],
      selectedDemographics: [],
      selectedCarrier: [],
      selectedTargetAudience: [],
      siteNamesList: [],
      webPromotionsSiteNamesList: [],
      platformNamesList: [],
      adSizeList: [],
      demographicsList: ["Location", "Age", "Gender"],
      CarrierList: ["Email Distribution Services", "Whatsapp"],
      targetAudienceList: [],
      addItemObj: {},
      inputMsg: "",
      addItemPromotionType: "Paper Advertisement",
      isSubmitted: false,
      tempChecklistValues: [],
      canUpdate: true,
      viewPropertyImagesDialog: false,
      selectedPropertyImages: [],
      showRichTextEditorPopup: false,
      adTemplateDialog: false,
      tabType: { INFO: "INFO" },
      selectedItem: "",
      editor: null,
      editorHtml: null,
      editorText: null,
      hideContactInfo: false,
      NotifyAgentDialog: false,
      agentEmail: "",
      primaryTo: [],
      emailSubject: "- Ready to Publish",
      emailTempalteDetailBody: "The promotion item is ready to publish.",
      showAddToCommunicationTrailDrawer: false,
      viewAddFrequencyDialog: false,
      newFrequency: {},
      frequencyList: [],
      viewAddDemographicDialog: false,
      newDemographic: {
        // demographic: "",
        // description: "",
      },
      DemographicsEntryList: [],
      emailRule: (value) =>
        !value ||
        /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(value) ||
        "Please enter a valid email",
      isSTAFF: false,
      emailFiles: [],
      viewAttachmentsDialog: false,
      viewFinalImagesDialog: false,
      OrderedAttachments: [],
      newPropertyDetailObj: {},
      dateTimes: [],
      viewAddDateTimeDialog: false,
      newDateTime: {},
      viewUnsavedPromotionAlertDialog: false,
      isAdContentTextChanged: false,
      isScheduleChanged: false,
      prevHeading: "",
      prevLink: "",
      prevAdLink: "",
      isFrequencyChanged: false,
      isDemographicsChanged: false,
      isDateTimesChanged: false,
      isCarriersChanged: false,
      onloadDatetimes: [],
      referenceNo: "",
      adLinkChanged: false,
      atCreatedPromotionObj: {},
      signature: "",
    };
  },
  props: {
    item: Object,
    pid: String,
    promotionPlanId: String,
    propertyDetailObj: Object,
    selectedTab: String,
    isPublic: Boolean,
    isLatest: Boolean,
    isCompletedPlan: Boolean,
    isBuyerRequirementMode: Boolean,
    propertyProjectDetailObj: Object,
    promotionsList: Array,
    promotionPlanIndex: Number,
  },
  computed: {
    ...mapGetters(["getUser"]),
    isGoogleLoggedIn() {
      return sessionStorage.getItem("loggedIn") == "true";
    },
    isPromotionChanged() {
      if (this.item.promotionId != 1) {
        return (
          this.promotionObj.promotionType != this.item.promotionType ||
          this.promotionObj.paperName != this.item.paperName ||
          this.promotionObj.durationWeeks != this.item.durationWeeks ||
          this.promotionObj.platformName != this.item.platformName ||
          this.promotionObj.siteName != this.item.siteName ||
          this.promotionObj.adSize != this.item.adSize ||
          (this.promotionObj.promotionType == "Paper Advertisement" &&
            this.promotionObj.adSchedule &&
            this.dates.length != this.promotionObj.adSchedule.length) ||
          (this.promotionObj.promotionType == "E-flyer" &&
            this.promotionObj.adSchedule &&
            this.dateTimes.length != this.promotionObj.adSchedule.length) ||
          (this.promotionObj.promotionType == "E-flyer" &&
            this.promotionObj.carrier &&
            this.selectedCarrier.length != this.promotionObj.carrier.length) ||
          //this.dates.some((val, i) => val != this.promotionObj.adSchedule[i]) ||
          //     this.promotionObj.adSchedule.some(
          //   (prev) =>
          //     !this.dates.some(
          //       (newAtt) => newAtt.value == prev.value
          //     )
          // ) ||

          // console.log(
          //   "PromotionObj publishTime",
          //   new Date(
          //     `${new Date().toISOString().split("T")[0]}T${
          //       this.promotionObj.publishTime
          //     }`
          //   ).getTime() / 1000
          // );
          //console.log("prePublishTime", this.prePublishTime);
          //console.log("PromotionObj publishTime 0", this.promotionObj.publishTime);
          // (this.promotionObj.publishDate != null &&
          //   (this.promotionObj.promotionType == "Paper Advertisement" ||
          //     this.promotionObj.promotionType == "Website Advertisement" ||
          //     this.promotionObj.promotionType == "Social Media" ||
          //     this.promotionObj.promotionType == "E-flyer") &&
          //   new Date(this.promotionObj.publishDate).getTime() / 1000 !=
          //     this.item.publishDate) ||
          // (this.promotionObj.publishDate == 0 &&
          //   this.promotionObj.publishDate != null) ||
          // (this.prePublishTime == 0 &&
          //   this.promotionObj.promotionType == "E-flyer" &&
          //   this.promotionObj.publishTime != this.prePublishTime) ||
          // (this.prePublishTime != 0 &&
          //   this.promotionObj.promotionType == "E-flyer" &&
          //   new Date(
          //     `${new Date().toISOString().split("T")[0]}T${
          //       this.promotionObj.publishTime
          //     }`
          //   ).getTime() /
          //     1000 !=
          //     this.prePublishTime) ||

          this.isScheduleChanged ||
          this.isFrequencyChanged ||
          this.isDemographicsChanged ||
          this.isDateTimesChanged ||
          this.isCarriersChanged ||
          ((this.promotionObj.promotionType ==
            "Website Advertisement Promotions" ||
            this.promotionObj.promotionType == "Social Media") &&
            this.promotionObj.duration &&
            this.promotionObj.duration.type != this.item.duration.type) ||
          ((this.promotionObj.promotionType ==
            "Website Advertisement Promotions" ||
            this.promotionObj.promotionType == "Social Media") &&
            this.promotionObj.duration &&
            this.promotionObj.duration.times != this.item.duration.times) ||
          (this.promotionObj.promotionType ==
            "Website Advertisement Promotions" &&
            this.promotionObj.frequency != this.item.frequency) ||
          (this.promotionObj.promotionType == "Social Media" &&
            this.frequencyList.length !=
              this.item.socialMediaFrequency.length) ||
          (this.promotionObj.promotionType == "Social Media" &&
            this.DemographicsEntryList.length !=
              this.item.demographics.length) ||
          (this.promotionObj.promotionType == "Onsite-Sign Board" &&
            this.promotionObj.boardNumber != this.item.boardNumber) ||
          (this.promotionObj.promotionType == "Brochure" &&
            this.promotionObj.destributionMethod !=
              this.item.destributionMethod) ||
          (this.promotionObj.promotionType == "Brochure" &&
            this.selectedTargetAudience != this.item.targetAudience) ||
          this.promotionObj.designCost !=
            (typeof this.tempDesignCost === "string"
              ? Math.round(parseFloat(this.tempDesignCost.replace(/,/g, "")))
              : Math.round(parseFloat(this.tempDesignCost))) ||
          this.promotionObj.publisingCost !=
            (typeof this.tempPublishingCost === "string"
              ? Math.round(
                  parseFloat(this.tempPublishingCost.replace(/,/g, ""))
                )
              : Math.round(this.tempPublishingCost)) ||
          this.promotionObj.quantity != this.item.quantity ||
          (this.promotionObj.adContent.heading &&
            this.prevHeading != this.promotionObj.adContent.heading) ||
          (this.promotionObj.adContent.link &&
            this.prevLink != this.promotionObj.adContent.link) ||
          (this.promotionObj.adLink &&
            this.prevAdLink != this.promotionObj.adLink) ||
          this.isLinkChanged ||
          this.isAdContentTextChanged ||
          this.isattachnemt ||
          this.isFinalImage ||
          (this.promotionObj.adLink &&
            this.promotionObj.adLink != this.item.adLink) ||
          this.promotionObj.comment != this.item.comment ||
          this.tempChecklistValues.length != 0
          // (this.tempChecklistValues.length != 0 &&
          //   Object.values(this.promotionObj.checklist).some(
          //     (val) => val === true
          //   ))
        );
        //}
      } else {
        //Creating NEW
        this.$emit("Unsaved-changes", true);
        EventBus.emit("Unsaved-changes", true);
        EventBus.emit("promotion-unsaved-changes-to-complete-button", true);
        return true;
        //return this.promotionObj.promotionType != "Paper Advertisement";
      }
    },

    isRepublishChanged() {
      return (
        this.republishObj.description != "" ||
        this.republishObj.publisingCost != 0 ||
        this.republishObj.republishDate != null
      );
    },

    formattedTempDesignCost: {
      get() {
        // Format the numeric value with commas

        return this.tempDesignCost.toLocaleString("en-US");
      },
      set(value) {
        // Remove commas and parse the string back into a number
        const numericValue = parseFloat(value.replace(/,/g, ""));

        this.tempDesignCost = isNaN(numericValue) ? 0 : numericValue;
      },
    },
    formattedTempPublishingCost: {
      get() {
        // Format the numeric value with commas
        return this.tempPublishingCost.toLocaleString("en-US");
      },
      set(value) {
        // Remove commas and parse the string back into a number
        const numericValue = parseFloat(value.replace(/,/g, ""));
        this.tempPublishingCost = isNaN(numericValue) ? 0 : numericValue;
      },
    },
    numbersAndCommasRule() {
      return (v) =>
        /^([0-9]{1,3}(,[0-9]{3})*|[0-9]+)?$/.test(v) ||
        "Only positive numbers and commas allowed";
    },
    formattedTempRepublishingCost: {
      get() {
        // Format the numeric value with commas
        return this.republishObj.publisingCost.toLocaleString("en-US");
      },
      set(value) {
        // Remove commas and parse the string back into a number
        const numericValue = parseFloat(value.replace(/,/g, ""));
        this.republishObj.publisingCost = isNaN(numericValue)
          ? 0
          : numericValue;
      },
    },
  },
  watch: {
    selectedTab: async function (val) {
      if (val && val == this.item.promotionId) {
        if (this.item.promotionId != 1) {
          await this.getPromotion();
          this.$emit("Unsaved-changes", false);
          EventBus.emit("Unsaved-changes", false);
          EventBus.emit("Unsaved-changes-promo", false);
          EventBus.emit("promotion-unsaved-changes-to-complete-button", false);
        }
      }
    },
    // item() {
    //   if (this.item.promotionId != 1) {
    //   this.getPromotion();
    // }
    // },
    promotionObj: function (val) {
      if (val && val == this.item.promotionId) {
        //this.promotionObj = this.item;

        // this.promotionObj.publishDate =
        //   this.item.publishDate != 0 ? new Date(this.item.publishDate) : null;
        console.log("promotionObj:", this.promotionObj);
        //this.getPromotion();
        console.log("propertyProjectDetailObj:", this.propertyProjectDetailObj);
        // this.getBuyerRequirement();
        // this.getBuyerRequirementShareList();
        //this.tempDesignCost = this.item.designCost;
        // console.log(this.item);
        // console.log(this.promotionObj);
      }
    },
    "promotionObj.promotionType"(newVal) {
      this.promotionTypeChanged(newVal);
    },
    // "promotionObj.adLink"(newVal) {
    //   this.adLinkChanged = true;
    //   console.log(newVal);

    // },
    dates: {
      handler(newDates) {
        console.log("New dates", newDates);
        this.formattedDates = newDates.map((date) => {
          if (!date) return null;
          const d = new Date(date);
          return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(
            2,
            "0"
          )}/${String(d.getDate()).padStart(2, "0")}`;
        });
      },
      deep: true,
      immediate: true, // Ensures it runs on component mount
    },
    selectedPropertyImages(newSelection) {
      console.log("Selected Items:", newSelection);
    },
    isPromotionChanged(newChanges) {
      console.log("Selected Items:", newChanges);
      if (this.isPromotionChanged) {
        this.$emit("Unsaved-changes", true);
        EventBus.emit("Unsaved-changes", true);
        EventBus.emit("promotion-unsaved-changes-to-complete-button", true);
      } else {
        this.$emit("Unsaved-changes", false);
        EventBus.emit("Unsaved-changes", false);
        EventBus.emit("Unsaved-changes-promo", false);
        EventBus.emit("promotion-unsaved-changes-to-complete-button", false);
      }
    },
    //@change:modelValue="promotionTypeChanged(promotionObj.promotionType)"
    // pid: function (val) {
    //   if (Object.keys(val).length > 0) {
    //     this.update();
    //   }
    // },
  },
  components: {
    PdfViewerDialog,
    ImageViewerDialog,
    LoadingComponent,
    //RichTextEditorPopup,
    //PropertyInfoComponent,
    // QuillEditor,
    TipTap,
    AdContentPopup,
    AddToCommunicationTrailDrawer,
    VueDraggable,
    //ImageSortComponent,
  },
  emits: ["addButtonDisable", "updatePromotionsList"],
  async created() {
    this.canUpdate = this.isLatest && !this.isCompletedPlan;
    this.newPropertyDetailObj = { ...this.propertyDetailObj }; //This is only used for adContentPopup
    this.getProperty();
    console.log("PropertyDetailObj:", this.propertyDetailObj);
    // this.isSTAFF =
    //   this.getUser.roles.includes(UserRoleEnums.STAFF) ||
    //   this.getUser.roles.includes(UserRoleEnums.DATA_ENTRY);
    //console.log("Created item publishTime", this.item.publishTime);
    if (this.item.publishTime) {
      this.prePublishTime = this.item.publishTime;
    }
    if (this.propertyDetailObj.attachedPhotos) {
      this.propertyImages = this.propertyDetailObj.attachedPhotos;
    }
    //console.log("Pre item publishTime", this.item.publishTime);
    //this.promotionObj = this.item;
    // this.promotionObj.publishDate =
    //   this.item.publishDate != 0 ? new Date(this.item.publishDate) : null;
    if (this.item.promotionId != 1) {
      console.log("CREATED:", this.item);
      await this.getPromotion();
      this.atCreatedPromotionObj = this.promotionObj;
    }
    if (this.promotionObj.promotionType == "Paper Advertisement") {
      await this.getCommon(CommonEnums.PROMOTION_PAPER_NAMES);
      await this.getCommon(CommonEnums.PROMOTION_PAPER_ADSIZES);
    }
    // this.getCommon(CommonEnums.PROMOTION_WEB_ADSIZES);
    // this.getCommon(CommonEnums.PROMOTION_SITE_NAMES);
    // this.getCommon(CommonEnums.PROMOTION_PLATFORM_NAMES);
    // this.getCommon(CommonEnums.PROMOTION_SOCIAL_MEDIA_DEMOGRAPHICS);
    // this.getCommon(CommonEnums.PROMOTION_ONSITE_SIGN_BOARD_ADSIZES);
    // this.getCommon(CommonEnums.PROMOTION_BROCHURE_ADSIZES);
    // this.getCommon(CommonEnums.PROMOTION_BROCHURE_TARGET_AUDIENCE);
    // this.getCommon(CommonEnums.PROMOTION_EFLYER_CARRIER);

    //console.log("Created item publishTime", this.prePublishTime);
  },
  mounted() {
    window.addEventListener("resize", this.handleResize);
    EventBus.on(
      "unsaved-promotion-alert-emitted",
      this.openUnsavedPromotionAlert
    );
    EventBus.on("save-changes", this.actionButtonClicked);
    EventBus.on("cancel-changes", this.cancel);
    EventBus.emit("promotion-mounted", this.$el);
    // EventBus.on(
    //   "close-property-detail-navigation-drawer",
    //   this.closeNavigationDrawer
    // );
    EventBus.on("loading-occured", this.handLoading);
  },
  beforeUnmount() {
    window.removeEventListener("resize", this.handleResize);
    EventBus.off(
      "unsaved-promotion-alert-emitted",
      this.openUnsavedPromotionAlert
    );
    EventBus.off("loading-occured", this.handLoading);
    EventBus.off("save-changes", this.actionButtonClicked);
    EventBus.off("cancel-changes", this.cancel);
    EventBus.emit("promotion-unmounted");
    // EventBus.off(
    //   "close-property-detail-navigation-drawer",
    //   this.closeNavigationDrawer
    // );
    // EventBus.off("refresh-after-share-child-component", this.refresh);
  },
  methods: {
    ...mapActions(["setProcessing"]),
    async actionButtonClicked() {
      console.log("PROMO_OBJ", this.promotionObj.checklist);
      //console.log("PREPROMO_OBJ", this.prePromotionObj.checklist.contentApproved);
      if (this.item.promotionId != 1) {
        await this.updateChecklist();
        // switch (this.promotionObj.promotionType) {
        //   case "Paper Advertisement":
        //     if (
        //       this.prePromotionObj.checklist.contentApproved === true ||
        //       this.promotionObj.checklist.contentApproved === true
        //     ) {
        //       console.log("**updateChecklist");
        //       await this.updateChecklist();
        //     } else {
        //       console.log("**update");
        //       await this.updateChecklist();
        //       this.update();
        //     }
        //     break;
        //   case "Website Advertisement":
        //     if (
        //       this.prePromotionObj.checklist.headingApproved === true ||
        //       this.promotionObj.checklist.headingApproved === true
        //     ) {
        //       await this.updateChecklist();
        //     } else {
        //       this.update();
        //     }
        //     break;
        //   case "Website Advertisement Promotions":
        //     if (
        //       this.prePromotionObj.checklist.headingApproved === true ||
        //       this.promotionObj.checklist.headingApproved === true
        //     ) {
        //       await this.updateChecklist();
        //     } else {
        //       this.update();
        //     }
        //     break;
        //   case "Social Media":
        //     if (
        //       this.prePromotionObj.checklist.budgetChecked === true ||
        //       this.promotionObj.checklist.budgetChecked === true
        //     ) {
        //       await this.updateChecklist();
        //     } else {
        //       this.update();
        //     }
        //     break;
        //   case "Onsite-Sign Board":
        //     if (
        //       this.prePromotionObj.checklist.siteInspected === true ||
        //       this.promotionObj.checklist.siteInspected === true
        //     ) {
        //       await this.updateChecklist();
        //     } else {
        //       this.update();
        //     }
        //     break;
        //   case "Brochure":
        //     if (
        //       this.prePromotionObj.checklist.targetedAudienceDecided === true ||
        //       this.promotionObj.checklist.targetedAudienceDecided === true
        //     ) {
        //       await this.updateChecklist();
        //     } else {
        //       this.update();
        //     }
        //     break;
        //   case "E-flyer":
        //     if (
        //       this.prePromotionObj.checklist.adScheduled === true ||
        //       this.promotionObj.checklist.adScheduled === true
        //     ) {
        //       await this.updateChecklist();
        //     } else {
        //       this.update();
        //     }
        //     break;
        //   case "Google Ads":
        //     if (
        //       this.prePromotionObj.checklist.contentApproved === true ||
        //       this.promotionObj.checklist.contentApproved === true
        //     ) {
        //       await this.updateChecklist();
        //     } else {
        //       this.update();
        //     }
        //     break;

        //   default:
        //     break;
        // }
      } else {
        this.isSubmitted = true;
        if (
          this.promotionObj.promotionType == "Paper Advertisement" &&
          this.promotionObj.paperName == ""
        ) {
          return; // Prevent saving if field is empty
        }
        if (
          this.promotionObj.promotionType == "Website Advertisement" &&
          this.promotionObj.siteName == ""
        ) {
          return; // Prevent saving if field is empty
        }
        if (
          this.promotionObj.promotionType == "Social Media" &&
          this.promotionObj.platformName == ""
        ) {
          return; // Prevent saving if field is empty
        }
        // if (this.promotionObj.paperName == "" && this.promotionObj.siteName== "" && this.promotionObj.platformName == "") {
        //   return; // Prevent saving if field is empty
        // }

        // Call save method if validation passes
        this.save();
        this.isSubmitted = false;
      }
    },

    save() {
      if (this.$refs.formPromotion.validate()) {
        this.setProcessing(true);
        this.promotionObj.adContent.attachments = this.attachments;
        this.promotionObj.finalAdImages = this.finalImage;
        // if (
        //   this.promotionObj.publishDate == null ||
        //   this.promotionObj.publishDate == 0
        // ) {
        //   this.promotionObj.publishDate = 0;
        // } else {
        //   const dateEpoch =
        //     new Date(this.promotionObj.publishDate).getTime() / 1000;
        //   this.promotionObj.publishDate = dateEpoch;
        // }
        // if (
        //   this.promotionObj.publishTime == null ||
        //   this.promotionObj.publishTime == 0
        // ) {
        //   this.promotionObj.publishTime = 0;
        // } else {
        //   const today = new Date().toISOString().split("T")[0];
        //   const timeEpoch =
        //     new Date(`${today}T${this.promotionObj.publishTime}`).getTime() /
        //     1000;
        //   this.promotionObj.publishTime = timeEpoch;
        // }
        if (
          this.promotionObj.publishTime == null ||
          this.promotionObj.publishTime == 0
        ) {
          this.promotionObj.publishTime = 0;
        } else {
          const today = new Date().toISOString().split("T")[0];
          const timeEpoch =
            new Date(`${today}T${this.promotionObj.publishTime}`).getTime() /
            1000;
          this.promotionObj.publishTime = timeEpoch;
        }
        if (this.promotionObj.promotionType != "E-flyer") {
          this.promotionObj.publishTime = 0;
        }
        console.log("DateTimes Array", this.dateTimes);

        if (this.promotionObj.promotionType == "Paper Advertisement") {
          this.promotionObj.adSchedule = this.dates.map(
            (date) => new Date(date).getTime() / 1000
          );
        }
        this.promotionObj.designCost = Math.round(this.tempDesignCost);
        this.promotionObj.publisingCost = Math.round(this.tempPublishingCost);
        this.promotionObj.demographics = this.selectedDemographics;
        this.promotionObj.carrier = this.selectedCarrier;
        this.promotionObj.targetAudience = this.selectedTargetAudience;
        if (
          this.promotionObj.promotionType == "Social Media" &&
          this.frequencyList
        ) {
          this.frequencyList.forEach((item) => {
            if (item.startDate == null || item.startDate == 0) {
              item.startDate = 0;
            } else {
              const dateEpoch = new Date(item.startDate).getTime() / 1000;
              item.startDate = dateEpoch;
            }
          });
        }
        this.promotionObj.socialMediaFrequency = this.frequencyList;
        this.promotionObj.demographics = this.DemographicsEntryList;
        this.promotionObj.promotionPlanId = this.promotionPlanId;
        if (this.promotionObj.promotionType === "E-flyer") {
          this.promotionObj.adSchedule = this.dateTimes.map(
            ({ date, time }) => {
              const dateTimeString = `${date} ${time}`; // "YYYY-MM-DD HH:mm:ss"
              const unixTimestamp = Math.floor(
                new Date(dateTimeString).getTime() / 1000
              );
              return unixTimestamp;
            }
          );

          console.log("Converted adSchedule:", this.promotionObj.adSchedule);
        }
        const options = {
          data: this.promotionObj,
          id: this.pid,
        };

        Service.createPromotion(
          options,
          (res) => {
            console.log(res.data);
            this.Alert.success("Promotion created!", true);
            this.$emit("addButtonDisable");
            this.$emit("updatePromotionsList", "NEW");
            this.$emit("Unsaved-changes", false);
            EventBus.emit("Unsaved-changes", false);
            EventBus.emit("Unsaved-changes-promo", false);
            EventBus.emit(
              "promotion-unsaved-changes-to-complete-button",
              false
            );
            const time = Math.floor(new Date().getTime() / 1000);
            this.createCommunicationTrail(
              res.data.promotionId,
              res.data.pid,
              "Promotion created",
              time
            );
            this.getProperty();
            // this.deletedAttachments.forEach((element) => {
            //   this.deleteDocument(element);
            // });
            //this.getPromotion();
            this.atCreatedPromotionObj = res.data;
            this.isAdContentTextChanged = false;
            this.isScheduleChanged = false;
            (this.isFrequencyChanged = false),
              (this.isDemographicsChanged = false),
              (this.isDateTimesChanged = false),
              (this.isCarriersChanged = false),
              (this.isattachnemt = false);
            this.isFinalImage = false;
            this.setProcessing(false);
          },
          (err) => {
            console.log(err);
            this.setProcessing(false);
          }
        );
      }
    },

    update() {
      //console.log("CHecklist:::::::::", this.promotionObj);
      console.log("socialMediaFrequency", this.frequencyList);
      // console.log("PROMO_OBJ_UPDATE", this.promotionObj);
      if (this.$refs.formPromotion.validate()) {
        this.loading = true;
        if (this.promotionObj.adContent) {
          this.promotionObj.adContent.attachments = this.attachments;
        }

        this.promotionObj.finalAdImages = this.finalImage;
        this.finalImage = [];
        // if (
        //   this.promotionObj.publishDate == null ||
        //   this.promotionObj.publishDate == 0
        // ) {
        //   this.promotionObj.publishDate = 0;
        // } else {
        //   const dateEpoch =
        //     new Date(this.promotionObj.publishDate).getTime() / 1000;
        //   this.promotionObj.publishDate = dateEpoch;
        // }
        // if (
        //   this.promotionObj.promotionType == "Onsite-Sign Board" ||
        //   this.promotionObj.promotionType == "Onsite-Banner" ||
        //   this.promotionObj.promotionType == "Onsite-Hoarding" ||
        //   this.promotionObj.promotionType == "Brochure"
        // ) {
        //   this.promotionObj.publishDate = 0;
        // }

        if (
          this.promotionObj.publishTime == null ||
          this.promotionObj.publishTime == 0
        ) {
          this.promotionObj.publishTime = 0;
        } else {
          const today = new Date().toISOString().split("T")[0];
          const timeEpoch =
            new Date(`${today}T${this.promotionObj.publishTime}`).getTime() /
            1000;
          this.promotionObj.publishTime = timeEpoch;
        }
        if (this.promotionObj.promotionType != "E-flyer") {
          this.promotionObj.publishTime = 0;
        }
        // if (this.promotionObj.publishDate == null || this.promotionObj.publishDate == 0 || !this.promotionObj.publishDate) {
        //   this.promotionObj.publishDate = 0;
        // }
        // else {
        //   const dateEpoch =
        //   new Date(this.promotionObj.publishDate).getTime() / 1000;
        // this.promotionObj.publishDate = dateEpoch;
        // }
        // if (this.promotionObj.publishTime == null || this.promotionObj.publishTime == 0) {
        //   this.promotionObj.publishTime = 0;
        // }
        // else {
        //   const today = new Date().toISOString().split("T")[0];
        // const timeEpoch =
        //   new Date(`${today}T${this.promotionObj.publishTime}`).getTime() /
        //   1000;
        // this.promotionObj.publishTime = timeEpoch;
        // }
        this.promotionObj.designCost =
          typeof this.tempDesignCost === "string"
            ? Math.round(parseFloat(this.tempDesignCost.replace(/,/g, "")))
            : Math.round(parseFloat(this.tempDesignCost));
        this.promotionObj.publisingCost =
          typeof this.tempPublishingCost === "string"
            ? Math.round(parseFloat(this.tempPublishingCost.replace(/,/g, "")))
            : Math.round(this.tempPublishingCost);
        if (this.promotionObj.promotionType != "E-flyer") {
          this.promotionObj.publishTime = 0;
        }

        if (this.promotionObj.promotionType == "Paper Advertisement") {
          this.promotionObj.adSchedule = this.dates.map(
            (date) => new Date(date).getTime() / 1000
          );
        }
        // this.promotionObj.adSchedule = this.dates;
        this.promotionObj.demographics = this.selectedDemographics;
        this.promotionObj.carrier = this.selectedCarrier;
        this.promotionObj.targetAudience = this.selectedTargetAudience;
        if (
          this.promotionObj.promotionType == "Social Media" &&
          this.frequencyList
        ) {
          this.frequencyList.forEach((item) => {
            if (item.startDate == null || item.startDate == 0) {
              item.startDate = 0;
            } else {
              const dateEpoch = new Date(item.startDate).getTime() / 1000;
              item.startDate = dateEpoch;
            }
          });
        }

        this.promotionObj.socialMediaFrequency = this.frequencyList;
        console.log("socialMediaFrequency", this.frequencyList);
        this.promotionObj.demographics = this.DemographicsEntryList;
        this.promotionObj.promotionPlanId = this.promotionPlanId;
        console.log("DateTimes Array", this.dateTimes);
        if (this.promotionObj.promotionType === "E-flyer") {
          this.promotionObj.adSchedule = this.dateTimes.map(
            ({ date, time }) => {
              const dateTimeString = `${date} ${time}`; // "YYYY-MM-DD HH:mm:ss"
              const unixTimestamp = Math.floor(
                new Date(dateTimeString).getTime() / 1000
              );
              return unixTimestamp;
            }
          );

          console.log("Converted adSchedule:", this.promotionObj.adSchedule);
        }
        if (
          this.promotionObj.adLink &&
          this.promotionObj.adLink != this.item.adLink
        ) {
          this.adLinkChanged = true;
        }

        // this.promotionObj.designCost = this.tempDesignCost.toLocaleString('en-US');
        // this.promotionObj.publisingCost = 0;
        const options = {
          data: this.promotionObj,
          id: this.pid,
        };

        Service.updatePromotion(
          options,
          (response) => {
            console.log(response.data);
            this.Alert.success("Promotion updated!", true);
            this.$emit("updatePromotionsList", this.promotionObj.promotionId);
            if (this.adLinkChanged == true) {
              this.updateProperty();
            }
            this.loading = false;

            // this.deletedAttachments.forEach((element) => {
            //   this.deleteDocument(element);
            // });
            this.finalImage = [];
            this.DemographicsEntryListt = [];
            this.frequencyList = [];
            //this.getPromotion();
            this.getProperty();
            this.getPromotion();
            this.atCreatedPromotionObj = response.data;
            this.finalImage = [];
            this.tempChecklistValues = [];
            this.isAdContentTextChanged = false;
            this.isScheduleChanged = false;
            (this.isFrequencyChanged = false),
              (this.isDemographicsChanged = false),
              (this.isDateTimesChanged = false),
              (this.isCarriersChanged = false),
              (this.isattachnemt = false);
            this.isFinalImage = false;
            this.$emit("Unsaved-changes", false);
            EventBus.emit("Unsaved-changes", false);
            EventBus.emit("Unsaved-changes-promo", false);
            EventBus.emit(
              "promotion-unsaved-changes-to-complete-button",
              false
            );

            //this.selectedTab = this.promotionObj.promotionId
          },
          (error) => {
            console.log(error);
            this.Alert.error(
              error.response
                ? error.response.data.fault.description
                : "Something went wrong !",
              true
            );
            this.loading = false;
          }
        );
      }
    },

    // changeChecklist(key, value, index) {

    //   },
    checkboxValueChanged(key, value, index) {
      console.log("checkboxValueChanged", key, value, index);
      console.log("atCreatedPromotionObj", this.atCreatedPromotionObj);

      if (
        (key == "readyToPublish" || key == "readyToPost") &&
        this.newPropertyDetailObj.status != "READY_TO_SELL"
      ) {
        this.Alert.error(
          "This property is not ready to sell. Please check!",
          true
        );
        this.promotionObj.checklist[key] = false;
      } else {
        // Check the original value
        const originalValue = this.atCreatedPromotionObj.checklist[key];
        const currentValue = this.promotionObj.checklist[key];

        console.log(`Original: ${originalValue}, Current: ${currentValue}`);
        this.tempChecklistValues.push({
            key: key,
            value: value,
            index: index,
          });

        // if (originalValue !== currentValue) {
        //   this.tempChecklistValues.push({
        //     key: key,
        //     value: value,
        //     index: index,
        //   });
        //   console.log("Value changed, added to tempChecklistValues");
        // } else {
        //   console.log("No change detected, not adding");
        // }

        console.log("tempChecklistValues", this.tempChecklistValues);
      }
    },

    // async updateChecklistItems() {
    //   this.setProcessing(true);
    //   this.tempChecklistValues.forEach(async (element) => {
    //     console.log("Checklist Items ", this.tempChecklistValues);
    //     await this.updateChecklistItem(element);
    //   });
    //   this.setProcessing(false);
    //   this.getPromotion();
    //   //this.$emit("updatePromotionsList", this.promotionObj.promotionId);
    // },
    getCurrentDateTime() {
      const now = new Date();

      const year = now.getFullYear();
      const monthName = now.toLocaleString("default", { month: "short" }); // "Jul"
      const day = String(now.getDate()).padStart(2, "0");

      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");

      return `${year}${monthName}${day}-${hours}${minutes}`;
    },

    async updateChecklist() {
      console.log("Checklist Items Updating", this.tempChecklistValues);

      //this.setProcessing(true);
      if (this.$refs.formPromotion.validate()) {
        this.loading = true;
        //this.setProcessing(true);
        const options = {
          id: this.pid,
          promotionId: this.promotionObj.promotionId,
          data: this.tempChecklistValues,
        };

        Service.updateChecklist(
          options,
          (response) => {
            if (
              !this.tempChecklistValues ||
              this.tempChecklistValues.length === 0
            ) {
              this.update();
            }
            this.tempChecklistValues.forEach(async (item) => {
              if (
                (item.key == "readyToPublish" || item.key == "readyToPost") &&
                item.value == true
              ) {
                console.log("NotifyAgentDialog:", item.key);
                this.initializeGapi();

                const time = Math.floor(new Date().getTime() / 1000);
                this.referenceNo =
                  this.propertyDetailObj.propertyId +
                  "-Promo_Plan_" +
                  this.promotionPlanIndex +
                  "-" +
                  this.promotionObj.promotionId +
                  "-" +
                  this.getCurrentDateTime();

                await this.createCommunicationTrail(
                  this.referenceNo,
                  this.pid,
                  "Promotion Ready to Publish!",
                  time
                );

                console.log("Checklist Item updated", response.data);
                this.Alert.success("Checklist updated!", true);
                this.update();
                this.tempChecklistValues = [];
                //this.setProcessing(false);

                this.NotifyAgentDialog = true;
              } else {
                console.log("Checklist Item updated", response.data);
                this.Alert.success("Checklist updated!", true);
                this.update();
                this.tempChecklistValues = [];
                this.loading = false;
                //this.setProcessing(false);
                return;
              }
            });

            // this.deletedAttachments.forEach((element) => {
            //   this.deleteDocument(element);
            // });
            //this.finalImage = [];

            //this.getPromotion();

            this.$emit("Unsaved-changes", false);
            EventBus.emit("Unsaved-changes", false);
            EventBus.emit("Unsaved-changes-promo", false);
            EventBus.emit(
              "promotion-unsaved-changes-to-complete-button",
              false
            );
            //this.finalImage = [];
            //this.selectedTab = this.promotionObj.promotionId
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
            //this.setProcessing(false);
          }
        );
      }
    },

    initializeGapi() {
      console.log("Calling initializeGapi>>>>>>>");
      // Check if the user is already logged in
      if (sessionStorage.getItem("loggedIn") == "true") {
        this.$emit("logged-in", "true");
        // console.log("User is already signed in");
        // return this.getCalendarsList();
        return;
      }

      // If GAPI is already initialized, attempt to sign in
      if (Service.initialized) {
        return Service.signIn(
          () => {
            this.$emit("logged-in", "true"); // Call your method AFTER successful sign-in
            // this.getCalendarsList(); // Then call getCalendarsList()
          },
          (error) => console.error("Sign-in error:", error)
        );
      }
    },

    // publishPromotion() {
    //   var isRequiredFilled = false;
    //   const dateEpoch = new Date(this.promotionObj.publishDate).getTime();
    //   this.republishObj.republishDate = dateEpoch;
    //   switch (this.promotionObj.promotionType) {
    //     case "Paper Advertisement":
    //       if (this.isUpdatedFinalAdImage) {
    //         isRequiredFilled = true;
    //       } else {
    //         this.Alert.error(
    //           "Final Advertisement Image should be uploaded and saved!",
    //           true
    //         );
    //       }
    //       break;
    //     case "Website Advertisement":
    //       if (this.isUpdatedFinalAdImage) {
    //         isRequiredFilled = true;
    //       } else {
    //         this.Alert.error(
    //           "Final Advertisement Image should be uploaded and saved!",
    //           true
    //         );
    //       }
    //       break;
    //     case "Social Media":
    //       if (this.isUpdatedFinalAdImage) {
    //         isRequiredFilled = true;
    //       } else {
    //         this.Alert.error(
    //           "Final Advertisement Image should be uploaded and saved!",
    //           true
    //         );
    //       }
    //       break;
    //     case "Onsite-Sign Board":
    //       if (this.isUpdatedFinalAdImage) {
    //         isRequiredFilled = true;
    //       } else {
    //         this.Alert.error(
    //           "Final Advertisement Image should be uploaded and saved!",
    //           true
    //         );
    //       }
    //       if (this.promotionObj.publishDate == null) {
    //         this.promotionObj.publishDate = this.promotionObj.updatedAt;
    //       }
    //       if (this.promotionObj.publishTime == null) {
    //         this.promotionObj.publishTime = 0;
    //       }
    //       break;
    //     case "Onsite-Banner":
    //       if (this.isUpdatedFinalAdImage) {
    //         isRequiredFilled = true;
    //       } else {
    //         this.Alert.error(
    //           "Final Advertisement Image should be uploaded and saved!",
    //           true
    //         );
    //       }
    //       if (this.promotionObj.publishDate == null) {
    //         this.promotionObj.publishDate = this.promotionObj.updatedAt;
    //       }
    //       if (this.promotionObj.publishTime == null) {
    //         this.promotionObj.publishTime = 0;
    //       }
    //       break;
    //     case "Onsite-Hoarding":
    //       if (this.isUpdatedFinalAdImage) {
    //         isRequiredFilled = true;
    //       } else {
    //         this.Alert.error(
    //           "Final Advertisement Image should be uploaded and saved!",
    //           true
    //         );
    //       }
    //       if (this.promotionObj.publishDate == null) {
    //         this.promotionObj.publishDate = this.promotionObj.updatedAt;
    //       }
    //       if (this.promotionObj.publishTime == null) {
    //         this.promotionObj.publishTime = 0;
    //       }
    //       break;
    //     case "Brochure":
    //       if (this.isUpdatedFinalAdImage) {
    //         isRequiredFilled = true;
    //       } else {
    //         this.Alert.error(
    //           "Final Advertisement Image should be uploaded and saved!",
    //           true
    //         );
    //       }
    //       if (this.promotionObj.publishDate == null) {
    //         this.promotionObj.publishDate = this.promotionObj.updatedAt;
    //       }
    //       if (this.promotionObj.publishTime == null) {
    //         this.promotionObj.publishTime = 0;
    //       }
    //       break;
    //     case "E-flyer":
    //       if (this.isUpdatedFinalAdImage) {
    //         isRequiredFilled = true;
    //       } else {
    //         this.Alert.error(
    //           "Final Advertisement Image should be uploaded and saved!",
    //           true
    //         );
    //       }
    //       break;

    //     default:
    //       break;
    //   }
    //   if (this.$refs.formPromotion.validate() && isRequiredFilled) {
    //     this.setProcessing(true);
    //     const options = {
    //       data: this.promotionObj,
    //       id: this.pid,
    //       promotionId: this.item.promotionId,
    //     };

    //     Service.publishPromotion(
    //       options,
    //       (res) => {
    //         console.log(res.data);
    //         this.Alert.success("Promotion published!", true);
    //         this.$emit("updatePromotionsList", this.item.promotionId);
    //         this.getPromotion();
    //       },
    //       (error) => {
    //         console.log(error);
    //         this.Alert.error(
    //           error.response
    //             ? error.response.data.fault.description
    //             : "Something went wrong !",
    //           true
    //         );
    //         this.setProcessing(false);
    //       }
    //     );
    //   }
    // },
    async checkPublishReady() {
      switch (this.promotionObj.promotionType) {
        case "Paper Advertisement":
          if (
            this.promotionObj.paperName != "" &&
            this.promotionObj.adSize != ""
            // this.promotionObj.designCost != 0.0 &&
            // this.promotionObj.publisingCost != 0.0
          ) {
            this.isRequiredFilled = true;
          } else {
            this.Alert.error(
              "Please fill and save all required fields for the selected promotion type.!",
              true
            );
          }
          break;
        case "Website Advertisement":
          if (
            this.promotionObj.siteName != "" &&
            this.promotionObj.adSize != ""
            // this.promotionObj.designCost != 0.0 &&
            // this.promotionObj.publisingCost != 0.0
          ) {
            this.isRequiredFilled = true;
          } else {
            this.Alert.error(
              "Please fill and save all required fields for the selected promotion type.!",
              true
            );
          }
          break;
        case "Website Advertisement Promotions":
          if (
            this.promotionObj.siteName != "" &&
            this.promotionObj.adSize != ""
            // this.promotionObj.designCost != 0.0 &&
            // this.promotionObj.publisingCost != 0.0
          ) {
            this.isRequiredFilled = true;
          } else {
            this.Alert.error(
              "Please fill and save all required fields for the selected promotion type.!",
              true
            );
          }
          break;
        case "Social Media":
          if (
            this.promotionObj.platformName != "" &&
            this.promotionObj.adSize != ""
            // this.promotionObj.designCost != 0.0 &&
            // this.promotionObj.publisingCost != 0.0
          ) {
            this.isRequiredFilled = true;
          } else {
            this.Alert.error(
              "Please fill and save all required fields for the selected promotion type.!",
              true
            );
          }
          break;
        case "Onsite-Sign Board":
          if (
            this.promotionObj.adSize != ""
            // this.promotionObj.designCost != 0.0 &&
            // this.promotionObj.publisingCost != 0.0
          ) {
            this.isRequiredFilled = true;
          } else {
            this.Alert.error(
              "Please fill and save all required fields for the selected promotion type.!",
              true
            );
          }
          break;
        case "Onsite-Banner":
          if (
            this.promotionObj.adSize != ""
            // this.promotionObj.designCost != 0.0 &&
            // this.promotionObj.publisingCost != 0.0
          ) {
            this.isRequiredFilled = true;
          } else {
            this.Alert.error(
              "Please fill and save all required fields for the selected promotion type.!",
              true
            );
          }
          break;
        case "Onsite-Hoarding":
          if (
            this.promotionObj.adSize != ""
            // this.promotionObj.designCost != 0.0 &&
            // this.promotionObj.publisingCost != 0.0
          ) {
            this.isRequiredFilled = true;
          } else {
            this.Alert.error(
              "Please fill and save all required fields for the selected promotion type.!",
              true
            );
          }
          break;
        case "Brochure":
          if (
            this.promotionObj.adSize != "" &&
            this.promotionObj.quantity != 0
            // this.promotionObj.designCost != 0.0 &&
            // this.promotionObj.publisingCost != 0.0
          ) {
            this.isRequiredFilled = true;
          } else {
            this.Alert.error(
              "Please fill and save all required fields for the selected promotion type.!",
              true
            );
          }
          break;
        case "E-flyer":
          if (
            //this.promotionObj.publishTime != ""
            // this.promotionObj.designCost != 0.0 &&
            this.promotionObj.publisingCost != 0.0
          ) {
            this.isRequiredFilled = true;
          } else {
            this.Alert.error(
              "Please fill and save all required fields for the selected promotion type.!",
              true
            );
          }
          break;

        case "Google Ads":
          this.isRequiredFilled = true;

          break;

        default:
          break;
      }
    },
    checkIsFilled() {
      switch (this.promotionObj.promotionType) {
        case "Paper Advertisement":
          if (
            this.promotionObj.paperName != "" &&
            this.promotionObj.adSize != "" &&
            this.promotionObj.durationWeeks != 0 &&
            this.promotionObj.dates != []
            // this.promotionObj.designCost != 0.0 &&
            // this.promotionObj.publisingCost != 0.0
          ) {
            return true;
          } else {
            return false;
          }

        case "Website Advertisement":
          if (
            this.promotionObj.siteName != ""
            // this.promotionObj.designCost != 0.0 &&
            // this.promotionObj.publisingCost != 0.0
          ) {
            return true;
          } else {
            return false;
          }

        case "Website Advertisement Promotions":
          if (
            this.promotionObj.siteName != "" &&
            this.promotionObj.adSize != "" &&
            this.promotionObj.duration.type != "" &&
            this.promotionObj.duration.times != 0 &&
            this.promotionObj.frequency != ""
            // this.promotionObj.designCost != 0.0 &&
            // this.promotionObj.publisingCost != 0.0
          ) {
            return true;
          } else {
            return false;
          }

        case "Social Media":
          if (
            this.promotionObj.platformName != "" &&
            this.promotionObj.duration.type != "" &&
            this.promotionObj.duration.times != 0 &&
            this.promotionObj.socialMediaFrequency.length != 0 &&
            this.promotionObj.selectedDemographics != []
            // this.promotionObj.designCost != 0.0 &&
            // this.promotionObj.publisingCost != 0.0
          ) {
            return true;
          } else {
            return false;
          }

        case "Onsite-Sign Board":
          if (
            this.promotionObj.adSize != "" &&
            this.promotionObj.boardNumber != 0
            // this.promotionObj.designCost != 0.0 &&
            // this.promotionObj.publisingCost != 0.0
          ) {
            return true;
          } else {
            return false;
          }

        case "Brochure":
          if (
            this.promotionObj.adSize != "" &&
            this.promotionObj.quantity != 0 &&
            this.promotionObj.destributionMethod != "" &&
            this.promotionObj.selectedTargetAudience != ""
            // this.promotionObj.designCost != 0.0 &&
            // this.promotionObj.publisingCost != 0.0
          ) {
            return true;
          } else {
            return false;
          }

        case "E-flyer":
          if (
            //this.promotionObj.publishTime != "" &&
            this.promotionObj.dates != [] &&
            this.promotionObj.selectedCarrier != []
            // this.promotionObj.designCost != 0.0 &&
            // this.promotionObj.publisingCost != 0.0
          ) {
            return true;
          } else {
            return false;
          }

        case "Google Ads":
          return true;

        default:
          return false;
      }
    },

    // rePublishPromotion() {
    //   if (this.$refs.formPromotion.validate()) {
    //     this.setProcessing(true);
    //     if (this.republishObj.republishDate == null) {
    //       this.republishObj.republishDate = 0;
    //     } else {
    //       const dateEpoch = new Date(this.republishObj.republishDate).getTime();
    //       this.republishObj.republishDate = dateEpoch;
    //     }

    //     const options = {
    //       data: this.republishObj,
    //       id: this.pid,
    //       promotionId: this.item.promotionId,
    //     };

    //     Service.rePublishPromotion(
    //       options,
    //       (res) => {
    //         console.log(res.data);
    //         this.Alert.success("Promotion republished!", true);
    //         this.$emit("updatePromotionsList", this.item.promotionId);
    //         this.republishObj.description = "";
    //         this.republishObj.publisingCost = 0;
    //         this.republishObj.republishDate = null;
    //         this.getPromotion();
    //       },
    //       (error) => {
    //         console.log(error);
    //         this.Alert.error(
    //           error.response
    //             ? error.response.data.fault.description
    //             : "Something went wrong !",
    //           true
    //         );
    //         this.setProcessing(false);
    //       }
    //     );
    //   }
    // },
    savePromotion() {
      //save republish data
      if (this.$refs.formPromotion.validate()) {
        this.setProcessing(true);
        const dateEpoch = new Date(this.republishObj.republishDate).getTime();
        this.republishObj.republishDate = dateEpoch;
        const options = {
          data: this.republishObj,
          id: this.pid,
          promotionId: this.item.promotionId,
        };

        Service.savePromotion(
          options,
          (res) => {
            console.log(res.data);
            this.Alert.success("Promotion saved!", true);
            this.$emit("updatePromotionsList", this.promotionObj.promotionId);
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

    cancel() {
      this.setProcessing(true);
      EventBus.emit("Unsaved-changes", false);
      EventBus.emit("Unsaved-changes-promo", false);
      EventBus.emit("promotion-unsaved-changes-to-complete-button", false);
      this.$emit("Unsaved-changes", false);
      this.$emit("addButtonDisable");
      if (this.item.promotionId != "1") {
        this.getPromotion();
      }

      this.$emit("updatePromotionsList", this.item.promotionId);
      this.isattachnemt = false;
      this.isFinalImage = false;
      this.tempChecklistValues = [];
      this.setProcessing(false);
    },

    deletePromotion() {
      if (this.$refs.formPromotion.validate()) {
        this.setProcessing(true);
        // const dateEpoch = new Date(this.promotionObj.publishDate).getTime();
        // this.promotionObj.publishDate = dateEpoch;

        const today = new Date().toISOString().split("T")[0];
        const timeEpoch = new Date(
          `${today}T${this.promotionObj.publishTime}`
        ).getTime();
        this.promotionObj.publishTime = timeEpoch;
        const options = {
          data: this.promotionObj,
          id: this.pid,
          promotionId: this.item.promotionId,
        };

        Service.deletePromotion(
          options,
          (res) => {
            console.log(res.data);
            this.Alert.success("Promotion deleted!", true);
            //this.$emit("updatePromotionsList"), this.setProcessing(false);
            this.$emit("Unsaved-changes", false);
            EventBus.emit("Unsaved-changes", false);
            EventBus.emit("Unsaved-changes-promo", false);
            EventBus.emit(
              "promotion-unsaved-changes-to-complete-button",
              false
            );
            this.$emit("updatePromotionsList", "DELETE OCCURED");
            const time = Math.floor(new Date().getTime() / 1000);
            this.createCommunicationTrail(
              this.item.promotionId,
              this.pid,
              "Promotion deleted",
              time
            );
            this.isAdContentTextChanged = false;
            this.isScheduleChanged = false;
            (this.isFrequencyChanged = false),
              (this.isDemographicsChanged = false),
              (this.isDateTimesChanged = false),
              (this.isCarriersChanged = false),
              (this.isattachnemt = false);
            this.isFinalImage = false;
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

    async getPromotion() {
      //this.setProcessing(true);
      // const dateEpoch = new Date(this.promotionObj.publishDate).getTime();
      // this.promotionObj.publishDate = dateEpoch;
      //console.log("Get Promotion:", this.item);
      const today = new Date().toISOString().split("T")[0];
      const timeEpoch = new Date(
        `${today}T${this.promotionObj.publishTime}`
      ).getTime();
      this.promotionObj.publishTime = timeEpoch;
      this.selectedDemographics = [];
      this.selectedCarrier = [];
      this.selectedTargetAudience = [];
      this.frequencyList = [];
      this.DemographicsEntryList = [];
      const options = {
        data: this.item,
        id: this.pid,
        promotionId: this.item.promotionId,
      };
      if (this.isSTAFF) {
        this.canUpdate = false;
      }

      Service.getPromotion(
        options,
        async (res) => {
          console.log(res.data);
          console.log("Get Promotion:", res.data);
          this.promotionObj = res.data;
          this.prePromotionObj = res.data;
          console.log("prePromotionObj", this.prePromotionObj);
          // this.promotionObj.publishDate =
          //   this.promotionObj.publishDate != 0
          //     ? new Date(this.promotionObj.publishDate * 1000)
          //     : null;
          console.log("Get Promotion: this.promotionObj", this.promotionObj);
          console.log(
            "socialMediaFrequency",
            this.promotionObj.socialMediaFrequency
          );
          this.selectedDemographics = this.promotionObj.demographics;
          this.selectedCarrier = this.promotionObj.carrier;
          this.selectedTargetAudience = this.promotionObj.targetAudience;
          this.frequencyList = this.promotionObj.socialMediaFrequency;
          this.DemographicsEntryList = this.promotionObj.demographics;

          this.promotionObj.publishTime =
            this.promotionObj.publishTime != 0
              ? this.getReadablePublishTime(
                  this.promotionObj.publishTime * 1000
                )
              : 0;
          //this.promotionObj.designCost = CommonFunctions.getArrayAsCommaSeperatedString(this.promotionObj.designCost);
          if (this.promotionObj.adContent) {
            this.attachments = this.promotionObj.adContent.attachments;
          }
          if (this.propertyDetailObj.attachedPhotos) {
            this.propertyImages = this.propertyDetailObj.attachedPhotos;
          }
          // this.propertyDetailObj.attachedPhotos.forEach((element) => {
          // this.attachments.push(element);
          // });
          if (!this.promotionObj.adContent) {
            this.promotionObj.adContent.text = "";
          }
          console.log(
            "Get Promotion: this.tempDesignCost",
            this.tempDesignCost
          );
          this.tempDesignCost = this.promotionObj.designCost
            .toString()
            .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
          this.tempPublishingCost = this.promotionObj.publisingCost
            .toString()
            .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
          console.log(
            "Get Promotion: this.tempDesignCost",
            this.tempDesignCost
          );
          if (!this.promotionObj.finalAdImages) {
            this.finalImage = [];
          } else {
            this.isUpdatedFinalAdImage = true;
            if (this.promotionObj.finalAdImages.length == 0) {
              this.finalImage = [];
            } else {
              this.finalImage = [];
              // this.getImage(this.promotionObj.finalAdImage.documentId);
              this.finalImage = this.promotionObj.finalAdImages;
              //this.finalImage.push(this.promotionObj.finalAdImages);
            }
          }
          console.log("???????????????????tempDesignCost", this.tempDesignCost);
          console.log("final image get", this.finalImage);
          //this.finalImage = this.promotionObj.finalAdImage;

          // if (
          //   this.prePromotionObj == null ||
          //   this.prePromotionObj.promotionId != this.promotionObj.promotionId
          // ) {

          //}
          if (this.promotionObj.promotionType == "Paper Advertisement") {
            await this.getCommon(CommonEnums.PROMOTION_PAPER_NAMES);
            await this.getCommon(CommonEnums.PROMOTION_PAPER_ADSIZES);
            if (this.promotionObj.checklist.contentApproved === true) {
              this.canUpdate = false;
            } else {
              this.canUpdate = this.isLatest && !this.isCompletedPlan;
            }
          }
          if (this.promotionObj.promotionType == "Website Advertisement") {
            await this.getCommon(CommonEnums.PROMOTION_SITE_NAMES);
            //this.getCommon(CommonEnums.PROMOTION_WEB_ADSIZES);
            console.log("AAAAAAA", this.promotionObj.checklist.headingApproved);
            if (this.promotionObj.checklist.headingApproved === true) {
              this.canUpdate = false;
            } else {
              this.canUpdate = this.isLatest && !this.isCompletedPlan;
            }
          }
          if (
            this.promotionObj.promotionType ==
            "Website Advertisement Promotions"
          ) {
            await this.getCommon(
              CommonEnums.PROMOTION_WEB_PROMOTION_SITE_NAMES
            );
            //await this.getCommon(CommonEnums.PROMOTION_WEB_ADSIZES);
            if (this.promotionObj.checklist.headingApproved === true) {
              console.log("PROMOTION_WEB_PROMOTION_SITE_NAMES");
              this.canUpdate = false;
            } else {
              this.canUpdate = this.isLatest && !this.isCompletedPlan;
            }
          }
          if (this.promotionObj.promotionType == "Social Media") {
            console.log("Social Media");
            await this.getCommon(CommonEnums.PROMOTION_PLATFORM_NAMES);
            await this.getCommon(
              CommonEnums.PROMOTION_SOCIAL_MEDIA_DEMOGRAPHICS
            );
            if (this.promotionObj.checklist.budgetChecked === true) {
              this.canUpdate = false;
            } else {
              this.canUpdate = this.isLatest && !this.isCompletedPlan;
            }
          }
          if (this.promotionObj.promotionType == "Onsite-Sign Board") {
            await this.getCommon(
              CommonEnums.PROMOTION_ONSITE_SIGN_BOARD_ADSIZES
            );
            if (this.promotionObj.checklist.siteInspected === true) {
              this.canUpdate = false;
            } else {
              this.canUpdate = this.isLatest && !this.isCompletedPlan;
            }
          }
          if (this.promotionObj.promotionType == "Brochure") {
            await this.getCommon(CommonEnums.PROMOTION_BROCHURE_ADSIZES);
            await this.getCommon(
              CommonEnums.PROMOTION_BROCHURE_TARGET_AUDIENCE
            );
            if (this.promotionObj.checklist.targetedAudienceDecided === true) {
              this.canUpdate = false;
            } else {
              this.canUpdate = this.isLatest && !this.isCompletedPlan;
            }
          }
          if (this.promotionObj.promotionType == "E-flyer") {
            await this.getCommon(CommonEnums.PROMOTION_EFLYER_CARRIER);
            if (this.promotionObj.checklist.adScheduled === true) {
              this.canUpdate = false;
            } else {
              this.canUpdate = this.isLatest && !this.isCompletedPlan;
            }
          }
          if (this.promotionObj.promotionType == "Google Ads") {
            if (this.promotionObj.checklist.contentApproved === true) {
              this.canUpdate = false;
            } else {
              this.canUpdate = this.isLatest && !this.isCompletedPlan;
            }
          }
          if (
            this.promotionObj.adSchedule &&
            this.promotionObj.adSchedule.length > 0
          ) {
            if (this.promotionObj.promotionType === "E-flyer") {
              console.log(
                "Ad schedule dateTimes:",
                this.promotionObj.adSchedule
              );
              this.dateTimes = this.promotionObj.adSchedule.map((timestamp) => {
                if (timestamp === 0) {
                  return { date: null, time: null };
                }

                const dateObj = new Date(timestamp * 1000);

                const date = dateObj.toLocaleDateString("en-CA"); // YYYY-MM-DD in local time
                const hours = String(dateObj.getHours()).padStart(2, "0");
                const minutes = String(dateObj.getMinutes()).padStart(2, "0");
                const time = `${hours}:${minutes}`;

                // Return a new object — do not mutate timestamp
                return { date, time };
              });
              this.onloadDatetimes = this.dateTimes;
              console.log("Converted dateTimes:", this.dateTimes);
            }
            if (this.promotionObj.promotionType == "Paper Advertisement") {
              this.dates = this.promotionObj.adSchedule.map((date) =>
                date != 0 ? new Date(date * 1000) : null
              );
            }
          } else {
            this.dates = [];
          }
          // this.editor = this.promotionObj.adContent.text;
          this.editorHtml = this.promotionObj.adContent.text;
          this.prevHeading = this.promotionObj.adContent.heading;
          this.prevLink = this.promotionObj.adContent.link
            ? this.promotionObj.adContent.link
            : "";
          this.prevAdLink = this.promotionObj.adLink
            ? this.promotionObj.adLink
            : "";
          //this.prevAdLink = this.promotionObj.adLink;
          console.log("AAAAAAA", this.dates);
          if (
            this.promotionObj.socialMediaFrequency &&
            this.promotionObj.socialMediaFrequency.length > 0
          ) {
            this.frequencyList = this.promotionObj.socialMediaFrequency;
            this.promotionObj.socialMediaFrequency.map((timestamp) => {
              const dateObj = new Date(timestamp.startDate * 1000); // Convert to milliseconds
              const date = dateObj.toLocaleDateString("en-CA");
              //const date = dateObj.toISOString().split("T")[0]; // "YYYY-MM-DD"
              timestamp.startDate = date;
            });

            console.log("Converted frequency:", this.frequencyList);
          } else {
            this.frequencyList = [];
          }
          this.checkIsPropertyImage();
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
    },
    checkIsPropertyImage() {
      this.propertyImages.forEach((proImage) => {
        const isPropertyImage = this.promotionObj.adContent.attachments.some(
          (att) => proImage.documentId === att.documentId
        );
        if (isPropertyImage) {
          this.selectedPropertyImages.push(proImage);
        }
      });
    },
    getReadablePublishTime(timeStamp) {
      var date = new Date(timeStamp);
      //var hours = date.getHours();
      // Minutes part from the timestamp
      //var minutes = "0" + date.getMinutes();

      // Will display time in 10:30:23 format
      // var formattedTime =
      //     hours +
      //     ":" +
      //     minutes.substr(-2) ;
      return date.toLocaleString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
    },
    async promotionTypeChanged(type) {
      console.log("promotion type changed", this.promotionObj);
      // this.promotionObj.duration.times =  0;
      // this.promotionObj.duration.type =  "";
      if (this.item.promotionId == "1") {
        this.promotionObj.frequency = "";
        this.promotionObj.socialMediaFrequency = [];
        this.promotionObj.demographics = [];
        this.promotionObj.adSchedule = [];
        this.promotionObj.siteName = "";
        this.promotionObj.platformName = "";
        this.promotionObj.quantity = 0;
        this.promotionObj.publishTime = 0;
        this.promotionObj.adSize = "";
        this.promotionObj.boardNumber = 0;
        (this.tempDesignCost = 0.0), (this.tempPublishingCost = 0.0);
        this.promotionObj.destributionMethod = "";
        this.selectedTargetAudience = [];
        this.selectedCarrier = [];
        this.promotionObj.adContent.heading = "";
        this.promotionObj.adContent.text = "";
        this.attachments = [];
        this.promotionObj.checklist = {};
        this.finalAdImage = [];
        this.promotionObj.adLink = "";
      }

      if (type == "Paper Advertisement") {
        await this.getCommon(CommonEnums.PROMOTION_PAPER_NAMES);
        await this.getCommon(CommonEnums.PROMOTION_PAPER_ADSIZES);
        if (this.promotionObj.checklist.contentApproved === true) {
          this.canUpdate = false;
        }
      }
      if (type == "Website Advertisement") {
        console.log("Inside Web ad");
        await this.getCommon(CommonEnums.PROMOTION_SITE_NAMES);
        if (this.promotionObj.checklist.headingApproved === true) {
          this.canUpdate = false;
        }
        await this.getCommon(CommonEnums.PROMOTION_WEB_ADSIZES);
      }
      if (type == "Website Advertisement Promotions") {
        console.log("Inside Web ad Promotions");
        await this.getCommon(CommonEnums.PROMOTION_WEB_PROMOTION_SITE_NAMES);
        //await this.getCommon(CommonEnums.PROMOTION_WEB_ADSIZES);
        if (this.promotionObj.checklist.headingApproved === true) {
          this.canUpdate = false;
        }
      }
      if (type == "Social Media") {
        await this.getCommon(CommonEnums.PROMOTION_PLATFORM_NAMES);
        await this.getCommon(CommonEnums.PROMOTION_SOCIAL_MEDIA_DEMOGRAPHICS);
        if (this.promotionObj.checklist.budgetChecked === true) {
          this.canUpdate = false;
        }
      }
      if (type == "Onsite-Sign Board") {
        await this.getCommon(CommonEnums.PROMOTION_ONSITE_SIGN_BOARD_ADSIZES);
        if (this.promotionObj.checklist.siteInspected === true) {
          this.canUpdate = false;
        }
      }
      if (type == "Brochure") {
        await this.getCommon(CommonEnums.PROMOTION_BROCHURE_ADSIZES);
        await this.getCommon(CommonEnums.PROMOTION_BROCHURE_TARGET_AUDIENCE);
        if (this.promotionObj.checklist.targetedAudienceDecided === true) {
          this.canUpdate = false;
        }
      }
      if (type == "E-flyer") {
        await this.getCommon(CommonEnums.PROMOTION_EFLYER_CARRIER);
        if (this.promotionObj.checklist.adScheduled === true) {
          this.canUpdate = false;
        }
      }
      if (type == "Google Ads") {
        if (this.promotionObj.checklist.contentApproved === true) {
          this.canUpdate = false;
        }
      }
      const checklist = this.promotionObj.checklist || {};
      const anyChecklistTrue = Object.values(checklist).some(
        (value) => value === true
      );
      this.canUpdate =
        !anyChecklistTrue && this.isLatest && !this.isCompletedPlan;
    },

    // getImage(documentId){
    //   const options = {
    //       id: documentId,
    //     };

    //     Service.getDocument(
    //       options,
    //       (res) => {
    //         console.log(res.data);
    //         this.finalImage.push(res.data);

    //       },
    //       (error) => {
    //         console.log(error);

    //       }
    //     );

    // },
    setCurrentTime() {
      // If actionTime is empty, set it to current time
      if (!this.actionTime) {
        // Get current time in Asia/Kolkata timezone
        const now = DateTime.now().setZone("Asia/Kolkata");
        // Format as 'YYYY-MM-DDTHH:mm' for datetime-local input
        this.actionTime = now.toFormat("yyyy-MM-dd'T'HH:mm");
      }
    },

    updationDone(items) {
      this.detailObj.attachedPhotos = items;
    },
    addDocument() {
      if (this.documentName && this.description) this.createDocument(this.file);
      else this.Alert.error("Document is required!", true);
    },
    removeFile() {
      this.file = null;
      this.url = "";
    },

    onDragOver() {
      this.dragging = true;
    },
    onDragLeave() {
      this.dragging = false;
    },
    onDrop(e) {
      this.dragging = false;
      this.loading = true;
      const droppedFiles = e.target.files || e.dataTransfer.files;
      if (!droppedFiles.length) return;
      const element = droppedFiles[0];
      const reader = new FileReader();
      reader.onload = () => {
        if (CommonFunctions.isAllowedMediaType(element, "PROPERTY_DOCUMENT")) {
          this.finalImageFile = element;
          this.finalImageUrl = URL.createObjectURL(element);
        } else {
          this.Alert.error(
            "Only support for ( image/png, image/jpg, image/jpeg, image/webp, application/pdf )",
            true
          );
        }
      };
      reader.readAsDataURL(element);
      this.$refs.fileInputAddFinalImage.value = null;
    },
    selectFiles() {
      // console.log("Select file");
      this.$refs.fileInputAddDocument.click();
    },
    async selectFinalImage() {
      //await this.checkPublishReady();
      if (this.checkIsFilled) {
        this.$refs.fileInputAddFinalImage.click();
      } else {
        this.Alert.error(
          "Promotion Item Details are required to upload the Final Ad Image!",
          true
        );
      }
      // console.log("Select file");
    },
    async onFileChange(e) {
      this.loading = true;
      var files = e.target.files || e.dataTransfer.files;

      if (!files.length) return;
      const element = files[0];
      const reader = new FileReader();
      reader.onload = () => {
        if (CommonFunctions.isAllowedMediaType(element, "PROMOTION_DOCUMENT")) {
          this.file = element;
          this.url = URL.createObjectURL(element);
          this.createDocument(this.file);
        } else {
          this.Alert.error(
            "Only support for ( image/png, image/jpg, image/jpeg, image/webp, application/pdf )",
            true
          );
        }

        //this.loading = false;
      };
      reader.readAsDataURL(element);
      this.$refs.fileInputAddDocument.value = null;
    },
    async onFinalImageChange(e) {
      this.loading = true;
      var files = e.target.files || e.dataTransfer.files;

      if (!files.length) return;
      const element = files[0];
      const reader = new FileReader();
      reader.onload = () => {
        if (CommonFunctions.isAllowedMediaType(element, "PROMOTION_DOCUMENT")) {
          this.finalImageFile = element;
          this.finalImageUrl = URL.createObjectURL(element);
          this.addFinalImage(this.finalImageFile);
        } else {
          this.Alert.error(
            "Only support for ( image/png, image/jpg, image/jpeg, image/webp, application/pdf )",
            true
          );
        }

        //this.loading = false;
      };
      reader.readAsDataURL(element);
      this.$refs.fileInputAddFinalImage.value = null;
    },
    getMediaType(file) {
      return CommonFunctions.getMediaType(file);
    },
    resetData() {
      this.drawerNewDocument = false;
      this.documentName = "";
      this.description = "";
      this.file = null;
      this.url = "";
      this.detailObj = {};
    },
    deleteAttachmentTemp(item) {
      this.isattachnemt = true;
      //filter using document id
      //remove from temp array
      this.OrderedAttachments = this.OrderedAttachments.filter(
        (attachment) => attachment.documentId !== item.documentId
      );
      this.deletedAttachments.push(item);
      //this.propertyImages.forEach(proImage => {
      const isPropertyImage = this.propertyImages.some(
        (proImage) => proImage.documentId === item.documentId
      );
      if (isPropertyImage) {
        this.selectedPropertyImages = this.selectedPropertyImages.filter(
          (proImage) => proImage.documentId !== item.documentId
        );
      }
      //});
    },
    deleteFinalImageTemp(item) {
      this.isFinalImage = true;
      //filter using document id
      //remove from temp array
      this.finalImage = this.finalImage.filter(
        (attachment) => attachment.documentId !== item.documentId
      );
      this.deletedAttachments.push(item);
    },
    createDocument(file) {
      let formData = new FormData();
      // formData.append("referenceId", this.detailObj.pid);
      // formData.append("name", this.documentName);
      // formData.append("description", this.description);
      console.log("Media type:", this.getMediaType(file));
      if (file) {
        formData.append("file", file);
        formData.append("mediaType", this.getMediaType(file));
      }
      formData.append("type", "_COMMON");

      const options = {
        data: formData,
      };
      Service.createDocument(
        options,
        (response) => {
          if (response.status === 200) {
            this.Alert.success("Document added successfully!", false);
            this.documentId = response.data.documentId;
            this.attachments.push(response.data);
            this.isattachnemt = true;

            //this.promotionObj.finalAdImage = response.data.documentId;
            console.log("event send", response.data);
            console.log("Got DocumentId", this.documentId);
            EventBus.emit("new-document-upload-data-emitted", response.data);

            //this.resetData();
            this.loading = false;
          }
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.loading = false;
        }
      );
    },
    deleteDocument(document) {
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
            this.items = this.items.filter((x) => x.documentId != options.id);
            console.log("items: ", this.items);
            EventBus.emit(
              "transfer-document-updation-details-to-other-property-detail-component",
              this.items
            );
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
    addFinalImage(file) {
      this.loading = true;
      let formData = new FormData();
      // formData.append("referenceId", this.detailObj.pid);
      // formData.append("name", this.documentName);
      // formData.append("description", this.description);
      console.log("Media type:", this.getMediaType(file));
      if (file) {
        formData.append("file", file);
        formData.append("mediaType", this.getMediaType(file));
      }
      formData.append("type", "_COMMON");

      const options = {
        data: formData,
      };
      Service.createDocument(
        options,
        (response) => {
          if (response.status === 200) {
            this.Alert.success("Document added successfully!", false);
            //this.documentId = response.data.documentId;
            this.finalImage.push(response.data);
            this.isFinalImage = true;
            // this.promotionObj.finalAdImage = response.data;
            //this.promotionObj.finalAdImage = response.data.documentId;
            console.log("event send", response.data.documentId);
            console.log("Got DocumentId", this.documentId);
            EventBus.emit("new-document-upload-data-emitted", response.data);
            this.loading = false;
            //this.resetData();
          }
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.loading = false;
        }
      );
    },
    removeFinalImage(item) {
      //filter using document id
      //remove from temp array
      this.finalImage = this.finalImage.filter(
        (attachment) => attachment.documentId !== item.documentId
      );
      //this.finalImage = [];
      // this.promotionObj.finalAdImage = {};
      this.deletedAttachments.push(item);
    },
    viewDocument(item) {
      this.viewItem = item;
      const options = {
        isThumb: true,
        id: item.documentId,
      };
      const optionsOriginal = {
        isThumb: false,
        id: item.documentId,
      };
      this.viewItem.documentUrl = this.viewItem.received
        ? Service.getMedia(options) + "&random=" + Math.random()
        : "";
      this.viewItem.documentUrlOriginal = this.viewItem.received
        ? Service.getMedia(optionsOriginal) + "&random=" + Math.random()
        : "";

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

    formatProperties(value) {
      if (value == 0) return "";
      else return Math.round(value).toLocaleString("en-US");
    },
    // onInput(event) {
    //   let input = event.target.value.replace(/[^0-9.]/g, ""); // Remove non-numeric characters except '.'

    //   // Split input into integer and decimal parts
    //   let [integer, decimal] = input.split(".");

    //   // Format the integer part with commas
    //   if (integer) {
    //     integer = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    //   }

    //   // Limit the decimal part to two places
    //   if (decimal) {
    //     decimal = decimal.substring(0, 2);
    //   }

    //   // Combine formatted integer and decimal parts
    //   const formattedValue = decimal ? `${integer}.${decimal}` : integer;

    //   // Update the input field with the formatted value
    //   event.target.value = formattedValue;
    // },

    // Format the input value with commas as the user types

    underScoreRemove(item) {
      return CommonFunctions.underScoreRemove(item);
    },
    getReadableTime(timestamp) {
      return CommonFunctions.getReadableTime(timestamp);
    },
    getReadableDateTime(timestamp) {
      // const commonFunctions = new CommonFunctions();
      return CommonFunctions.getReadableDateTime(timestamp);
    },
    onInputInt(value) {
      const parsedValue = parseFloat(value);
      this.error = isNaN(parsedValue) && value !== "";
      //this.promotionObj.publisingCost = parsedValue || null;
    },
    addNewItem(value) {
      this.addItemObj.title = value;
      this.viewAddListItemDialog = true;
    },
    ViewPropertyImages() {
      this.viewPropertyImagesDialog = true;
    },
    closePropertyImagesDialog() {
      this.viewPropertyImagesDialog = false;
      //this.selectedPropertyImages = [];
      //this.checkIsPropertyImage();
    },
    addPropertyImageToAttchments() {
      // Add selected images if not already in attachments
      this.selectedPropertyImages.forEach((item) => {
        const exists = this.attachments.some(
          (attachment) => attachment.documentId === item.documentId
        );

        if (!exists) {
          console.log("Adding new item:", item);
          this.attachments.push(item);
          this.isattachnemt = true;
        } else {
          console.log("Item already exists, skipping:", item);
        }
      });

      // Remove attachments that:
      // - Are property images
      // - BUT not in selectedPropertyImages
      for (let i = this.attachments.length - 1; i >= 0; i--) {
        const attachment = this.attachments[i];

        let isPropertyImage = false;
        this.propertyImages.forEach((image) => {
          if (image.documentId === attachment.documentId) {
            isPropertyImage = true;
          }
        });

        let isSelectedPropertyImage = false;
        this.selectedPropertyImages.forEach((selected) => {
          if (selected.documentId === attachment.documentId) {
            isSelectedPropertyImage = true;
          }
        });

        if (isPropertyImage && !isSelectedPropertyImage) {
          console.log("Removing attachment:", attachment);
          this.attachments.splice(i, 1);
        }
      }

      this.viewPropertyImagesDialog = false;
    },

    handleSelection(item, isSelected) {
      if (isSelected) {
        this.selectedPropertyImages.push(item);
      } else {
        this.selectedPropertyImages = this.selectedPropertyImages.filter(
          (i) => i.id !== item.id
        );
        this.OrderedAttachments = this.OrderedAttachments.filter(
          (i) => i.id !== item.id
        );
      }
      console.log("Selected Items:", this.selectedPropertyImages);
    },
    pushAddItem() {
      //var existsInlist = false;

      this.addItemObj.value = this.inputMsg;
      switch (this.promotionObj.promotionType) {
        case "Paper Advertisement":
          if (this.addItemObj.title == "Paper Names") {
            if (
              this.paperNamesList.some(
                (feature) =>
                  feature.toLowerCase().replace(/\s+/g, "") ===
                  this.inputMsg.trim().toLowerCase().replace(/\s+/g, "")
              )
            ) {
              this.Alert.error("Aleardy exists!", this.inputMsg, true);
            } else {
              this.createCommon(
                this.addItemObj.value,
                CommonEnums.PROMOTION_PAPER_NAMES
              );
            }
          }
          if (this.addItemObj.title == "Ad Size") {
            if (
              this.adSizeList.some(
                (feature) =>
                  feature.toLowerCase().replace(/\s+/g, "") ===
                  this.inputMsg.trim().toLowerCase().replace(/\s+/g, "")
              )
            ) {
              this.Alert.error("Aleardy exists!", this.inputMsg, true);
            } else {
              this.createCommon(
                this.addItemObj.value,
                CommonEnums.PROMOTION_PAPER_ADSIZES
              );
            }
          }

          break;

        case "Website Advertisement":
          if (this.addItemObj.title == "Site Names") {
            if (
              this.siteNamesList.some(
                (feature) =>
                  feature.toLowerCase().replace(/\s+/g, "") ===
                  this.inputMsg.trim().toLowerCase().replace(/\s+/g, "")
              )
            ) {
              this.Alert.error("Aleardy exists!", this.inputMsg, true);
            } else {
              this.createCommon(
                this.addItemObj.value,
                CommonEnums.PROMOTION_SITE_NAMES
              );
            }
          }
          break;
        case "Website Advertisement Promotions":
          if (this.addItemObj.title == "Site Names") {
            if (
              this.webPromotionsSiteNamesList.some(
                (feature) =>
                  feature.toLowerCase().replace(/\s+/g, "") ===
                  this.inputMsg.trim().toLowerCase().replace(/\s+/g, "")
              )
            ) {
              this.Alert.error("Aleardy exists!", this.inputMsg, true);
            } else {
              this.createCommon(
                this.addItemObj.value,
                CommonEnums.PROMOTION_WEB_PROMOTION_SITE_NAMES
              );
            }
          }
          if (this.addItemObj.title == "Ad Size") {
            if (
              this.adSizeList.some(
                (feature) =>
                  feature.toLowerCase().replace(/\s+/g, "") ===
                  this.inputMsg.trim().toLowerCase().replace(/\s+/g, "")
              )
            ) {
              this.Alert.error("Aleardy exists!", this.inputMsg, true);
            } else {
              this.createCommon(
                this.addItemObj.value,
                CommonEnums.PROMOTION_WEB_ADSIZES
              );
            }
          }
          break;
        case "Social Media":
          if (this.addItemObj.title == "Platform Names") {
            if (
              this.platformNamesList.some(
                (feature) =>
                  feature.toLowerCase().replace(/\s+/g, "") ===
                  this.inputMsg.trim().toLowerCase().replace(/\s+/g, "")
              )
            ) {
              this.Alert.error("Aleardy exists!", this.inputMsg, true);
            } else {
              this.createCommon(
                this.addItemObj.value,
                CommonEnums.PROMOTION_PLATFORM_NAMES
              );
            }
          }
          if (this.addItemObj.title == "Demographics") {
            if (
              this.demographicsList.some(
                (feature) =>
                  feature.toLowerCase().replace(/\s+/g, "") ===
                  this.inputMsg.trim().toLowerCase().replace(/\s+/g, "")
              )
            ) {
              this.Alert.error("Aleardy exists!", this.inputMsg, true);
            } else {
              this.createCommon(
                this.addItemObj.value,
                CommonEnums.PROMOTION_SOCIAL_MEDIA_DEMOGRAPHICS
              );
            }
          }
          break;

        case "Onsite-Sign Board":
          if (this.addItemObj.title == "Ad Size") {
            if (
              this.adSizeList.some(
                (feature) =>
                  feature.toLowerCase().replace(/\s+/g, "") ===
                  this.inputMsg.trim().toLowerCase().replace(/\s+/g, "")
              )
            ) {
              this.Alert.error("Aleardy exists!", this.inputMsg, true);
            } else {
              this.createCommon(
                this.addItemObj.value,
                CommonEnums.PROMOTION_ONSITE_SIGN_BOARD_ADSIZES
              );
            }
          }
          break;

        case "Brochure":
          if (this.addItemObj.title == "Ad Size") {
            if (
              this.adSizeList.some(
                (feature) =>
                  feature.toLowerCase().replace(/\s+/g, "") ===
                  this.inputMsg.trim().toLowerCase().replace(/\s+/g, "")
              )
            ) {
              this.Alert.error("Aleardy exists!", this.inputMsg, true);
            } else {
              this.createCommon(
                this.addItemObj.value,
                CommonEnums.PROMOTION_BROCHURE_ADSIZES
              );
            }
          }
          if (this.addItemObj.title == "Target Audience") {
            if (
              this.targetAudienceList.some(
                (feature) =>
                  feature.toLowerCase().replace(/\s+/g, "") ===
                  this.inputMsg.trim().toLowerCase().replace(/\s+/g, "")
              )
            ) {
              this.Alert.error("Aleardy exists!", this.inputMsg, true);
            } else {
              this.createCommon(
                this.addItemObj.value,
                CommonEnums.PROMOTION_BROCHURE_TARGET_AUDIENCE
              );
            }
          }
          break;
        case "E-flyer":
          if (this.addItemObj.title == "Carrier") {
            if (
              this.CarrierList.some(
                (feature) =>
                  feature.toLowerCase().replace(/\s+/g, "") ===
                  this.inputMsg.trim().toLowerCase().replace(/\s+/g, "")
              )
            ) {
              this.Alert.error("Aleardy exists! ", this.inputMsg, true);
            } else {
              this.createCommon(
                this.addItemObj.value,
                CommonEnums.PROMOTION_EFLYER_CARRIER
              );
            }
          }
          break;

        default:
          break;
      }
      this.closeAddItem();
    },

    closeAddItem() {
      this.viewAddListItemDialog = false;
      this.addItemObj = {};
      this.inputMsg = "";
    },
    cancelAddItem() {
      this.viewAddListItemDialog = false;
      this.inputMsg = "";
    },
    async getCommon(type) {
      this.setProcessing(true);
      const options = {
        data: {
          type: type,
        },
      };
      Service.getCommon(
        options,
        (res) => {
          console.log("Getcommon called", res.data);
          var data = res.data;
          switch (type) {
            case CommonEnums.PROMOTION_PAPER_NAMES:
              this.paperNamesList = [];
              data.forEach((element) => {
                this.paperNamesList.push(element);
              });
              console.log("Paper names List", data);
              break;

            case CommonEnums.PROMOTION_PAPER_ADSIZES:
              this.adSizeList = [];
              data.forEach((element) => {
                this.adSizeList.push(element);
              });
              console.log("Paper adsize List", this.adSizeList);
              break;

            case CommonEnums.PROMOTION_SITE_NAMES:
              this.siteNamesList = [];
              data.forEach((element) => {
                this.siteNamesList.push(element);
              });
              console.log("Site name List", res.data);
              break;

            case CommonEnums.PROMOTION_WEB_PROMOTION_SITE_NAMES:
              this.webPromotionsSiteNamesList = [];
              data.forEach((element) => {
                this.webPromotionsSiteNamesList.push(element);
              });
              console.log("Web promo Site name List", res.data);
              break;

            case CommonEnums.PROMOTION_WEB_ADSIZES:
              this.adSizeList = [];
              console.log("WEB_ADSIZES List", res.data);
              this.adSizeList = data;
              break;

            case CommonEnums.PROMOTION_PLATFORM_NAMES:
              this.platformNamesList = [];
              console.log("Platform name List", res.data);
              this.platformNamesList = data;
              break;

            case CommonEnums.PROMOTION_SOCIAL_MEDIA_DEMOGRAPHICS:
              this.demographicsList = [];
              data.forEach((element) => {
                this.demographicsList.push(element);
              });
              break;

            case CommonEnums.PROMOTION_ONSITE_SIGN_BOARD_ADSIZES:
              this.adSizeList = [];
              console.log("SIGN_BOARD_ADSIZES List", res.data);
              this.adSizeList = data;
              break;

            case CommonEnums.PROMOTION_BROCHURE_ADSIZES:
              this.adSizeList = [];
              console.log("BROCHURE_ADSIZES List", res.data);
              this.adSizeList = data;
              break;

            case CommonEnums.PROMOTION_BROCHURE_TARGET_AUDIENCE:
              this.targetAudienceList = [];
              console.log("BROCHURE_TARGET_AUDIENCE List", res.data);
              this.targetAudienceList = data;
              break;

            case CommonEnums.PROMOTION_EFLYER_CARRIER:
              this.CarrierList = [];
              data.forEach((element) => {
                this.CarrierList.push(element);
              });
              break;

            default:
              console.warn("Unknown type:", type);
          }
          console.log("Getcommon end", res.data);
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    createCommon(name, type) {
      this.setProcessing(true);
      const options = {
        data: {
          type: type,
          name: name,
        },
      };
      Service.createCommon(
        options,
        (res) => {
          // console.log(res.data);
          console.log("Inside createCommon");
          if (res) {
            this.getCommon(type);
          }
          this.setProcessing(false);
        },
        (err) => {
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
          console.log(err);
          this.setProcessing(false);
        }
      );
    },

    openRichTextEditor(type) {
      this.selectedType = type;
      if (type == CommonEnums.LANDLORD_EMAIL) {
        this.selectedItem = this.landlordEmail;
      } else if (type == CommonEnums.TENANT_EMAIL) {
        this.selectedItem = this.tenantEmail;
      }
      this.showRichTextEditorPopup = true;
    },

    isAtachementChanged() {
      const prevAttachments = this.promotionObj.adContent.attachments || [];
      const newAttachments = this.attachments || [];

      // If lengths are different, change is detected

      // console.log("hi");
      // console.log(newAttachments);
      // console.log(this.prevAttachments);
      // return true;

      const hasChanged = prevAttachments.some(
        (prev) =>
          !newAttachments.some(
            (newAtt) => newAtt.documentId === prev.documentId
          )
      );
      //this.isattachnemt = hasChanged;
      return hasChanged;
    },
    isfinalAdImageChanged() {
      const newImages = this.finalImage || [];
      const prevImages = this.promotionObj.finalAdImages || null;
      const hasChanged = prevImages.some(
        (prev) =>
          !newImages.some((newAtt) => newAtt.documentId === prev.documentId)
      );
      //this.isFinalImage = hasChanged;
      return hasChanged;
      // const newImage = this.finalImage[0]?.documentId || null;
      // const prevImage = this.promotionObj.finalAdImages?.documentId || null;

      // if (prevImage && newImage) {
      //   return newImage != prevImage;
      // } else if ((prevImage && !newImage) || (!prevImage && newImage)) {
      //   return true;
      // } else {
      //   return false;
      // }
    },
    handleResize() {
      this.$nextTick(() => {
        this.$forceUpdate(); // Force component re-render on resize
      });
    },
    onKeyPress(event) {
      const char = String.fromCharCode(event.which);
      const isValid = /^[0-9]$/.test(char);
      if (!isValid) {
        event.preventDefault();
      }
      console.log("Char", char);
      // if(this.formattedTempPublishingCost.endsWith(",")) {

      // }
    },
    onInput() {
      // Clean any pasted or autofilled values
      this.formattedTempPublishingCost =
        this.formattedTempPublishingCost.replace(/[^0-9,]/g, "");
    },
    cancelAdTemplateDialog() {
      // this.editor = this.promotionObj.adContent.text;
      this.editorHtml = this.promotionObj.adContent.text;
      this.adTemplateDialog = false;
    },
    saveAdTemplateDialog() {
      this.isAdContentTextChanged = true;
      // this.promotionObj.adContent.text = this.editor;
      this.promotionObj.adContent.text = this.editorHtml;
      this.adTemplateDialog = false;
    },
    async sendEmail() {
      this.primaryTo.push(this.agentEmail);
      console.log(
        "login user Email1 to promotion",
        sessionStorage.getItem("userEmail")
      );

      this.userEmail = sessionStorage.getItem("userEmail")
        ? sessionStorage.getItem("userEmail")
        : null;
      console.log("login user Email2  to promotion", this.userEmail);

      if (this.userEmail) {
        if (!this.signature) {
          await this.fetchSignature();
        }
        var formattedDateTimes = [];
        this.emailSubject = `${this.propertyDetailObj.propertyId} ${this.promotionObj.promotionType} ${this.promotionObj.promotionId} - Ready to Publish`;

        const commentHtml = this.promotionObj.comment?.trim()
          ? `<Li><strong>Comment:</strong> ${this.promotionObj.comment}</Li>
          `
          : "";
        switch (this.promotionObj.promotionType) {
          case "Paper Advertisement":
            this.emailTempalteDetailBody = `
              <p>Dear Agent,</p>
              <p>The following promotion is now ready to be published:</p>
              <ul>
                <li><strong>Property ID:</strong> ${this.propertyDetailObj.propertyId}</li>
                <li><strong>Promotion ID:</strong> ${this.promotionObj.promotionId}</li>
                <li><strong>Promotion Type:</strong> ${this.promotionObj.promotionType}</li>
                <li><strong>Paper Name:</strong> ${this.promotionObj.paperName}</li>
                <li><strong>Ad Schedule:</strong>  ${this.formattedDates}</li>
                <li><strong>Reference No:</strong> ${this.referenceNo}</li>
                ${commentHtml}
              </ul>

              <p>Please proceed with the publication process.</p>
              <p><strong>Ad Content:</strong> ${this.promotionObj.adContent.text}</p>
              <p>Regards,<br/>${this.signature}</p>
              `;
            break;

          case "Website Advertisement":
            this.emailTempalteDetailBody = `
              <p>Dear Agent,</p>
              <p>The following promotion is now ready to be published:</p>
              <ul>
                <li><strong>Property ID:</strong> ${this.propertyDetailObj.propertyId}</li>
                <li><strong>Promotion ID:</strong> ${this.promotionObj.promotionId}</li>
                <li><strong>Promotion Type:</strong> ${this.promotionObj.promotionType}</li>
                <li><strong>Site Name:</strong> ${this.promotionObj.siteName}</li>
                <li><strong>Reference No:</strong> ${this.referenceNo}</li>
                ${commentHtml}
              </ul>
              <p>Please proceed with the publication process.</p>
              <p><strong>Heading:</strong> ${this.promotionObj.adContent.heading}</p>
              <p><strong>Ad Content:</strong> ${this.promotionObj.adContent.text}</p>
              <p>Regards,<br/>${this.signature}</p>
            `;
            break;

          case "Website Advertisement Promotions": {
            const { type, times } = this.promotionObj.duration;
            const frequency = this.promotionObj.frequency;

            this.emailTempalteDetailBody = `
    <p>Dear Agent,</p>
    <p>The following promotion is now ready to be published:</p>
    <ul>
      <li><strong>Property ID:</strong> ${this.propertyDetailObj.propertyId}</li>
      <li><strong>Promotion ID:</strong> ${this.promotionObj.promotionId}</li>
      <li><strong>Promotion Type:</strong> ${this.promotionObj.promotionType}</li>
      <li><strong>Site Name:</strong> ${this.promotionObj.siteName}</li>
      <li><strong>Duration:</strong> ${times} ${type}</li>
      <li><strong>Frequency:</strong> ${frequency}</li>
      <li><strong>Reference No:</strong> ${this.referenceNo}</li>
      ${commentHtml}
    </ul>
    <p>Please proceed with the publication process.</p>
    <p><strong>Heading:</strong> ${this.promotionObj.adContent.heading}</p>
    <p><strong>Ad Content:</strong> ${this.promotionObj.adContent.text}</p>
    <p>Regards,<br/>${this.signature}</p>
  `;
            break;
          }

          case "Social Media": {
            const frequencyRows = this.frequencyList
              .map((entry) => {
                //const date = new Date(Number(entry.startDate) * 1000); // <== Fix here
                // const dd = String(date.getDate()).padStart(2, '0');
                // const mm = String(date.getMonth() + 1).padStart(2, '0');
                // const yyyy = date.getFullYear();
                // const formattedDate = `${dd}-${mm}-${yyyy}`;
                return `<tr>
      <td style="border: 1px solid #ccc; padding: 5px;">${entry.startDate}</td>
      <td style="border: 1px solid #ccc; padding: 5px;">${entry.days}</td>
      <td style="border: 1px solid #ccc; padding: 5px;">${entry.amount}$</td>
    </tr>`;
              })
              .join("");
            const frequencyTable = `
    <table style="border-collapse: collapse; width: 100%; margin-top: 10px;">
      <thead>
        <tr>
          <th style="border: 1px solid #ccc; padding: 5px;">Start Date</th>
          <th style="border: 1px solid #ccc; padding: 5px;">Days</th>
          <th style="border: 1px solid #ccc; padding: 5px;">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${frequencyRows}
      </tbody>
    </table>
  `;

            // Format demographics table rows
            const demographicsRows = this.promotionObj.demographics
              .map((demo) => {
                return `<tr>
        <td style="border: 1px solid #ccc; padding: 5px;">${demo.demographic}</td>
        <td style="border: 1px solid #ccc; padding: 5px;">${demo.description}</td>
      </tr>`;
              })
              .join("");

            const demographicsTable = `
    <table style="border-collapse: collapse; width: 100%; margin-top: 10px;">
      <thead>
        <tr>
          <th style="border: 1px solid #ccc; padding: 5px;">Demographic</th>
          <th style="border: 1px solid #ccc; padding: 5px;">Description</th>
        </tr>
      </thead>
      <tbody>
        ${demographicsRows}
      </tbody>
    </table>
  `;

            this.emailTempalteDetailBody = `
    <p>Dear Agent,</p>
    <p>The following advertisement is now ready to be post:</p>
    <ul>
      <li><strong>Property ID:</strong> ${this.propertyDetailObj.propertyId}</li>
      <li><strong>Promotion ID:</strong> ${this.promotionObj.promotionId}</li>
      <li><strong>Promotion Type:</strong> ${this.promotionObj.promotionType}</li>
      <li><strong>Platform Name:</strong> ${this.promotionObj.platformName}</li>
      <li><strong>Reference No:</strong> ${this.referenceNo}</li>
    </ul>
    <p><strong>Frequency:</strong></p>
    ${frequencyTable}
    <p><strong>Demographics:</strong></p>
    ${demographicsTable}
    ${commentHtml}

    <p>Please proceed with the posting process.</p>
    <p><strong>Ad Content:</strong> ${this.promotionObj.adContent.text}</p>
    <p>Regards,<br/>${this.signature}</p>
  `;
            break;
          }

          case "E-flyer":
            formattedDateTimes = this.promotionObj.adSchedule
              .map((ts) => {
                const date = new Date(ts * 1000);
                const dd = String(date.getDate()).padStart(2, "0");
                const mm = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-based
                const yyyy = date.getFullYear();
                const HH = String(date.getHours()).padStart(2, "0");
                const MM = String(date.getMinutes()).padStart(2, "0");
                return `${dd}-${mm}-${yyyy} ${HH}:${MM}`;
              })
              .join("<br/>");
            this.emailTempalteDetailBody = `
              <p>Dear Agent,</p>
              <p>The following promotion is now ready to be published:</p>
              <ul>
                <li><strong>Property ID:</strong> ${this.propertyDetailObj.propertyId}</li>
                <li><strong>Promotion ID:</strong> ${this.promotionObj.promotionId}</li>
                <li><strong>Promotion Type:</strong> ${this.promotionObj.promotionType}</li>
                <li><strong>Ad Schedule Dates:</strong><br/>${formattedDateTimes}</li>
                <li><strong>Reference No:</strong> ${this.referenceNo}</li>
                ${commentHtml}
              </ul>

              <p>Please proceed with the process.</p>
              <p><strong>Ad Content:</strong> ${this.promotionObj.adContent.text}</p>
              <p>Regards,<br/>${this.signature}</p>
              `;
            break;

          default:
            this.emailTempalteDetailBody = `
              <p>Dear Agent,</p>
              <p>The following promotion is now ready to be published:</p>
              <ul>
                <li><strong>Property ID:</strong> ${this.propertyDetailObj.propertyId}</li>
                <li><strong>Promotion ID:</strong> ${this.promotionObj.promotionId}</li>
                <li><strong>Promotion Type:</strong> ${this.promotionObj.promotionType}</li>
                <li><strong>Reference No:</strong> ${this.referenceNo}</li>
                ${commentHtml}
              </ul>
              <p>Please proceed with the process.</p>
              <p><strong>Ad Content:</strong> ${this.promotionObj.adContent.text}</p>
              <p>Regards,<br/>${this.signature}</p>
              `;
            break;
        }

        const boundary = "boundary_string";
        const email = [
          "To: " + this.primaryTo.join(", "),
          "From:" + this.userEmail,
          //"Cc:" + this.ccTo.join(",") + "," + this.IccTo.join(","),
          "Subject:" + this.emailSubject,
          "MIME-Version: 1.0",
          // "Content-Type: text/html; charset=UTF-8",
          "Content-Type: multipart/mixed; boundary=" + boundary,
          "",
          "--" + boundary,
          "Content-Type: text/html; charset=UTF-8",
          "",
          this.emailTempalteDetailBody,
        ];

        this.finalImage.forEach((file) => {
          this.emailFiles.push(file);
        });
        // this.attachments.forEach((file) => {
        //   this.emailFiles.push(file);
        // });
        //ad content attachments attach
        // if (this.attachments.length > 0) {
        //   for (let i = 0; i < this.attachments.length; i++) {
        //     const attachment = this.attachments[i];
        //     try {
        //       const response = await fetch(attachment.documentUrlOriginal);
        //       const blob = await response.blob();

        //       // Get extension from MIME type, fallback to 'jpg'
        //       const ext = blob.type.split("/")[1] || "jpg";
        //       const filename = `Image ${i + 1}.${ext}`;

        //       const base64Content = await this.blobToBase64(blob);

        //       email.push(
        //         "--" + boundary,
        //         `Content-Type: ${blob.type}; name="${filename}"`,
        //         "Content-Transfer-Encoding: base64",
        //         `Content-Disposition: attachment; filename="${filename}"`,
        //         "",
        //         base64Content
        //       );
        //     } catch (error) {
        //       console.error("Error fetching or converting file:", error);
        //       EventBus.emit("showToast", {
        //         type: "error",
        //         message: "Failed to process attachments.",
        //         toastId: "00004",
        //       });
        //       return;
        //     }
        //   }
        // }

        //Final image attach
        // if (this.finalImage.length > 0) {
        //   for (let i = 0; i < this.finalImage.length; i++) {
        //     const attachment = this.finalImage[i];
        //     try {
        //       const response = await fetch(attachment.documentUrlOriginal);
        //       const blob = await response.blob();

        //       // Get extension from MIME type, fallback to 'jpg'
        //       const ext = blob.type.split("/")[1] || "jpg";
        //       const filename = `Final Image ${i + 1}.${ext}`;

        //       const base64Content = await this.blobToBase64(blob);

        //       email.push(
        //         "--" + boundary,
        //         `Content-Type: ${blob.type}; name="${filename}"`,
        //         "Content-Transfer-Encoding: base64",
        //         `Content-Disposition: attachment; filename="${filename}"`,
        //         "",
        //         base64Content
        //       );
        //     } catch (error) {
        //       console.error("Error fetching or converting file:", error);
        //       EventBus.emit("showToast", {
        //         type: "error",
        //         message: "Failed to process attachments.",
        //         toastId: "00004",
        //       });
        //       return;
        //     }
        //   }
        // }

        // Join the email parts into a single string
        email.push("--" + boundary + "--");
        const emailString = email.join("\n");
        console.log(emailString);

        // Encode email in Base64 URL-safe format
        const base64EncodedEmail = btoa(
          unescape(encodeURIComponent(emailString))
        )
          .replace(/\+/g, "-")
          .replace(/\//g, "_")
          .replace(/=+$/, "");

        const options = {
          data: JSON.stringify({
            raw: base64EncodedEmail,
          }),
        };
        EventBus.emit("showToast", {
          type: "loading",
          message: "Sending email...",
          toastId: "00001",
        });

        Service.sendEmail(
          options,
          (response) => {
            EventBus.emit("showToast", {
              type: "update",
              message: "Email sent! " + response.data.labelIds[0],
              toastId: "00001",
              updateTo: "success",
              autoClose: 5000,
            });
            this.emailTempalteDetailBody = "";
            this.selectedEmailType = null;
            this.emailFiles = [];
            this.primaryTo = [];
            this.ccTo = [];
            this.IccTo = null;
            this.agentEmail = "";
            this.loading = false;
          },
          (error) => {
            EventBus.emit("showToast", {
              type: "update",
              message: error,
              toastId: "00001",
              updateTo: "error",
              autoClose: 5000,
            });
            console.log("Error creating event:", error);
          }
        );
      } else {
        EventBus.emit("alertt", {
          type: "warning",
          message: "You are not logged into your Gmail account.",
          toastId: "00003",
        });
      }
    },
    fileToBase64(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result.split(",")[1]); // Remove the data URL prefix
        reader.onerror = (error) => reject(error);
      });
    },
    blobToBase64(blob) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64String = reader.result.split(",")[1]; // remove `data:*/*;base64,`
          resolve(base64String);
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    },

    closeNotifyAgentDialog() {
      this.NotifyAgentDialog = false;
      //this.addItemObj = {};
      this.agentEmail = "";
    },
    cancelNotifyAgentDialog() {
      this.NotifyAgentDialog = false;
      this.agentEmail = "";
    },
    closeNavigation() {
      this.showAddToCommunicationTrailDrawer = false;
      //   this.statusObj = {};
    },
    addFrequency() {
      this.frequencyList.push({
        startDate: this.newFrequency.startDate,
        days: this.newFrequency.days,
        amount: this.newFrequency.amount,
      });
      this.viewAddFrequencyDialog = false;
      this.newFrequency = {};
      this.isFrequencyChanged = this.checkFrequenciesEqual;
    },
    deleteRow(array, index) {
      if (array === "frequencyList" && index >= 0 && index < array.length) {
        this.frequencyList.splice(index, 1);
        this.isFrequencyChanged = this.checkFrequenciesEqual;
      }
      if (
        array === "DemographicsEntryList" &&
        index >= 0 &&
        index < array.length
      ) {
        this.DemographicsEntryList.splice(index, 1);
        this.isDemographicsChanged = this.checkDemographicsEqual;
      }
      if (array === "dateTimes" && index >= 0 && index < array.length) {
        this.dateTimes.splice(index, 1);
        this.isDateTimesChanged = this.checkDateTimesEqual;
      }
    },
    closeAddFrequencyDialog() {
      this.viewAddFrequencyDialog = false;
      this.newFrequency = {};
    },
    cancelAddFrequencyDialog() {
      this.viewAddFrequencyDialog = false;
      this.newFrequency = {};
    },
    addDemographic() {
      this.DemographicsEntryList.push({
        demographic: this.newDemographic.demographic,
        description: this.newDemographic.description,
      });
      this.viewAddDemographicDialog = false;
      this.newDemographic = {};
      this.isDemographicsChanged = this.checkDemographicsEqual;
    },
    closeAddDemographicDialog() {
      this.viewAddDemographicDialog = false;
      this.newDemographic = {};
    },
    cancelAddDemographicDialog() {
      this.viewAddDemographicDialog = false;
      this.newDemographic = {};
    },
    addDateTime() {
      console.log("Added DateTimes Array", this.newDateTime);
      this.dateTimes.push({
        date: this.newDateTime.date,
        time: this.newDateTime.time,
      });
      this.viewAddDateTimeDialog = false;
      this.newDateTime = {};
      this.isDateTimesChanged = this.checkDateTimesEqual;
    },
    closeDateTimeDialog() {
      this.viewAddDateTimeDialog = false;
      this.newDateTime = {};
    },
    cancelAddDateTimeDialog() {
      this.viewAddDateTimeDialog = false;
      this.newDateTime = {};
    },
    downloadDocuments(type) {
      console.log("Inside download image method:");
      var documentsArrray;
      var prefix;
      if (type == "adContent") {
        if (
          !this.promotionObj.adContent ||
          !this.promotionObj.adContent.attachments ||
          this.promotionObj.adContent.attachments.length === 0
        ) {
          this.Alert.error("No images or attachments found.", true);
          return;
        } else {
          documentsArrray = this.promotionObj.adContent.attachments;
          prefix = "Image";
          this.loading = true;
          console.log("AdContent documentsArrray", documentsArrray);
        }
      } else if (type == "finalImages") {
        if (
          !this.promotionObj.finalAdImages ||
          this.promotionObj.finalAdImages.length === 0
        ) {
          this.Alert.error("No Final images found.", true);
          return;
        } else {
          documentsArrray = this.promotionObj.finalAdImages;
          prefix = "Final Image";
          this.loading = true;
          console.log("Final image documentsArrray", documentsArrray);
        }
      }

      documentsArrray.forEach(async (attachment, index) => {
        try {
          const response = await fetch(attachment.documentUrlOriginal, {
            mode: "cors", // ensure CORS is handled correctly by the server
          });

          if (!response.ok) {
            throw new Error(`Failed to fetch ${attachment.name}`);
          }

          const blob = await response.blob();
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = `${prefix} ${index + 1}` || "downloaded-file";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);
          this.loading = false;
        } catch (error) {
          console.error(`Error downloading ${attachment.name}:`, error);
          this.loading = false;
        }
        // const link = document.createElement("a");
        // link.href = attachment.documentUrlOriginal;
        // link.download = attachment.name || "document";
        // link.target = "_blank";
        // document.body.appendChild(link);
        // link.click();
        // document.body.removeChild(link);
      });
    },
    async saveChangesEmail() {
      this.NotifyAgentDialog = false;
      this.loading = true;
      console.log("Inside save changes");

      const time = Math.floor(new Date().getTime() / 1000);
      await this.createCommunicationTrail(
        this.agentEmail,
        this.promotionObj.pid,
        time
      );
      await this.sendEmail();
    },
    async createCommunicationTrail(type, pid, alert, time) {
      //this.setProcessing(true);
      const options = {
        data: {
          propertyId: pid,
          type: "Promotion",
          // ownerId: this.propertyDetailObj.sellerId,

          // ownerName: this.propertyDetailObj.sellerName,
          ownerId: this.getUser.id,
          ownerName: alert,
          action: type,
          comment: `${this.promotionObj.promotionType}: ${
            this.promotionObj.paperName ? this.promotionObj.paperName : ""
          } ${this.promotionObj.siteName ? this.promotionObj.siteName : ""} ${
            this.promotionObj.platformName ? this.promotionObj.platformName : ""
          }`,
          actionAt: time,
          attachments: [],
        },
      };
      console.log("Promotion communication trail entry data", options.data);
      this.setProcessing(false);

      Service.createCommunicationTrail(
        options,
        (response) => {
          console.log("Promotion communication trail entry added!", response);
          this.Alert.success("Entry added to Communication trail!", true);
          this.showDialog = false;
          EventBus.emit("promotion-entry-added");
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
    },
    isValidEmail(value) {
      const regex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
      return regex.test(value);
    },
    getMedia(docId, isThumb) {
      const options = {
        isThumb: isThumb,
        id: docId,
      };

      return Service.getMedia(options) + "&random=" + Math.random();
    },
    // copyAdContentToClipboard() {
    //   const html = this.editor; // Make sure `editor` is bound correctly

    //   if (!html) {
    //     console.warn("No content to copy.", this.editor);
    //     return;
    //   }

    //   // Log to check content
    //   console.log("Content to copy:", html);

    //   navigator.clipboard
    //     .writeText(html)
    //     .then(() => {
    //       console.log("Copied!");
    //       alert("Copied to clipboard!");
    //     })
    //     .catch((err) => {
    //       console.error("Clipboard error:", err);
    //       alert("Failed to copy.");
    //     });
    // },
    copyAdContentToClipboard() {
      try {
        // const html = this.editor;
        const html = this.editorHtml;
        if (!html) {
          alert("Editor is empty!");
          return;
        }

        // Create a hidden contenteditable div
        const tempDiv = document.createElement("div");
        tempDiv.innerHTML = html;
        tempDiv.contentEditable = "true";
        tempDiv.style.position = "absolute";
        tempDiv.style.left = "-9999px";
        tempDiv.style.whiteSpace = "pre-wrap";
        document.body.appendChild(tempDiv);

        // Select the content
        const range = document.createRange();
        range.selectNodeContents(tempDiv);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);

        // Execute copy command
        const success = document.execCommand("copy");

        // Cleanup
        document.body.removeChild(tempDiv);

        if (success) {
          alert("Formatted content copied to clipboard!");
        } else {
          alert("Copy failed. Please try manually.");
        }
      } catch (err) {
        console.error("Clipboard copy failed:", err);
        alert("Copy failed due to an error.");
      }
    },
    OpenViewAttachmentsDialog() {
      this.viewAttachmentsDialog = true;
      this.OrderedAttachments = this.attachments;
    },
    onStart(event) {
      event;
    },

    onEnd(event) {
      if (event && this.OrderedAttachments.length > 0) {
        this.OrderedAttachments.forEach((element, index) => {
          element.sortIndex = index;
        });
      }
    },
    async saveImageOrder() {
      if (this.OrderedAttachments.length > 0) {
        this.setProcessing(true);
        this.attachments = this.OrderedAttachments;
        if (this.isAtachementChanged) {
          this.isattachnemt = true;
        }
        this.viewAttachmentsDialog = false;
      } else {
        this.Alert.error("No images found!", true);
      }
    },

    getProperty() {
      console.log("Inside get property");
      if (
        this.newPropertyDetailObj.propertyClass == PropertyTypeEnums.APARTMENT
      ) {
        return this.getApartmentDetails(this.propertyDetailObj.pid);
      } else if (
        this.newPropertyDetailObj.propertyClass == PropertyTypeEnums.HOUSE
      ) {
        return this.getHouseDetails(this.propertyDetailObj.pid);
      } else if (
        this.newPropertyDetailObj.propertyClass == PropertyTypeEnums.LAND
      ) {
        return this.getLandDetails(this.propertyDetailObj.pid);
      }
    },
    getApartmentDetails(id) {
      this.setProcessing(true);
      return new Promise((resolve, reject)=>{
        const options = {
        id: id,
        data: {},
      };
      Service.getApartment(
        options,
        (res) => {

          console.log(res.data);
          this.newPropertyDetailObj = res.data;
          resolve(res.data);
           this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          reject(err);
           this.setProcessing(false);
        }
      );

      });
      
    },
    getHouseDetails(id) {
      this.setProcessing(true);
        return new Promise((resolve, reject)=>{
      const options = {
        id: id,
        data: {},
      };
      Service.getHouse(
        options,
        (res) => {
          console.log("Got House", res.data);
          this.newPropertyDetailObj = res.data;
          this.setProcessing(false);
             resolve(res.data);
        },
        (err) => {
          console.log(err);
           reject(err);
          this.setProcessing(false);
        }
      );
       });
    },
    getLandDetails(id) {
      this.setProcessing(true);
     return new Promise((resolve, reject)=>{      
      const options = {
        id: id,
        data: {},
      };
      Service.getLand(
        options,
        (res) => {
          console.log(res.data);
          this.newPropertyDetailObj = res.data;
          this.setProcessing(false);
             resolve(res.data);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
           reject(err);
        }
      );
       }); 
    },
    async updateProperty() {
      try{
          await this.getProperty();

      }catch(error){
        console.error(error);
      }
      
      const platform = this.promotionObj.siteName
        ? this.promotionObj.siteName
        : this.promotionObj.platformName
        ? this.promotionObj.platformName
        : "";
      const linkReferenceNo =
        this.propertyDetailObj.propertyId +
        "-Promo_Plan_" +
        this.promotionPlanIndex +
        "-" +
        platform +
        "(" +
        this.promotionObj.promotionId +
        ")";

      if (this.item.adLink == "") {
        //Ad Link first time adding
        this.newPropertyDetailObj.data = this.newPropertyDetailObj.data || {};
        this.newPropertyDetailObj.data.promotionItems =
          this.newPropertyDetailObj.data.promotionItems || [];
        this.newPropertyDetailObj.data.promotionItems.push({
          name: linkReferenceNo,
          description: this.promotionObj.adLink,
        });
      } else {
        //Ad link updating
        const existingItem = this.newPropertyDetailObj.data.promotionItems.find(
          (item) => item.name === linkReferenceNo
        );

        if (existingItem) {
          existingItem.description = this.promotionObj.adLink;
        } else {
          // If somehow item not found, add as new (optional fallback)
          this.newPropertyDetailObj.data.promotionItems.push({
            name: linkReferenceNo,
            description: this.promotionObj.adLink,
          });
        }
      }

      if (
        this.newPropertyDetailObj.propertyClass == PropertyTypeEnums.APARTMENT
      ) {
        this.updateApartment(this.newPropertyDetailObj);
      } else if (
        this.newPropertyDetailObj.propertyClass == PropertyTypeEnums.HOUSE
      ) {
        this.updateHouse(this.newPropertyDetailObj);
      } else if (
        this.newPropertyDetailObj.propertyClass == PropertyTypeEnums.LAND
      ) {
        this.updateLand(this.newPropertyDetailObj);
      }
      //here need to add update requests for types as well
      this.setProcessing(false);
    },
    updateApartment(requestObj) {
      const options = {
        data: requestObj,
      };

      Service.updateApartment(
        options,
        (res) => {
          this.newPropertyDetailObj = res.data;
          this.$emit("property-data-edited", res.data);
          EventBus.emit("property-data-edited", res.data);
          this.adLinkChanged = false;
          this.getProperty();
        },
        (err) => {
          console.log(err);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    updateHouse(requestObj) {
      const options = {
        data: requestObj,
      };

      Service.updateHouse(
        options,
        (res) => {
          this.newPropertyDetailObj = res.data;
          this.$emit("property-data-edited", res.data);
          EventBus.emit("property-data-edited", res.data);
          this.adLinkChanged = false;
          this.getProperty();
        },
        (err) => {
          console.log(err);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    updateLand(requestObj) {
      const options = {
        data: requestObj,
      };

      Service.updateLand(
        options,
        (res) => {
          this.newPropertyDetailObj = res.data;
          this.$emit("property-data-edited", res.data);
          EventBus.emit("property-data-edited", res.data);
          this.adLinkChanged = false;
          this.getProperty();
        },
        (err) => {
          console.log(err);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    convertToAdSchedule() {
      return this.dateTimes.map(({ date, time }) => {
        const iso = `${date}T${time}:00`;
        const dt = new Date(iso);
        return Math.floor(dt.getTime() / 1000);
      });
    },
    convertToLocalOffset(dateTimes) {
      // Get local timezone offset (e.g., +05:30)
      const getLocalOffset = () => {
        const offsetMinutes = new Date().getTimezoneOffset(); // -330 for +05:30
        const sign = offsetMinutes <= 0 ? "+" : "-";
        const abs = Math.abs(offsetMinutes);
        const hours = String(Math.floor(abs / 60)).padStart(2, "0");
        const minutes = String(abs % 60).padStart(2, "0");
        return `${sign}${hours}:${minutes}`;
      };

      const localOffset = getLocalOffset();

      // Convert each item in the array
      return dateTimes.map(({ date, time }) => {
        const adjustedDate = date.replace(".000Z", localOffset);
        return { date: adjustedDate, time };
      });
    },

    checkIsScheduleChanged() {
      console.log("checkIsScheduleChanged");

      const a = [...this.dates].sort(); // clone & sort
      const b = [...this.promotionObj.adSchedule].sort();

      if (a.length !== b.length) {
        this.isScheduleChanged = true;
        return;
      }

      for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) {
          this.isScheduleChanged = true;
          return;
        }
      }

      this.isScheduleChanged = false;
      console.log("IsScheduleChanged", this.isScheduleChanged);
    },

    openUnsavedPromotionAlert() {
      this.viewUnsavedPromotionAlertDialog = true;
      console.log(
        "openUnsavedPromotionAlert",
        this.viewUnsavedPromotionAlertDialog
      );
    },
    checkFrequenciesEqual() {
      const a = this.frequencyList;
      const b = this.promotionObj.socialMediaFrequency;

      if (a.length !== b.length) return false;

      // Sort both arrays by startDate for consistent order
      const sortedA = [...a].sort((x, y) => x.startDate - y.startDate);
      const sortedB = [...b].sort((x, y) => x.startDate - y.startDate);

      for (let i = 0; i < sortedA.length; i++) {
        const itemA = sortedA[i];
        const itemB = sortedB[i];

        if (
          itemA.startDate !== itemB.startDate ||
          itemA.days !== itemB.days ||
          itemA.amount !== itemB.amount
        ) {
          return false;
        }
      }

      return true;
    },
    checkDemographicsEqual() {
      const a = this.demographicsList;
      const b = this.promotionObj.demographics;

      if (a.length !== b.length) return false;

      // Sort both arrays by demographic for consistent order
      const sortedA = [...a].sort((x, y) =>
        x.demographic.localeCompare(y.demographic)
      );
      const sortedB = [...b].sort((x, y) =>
        x.demographic.localeCompare(y.demographic)
      );

      for (let i = 0; i < sortedA.length; i++) {
        const itemA = sortedA[i];
        const itemB = sortedB[i];

        if (
          itemA.demographic !== itemB.demographic ||
          itemA.description !== itemB.description
        ) {
          return false;
        }
      }

      return true;
    },
    checkDateTimesEqual() {
      console.log("checkIsScheduleChanged");

      const a = [...this.dateTimes].sort(); // clone & sort
      const b = [...this.onloadDatetimes].sort();

      if (a.length !== b.length) {
        this.isDateTimesChanged = true;
        return;
      }

      for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) {
          this.isDateTimesChanged = true;
          return;
        }
      }

      this.isDateTimesChanged = false;
      console.log("isDateTimesChanged", this.isDateTimesChanged);
    },
    checkCarriersEqual() {
      const a = [...this.selectedCarrier]; // your local list
      const b = [...this.promotionObj.carrier]; // the one to compare

      if (a.length !== b.length) {
        this.isCarriersChanged = true;
        return;
      }

      // Sort both arrays for consistent comparison
      a.sort();
      b.sort();

      for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) {
          this.isCarriersChanged = true;
          return;
        }
      }

      this.isCarriersChanged = false;
    },
    handLoading(value) {
      this.loading = value;
    },
    async fetchSignature() {
      try {
        const signature = await new Promise((resolve, reject) => {
          Service.fetchSignature(
            {},
            (response) => {
              const signatureText = response.data.sendAs[0].signature;
              this.signature = signatureText;
              resolve(signatureText);
            },
            (error) => {
              EventBus.emit("showToast", {
                type: "error",
                message: "Error fetching signature: " + error,
                toastId: "00003",
              });
              console.error("Error fetching signature:", error);
              reject(error);
            }
          );
        });

        // Optional: do something after it's loaded
        console.log("Signature loaded:", signature);
      } catch (error) {
        console.error("Error fetching signature:", error);
      }
    },

    // getIsPromotionChanged() {
    //   if (this.isUnsavedPromotion) {
    //     return this.isPromotionChanged;
    //   } else {
    //     return false;
    //   }
    // },

    // isValidEmail(email) {
    //   return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    // },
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
.multi-line-select .v-select__selection {
  white-space: normal !important;
  overflow: visible !important;
  display: block !important;
  word-break: break-word !important;
}
th {
  background-color: #ede0d4; /* light beige background */
}
.disabled-text {
  color: rgba(0, 0, 0, 0.38); /* Vuetify's disabled text color */
  pointer-events: none;
}
</style>
