<template>
  <div
    v-if="activeTab === tabType.PROMOTIONS"
    style="display: flex; flex-direction: column; height: 100%"
    class="ma-0 pa-0"
    :style="{ 'overflow-y': scrollNotNeeded ? 'none' : 'auto' }"
  >
    <!-- <div class="pa-4" style="flex: 1 0 auto; overflow-y: auto; height: 100px"> -->
    <v-row class="ma-0 pa-0">
      <v-container class="ma-0 pa-0">
        <v-row style="flex: 0" class="pa-3">
          <div
            style="width: 100%; border-radius: 5px"
            class="pa-1 d-flex main-v-card-border-color-class list-wrapper-background-color"
          >
            <v-btn
              class="mr-1 main-bg-color-class"
              @click="addNewPromotionPlan"
              :disabled="isAddButtonDisabled"
            >
              <div class="d-flex flex-column align-center">
                <v-img src="@/assets/addIcon.svg" height="20" width="20">
                </v-img>
              </div>
            </v-btn>
            <!-- <v-tab @click="addNewPromotionPlan" :disabled="isAddButtonDisabled">
            <v-icon>mdi-plus</v-icon>
          </v-tab> -->
            <v-tabs
              v-model="selectedPlanTab"
              :items="promotionPlansListWithIndex"
              class="ma-0"
              density="compact"
              show-arrows
              :disabled="isUnsavedPromotion"
            >
              <template v-slot:tab="{ item }">
                <v-tab :value="item.promotionPlanId" @click="tabChanged(item)"
                  >Promo Plan {{ item.index + 1 }}</v-tab
                >
              </template>
            </v-tabs>
          </div>
        </v-row>
        <v-form ref="formPromotionPlan" class="ma-0 pa-0">
          <v-tabs-window
            v-model="selectedPlanTab"
            style="width: 100%; display: flex; flex-direction: column"
            class="custom-v-tab-window-class mt-0 ma-0 pa-0"
          >
            <v-tabs-window-item
              style="display: flex; flex-direction: column; flex: 1 0 auto"
              v-for="(item, n) in promotionPlansList"
              :key="item.promotionPlanId"
              :value="item.promotionPlanId"
              class="ma-0 pa-0"
            >
              <v-card class="my-0 py-0">
                <v-card-text class="my-0 py-0">
                  <div
                    style="font-weight: bold; font-size: 16px"
                    class="pa-0 my-1"
                  >
                    Promotion Planning
                  </div>

                  <v-row>
                    <v-col cols="3">
                      <v-date-input
                        density="compact"
                        variant="outlined"
                        placeholder="Set a date"
                        label="Promotion Deadline"
                        bg-color="white"
                        :readonly="!(n == promotionPlansList.length - 1)"
                        v-model="item.promotionDeadline"
                        prepend-icon=""
                        :hide-actions="true"
                        append-inner-icon="$calendar"
                        hide-details
                        required
                        :rules="[(v) => !!v || 'This field is required']"
                        :error="!item.promotionDeadline"
                      ></v-date-input>
                      <!-- <v-text-field
                            v-model="item.promotionDeadline"
                            label="Promotion Deadline"
                            readonly
                            v-bind="attrs"
                            v-on="on"
                          ></v-text-field>
                        
                        <v-date-picker
                          v-model="item.promotionDeadline"
                          
                        ></v-date-picker> -->
                    </v-col>
                    <v-col cols="3">
                      <v-text-field
                        hide-details
                        variant="outlined"
                        v-model="formattedTempBudget"
                        :readonly="!(n == promotionPlansList.length - 1)"
                        type="text"
                        density="compact"
                        label="Promotion Budget"
                        required
                        :rules="[numbersAndCommasRule]"
                        :error="tempBudget == 0"
                        @keypress="onKeyPress"
                        @input="onInput(item)"
                      >
                      </v-text-field>
                    </v-col>
                    <v-col cols="3">
                      <!-- <span class="mr-2">Promotion Total Cost</span> -->
                      <v-row>
                        <v-col>
                          <v-text-field
                            hide-details
                            readonly
                            variant="outlined"
                            v-model="formattedTempTotalCost"
                            type="text"
                            density="compact"
                            label="Promotion Total Cost"
                          >
                          </v-text-field>
                        </v-col>
                      </v-row>
                    </v-col>
                    <v-col cols="3" class="ma-0 pa-0">
                      <v-row class="ma-0 pa-0">
                            <v-btn
                              @click="overlay = true"
                              variant="text"
                              class="text-decoration-underline ma-0 pa-0"
                              style="color: #366bfd; font-size: 14px; flex-wrap: wrap;"
                            >
                              View Summary
                            </v-btn>
                            <v-spacer></v-spacer>
                            <v-btn
                              v-if="
                                item.promotionPlanId != 1 &&
                                promotionsList &&
                                promotionsList.length != 0
                              "
                              @click="updateStatus(item, n)"
                              :disabled="
                                !(n == promotionPlansList.length - 1) ||
                                isCompletedButtonDisabled
                              "
                              :color="primaryColor"
                              variant="outlined"
                              style="font-weight: bold"
                              class="ma-0 pa-0 mr-3"
                              >{{
                                item.status == "DONE" ? "Plan Completed" : "Complete Plan"
                              }}</v-btn
                            >
                            <v-btn
                              v-if="promotionsList && promotionsList.length == 0"
                              @click="deletePromotionPlan(item, n)"
                              :color="primaryColor"
                              variant="outlined"
                              style="font-weight: bold"
                              class="mt-0 pa-0 mr-3"
                            >
                              Delete Plan
                            </v-btn>
                            <!-- <div>
                            <v-overlay
                              persistent
                              v-model="overlay"
                              scroll-strategy="close"
                              :location="'center center'"
                            >
                              <template #activator="{ props }">
                                <div
                                  v-bind="props"
                                  class="text-decoration-underline"
                                  style="color: #366bfd"
                                >
                                  View Summary
                                </div>
                              </template>
                              <v-card
                                style="
                                  border-radius: 18px;
                                  width: 400px;
                                  min-height: 200px;
                                  max-height: 700px;
                                  overflow: hidden;
                                "
                                :style="{
                                  'overflow-y': scrollNotNeeded
                                    ? 'none'
                                    : 'auto',
                                }"
                              >
                                <v-card-title class="headline ma-3 d-flex">
                                  <v-spacer></v-spacer>
                                  <v-icon @click="closeViewSummary" size="small"
                                    >mdi-close</v-icon
                                  >
                                </v-card-title>

                                <v-card-text
                                  style="
                                    font-size: 15px;
                                    overflow-y: auto;
                                    min-height: 200px;
                                    padding-right: 10px;
                                  "
                                >
                                  <v-row>
                                    <v-col cols="6" style="font-weight: bold"
                                      >Cost Breakdown</v-col
                                    >
                                    <v-col
                                      cols="6"
                                      style="
                                        display: flex;
                                        justify-content: right;
                                        align-items: center;
                                        font-weight: bold;
                                      "
                                      >{{
                                        getWithCommas(getFullTotal())
                                      }}</v-col
                                    >
                                  </v-row>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal(
                                        'Paper Advertisement'
                                      )?.list?.length > 0
                                    "
                                  >
                                    <v-col cols="6" style="font-weight: bold"
                                      >Newspaper</v-col
                                    >
                                    <v-col
                                      cols="6"
                                      style="
                                        display: flex;
                                        justify-content: right;
                                        align-items: center;
                                        font-weight: bold;
                                      "
                                      >{{
                                        getWithCommas(
                                          getSelectedTypeTotal(
                                            "Paper Advertisement"
                                          ).fullTotal
                                        )
                                      }}</v-col
                                    >
                                  </v-row>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal(
                                        'Paper Advertisement'
                                      )?.list?.length > 0
                                    "
                                    style="justify-content: center"
                                  >
                                    <v-icon
                                      v-if="showPaperCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      @click="toggleDetails('News Paper')"
                                      class="pr-3"
                                      >mdi-chevron-up</v-icon
                                    >
                                    <v-icon
                                      v-if="!showPaperCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      class="pr-3"
                                      @click="toggleDetails('News Paper')"
                                      >mdi-chevron-down</v-icon
                                    ></v-row
                                  >
                                  <div v-if="showPaperCostDetails">
                                    <v-row
                                      v-for="costItem in promotionsList"
                                      :key="costItem.promotionId"
                                    >
                                      <v-col
                                        cols="6"
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType ==
                                            'Paper Advertisement'
                                        "
                                        >{{
                                          costItem.paperName == ""
                                            ? costItem.promotionId
                                            : costItem.paperName
                                        }}</v-col
                                      >
                                      <v-col
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType ==
                                            'Paper Advertisement'
                                        "
                                        cols="6"
                                        style="
                                          display: flex;
                                          justify-content: right;
                                          align-items: center;
                                        "
                                      >
                                        {{
                                          getWithCommas(
                                            costItem.designCost +
                                              costItem.publisingCost +
                                              costItem.republishCost
                                          )
                                        }}
                                      </v-col>
                                    </v-row>
                                  </div>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal(
                                        'Website Advertisement'
                                      )?.list?.length > 0
                                    "
                                  >
                                    <v-col cols="6" style="font-weight: bold"
                                      >Website Advertisement</v-col
                                    >
                                    <v-col
                                      cols="6"
                                      style="
                                        display: flex;
                                        justify-content: right;
                                        align-items: center;
                                        font-weight: bold;
                                      "
                                      >{{
                                        getWithCommas(
                                          getSelectedTypeTotal(
                                            "Website Advertisement"
                                          ).fullTotal
                                        )
                                      }}</v-col
                                    >
                                  </v-row>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal(
                                        'Website Advertisement'
                                      )?.list?.length > 0
                                    "
                                    style="justify-content: center"
                                  >
                                    <v-icon
                                      v-if="showWebCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      @click="
                                        toggleDetails('Website Advertisement')
                                      "
                                      class="pr-3"
                                      >mdi-chevron-up</v-icon
                                    >
                                    <v-icon
                                      v-if="!showWebCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      class="pr-3"
                                      @click="
                                        toggleDetails('Website Advertisement')
                                      "
                                      >mdi-chevron-down</v-icon
                                    ></v-row
                                  >
                                  <div v-if="showWebCostDetails">
                                    <v-row
                                      v-for="costItem in promotionsList"
                                      :key="costItem.promotionId"
                                    >
                                      <v-col
                                        cols="6"
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType ==
                                            'Website Advertisement'
                                        "
                                        >{{
                                          costItem.siteName == ""
                                            ? costItem.promotionId
                                            : costItem.siteName
                                        }}</v-col
                                      >
                                      <v-col
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType ==
                                            'Website Advertisement'
                                        "
                                        cols="6"
                                        style="
                                          display: flex;
                                          justify-content: right;
                                          align-items: center;
                                        "
                                      >
                                        {{
                                          getWithCommas(
                                            costItem.designCost +
                                              costItem.publisingCost +
                                              costItem.republishCost
                                          )
                                        }}
                                      </v-col>
                                    </v-row>
                                  </div>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal(
                                        'Website Advertisement Promotions'
                                      )?.list?.length > 0
                                    "
                                  >
                                    <v-col cols="6" style="font-weight: bold"
                                      >Website Advertisement Promotions</v-col
                                    >
                                    <v-col
                                      cols="6"
                                      style="
                                        display: flex;
                                        justify-content: right;
                                        align-items: center;
                                        font-weight: bold;
                                      "
                                      >{{
                                        getWithCommas(
                                          getSelectedTypeTotal(
                                            "Website Advertisement Promotions"
                                          ).fullTotal
                                        )
                                      }}</v-col
                                    >
                                  </v-row>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal(
                                        'Website Advertisement Promotions'
                                      )?.list?.length > 0
                                    "
                                    style="justify-content: center"
                                  >
                                    <v-icon
                                      v-if="showWebPromotionsCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      @click="
                                        toggleDetails(
                                          'Website Advertisement Promotions'
                                        )
                                      "
                                      class="pr-3"
                                      >mdi-chevron-up</v-icon
                                    >
                                    <v-icon
                                      v-if="!showWebPromotionsCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      class="pr-3"
                                      @click="
                                        toggleDetails(
                                          'Website Advertisement Promotions'
                                        )
                                      "
                                      >mdi-chevron-down</v-icon
                                    ></v-row
                                  >
                                  <div v-if="showWebPromotionsCostDetails">
                                    <v-row
                                      v-for="costItem in promotionsList"
                                      :key="costItem.promotionId"
                                    >
                                      <v-col
                                        cols="6"
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType ==
                                            'Website Advertisement Promotions'
                                        "
                                        >{{
                                          costItem.siteName == ""
                                            ? costItem.promotionId
                                            : costItem.siteName
                                        }}</v-col
                                      >
                                      <v-col
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType ==
                                            'Website Advertisement Promotions'
                                        "
                                        cols="6"
                                        style="
                                          display: flex;
                                          justify-content: right;
                                          align-items: center;
                                        "
                                      >
                                        {{
                                          getWithCommas(
                                            costItem.designCost +
                                              costItem.publisingCost +
                                              costItem.republishCost
                                          )
                                        }}
                                      </v-col>
                                    </v-row>
                                  </div>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal('Social Media')?.list
                                        ?.length > 0
                                    "
                                  >
                                    <v-col cols="6" style="font-weight: bold"
                                      >Social Media</v-col
                                    >
                                    <v-col
                                      cols="6"
                                      style="
                                        display: flex;
                                        justify-content: right;
                                        align-items: center;
                                        font-weight: bold;
                                      "
                                      >{{
                                        getWithCommas(
                                          getSelectedTypeTotal("Social Media")
                                            .fullTotal
                                        )
                                      }}</v-col
                                    >
                                  </v-row>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal('Social Media')?.list
                                        ?.length > 0
                                    "
                                    style="justify-content: center"
                                  >
                                    <v-icon
                                      v-if="showSocialMediaCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      @click="toggleDetails('Social Media')"
                                      class="pr-3"
                                      >mdi-chevron-up</v-icon
                                    >
                                    <v-icon
                                      v-if="!showSocialMediaCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      class="pr-3"
                                      @click="toggleDetails('Social Media')"
                                      >mdi-chevron-down</v-icon
                                    ></v-row
                                  >
                                  <div v-if="showSocialMediaCostDetails">
                                    <v-row
                                      v-for="costItem in promotionsList"
                                      :key="costItem.promotionId"
                                    >
                                      <v-col
                                        cols="6"
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType ==
                                            'Social Media'
                                        "
                                        >{{
                                          costItem.platformName == ""
                                            ? costItem.promotionId
                                            : costItem.platformName
                                        }}</v-col
                                      >
                                      <v-col
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType ==
                                            'Social Media'
                                        "
                                        cols="6"
                                        style="
                                          display: flex;
                                          justify-content: right;
                                          align-items: center;
                                        "
                                      >
                                        {{
                                          getWithCommas(
                                            costItem.designCost +
                                              costItem.publisingCost +
                                              costItem.republishCost
                                          )
                                        }}
                                      </v-col>
                                    </v-row>
                                  </div>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal('Onsite-Sign Board')
                                        ?.list?.length > 0
                                    "
                                  >
                                    <v-col cols="6" style="font-weight: bold"
                                      >Onsite-Sign Board</v-col
                                    >
                                    <v-col
                                      cols="6"
                                      style="
                                        display: flex;
                                        justify-content: right;
                                        align-items: center;
                                        font-weight: bold;
                                      "
                                      >{{
                                        getWithCommas(
                                          getSelectedTypeTotal(
                                            "Onsite-Sign Board"
                                          ).fullTotal
                                        )
                                      }}</v-col
                                    >
                                  </v-row>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal('Onsite-Sign Board')
                                        ?.list?.length > 0
                                    "
                                    style="justify-content: center"
                                  >
                                    <v-icon
                                      v-if="showSignBoardCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      @click="
                                        toggleDetails('Onsite- Sign Board')
                                      "
                                      class="pr-3"
                                      >mdi-chevron-up</v-icon
                                    >
                                    <v-icon
                                      v-if="!showSignBoardCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      class="pr-3"
                                      @click="
                                        toggleDetails('Onsite- Sign Board')
                                      "
                                      >mdi-chevron-down</v-icon
                                    ></v-row
                                  >
                                  <div v-if="showSignBoardCostDetails">
                                    <v-row
                                      v-for="costItem in promotionsList"
                                      :key="costItem.promotionId"
                                    >
                                      <v-col
                                        cols="6"
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType ==
                                            'Onsite-Sign Board'
                                        "
                                        >{{ costItem.promotionId }}</v-col
                                      >
                                      <v-col
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType ==
                                            'Onsite-Sign Board'
                                        "
                                        cols="6"
                                        style="
                                          display: flex;
                                          justify-content: right;
                                          align-items: center;
                                        "
                                      >
                                        {{
                                          getWithCommas(
                                            costItem.designCost +
                                              costItem.publisingCost +
                                              costItem.republishCost
                                          )
                                        }}
                                      </v-col>
                                    </v-row>
                                  </div>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal('Onsite-Banner')
                                        ?.list?.length > 0
                                    "
                                  >
                                    <v-col cols="6" style="font-weight: bold"
                                      >Onsite-Banner</v-col
                                    >
                                    <v-col
                                      cols="6"
                                      style="
                                        display: flex;
                                        justify-content: right;
                                        align-items: center;
                                        font-weight: bold;
                                      "
                                      >{{
                                        getWithCommas(
                                          getSelectedTypeTotal("Onsite-Banner")
                                            .fullTotal
                                        )
                                      }}</v-col
                                    >
                                  </v-row>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal('Onsite-Banner')
                                        ?.list?.length > 0
                                    "
                                    style="justify-content: center"
                                  >
                                    <v-icon
                                      v-if="showBannerCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      @click="toggleDetails('Onsite- Banner')"
                                      class="pr-3"
                                      >mdi-chevron-up</v-icon
                                    >
                                    <v-icon
                                      v-if="!showBannerCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      class="pr-3"
                                      @click="toggleDetails('Onsite- Banner')"
                                      >mdi-chevron-down</v-icon
                                    ></v-row
                                  >
                                  <div v-if="showBannerCostDetails">
                                    <v-row
                                      v-for="costItem in promotionsList"
                                      :key="costItem.promotionId"
                                    >
                                      <v-col
                                        cols="6"
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType ==
                                            'Onsite-Banner'
                                        "
                                        >{{ costItem.promotionId }}</v-col
                                      >
                                      <v-col
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType ==
                                            'Onsite-Banner'
                                        "
                                        cols="6"
                                        style="
                                          display: flex;
                                          justify-content: right;
                                          align-items: center;
                                        "
                                      >
                                        {{
                                          getWithCommas(
                                            costItem.designCost +
                                              costItem.publisingCost +
                                              costItem.republishCost
                                          )
                                        }}
                                      </v-col>
                                    </v-row>
                                  </div>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal('Onsite-Hoarding')
                                        ?.list?.length > 0
                                    "
                                  >
                                    <v-col cols="6" style="font-weight: bold"
                                      >Onsite-Hoarding</v-col
                                    >
                                    <v-col
                                      cols="6"
                                      style="
                                        display: flex;
                                        justify-content: right;
                                        align-items: center;
                                        font-weight: bold;
                                      "
                                      >{{
                                        getWithCommas(
                                          getSelectedTypeTotal(
                                            "Onsite-Hoarding"
                                          ).fullTotal
                                        )
                                      }}</v-col
                                    >
                                  </v-row>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal('Onsite-Hoarding')
                                        ?.list?.length > 0
                                    "
                                    style="justify-content: center"
                                  >
                                    <v-icon
                                      v-if="showHoardingCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      @click="toggleDetails('Onsite- Hoarding')"
                                      class="pr-3"
                                      >mdi-chevron-up</v-icon
                                    >
                                    <v-icon
                                      v-if="!showHoardingCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      class="pr-3"
                                      @click="toggleDetails('Onsite- Hoarding')"
                                      >mdi-chevron-down</v-icon
                                    ></v-row
                                  >
                                  <div v-if="showHoardingCostDetails">
                                    <v-row
                                      v-for="costItem in promotionsList"
                                      :key="costItem.promotionId"
                                    >
                                      <v-col
                                        cols="6"
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType ==
                                            'Onsite-Hoarding'
                                        "
                                        >{{ costItem.promotionId }}</v-col
                                      >
                                      <v-col
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType ==
                                            'Onsite-Hoarding'
                                        "
                                        cols="6"
                                        style="
                                          display: flex;
                                          justify-content: right;
                                          align-items: center;
                                        "
                                      >
                                        {{
                                          getWithCommas(
                                            costItem.designCost +
                                              costItem.publisingCost +
                                              costItem.republishCost
                                          )
                                        }}
                                      </v-col>
                                    </v-row>
                                  </div>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal('Brochure')?.list
                                        ?.length > 0
                                    "
                                  >
                                    <v-col cols="6" style="font-weight: bold"
                                      >Brochure</v-col
                                    >
                                    <v-col
                                      cols="6"
                                      style="
                                        display: flex;
                                        justify-content: right;
                                        align-items: center;
                                        font-weight: bold;
                                      "
                                      >{{
                                        getWithCommas(
                                          getSelectedTypeTotal("Brochure")
                                            .fullTotal
                                        )
                                      }}</v-col
                                    >
                                  </v-row>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal('Brochure')?.list
                                        ?.length > 0
                                    "
                                    style="justify-content: center"
                                  >
                                    <v-icon
                                      v-if="showBrochureCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      @click="toggleDetails('Brochure')"
                                      class="pr-3"
                                      >mdi-chevron-up</v-icon
                                    >
                                    <v-icon
                                      v-if="!showBrochureCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      class="pr-3"
                                      @click="toggleDetails('Brochure')"
                                      >mdi-chevron-down</v-icon
                                    ></v-row
                                  >
                                  <div v-if="showBrochureCostDetails">
                                    <v-row
                                      v-for="costItem in promotionsList"
                                      :key="costItem.promotionId"
                                    >
                                      <v-col
                                        cols="6"
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType == 'Brochure'
                                        "
                                        >{{ costItem.promotionId }}</v-col
                                      >
                                      <v-col
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType == 'Brochure'
                                        "
                                        cols="6"
                                        style="
                                          display: flex;
                                          justify-content: right;
                                          align-items: center;
                                        "
                                      >
                                        {{
                                          getWithCommas(
                                            costItem.designCost +
                                              costItem.publisingCost +
                                              costItem.republishCost
                                          )
                                        }}
                                      </v-col>
                                    </v-row>
                                  </div>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal('E-flyer')?.list
                                        ?.length > 0
                                    "
                                  >
                                    <v-col cols="6" style="font-weight: bold"
                                      >E-flyer</v-col
                                    >
                                    <v-col
                                      cols="6"
                                      style="
                                        display: flex;
                                        justify-content: right;
                                        align-items: center;
                                        font-weight: bold;
                                      "
                                      >{{
                                        getWithCommas(
                                          getSelectedTypeTotal("E-flyer")
                                            .fullTotal
                                        )
                                      }}</v-col
                                    >
                                  </v-row>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal('E-flyer')?.list
                                        ?.length > 0
                                    "
                                    style="justify-content: center"
                                  >
                                    <v-icon
                                      v-if="showEflyerCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      @click="toggleDetails('E-Flyer')"
                                      class="pr-3"
                                      >mdi-chevron-up</v-icon
                                    >
                                    <v-icon
                                      v-if="!showEflyerCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      class="pr-3"
                                      @click="toggleDetails('E-Flyer')"
                                      >mdi-chevron-down</v-icon
                                    ></v-row
                                  >
                                  <div v-if="showEflyerCostDetails">
                                    <v-row
                                      v-for="costItem in promotionsList"
                                      :key="costItem.promotionId"
                                    >
                                      <v-col
                                        cols="6"
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType == 'E-flyer'
                                        "
                                        >{{ costItem.promotionId }}</v-col
                                      >
                                      <v-col
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType == 'E-flyer'
                                        "
                                        cols="6"
                                        style="
                                          display: flex;
                                          justify-content: right;
                                          align-items: center;
                                        "
                                      >
                                        {{
                                          getWithCommas(
                                            costItem.designCost +
                                              costItem.publisingCost +
                                              costItem.republishCost
                                          )
                                        }}
                                      </v-col>
                                    </v-row>
                                  </div>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal('Google Ads')?.list
                                        ?.length > 0
                                    "
                                  >
                                    <v-col cols="6" style="font-weight: bold"
                                      >Google Ads</v-col
                                    >
                                    <v-col
                                      cols="6"
                                      style="
                                        display: flex;
                                        justify-content: right;
                                        align-items: center;
                                        font-weight: bold;
                                      "
                                      >{{
                                        getWithCommas(
                                          getSelectedTypeTotal("Google Ads")
                                            .fullTotal
                                        )
                                      }}</v-col
                                    >
                                  </v-row>
                                  <v-row
                                    v-if="
                                      getSelectedTypeTotal('Google Ads')?.list
                                        ?.length > 0
                                    "
                                    style="justify-content: center"
                                  >
                                    <v-icon
                                      v-if="showGoogleAdsCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      @click="toggleDetails('Google Ads')"
                                      class="pr-3"
                                      >mdi-chevron-up</v-icon
                                    >
                                    <v-icon
                                      v-if="!showGoogleAdsCostDetails"
                                      color="#B12721"
                                      style="
                                        border-radius: 5px;
                                        cursor: pointer;
                                      "
                                      size="30"
                                      class="pr-3"
                                      @click="toggleDetails('Google Ads')"
                                      >mdi-chevron-down</v-icon
                                    ></v-row
                                  >
                                  <div v-if="showGoogleAdsCostDetails">
                                    <v-row
                                      v-for="costItem in promotionsList"
                                      :key="costItem.promotionId"
                                    >
                                      <v-col
                                        cols="6"
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType == 'Google Ads'
                                        "
                                        >{{ costItem.promotionId }}</v-col
                                      >
                                      <v-col
                                        v-if="
                                          !(costItem.promotionId == 1) &&
                                          costItem.promotionType == 'Google Ads'
                                        "
                                        cols="6"
                                        style="
                                          display: flex;
                                          justify-content: right;
                                          align-items: center;
                                        "
                                      >
                                        {{
                                          getWithCommas(
                                            costItem.designCost +
                                              costItem.publisingCost +
                                              costItem.republishCost
                                          )
                                        }}
                                      </v-col>
                                    </v-row>
                                  </div>
                                </v-card-text>
                              </v-card>
                            </v-overlay>
                          </div> -->
                          </v-row>
                      
                    </v-col>
                  </v-row>

                  <v-row class="ma-0 pa-0">
                    <v-col>
                      <v-row
                        style="
                          align-items: center;
                          justify-content: space-between;
                        "
                      >
                        <v-col
                          v-for="(value, key) in promotionTypesList"
                          :key="value.type"
                          cols="auto"
                          class="ma-0 pa-0"
                          style="font-size: 12px"
                        >
                          <v-checkbox
                            v-model="item.promotionTypes[key]"
                            :label="value.tabName"
                            :key="key"
                            :readonly="!(n == promotionPlansList.length - 1)"
                            hide-details
                            required
                            :error="!isOneSelected"
                            density="compact"
                            class="ma-0 pa-0 pr-1 checkbox-label-small"
                            @change="checkIsSubmitted(item)"
                          ></v-checkbox>
                        </v-col>
                        <v-spacer></v-spacer>
                        <div style="display: flex; flex-direction: row; flex: 1 0 auto;  align-items: center;">
                        <div class="mx-1">Promotion User</div>
                        <v-combobox
                          v-model="selectedPromotionUser"
                          :items="staffList"
                          density="compact"
                          variant="outlined"
                          dense
                          item-value="staffId"
                          item-title="displayText"
                          hide-details
                          class="my-1"
                        ></v-combobox></div>
                        <v-spacer></v-spacer>
                        <!-- <v-btn
                      v-if="
                        item.promotionPlanId != 1 &&
                        promotionsList &&
                        promotionsList.length != 0
                      "
                      @click="updateStatus(item, n)"
                      :disabled="
                        !(n == promotionPlansList.length - 1) ||
                        isCompletedButtonDisabled
                      "
                      :color="primaryColor"
                      variant="outlined"
                      style="font-weight: bold"
                      class="mt-0 pa-0"
                      >{{
                        item.status == "DONE" ? "Plan Completed" : "Complete Plan"
                      }}</v-btn
                    > -->
                    
                      </v-row>
                    </v-col>
                    <v-btn
                      @click="actionButtonClicked(item, n)"
                      :disabled="!(n == promotionPlansList.length - 1)"
                      :color="primaryColor"
                      variant="outlined"
                      style="font-weight: bold"
                      class="mt-0 pa-0 ml-1"
                      >Save Plan</v-btn
                    >
                    
                  </v-row>
                </v-card-text>
              </v-card>
            </v-tabs-window-item>
            <div
              v-if="promotionPlansList.length == 0"
              style="
                height: 100%;
                display: flex;
                justify-content: center;
                flex-direction: column;
                align-items: center;
                border-radius: 5px;
              "
              class="main-v-card-border-color-class"
            >
              <div style="font-size: 22px; font-weight: bold">
                No promotion plans are available
              </div>
              <div style="font-size: 18px">Click '+' to add new promotion</div>
            </div>
          </v-tabs-window>
        </v-form>
      </v-container>
    </v-row>
    <PromotionDetailComponent
      v-if="
        promotionPlansList.length != 0 &&
        promotionPlanObj.promotionPlanId != '1'
      "
      :propertyDetailObj="propertyDetailObj"
      :pid="propertyDetailObj.pid"
      :promotionPlanObj="promotionPlanObj"
      :isPublic="isPublic"
      :isLatest="
        promotionPlanObj.promotionPlanId ==
        promotionPlansList[promotionPlansList.length - 1].promotionPlanId
      "
      :isCompletedPlan="
        promotionPlansList[promotionPlansList.length - 1].status == 'DONE'
      "
      :isBuyerRequirementMode="isBuyerRequirementMode"
      :promotionPlanIndex="promotionPlanIndex"
      @updatePromotionsList="getPromotionPlan(promotionPlanObj.promotionPlanId)"
      @Unsaved-changes="unsavedPromotion"
      @logged-in="handleGoogleLogin"
    />
  </div>

  <v-dialog
    v-model="overlay"
    persistent
    :overlay="false"
    max-width="90vw"
    width="50vw"
    max-height="90vh"
    scrollable
    transition="dialog-transition"
  >
    <v-card
      style="border-radius: 18px; overflow: hidden"
      :style="{
        'overflow-y': scrollNotNeeded ? 'none' : 'auto',
      }"
    >
      <v-card-title class="headline ma-3 d-flex">
        <span class="flex-grow-1">Promotion Cost Summary</span>
        <v-spacer></v-spacer>
        <v-icon @click="closeViewSummary" size="small">mdi-close</v-icon>
      </v-card-title>

      <v-card-text
        style="
          font-size: 15px;
          overflow-y: auto;
          min-height: 200px;
          padding-right: 10px;
        "
      >
        <v-row>
          <v-col cols="6" style="font-weight: bold; font-size: 18px"
            >Cost Breakdown</v-col
          >
          <v-col
            cols="6"
            style="
              display: flex;
              justify-content: right;
              align-items: center;
              font-weight: bold;
              font-size: 18px;
            "
            >{{ getWithCommas(getFullTotal()) }}</v-col
          >
        </v-row>
        <v-row
          v-if="getSelectedTypeTotal('Paper Advertisement')?.list?.length > 0"
        >
          <v-col cols="6" style="font-weight: bold">
            <v-row>
              <div
                v-if="
                  getSelectedTypeTotal('Paper Advertisement')?.list?.length > 0
                "
                class="d-flex align-center pr-1 pl-1"
              >
                <v-icon
                  v-if="showPaperCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('News Paper')"
                  >mdi-chevron-up</v-icon
                >
                <v-icon
                  v-if="!showPaperCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('News Paper')"
                  >mdi-chevron-down</v-icon
                >
              </div>
              <div>Newspaper</div>
            </v-row>
          </v-col>
          <v-col
            cols="6"
            style="
              display: flex;
              justify-content: right;
              align-items: center;
              font-weight: bold;
            "
            >{{
              getWithCommas(
                getSelectedTypeTotal("Paper Advertisement").fullTotal
              )
            }}</v-col
          >
        </v-row>
        <div v-if="showPaperCostDetails" class="ml-5 mb-3">
          <v-row v-for="costItem in promotionsList" :key="costItem.promotionId">
            <v-col
              cols="6"
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Paper Advertisement'
              "
              >{{
                costItem.paperName == ""
                  ? costItem.promotionId
                  : costItem.paperName
              }}</v-col
            >
            <v-col
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Paper Advertisement'
              "
              cols="6"
              style="display: flex; justify-content: right; align-items: center"
            >
              {{
                getWithCommas(
                  costItem.designCost +
                    costItem.publisingCost +
                    costItem.republishCost
                )
              }}
              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
            </v-col>
          </v-row>
        </div>

        <v-row
          v-if="getSelectedTypeTotal('Website Advertisement')?.list?.length > 0"
        >
          <v-col cols="6" style="font-weight: bold">
            <v-row>
              <div
                v-if="
                  getSelectedTypeTotal('Website Advertisement')?.list?.length >
                  0
                "
                class="d-flex align-center pr-1 pl-1"
              >
                <v-icon
                  v-if="showWebCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('Website Advertisement')"
                  >mdi-chevron-up</v-icon
                >
                <v-icon
                  v-if="!showWebCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('Website Advertisement')"
                  >mdi-chevron-down</v-icon
                >
              </div>
              <div>Website Advertisement</div>
            </v-row>
          </v-col>
          <v-col
            cols="6"
            style="
              display: flex;
              justify-content: right;
              align-items: center;
              font-weight: bold;
            "
            >{{
              getWithCommas(
                getSelectedTypeTotal("Website Advertisement").fullTotal
              )
            }}</v-col
          >
        </v-row>
        <div v-if="showWebCostDetails" class="ml-5 mb-3">
          <v-row v-for="costItem in promotionsList" :key="costItem.promotionId">
            <v-col
              cols="6"
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Website Advertisement'
              "
              >{{
                costItem.siteName == ""
                  ? costItem.promotionId
                  : costItem.siteName
              }}</v-col
            >
            <v-col
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Website Advertisement'
              "
              cols="6"
              style="display: flex; justify-content: right; align-items: center"
            >
              {{
                getWithCommas(
                  costItem.designCost +
                    costItem.publisingCost +
                    costItem.republishCost
                )
              }}
              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
            </v-col>
          </v-row>
        </div>

        <v-row
          v-if="
            getSelectedTypeTotal('Website Advertisement Promotions')?.list
              ?.length > 0
          "
        >
          <v-col cols="6" style="font-weight: bold">
            <v-row>
              <div
                v-if="
                  getSelectedTypeTotal('Website Advertisement Promotions')?.list
                    ?.length > 0
                "
                class="d-flex align-center pr-1 pl-1"
              >
                <v-icon
                  v-if="showWebPromotionsCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('Website Advertisement Promotions')"
                  >mdi-chevron-up</v-icon
                >
                <v-icon
                  v-if="!showWebPromotionsCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('Website Advertisement Promotions')"
                  >mdi-chevron-down</v-icon
                >
              </div>
              <div>Website Advertisement Promotions</div>
            </v-row>
          </v-col>
          <v-col
            cols="6"
            style="
              display: flex;
              justify-content: right;
              align-items: center;
              font-weight: bold;
            "
            >{{
              getWithCommas(
                getSelectedTypeTotal("Website Advertisement Promotions")
                  .fullTotal
              )
            }}</v-col
          >
        </v-row>
        <div v-if="showWebPromotionsCostDetails" class="ml-5 mb-3">
          <v-row v-for="costItem in promotionsList" :key="costItem.promotionId">
            <v-col
              cols="6"
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Website Advertisement Promotions'
              "
              >{{
                costItem.siteName == ""
                  ? costItem.promotionId
                  : costItem.siteName
              }}</v-col
            >
            <v-col
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Website Advertisement Promotions'
              "
              cols="6"
              style="display: flex; justify-content: right; align-items: center"
            >
              {{
                getWithCommas(
                  costItem.designCost +
                    costItem.publisingCost +
                    costItem.republishCost
                )
              }}
              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
            </v-col>
          </v-row>
        </div>

        <v-row v-if="getSelectedTypeTotal('Social Media')?.list?.length > 0">
          <v-col cols="6" style="font-weight: bold">
            <v-row>
              <div
                v-if="getSelectedTypeTotal('Social Media')?.list?.length > 0"
                class="d-flex align-center pr-1 pl-1"
              >
                <v-icon
                  v-if="showSocialMediaCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('Social Media')"
                  >mdi-chevron-up</v-icon
                >
                <v-icon
                  v-if="!showSocialMediaCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('Social Media')"
                  >mdi-chevron-down</v-icon
                >
              </div>
              <div>Social Media</div>
            </v-row>
          </v-col>
          <v-col
            cols="6"
            style="
              display: flex;
              justify-content: right;
              align-items: center;
              font-weight: bold;
            "
            >{{
              getWithCommas(getSelectedTypeTotal("Social Media").fullTotal)
            }}</v-col
          >
        </v-row>
        <div v-if="showSocialMediaCostDetails" class="ml-5 mb-3">
          <v-row v-for="costItem in promotionsList" :key="costItem.promotionId">
            <v-col
              cols="6"
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Social Media'
              "
              >{{
                costItem.platformName == ""
                  ? costItem.promotionId
                  : costItem.platformName
              }}</v-col
            >
            <v-col
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Social Media'
              "
              cols="6"
              style="display: flex; justify-content: right; align-items: center"
            >
              {{
                getWithCommas(
                  costItem.designCost +
                    costItem.publisingCost +
                    costItem.republishCost
                )
              }}
              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
            </v-col>
          </v-row>
        </div>

        <v-row
          v-if="getSelectedTypeTotal('Onsite-Sign Board')?.list?.length > 0"
        >
          <v-col cols="6" style="font-weight: bold">
            <v-row>
              <div
                v-if="
                  getSelectedTypeTotal('Onsite-Sign Board')?.list?.length > 0
                "
                class="d-flex align-center pr-1 pl-1"
              >
                <v-icon
                  v-if="showSignBoardCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('Onsite- Sign Board')"
                  >mdi-chevron-up</v-icon
                >
                <v-icon
                  v-if="!showSignBoardCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('Onsite- Sign Board')"
                  >mdi-chevron-down</v-icon
                >
              </div>
              <div>Onsite-Sign Board</div>
            </v-row>
          </v-col>
          <v-col
            cols="6"
            style="
              display: flex;
              justify-content: right;
              align-items: center;
              font-weight: bold;
            "
            >{{
              getWithCommas(getSelectedTypeTotal("Onsite-Sign Board").fullTotal)
            }}</v-col
          >
        </v-row>
        <div v-if="showSignBoardCostDetails" class="ml-5 mb-3">
          <v-row v-for="costItem in promotionsList" :key="costItem.promotionId">
            <v-col
              cols="6"
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Onsite-Sign Board'
              "
              >{{ costItem.promotionId }}</v-col
            >
            <v-col
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Onsite-Sign Board'
              "
              cols="6"
              style="display: flex; justify-content: right; align-items: center"
            >
              {{
                getWithCommas(
                  costItem.designCost +
                    costItem.publisingCost +
                    costItem.republishCost
                )
              }}
              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
            </v-col>
          </v-row>
        </div>

        <v-row v-if="getSelectedTypeTotal('Onsite-Banner')?.list?.length > 0">
          <v-col cols="6" style="font-weight: bold">
            <v-row>
              <div
                v-if="getSelectedTypeTotal('Onsite-Banner')?.list?.length > 0"
                class="d-flex align-center pr-1 pl-1"
              >
                <v-icon
                  v-if="showBannerCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('Onsite- Banner')"
                  >mdi-chevron-up</v-icon
                >
                <v-icon
                  v-if="!showBannerCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('Onsite- Banner')"
                  >mdi-chevron-down</v-icon
                >
              </div>
              <div>Onsite-Banner</div>
            </v-row>
          </v-col>
          <v-col
            cols="6"
            style="
              display: flex;
              justify-content: right;
              align-items: center;
              font-weight: bold;
            "
            >{{
              getWithCommas(getSelectedTypeTotal("Onsite-Banner").fullTotal)
            }}</v-col
          >
        </v-row>
        <div v-if="showBannerCostDetails" class="ml-5 mb-3">
          <v-row v-for="costItem in promotionsList" :key="costItem.promotionId">
            <v-col
              cols="6"
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Onsite-Banner'
              "
              >{{ costItem.promotionId }}</v-col
            >
            <v-col
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Onsite-Banner'
              "
              cols="6"
              style="display: flex; justify-content: right; align-items: center"
            >
              {{
                getWithCommas(
                  costItem.designCost +
                    costItem.publisingCost +
                    costItem.republishCost
                )
              }}
              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
            </v-col>
          </v-row>
        </div>

        <v-row v-if="getSelectedTypeTotal('Onsite-Hoarding')?.list?.length > 0">
          <v-col cols="6" style="font-weight: bold">
            <v-row>
              <div
                v-if="getSelectedTypeTotal('Onsite-Hoarding')?.list?.length > 0"
                class="d-flex align-center pr-1 pl-1"
              >
                <v-icon
                  v-if="showHoardingCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('Onsite- Hoarding')"
                  >mdi-chevron-up</v-icon
                >
                <v-icon
                  v-if="!showHoardingCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('Onsite- Hoarding')"
                  >mdi-chevron-down</v-icon
                >
              </div>
              <div>Onsite-Hoarding</div>
            </v-row>
          </v-col>
          <v-col
            cols="6"
            style="
              display: flex;
              justify-content: right;
              align-items: center;
              font-weight: bold;
            "
            >{{
              getWithCommas(getSelectedTypeTotal("Onsite-Hoarding").fullTotal)
            }}</v-col
          >
        </v-row>
        <div v-if="showHoardingCostDetails" class="ml-5 mb-3">
          <v-row v-for="costItem in promotionsList" :key="costItem.promotionId">
            <v-col
              cols="6"
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Onsite-Hoarding'
              "
              >{{ costItem.promotionId }}</v-col
            >
            <v-col
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Onsite-Hoarding'
              "
              cols="6"
              style="display: flex; justify-content: right; align-items: center"
            >
              {{
                getWithCommas(
                  costItem.designCost +
                    costItem.publisingCost +
                    costItem.republishCost
                )
              }}
              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
            </v-col>
          </v-row>
        </div>

        <v-row v-if="getSelectedTypeTotal('Brochure')?.list?.length > 0">
          <v-col cols="6" style="font-weight: bold">
            <v-row>
              <div
                v-if="getSelectedTypeTotal('Brochure')?.list?.length > 0"
                class="d-flex align-center pr-1 pl-1"
              >
                <v-icon
                  v-if="showBrochureCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('Brochure')"
                  >mdi-chevron-up</v-icon
                >
                <v-icon
                  v-if="!showBrochureCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('Brochure')"
                  >mdi-chevron-down</v-icon
                >
              </div>
              <div>Brochure</div>
            </v-row>
          </v-col>
          <v-col
            cols="6"
            style="
              display: flex;
              justify-content: right;
              align-items: center;
              font-weight: bold;
            "
            >{{
              getWithCommas(getSelectedTypeTotal("Brochure").fullTotal)
            }}</v-col
          >
        </v-row>
        <div v-if="showBrochureCostDetails" class="ml-5 mb-3">
          <v-row v-for="costItem in promotionsList" :key="costItem.promotionId">
            <v-col
              cols="6"
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Brochure'
              "
              >{{ costItem.promotionId }}</v-col
            >
            <v-col
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Brochure'
              "
              cols="6"
              style="display: flex; justify-content: right; align-items: center"
            >
              {{
                getWithCommas(
                  costItem.designCost +
                    costItem.publisingCost +
                    costItem.republishCost
                )
              }}
              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
            </v-col>
          </v-row>
        </div>

        <v-row v-if="getSelectedTypeTotal('E-flyer')?.list?.length > 0">
          <v-col cols="6" style="font-weight: bold">
            <v-row>
              <div
                v-if="getSelectedTypeTotal('E-flyer')?.list?.length > 0"
                class="d-flex align-center pr-1 pl-1"
              >
                <v-icon
                  v-if="showEflyerCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('E-Flyer')"
                  >mdi-chevron-up</v-icon
                >
                <v-icon
                  v-if="!showEflyerCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('E-Flyer')"
                  >mdi-chevron-down</v-icon
                >
              </div>
              <div>E-flyer</div>
            </v-row>
          </v-col>
          <v-col
            cols="6"
            style="
              display: flex;
              justify-content: right;
              align-items: center;
              font-weight: bold;
            "
            >{{
              getWithCommas(getSelectedTypeTotal("E-flyer").fullTotal)
            }}</v-col
          >
        </v-row>
        <div v-if="showEflyerCostDetails" class="ml-5 mb-3">
          <v-row v-for="costItem in promotionsList" :key="costItem.promotionId">
            <v-col
              cols="6"
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'E-flyer'
              "
              >{{ costItem.promotionId }}</v-col
            >
            <v-col
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'E-flyer'
              "
              cols="6"
              style="display: flex; justify-content: right; align-items: center"
            >
              {{
                getWithCommas(
                  costItem.designCost +
                    costItem.publisingCost +
                    costItem.republishCost
                )
              }}
              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
            </v-col>
          </v-row>
        </div>

        <v-row v-if="getSelectedTypeTotal('Google Ads')?.list?.length > 0">
          <v-col cols="6" style="font-weight: bold">
            <v-row>
              <div
                v-if="getSelectedTypeTotal('Google Ads')?.list?.length > 0"
                class="d-flex align-center pr-1 pl-1"
              >
                <v-icon
                  v-if="showGoogleAdsCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('Google Ads')"
                  >mdi-chevron-up</v-icon
                >
                <v-icon
                  v-if="!showGoogleAdsCostDetails"
                  color="#B12721"
                  style="border-radius: 5px; cursor: pointer"
                  size="25"
                  @click="toggleDetails('Google Ads')"
                  >mdi-chevron-down</v-icon
                >
              </div>
              <div>Google Ads</div>
            </v-row>
          </v-col>
          <v-col
            cols="6"
            style="
              display: flex;
              justify-content: right;
              align-items: center;
              font-weight: bold;
            "
            >{{
              getWithCommas(getSelectedTypeTotal("Google Ads").fullTotal)
            }}</v-col
          >
        </v-row>
        <div v-if="showGoogleAdsCostDetails" class="ml-5 mb-3">
          <v-row v-for="costItem in promotionsList" :key="costItem.promotionId">
            <v-col
              cols="6"
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Google Ads'
              "
              >{{ costItem.promotionId }}</v-col
            >
            <v-col
              v-if="
                !(costItem.promotionId == 1) &&
                costItem.promotionType == 'Google Ads'
              "
              cols="6"
              style="display: flex; justify-content: right; align-items: center"
            >
              {{
                getWithCommas(
                  costItem.designCost +
                    costItem.publisingCost +
                    costItem.republishCost
                )
              }}
              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
            </v-col>
          </v-row>
        </div>
      </v-card-text>
    </v-card>
  </v-dialog>
  <v-dialog v-model="showNewPlanDisableDialog" max-width="368px">
    <v-card class="pa-2" style="border-radius: 5px">
      <v-col
        class="colContainerWrapper d-flex align-center justify-center pt-2"
        style="flex: 0"
      >
        <div
          class="mb-5"
          style="font-size: 18px; display: flex; font-weight: bold"
        >
          Cannot create promotions! 
        </div>
        <div
          class="mb-4"
          style="display: flex;text-align: center"
        >
          Please check the signed commission agreement type and inspection status.
        </div>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center"
          style="flex: 0"
        >
          <v-btn
            color="white"
            class="warning-button pl-8 pr-8 mx-2"
            @click="showNewPlanDisableDialog = false"
          >
            OK
          </v-btn>
        </v-row>
      </v-col>
    </v-card>
  </v-dialog>

  <!-- </div> -->
  <!-- <v-dialog max-width="400px" v-model="totalDialogVisible" content-class="bottom-dialog-hey" scrollable persistent hide-overlay full-width transition="dialog-bottom-transition">
    <v-card style="border-radius:18px;">
          <v-card-title class="headline ma-3 d-flex">
            <v-spacer></v-spacer>
            <v-icon @click="isActive.value = false">mdi-close</v-icon>
          </v-card-title>

          <v-card-text>
            <v-row>
              <v-col cols="6" style="font-weight: bold;">Cost Breakdown</v-col>
              <v-col cols="6" style="display: flex; justify-content: right; align-items: center;">10000</v-col>
            </v-row>
          </v-card-text>
    </v-card>
  </v-dialog> -->
</template>

<script>
import Service from "@/services/api.service";
import { PropertyTypeEnums } from "@/commons/enums";
import { mapActions } from "vuex";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
//import PromotionTab from "@/components/properties/Promotion/PromotionTab.vue";
import PromotionDetailComponent from "@/components/properties/PromotionDetailComponent.vue";
//import PromotionDetailsComponent from "@/components/properties/Promotion/PromotionDetailsComponent.vue";
//import PromotionsSideBar from "@/components/properties/Promotion/PromotionsSideBar.vue";
import CommonFunctions from "@/commons/CommonFunctions";
import EventBus from "@/commons/EventBus";
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      btnColor: ColorVariables.mainBtnColor,
      primaryColor: ColorVariables.mainTxtColor,
      selectedPlanTab: "",
      tabsKey: 0,
      promotionsList: [],
      isAddButtonDisabled: false,
      dataObj: {},
      id: "",
      promotionPlanObj: {},
      promotionObj: {
        promotionId: null,
        promotionType: "Paper Advertisement",
        paperName: "",
        siteName: "",
        platformName: "",
        quantity: 0,
        publishDate: 0,
        publishTime: 0,
        adSize: "",
        designCost: 0.0,
        publisingCost: 0.0,
        adContent: {
          text: "",
          attachments: [
            {
              documentId: "",
            },
          ],
        },
        finalAdImage: {
          documentId: "",
        },
        adLink: "",
      },
      totalDialogVisible: false,
      overlay: false,
      x: "",
      showPaperCostDetails: false,
      showWebCostDetails: false,
      showWebPromotionsCostDetails: false,
      showSocialMediaCostDetails: false,
      showSignBoardCostDetails: false,
      showBannerCostDetails: false,
      showHoardingCostDetails: false,
      showBrochureCostDetails: false,
      showEflyerCostDetails: false,
      showGoogleAdsCostDetails: false,
      promotionTypesList: [
        // "Paper Advertisement","Web Ads","Web Ad Promotions","Social Media","Onsite-Sign Board","Brochure/HandBill","E-flyer","Google Ads"
        {
          tabName: "Paper Ads",
          type: "Paper Advertisement",
        },
        {
          tabName: "Web Ads",
          type: "Website Advertisement",
        },
        {
          tabName: "Web Ad Promotions",
          type: "Website Advertisement Promotions",
        },
        {
          tabName: "Social Media",
          type: "Social Media",
        },
        {
          tabName: "Onsite-Sign Board",
          type: "Onsite-Sign Board",
        },
        {
          tabName: "Brochure/HandBill",
          type: "Brochure",
        },
        {
          tabName: "E-flyer",
          type: "E-flyer",
        },

        {
          tabName: "Google Ads",
          type: "Google Ads",
        },
      ],
      paperAdList: [],
      webAdList: [],
      webAdPromotionsList: [],
      socialMediaPromotionList: [],
      signBoardPromotionList: [],
      brochurePromotionList: [],
      eflyerPromotionList: [],
      googleAdList: [],
      selectedTypeTab: "",
      tempPromotionPlanId: "3e236e41-e9bc-4365-aaf1-e51169518da5",
      promotionPlansList: [],
      isSubmitted: false,
      tempBudget: 0.0,
      tempTotalCost: 0.0,
      isLastPromotionDeadlinePassed: true,
      isLastPromotionCompleted: true,
      isOneSelected: true,
      currentPromotionPlanObj: {},
      activatorRef: null,
      isUnsavedPromotion: false,
      isCompletedButtonDisabled: false,
      promotionPlanIndex: 1,
      staffList: [],
      selectedPromotionUser: {},
      newPropertyDetailObj: {},
      showNewPlanDisableDialog: false,
    };
  },
  components: {
    //PromotionTab,
    PromotionDetailComponent,
  },
  props: {
    activeTab: String,
    tabType: Object,
    propertyDetailObj: Object,
    buyerId: String,
    pid: String,
    isPublic: Boolean,
    isBuyerRequirementMode: Boolean,
    propertyProjectDetailObj: Object,
    scrollNotNeeded: Boolean,
  },
  emits: ["update-total", "logged-in"],
  watch: {
    propertyDetailObj: function (val) {
      if (Object.keys(val).length > 0 && !this.isPublic) {
        this.getPromotionPlansList();
        this.getProperty();
        this.tempBudget = this.promotionPlanObj.promotionBudget;
        this.tempTotalCost = this.promotionPlanObj.totalCost;
        // this.promotionObj.publishDate =
        //   this.item.publishDate != 0 ? new Date(this.item.publishDate) : null;
      }
    },
    selectedPlanTab(newVal) {
      // const selectedPlan = this.promotionPlansList[newVal];
      // if (selectedPlan) {
      if (newVal != "1") {
        if (newVal != "") {
          this.getPromotionPlan(newVal);
        }

        //  }
        console.log("Changed plan", this.promotionPlanObj);
      }
    },
    promotionPlanObj(newVal) {
      // const selectedPlan = this.promotionPlansList[newVal];
      // if (selectedPlan) {
      this.promotionsList = newVal.promotions;

      console.log("Changed plan Obj", this.promotionPlanObj);
    },
    activeTab(val) {
      if (val !== this.tabType.PROMOTIONS) {
        return;
      }

      // console.log("SALES_AGREEMENT");

      // this.initializeGapi();
    },
    //   selectedPlanTab: {
    //     handler(val) {
    //     this.getPromotionPlan(val);
    //   },
    //   deep: true,
    //   immediate: true
    // },
  },
  created() {
    this.getFullTotal();
    this.tempBudget = this.promotionPlanObj.promotionBudget;
    this.tempTotalCost = this.promotionPlanObj.totalCost;
    this.getStaffList();
    this.getProperty();

    //this.getPromotionPlansList();
  },
  computed: {
    ...mapGetters(["getUser"]),
    formattedTempBudget: {
      get() {
        // Format the numeric value with commas

        return this.tempBudget.toLocaleString("en-US");
      },
      set(value) {
        // Remove commas and parse the string back into a number
        const numericValue = parseFloat(value.replace(/,/g, ""));

        this.tempBudget = isNaN(numericValue) ? 0 : numericValue;
      },
    },
    formattedTempTotalCost: {
      get() {
        // Format the numeric value with commas

        return this.tempTotalCost.toLocaleString("en-US");
      },
      set(value) {
        // Remove commas and parse the string back into a number
        const numericValue = parseFloat(value.replace(/,/g, ""));

        this.tempTotalCost = isNaN(numericValue) ? 0 : numericValue;
      },
    },
    numbersAndCommasRule() {
      return (v) => /^[0-9,]*$/.test(v) || "Only numbers and commas allowed";
    },
    promotionPlansListWithIndex() {
      return this.promotionPlansList.map((promotion, index) => ({
        ...promotion,
        index,
      }));
    },
  },
  mounted() {
    this.getFullTotal();

    setInterval(() => {
      this.getFullTotal();
    }, 1000);
    this.activatorRef = this.$refs.activatorRef;
    EventBus.on("Unsaved-changes-promo", this.unsavedPromotionAlert);
    EventBus.on(
      "promotion-unsaved-changes-to-complete-button",
      this.changeCompleteButtonVisibility
    );
  },
  beforeUnmount() {
    EventBus.off("Unsaved-changes-promo", this.unsavedPromotionAlert);
    EventBus.off(
      "promotion-unsaved-changes-to-complete-button",
      this.changeCompleteButtonVisibility
    );
  },
  methods: {
    ...mapActions(["setProcessing"]),
    // tabTypeChanged(item) {
    //   this.x = item.promotionId;
    //   this.selectedTypeTab = item;
    //    this.refreshKey = Math.random();
    // },
    handleGoogleLogin(loggedIn) {
      this.$emit("logged-in", loggedIn);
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
    tabChanged(item) {
      //this.x = item.promotionId;
      this.selectedPlanTab = item.promotionPlanId;
      this.promotionPlanObj = item;
      if (item.promotionPlanId != "1") {
        this.getPromotionPlan(item.promotionPlanId);
      }
      this.tempBudget = this.promotionPlanObj.promotionBudget;
      this.tempTotalCost = this.promotionPlanObj.totalCost;
      this.checkIsSubmitted(item);
      this.promotionPlanIndex = item.index + 1;
      // this.refreshKey = Math.random();
    },
    // checkboxValueChanged(key, value, index) {
    //   this.promotionPlansList[index].promotionTypes[key] = value;
    // },
    getPromotionPlan(promotionPlanId) {
      this.promotionsList = [];
      console.log("Promotion Plan ID", promotionPlanId);
      // const today = new Date().toISOString().split("T")[0];
      // const timeEpoch = new Date(
      //   `${today}T${this.promotionObj.publishTime}`
      // ).getTime();
      // this.promotionObj.publishTime = timeEpoch;
      // this.selectedDemographics = [];
      // this.selectedCarrier = [];
      const options = {
        data: {},
        promotionPlanId: promotionPlanId,
      };

      Service.getPromotionPlan(
        options,
        (res) => {
          console.log(res.data);

          this.promotionPlanObj = res.data;
          this.promotionsList = res.data.promotions;
          this.tempBudget = res.data.promotionBudget
            .toString()
            .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
          this.tempTotalCost = res.data.totalCost
            .toString()
            .replace(/\B(?=(\d{3})+(?!\d))/g, ",");

          // this.promotionObj.publishDate =
          //   this.promotionObj.publishDate != 0
          //     ? new Date(this.promotionObj.publishDate * 1000)
          //     : null;

          // this.selectedDemographics = this.promotionObj.demographics;
          // this.selectedCarrier = this.promotionObj.carrier;
          // if (this.promotionObj.adSchedule.length == 0) {
          //   this.dates = [];
          // } else {
          //   this.dates = this.promotionObj.adSchedule.map(date => (date != 0
          //      ? new Date(date * 1000)
          //     : null));

          // }

          // this.promotionObj.publishTime =
          //   this.promotionObj.publishTime != 0
          //     ? this.getReadablePublishTime(
          //         this.promotionObj.publishTime * 1000
          //       )
          //     : 0;
          //this.promotionObj.designCost = CommonFunctions.getArrayAsCommaSeperatedString(this.promotionObj.designCost);
          // if (this.promotionObj.adContent) {
          //   this.attachments = this.promotionObj.adContent.attachments;
          // }
          // if(!this.promotionObj.adContent.text) {
          //   this.promotionObj.adContent.text = "";
          // }

          // this.tempDesignCost = this.promotionObj.designCost
          //   .toString()
          //   .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
          // this.tempPublishingCost = this.promotionObj.publisingCost
          //   .toString()
          //   .replace(/\B(?=(\d{3})+(?!\d))/g, ",");

          // if (!this.promotionObj.finalAdImage) {
          //   this.finalImage = [];
          // } else {
          //   this.isUpdatedFinalAdImage = true;
          //   if (this.promotionObj.finalAdImage == {}) {
          //     this.finalImage = [];
          //   } else {
          //     this.finalImage = [];
          //     // this.getImage(this.promotionObj.finalAdImage.documentId);

          //     this.finalImage.push(this.promotionObj.finalAdImage);
          //   }
          // }

          // If the plans is currnet plan, emit current plan values to property info page
          var findObj = false;
          if (
            this.promotionPlansList.length != 0 &&
            promotionPlanId ==
              this.promotionPlansList[this.promotionPlansList.length - 1]
                .promotionPlanId
          ) {
            findObj = true;
          }
          console.log("Check if current", findObj);
          if (findObj) {
            this.$emit("update-total", res.data);
          }

          console.log("PromotionPlan get", this.promotionPlanObj);
          //this.finalImage = this.promotionObj.finalAdImage;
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
    getPromotionCurrentPlan(promotionPlanId) {
      this.promotionsList = [];
      console.log("Promotion Plan ID", promotionPlanId);
      // const today = new Date().toISOString().split("T")[0];
      // const timeEpoch = new Date(
      //   `${today}T${this.promotionObj.publishTime}`
      // ).getTime();
      // this.promotionObj.publishTime = timeEpoch;
      // this.selectedDemographics = [];
      // this.selectedCarrier = [];
      const options = {
        data: {},
        promotionPlanId: promotionPlanId,
      };

      Service.getPromotionPlan(
        options,
        (res) => {
          console.log(res.data);

          this.currentPromotionPlanObj = res.data;
          //this.promotionsList = res.data.promotions;
          // this.tempBudget = res.data.promotionBudget
          //   .toString()
          //   .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
          // this.tempTotalCost = res.data.totalCost
          //   .toString()
          //   .replace(/\B(?=(\d{3})+(?!\d))/g, ",");

          // this.promotionObj.publishDate =
          //   this.promotionObj.publishDate != 0
          //     ? new Date(this.promotionObj.publishDate * 1000)
          //     : null;

          // this.selectedDemographics = this.promotionObj.demographics;
          // this.selectedCarrier = this.promotionObj.carrier;
          // if (this.promotionObj.adSchedule.length == 0) {
          //   this.dates = [];
          // } else {
          //   this.dates = this.promotionObj.adSchedule.map(date => (date != 0
          //      ? new Date(date * 1000)
          //     : null));

          // }

          // this.promotionObj.publishTime =
          //   this.promotionObj.publishTime != 0
          //     ? this.getReadablePublishTime(
          //         this.promotionObj.publishTime * 1000
          //       )
          //     : 0;
          //this.promotionObj.designCost = CommonFunctions.getArrayAsCommaSeperatedString(this.promotionObj.designCost);
          // if (this.promotionObj.adContent) {
          //   this.attachments = this.promotionObj.adContent.attachments;
          // }
          // if(!this.promotionObj.adContent.text) {
          //   this.promotionObj.adContent.text = "";
          // }

          // this.tempDesignCost = this.promotionObj.designCost
          //   .toString()
          //   .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
          // this.tempPublishingCost = this.promotionObj.publisingCost
          //   .toString()
          //   .replace(/\B(?=(\d{3})+(?!\d))/g, ",");

          // if (!this.promotionObj.finalAdImage) {
          //   this.finalImage = [];
          // } else {
          //   this.isUpdatedFinalAdImage = true;
          //   if (this.promotionObj.finalAdImage == {}) {
          //     this.finalImage = [];
          //   } else {
          //     this.finalImage = [];
          //     // this.getImage(this.promotionObj.finalAdImage.documentId);

          //     this.finalImage.push(this.promotionObj.finalAdImage);
          //   }
          // }

          //console.log("Current PromotionPlan get",this.currentromotionPlanObj);
          console.log("!!!!!!getPromotionPlan", res.data);
          console.log("!!!!!!promotionPlanObj", this.currentromotionPlanObj);
          this.$emit("update-total", res.data);
          //this.finalImage = this.promotionObj.finalAdImage;
        },
        (error) => {
          console.log(error);
          this.Alert.error(
            error.res
              ? error.res.data.fault.description
              : "Something went wrong !",
            true
          );
          this.setProcessing(false);
        }
      );
    },
    getPromotionPlansList(emittedSelectedTab) {
      this.promotionPlansList = [];

      console.log("selected tab before getlist tab", this.selectedTab);

      console.log("selected tab after getlist tab", this.selectedTab);
      this.setProcessing(true);
      const options = {
        id: this.pid,
        data: {},
      };
      console.log("Before response", this.selectedTab);
      Service.getPromotionPlansList(
        options,
        async (response) => {
          if (response) {
            this.selectedPlanTab = emittedSelectedTab;
            console.log("After response", this.selectedTab);
            this.promotionPlansList = response.data;
            this.promotionPlanIndex = this.promotionPlansList.length;
            // this.promotionsList.forEach((element) => {
            //   switch (element.promotionType) {
            //     case "Paper Advertisement":
            //       this.paperAdList.push(element);
            //       console.log("Paper Ad list", this.paperAdList[0].promotionId);
            //       break;
            //     case "Website Advertisement":
            //       this.webAdList.push(element);
            //       break;
            //     case "Website Advertisement Promotions":
            //       this.webAdPromotionsList.push(element);
            //       break;
            //     case "Social Media":
            //       this.socialMediaPromotionList.push(element);
            //       break;
            //     case "Onsite-Sign Board":
            //       this.signBoardPromotionList.push(element);
            //       break;
            //     case "Brochure":
            //       this.brochurePromotionList.push(element);
            //       break;
            //     case "E-flyer":
            //       this.eflyerPromotionList.push(element);
            //       break;
            //     case "Google Ads":
            //       this.googleAdList.push(element);
            //       break;

            //     default:
            //       break;
            //   }
            // });

            for (let i = 0; i < this.promotionPlansList.length; i++) {
              this.promotionPlansList[i].promotionDeadline =
                this.promotionPlansList[i].promotionDeadline != 0
                  ? new Date(
                      this.promotionPlansList[i].promotionDeadline * 1000
                    )
                  : null;
              // const dateEpoch = new Date(this.promotionPlansList[i].promotionDeadline).getTime();
              // this.promotionPlansList[i].promotionDeadline = dateEpoch;
              // console.log("After response deadline", this.promotionPlansList[i].promotionDeadline);

              // const today = new Date().toISOString().split("T")[0];
              // const timeEpoch = new Date(
              //   `${today}T${this.promotionsList[i].publishTime}`
              // ).getTime();
              // this.promotionsList[i].publishTime = timeEpoch;
              // break;
            }
            console.log(
              ":::::::::::::Promotion  Plans list data",
              this.promotionPlansList,
              this.selectedPlanTab
            );
            if (this.promotionPlansList.length > 0) {
              // if (this.selectedTab == "NEW") {    //NEW item
              //   this.selectedTab =
              //     this.promotionsList[
              //       this.promotionsList.length - 1
              //     ].promotionId;
              //     this.getPromotionPlan(
              //     this.promotionsList[
              //       this.promotionsList.length - 1
              //     ].promotionId
              //   );
              // }
              console.log("selected tab", this.selectedPlanTab);
              if (!this.selectedPlanTab) {
                //onload
                this.getPromotionPlan(
                  this.promotionPlansList[this.promotionPlansList.length - 1]
                    .promotionPlanId
                );
                //this.promotionPlanObj = this.promotionPlansList[0];
                this.selectedPlanTab =
                  this.promotionPlansList[
                    this.promotionPlansList.length - 1
                  ].promotionPlanId;
              } else {
                // if (this.selectedTab == "DELETE OCCURED") {
                //   this.promotionObj =
                //     this.promotionsList[this.promotionsList.length - 1];
                //   this.selectedTab =
                //     this.promotionsList[
                //       this.promotionsList.length - 1
                //     ].promotionId;
                // }
                var findObj = this.promotionPlansList.find(
                  (x) => x.promotionPlanId == this.selectedPlanTab
                );
                console.log("selectedPlanTab", this.selectedPlanTab);
                if (findObj) {
                  this.getPromotionPlan(this.promotionPlanObj.promotionPlanId);
                  this.selectedPlanTab = this.promotionPlanObj.promotionPlanId;
                } else {
                  //if(emittedSelectedTab == "NEW")
                  // this.promotionPlanObj =
                  //   this.promotionPlansList[this.promotionPlansList.length - 1];
                  console.log("selectedPlanTab", this.selectedPlanTab);
                  this.getPromotionPlan(
                    this.promotionPlansList[this.promotionPlansList.length - 1]
                      .promotionPlanId
                  );
                  this.selectedPlanTab =
                    this.promotionPlansList[
                      this.promotionPlansList.length - 1
                    ].promotionPlanId;
                }
              }
            } else {
              this.promotionPlanObj = {};
              this.selectedPlanTab = "";
            }
            console.log("Promotion list data:::::", this.promotionPlansList);
            console.log("selectedPlanTab 2", this.promotionPlansList.length);
            if (this.promotionPlansList.length != 0) {
              console.log("Inside 2");
              this.getPromotionCurrentPlan(
                response.data[this.promotionPlansList.length - 1]
                  .promotionPlanId
              );
            }

            this.setProcessing(false);
            this.refreshTabs();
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
    async actionButtonClicked(item, n) {
      console.log("Action Update", item);
      if (item.promotionPlanId != 1) {
        console.log("Action Update", item);
        this.isSubmitted = true;
        //     this.promotionPlanObj.promotionTypes.forEach((element) => {
        //   if(element == true) {
        //     this.isOneSelected = true;
        //   }
        // });
        this.isOneSelected = Object.values(item.promotionTypes).some(
          (value) => value === true
        );
        item.promotionBudget = this.formattedTempBudget;
        console.log(
          "isOneSelected",
          this.promotionPlanObj,
          this.isOneSelected,
          item.promotionDeadline,
          this.tempBudget
        );
        if (
          item.promotionDeadline ||
          item.promotionBudget > 0 ||
          this.isOneSelected
        ) {
          this.isSubmitted = false;
          //await this.getProperty();
          await this.update(item, n);

          //this.isOneSelected = false;
          // Prevent saving if field is empty
        } else {
          return;
        }
      } else {
        this.isSubmitted = true;
        //     this.promotionPlanObj.promotionTypes.forEach((element) => {
        //   if(element == true) {
        //     this.isOneSelected = true;
        //   }
        // });
        this.isOneSelected = Object.values(
          this.promotionPlanObj.promotionTypes
        ).some((value) => value === true);
        console.log(
          "isOneSelected",
          this.promotionPlanObj,
          this.isOneSelected,
          item.promotionDeadline,
          this.tempBudget
        );
        if (
          item.promotionDeadline &&
          this.tempBudget > 0.0 &&
          this.isOneSelected
        ) {
          //await this.getProperty();
          this.save(item, n);

          this.isSubmitted = false;
          //this.isOneSelected = false;
          // Prevent saving if field is empty
        } else {
          return;
        }
      }
    },
    checkIsSubmitted(item) {
      if (Object.values(item.promotionTypes).some((value) => value === true)) {
        this.isOneSelected = true;
      } else {
        this.isOneSelected = false;
      }
      console.log(
        "checkIsSubmitted",
        Object.values(item.promotionTypes).some((value) => value === true),
        this.isOneSelected,
        item.promotionDeadline,
        this.tempBudget
      );
      if (
        item.promotionDeadline &&
        this.tempBudget > 0.0 &&
        this.isOneSelected
      ) {
        this.isSubmitted = false;
        //this.isOneSelected = false;
      } else {
        this.isSubmitted = true;
      }
    },

    save(item, n) {
      var promotionDeadline = null;
      if (this.$refs.formPromotionPlan.validate()) {
        this.setProcessing(true);
        if (item.promotionDeadline == null || item.promotionDeadline == 0) {
          // item.promotionDeadline = 0;
          promotionDeadline = 0;
        } else {
          const dateEpoch = new Date(item.promotionDeadline).getTime() / 1000;
          // item.promotionDeadline = dateEpoch;
          promotionDeadline = dateEpoch;
        }
        item.promotionBudget = Math.round(this.tempBudget);
        item.totalCost = Math.round(this.tempTotalCost);
        // this.promotionObj.adContent.attachments = this.attachments;
        // this.promotionObj.finalAdImage = this.finalImage[0];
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
        // this.promotionObj.adSchedule = this.dates.map(date => (new Date(date).getTime() / 1000));
        // this.promotionObj.designCost = Math.round(this.tempDesignCost);
        // this.promotionObj.publisingCost = Math.round(this.tempPublishingCost);
        // this.promotionObj.demographics = this.selectedDemographics;
        // this.promotionObj.carrier = this.selectedCarrier;
        // this.promotionObj.promotionPlanId = this.promotionPlanId;

        const data = {
  ...item
};
data.promotionDeadline= promotionDeadline;

        const options = {
          data: data,
          id: this.pid,
        };

        Service.createPromotionPlan(
          options,
          (res) => {
            console.log(res.data);
            this.updateProperty();
            this.Alert.success("Promotion Plan created!", true);
            this.isAddButtonDisabled = false;
            this.getPromotionPlansList("NEW");
            const time = Math.floor(new Date().getTime() / 1000);
            const promotionDeadlineDate = new Date(
              res.data.promotionDeadline * 1000
            );
            const year = promotionDeadlineDate.getFullYear();
            const month = String(promotionDeadlineDate.getMonth() + 1).padStart(
              2,
              "0"
            );
            const day = String(promotionDeadlineDate.getDate()).padStart(
              2,
              "0"
            );

            const formattedDeadline = `${year}.${month}.${day}`;
            this.createCommunicationTrail(
              `Promotion Deadline: ${formattedDeadline}`,
              `Promotion Budget: ${res.data.promotionBudget}`,
              res.data.pid,
              "Promotion plan created",
              n,
              time
            );
            //this.selectedPlanTab = this.promotionPlansList[this.promotionPlansList.length - 1].promotionPlanId;

            // this.deletedAttachments.forEach((element) => {
            //   this.deleteDocument(element);
            // });
            //this.getPromotion();
            this.setProcessing(false);
          },
          (err) => {
            console.log(err);
            this.setProcessing(false);
          }
        );
      }
    },

    async update(item1, n) {
      console.log("Update plan:::::::::");
        var item = {
        ...item1
      }
 
      if (this.$refs.formPromotionPlan.validate()) {
        this.setProcessing(true);
        // if (this.promotionObj.adContent) {
        //   this.promotionObj.adContent.attachments = this.attachments;
        // }

        // this.promotionObj.finalAdImage = this.finalImage[0];
        // this.finalImage = [];
        if (item.promotionDeadline == null || item.promotionDeadline == 0) {
          item.promotionDeadline = 0;
        } else {
          const dateEpoch = new Date(item.promotionDeadline).getTime() / 1000;
          item.promotionDeadline = dateEpoch;
        }
        item.promotionBudget =
          typeof this.tempBudget === "string"
            ? Math.round(parseFloat(this.tempBudget.replace(/,/g, "")))
            : Math.round(parseFloat(this.tempBudget));
        item.totalCost =
          typeof this.tempTotalCost === "string"
            ? Math.round(parseFloat(this.tempTotalCost.replace(/,/g, "")))
            : Math.round(parseFloat(this.tempTotalCost));
        // if (
        //   this.promotionObj.promotionType == "Onsite-Sign Board" ||
        //   this.promotionObj.promotionType == "Onsite-Banner" ||
        //   this.promotionObj.promotionType == "Onsite-Hoarding" ||
        //   this.promotionObj.promotionType == "Brochure"
        // ) {
        //   this.promotionObj.publishDate = 0;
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
        // if (this.promotionObj.promotionType != "E-flyer") {
        //   this.promotionObj.publishTime = 0;
        // }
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
        // this.promotionObj.designCost =
        //   typeof this.tempDesignCost === "string"
        //     ? Math.round(parseFloat(this.tempDesignCost.replace(/,/g, "")))
        //     : Math.round(parseFloat(this.tempDesignCost));
        // this.promotionObj.publisingCost =
        //   typeof this.tempPublishingCost === "string"
        //     ? Math.round(parseFloat(this.tempPublishingCost.replace(/,/g, "")))
        //     : Math.round(this.tempPublishingCost);

        // this.promotionObj.adSchedule = this.dates.map(date => (new Date(date).getTime() / 1000));
        // // this.promotionObj.adSchedule = this.dates;
        // this.promotionObj.demographics = this.selectedDemographics;
        // this.promotionObj.carrier = this.selectedCarrier;
        // this.promotionObj.promotionPlanId = this.promotionPlanId;
        // this.promotionObj.designCost = this.tempDesignCost.toLocaleString('en-US');
        // this.promotionObj.publisingCost = 0;
        const options = {
          data: item,
          id: this.pid,
        };

        Service.updatePromotionPlan(
          options,
          async (response) => {
            console.log(response.data);
            await this.updateProperty();
            this.Alert.success("Promotion plan updated!", true);
            //console.log("Updated plan:::::::::");
            this.getPromotionPlansList(item.promotionPlanId);
            //this.selectedPlanTab = this.promotionPlansList.length - 1;
            const time = Math.floor(new Date().getTime() / 1000);
            const promotionDeadlineDate = new Date(
              response.data.promotionDeadline * 1000
            );
            const year = promotionDeadlineDate.getFullYear();
            const month = String(promotionDeadlineDate.getMonth() + 1).padStart(
              2,
              "0"
            );
            const day = String(promotionDeadlineDate.getDate()).padStart(
              2,
              "0"
            );

            const formattedDeadline = `${year}.${month}.${day}`;
            this.createCommunicationTrail(
              `Promotion Deadline: ${formattedDeadline}`,
              `Promotion Budget: ${response.data.promotionBudget}`,
              response.data.pid,
              "Promotion plan updated",
              n,
              time
            );
            this.setProcessing(false);

            //   this.deletedAttachments.forEach((element) => {
            //     this.deleteDocument(element);
            //   });
            //   this.finalImage = [];
            //   //this.getPromotion();
            //   this.getPromotion();
            //   this.finalImage = [];
            //   this.tempChecklistValues = [];
            //   //this.selectedTab = this.promotionObj.promotionId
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
    deletePromotionPlan(item1, n) {
        var item = {
        ...item1
      }
 
      if (this.$refs.formPromotionPlan.validate()) {
        this.setProcessing(true);
        // const dateEpoch = new Date(this.promotionObj.publishDate).getTime();
        // this.promotionObj.publishDate = dateEpoch;

        // const today = new Date().toISOString().split("T")[0];
        // const timeEpoch = new Date(
        //   `${today}T${this.promotionObj.publishTime}`
        // ).getTime();
        // this.promotionObj.publishTime = timeEpoch;
        if (item.promotionDeadline == null || item.promotionDeadline == 0) {
          item.promotionDeadline = 0;
        } else {
          const dateEpoch = new Date(item.promotionDeadline).getTime() / 1000;
          item.promotionDeadline = dateEpoch;
        }
        const options = {
          data: item,
          id: this.pid,
          promotionPlanId: item.promotionPlanId,
        };

        Service.deletePromotionPlan(
          options,
          (res) => {
            console.log(res.data);
            this.Alert.success("Promotion plan deleted!", true);
            this.getPromotionPlansList();
            const time = Math.floor(new Date().getTime() / 1000);
            const promotionDeadlineDate = new Date(
              item.promotionDeadline * 1000
            );
            const year = promotionDeadlineDate.getFullYear();
            const month = String(promotionDeadlineDate.getMonth() + 1).padStart(
              2,
              "0"
            );
            const day = String(promotionDeadlineDate.getDate()).padStart(
              2,
              "0"
            );

            const formattedDeadline = `${year}.${month}.${day}`;
            this.createCommunicationTrail(
              `Promotion Deadline: ${formattedDeadline}`,
              `Promotion Budget: ${item.promotionBudget}`,
              this.pid,
              "Promotion plan deleted",
              n,
              time
            );
            //this.$emit("updatePromotionsList"), this.setProcessing(false);
            //this.$emit("Unsaved-changes", false);
            //EventBus.emit("Unsaved-changes", false);
            //this.$emit("updatePromotionsList", "DELETE OCCURED");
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
    updateStatus(item, n) {
    

      console.log("Update plan status:::::::::");
      this.setProcessing(true);
      var isCompleted = item.status == "DONE" ? false : true;

      // if (item.status == "DONE") {
      //   isCompleted = true;
      // } else isCompleted = false;

      const options = {
        data: { done: isCompleted },
        id: this.pid,
        promotionPlanId: item.promotionPlanId,
      };

      Service.updatePromotionPlanStatus(
        options,
        (response) => {
          console.log(response.data);
          this.Alert.success("Promotion plan status updated!", true);
          this.getPromotionPlansList(item.promotionPlanId);
          EventBus.emit("promotion-status-changed", true);
          this.isAddButtonDisabled = false;
          const time = Math.floor(new Date().getTime() / 1000);
          this.createCommunicationTrail(
            `Promotion Status: ${isCompleted ? "Completed" : "Inprogress"}`,
            ``,
            this.pid,
            isCompleted
              ? "Promotion plan completed!"
              : "Promotion plan back to inprogress!",
            n,
            time
          );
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
    },
    getTabValue(item) {
      if (item.promotionType == "Paper Advertisement") {
        return item.paperName;
      } else if (item.promotionType == "Website Advertisement") {
        return item.siteName;
      } else if (item.promotionType == "Social Media") {
        return item.platformName;
      } else {
        return item.promotionType;
      }
    },
    //   isLastPromotionDeadlinePassed() {
    //   if (!this.promotionPlansList.length) return false; // Handle empty list case

    //   // Get the last promotion plan
    //   const lastPlan = this.promotionPlansList[this.promotionPlansList.length - 1];

    //   // Convert Unix timestamp to JavaScript Date object
    //   const promotionDeadlineDate = lastPlan.promotionDeadline.getTime() / 1000; // Convert from seconds to milliseconds

    //   // Get today's date (without time)
    //   const today = new Date();
    //   today.setHours(0, 0, 0, 0);
    //    // Normalize to midnight for accurate date-only comparison
    //   console.log("Today:::::::::", today.getTime() / 1000);
    //   console.log("promotionDeadlineDate:::::::::", promotionDeadlineDate);
    //   // Compare the dates
    //   return (promotionDeadlineDate < today.getTime() / 1000);
    // },
    addNewPromotionPlan() {
      this.isAddButtonDisabled = true;
      if (this.promotionPlansList.length != 0) {
        const lastPlan =
          this.promotionPlansList[this.promotionPlansList.length - 1];
        this.isLastPromotionCompleted = lastPlan.status == "DONE";

        const promotionDeadlineDate =
          lastPlan.promotionDeadline.getTime() / 1000;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        this.isLastPromotionDeadlinePassed =
          promotionDeadlineDate < today.getTime() / 1000;

        // console.log("Today:::::::::", today.getTime() / 1000);
        // console.log("promotionDeadlineDate:::::::::", promotionDeadlineDate);
        // console.log("Compair:::::::::", promotionDeadlineDate < today.getTime() / 1000);
        // console.log("Compair:::::::::", this.isLastPromotionDeadlinePassed);
      }

      console.log(
        "------>>",
        this.isLastPromotionCompleted,
        " ::: > ",
        this.isLastPromotionDeadlinePassed
      );

      if (!this.isLastPromotionDeadlinePassed) {
        this.selectedPlanTab =
          this.promotionPlansList[
            this.promotionPlansList.length - 1
          ].promotionPlanId;
        this.Alert.error(
          "Cannot create a new plan until the current plan deadline is passed !",
          true
        );
        this.isAddButtonDisabled = false;
      } else if (!this.isLastPromotionCompleted) {
        this.Alert.error(
          "Cannot create a new plan until the current plan is inprogress !",
          true
        );
      } else if (
          (this.newPropertyDetailObj.propertyInspectionStatus ? this.newPropertyDetailObj.propertyInspectionStatus === 'Required' : false) ||
          (!this.newPropertyDetailObj.commissionAgreementStatus) ||
          ((this.newPropertyDetailObj.commissionAgreementStatus ? this.newPropertyDetailObj.commissionAgreementStatus === 'Signed' : false) && this.newPropertyDetailObj.caStatusType ? (this.newPropertyDetailObj.caStatusType === 'Within - Private NE' || this.newPropertyDetailObj.caStatusType === 'Outside - Private NE') : false)
        ) {
        this.showNewPlanDisableDialog = true;
      }
       else {
        this.tempBudget = 0.0;
        this.tempTotalCost = 0.0;
        this.promotionPlansList.push({
          promotionPlanId: "1",
          promotionDeadline: null,
          promotionBudget: 0.0,
          totalCost: 0.0,
          promotionTypes: {
            // paperAdvertisement: false,
            // webAdvertisement: false,
            // socialMedia: false,
            // onsiteSignBoard: false,
            // brochure: false,
            // eflyer: false,
            // webAdvertisementPromotions: false,
            // googleAd: false,
          },
        });
        this.selectedPlanTab = "1";
        this.promotionPlanObj =
          this.promotionPlansList[this.promotionPlansList.length - 1];
      }

      // if (!this.isLastPromotionDeadlinePassed) {
      //   if (this.isLastPromotionCompleted) {
      //   this.tempBudget = 0.0;
      //   this.tempTotalCost = 0.0;
      //   this.promotionPlansList.push({
      //     promotionPlanId: "1",
      //     promotionDeadline: null,
      //     promotionBudget: 0.0,
      //     totalCost: 0.0,
      //     promotionTypes: {
      //       // paperAdvertisement: false,
      //       // webAdvertisement: false,
      //       // socialMedia: false,
      //       // onsiteSignBoard: false,
      //       // brochure: false,
      //       // eflyer: false,
      //       // webAdvertisementPromotions: false,
      //       // googleAd: false,
      //     },
      //   });
      //   this.selectedPlanTab = "1";
      //   this.promotionPlanObj =
      //     this.promotionPlansList[this.promotionPlansList.length - 1];
      //   // this.tempBudget = this.promotionPlanObj.promotionBudget
      //   //   .toString()
      //   //   .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      //   // this.tempTotalCost = this.promotionPlanObj.totalCost
      //   //   .toString()
      //   //   .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      //   // console.log("NEW:::::::::", this.promotionPlanObj);
      //   } else {
      //     this.Alert.error(
      //       "Cannot create a new plan until the current plan is inprogress !",
      //       true
      //     );
      //   }
      // } else {
      //   this.selectedPlanTab =
      //     this.promotionPlansList[
      //       this.promotionPlansList.length - 1
      //     ].promotionPlanId;
      //   this.Alert.error(
      //     "Cannot create a new plan until the current plan deadline is passed !",
      //     true
      //   );
      //   this.isAddButtonDisabled = false;
      // }
    },
    // getPromotionsList(emittedSelectedTab) {
    //   if (emittedSelectedTab == "DELETE OCCURED") {
    //     for (let i = 0; i < this.promotionsList.length; i++) {
    //       if (this.promotionsList[i].promotionId == this.selectedTab) {
    //         if (i == 0) {
    //           emittedSelectedTab = this.promotionsList[i + 1].promotionId;
    //         } else {
    //           emittedSelectedTab = this.promotionsList[i - 1].promotionId;
    //         }
    //       }
    //     }
    //     var findObj = this.promotionsList.find(
    //       (x) => x.promotionId == this.selectedTab
    //     );
    //     console.log("Test tab", findObj);
    //     if (findObj) {
    //       this.promotionObj = findObj;
    //       this.selectedTab = this.promotionObj.promotionId;
    //     }
    //   }

    //   console.log("selected tab before getlist tab", this.selectedTab);
    //   this.promotionsList = [];
    //   this.paperAdList = [];
    //   (this.paperAdList = []),
    //     (this.webAdList = []),
    //     (this.webAdPromotionsList = []),
    //     (this.socialMediaPromotionList = []),
    //     (this.signBoardPromotionList = []),
    //     (this.brochurePromotionList = []),
    //     (this.eflyerPromotionList = []),
    //     (this.googleAdList = []),
    //     console.log("selected tab after getlist tab", this.selectedTab);
    //   this.setProcessing(true);
    //   const options = {
    //     id: this.pid,
    //     data: {},
    //   };
    //   console.log("Before response", this.selectedTab);
    //   Service.getPromotionsList(
    //     options,
    //     (response) => {
    //       if (response) {
    //         this.selectedTab = emittedSelectedTab;
    //         console.log("After response", this.selectedTab);
    //         this.promotionsList = response.data;
    //         this.promotionsList.forEach((element) => {
    //           switch (element.promotionType) {
    //             case "Paper Advertisement":
    //               this.paperAdList.push(element);
    //               console.log("Paper Ad list", this.paperAdList[0].promotionId);
    //               break;
    //             case "Website Advertisement":
    //               this.webAdList.push(element);
    //               break;
    //             case "Website Advertisement Promotions":
    //               this.webAdPromotionsList.push(element);
    //               break;
    //             case "Social Media":
    //               this.socialMediaPromotionList.push(element);
    //               break;
    //             case "Onsite-Sign Board":
    //               this.signBoardPromotionList.push(element);
    //               break;
    //             case "Brochure":
    //               this.brochurePromotionList.push(element);
    //               break;
    //             case "E-flyer":
    //               this.eflyerPromotionList.push(element);
    //               break;
    //             case "Google Ads":
    //               this.googleAdList.push(element);
    //               break;

    //             default:
    //               break;
    //           }
    //         });

    //         //     for (let i = 0; i < this.promotionsList.length; i++) {
    //         // const dateEpoch = new Date(this.promotionsList[i].publishDate).getTime();
    //         // this.promotionsList[i].publishDate = dateEpoch;

    //         // const today = new Date().toISOString().split("T")[0];
    //         // const timeEpoch = new Date(
    //         //   `${today}T${this.promotionsList[i].publishTime}`
    //         // ).getTime();
    //         // this.promotionsList[i].publishTime = timeEpoch;
    //         //   break;
    //         // }
    //         console.log(
    //           "Promotion list data",
    //           this.promotionsList,
    //           this.selectedTab
    //         );
    //         if (this.promotionsList.length > 0) {
    //           // if (this.selectedTab == 1) {    //NEW item
    //           //   this.selectedTab =
    //           //     this.promotionsList[
    //           //       this.promotionsList.length - 1
    //           //     ].promotionId;
    //           // }
    //           console.log("selected tab", this.selectedTab);
    //           if (!this.selectedTab) {
    //             //onload
    //             this.promotionObj = this.promotionsList[0];
    //             this.selectedTab = this.promotionsList[0].promotionId;
    //           } else {
    //             // if (this.selectedTab == "DELETE OCCURED") {
    //             //   this.promotionObj =
    //             //     this.promotionsList[this.promotionsList.length - 1];
    //             //   this.selectedTab =
    //             //     this.promotionsList[
    //             //       this.promotionsList.length - 1
    //             //     ].promotionId;
    //             // }
    //             var findObj = this.promotionsList.find(
    //               (x) => x.promotionId == this.selectedTab
    //             );
    //             console.log("Test tab", findObj);
    //             if (findObj) {
    //               this.promotionObj = findObj;
    //               this.selectedTab = this.promotionObj.promotionId;
    //             } else {
    //               //if(emittedSelectedTab == "NEW")
    //               this.promotionObj =
    //                 this.promotionsList[this.promotionsList.length - 1];
    //               this.selectedTab =
    //                 this.promotionsList[
    //                   this.promotionsList.length - 1
    //                 ].promotionId;
    //             }
    //           }
    //         } else {
    //           this.promotionObj = {};
    //           this.selectedTab = "";
    //         }
    //         console.log("Promotion list data:::::", this.promotionsList);
    //         this.setProcessing(false);
    //         this.refreshTabs();
    //       }
    //     },
    //     (error) => {
    //       this.Alert.error(
    //         error.response
    //           ? error.response.data.fault.description
    //           : "Something went wrong !",
    //         true
    //       );
    //       this.setProcessing(false);
    //     }
    //   );
    // },

    getFullTotal() {
      this.setProcessing(true);
      var fullTotal = 0.0;
      if (this.promotionsList) {
        this.promotionsList.forEach((element) => {
          if (this.promotionsList.promotionId == 1) {
            return fullTotal;
          } else {
            if (isNaN(element.designCost)) {
              element.designCost = 0;
            }
            if (isNaN(element.publisingCost)) {
              element.publisingCost = 0;
            }
            if (isNaN(element.republishCost)) {
              element.republishCost = 0;
            }
            fullTotal +=
              element.designCost +
              element.publisingCost +
              element.republishCost;
          }
        });
      }

      this.setProcessing(false);
      return fullTotal;
    },
    getSelectedTypeTotal(type) {
      var subTypeObj = {
        fullTotal: 0.0,
        list: [],
      };

      if (this.promotionsList) {
        this.promotionsList.forEach((element) => {
          if (this.promotionsList.promotionId == 1) {
            return;
          } else {
            if (element.promotionType === type) {
              //subTypeObj.list.push(element);
              if (isNaN(element.designCost)) {
                element.designCost = 0;
              }
              if (isNaN(element.publisingCost)) {
                element.publisingCost = 0;
              }
              if (isNaN(element.republishCost)) {
                element.republishCost = 0;
              }
              subTypeObj.fullTotal +=
                element.designCost +
                element.publisingCost +
                element.republishCost;
              subTypeObj.list.push(element);
            }
          }
        });
      }
      return subTypeObj;
    },
    closeViewSummary() {
      this.overlay = false;
      this.showPaperCostDetails = false;
      this.showWebCostDetails = false;
      this.showWebPromotionsCostDetails = false;
      this.showSocialMediaCostDetails = false;
      this.showSignBoardCostDetails = false;
      this.showBannerCostDetails = false;
      this.showHoardingCostDetails = false;
      this.showBrochureCostDetails = false;
      this.showEflyerCostDetails = false;
      this.showGoogleAdsCostDetails = false;
    },
    toggleDetails(type) {
      switch (type) {
        case "News Paper":
          this.showPaperCostDetails = !this.showPaperCostDetails;
          break;
        case "Website Advertisement":
          this.showWebCostDetails = !this.showWebCostDetails;
          break;
        case "Website Advertisement Promotions":
          this.showWebPromotionsCostDetails =
            !this.showWebPromotionsCostDetails;
          break;
        case "Social Media":
          this.showSocialMediaCostDetails = !this.showSocialMediaCostDetails;
          break;
        case "Onsite- Sign Board":
          this.showSignBoardCostDetails = !this.showSignBoardCostDetails;
          break;
        case "Onsite- Banner":
          this.showBannerCostDetails = !this.showBannerCostDetails;
          break;
        case "Onsite- Hoarding":
          this.showHoardingCostDetails = !this.showHoardingCostDetails;
          break;
        case "Brochure":
          this.showBrochureCostDetails = !this.showBrochureCostDetails;
          break;
        case "E-Flyer":
          this.showEflyerCostDetails = !this.showEflyerCostDetails;
          break;
        case "Google Ads":
          this.showGoogleAdsCostDetails = !this.showGoogleAdsCostDetails;
          break;
        default:
          break;
      }
    },
    refreshTabs() {
      this.tabsKey++; // Force re-render
    },
    getWithCommas(data) {
      return CommonFunctions.numberWithCommas(data);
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
    onInput(item) {
      // Clean any pasted or autofilled values
      this.formattedTempBudget = this.formattedTempBudget.replace(
        /[^0-9,]/g,
        ""
      );
      this.checkIsSubmitted(item);
    },
    getsortedPromotionsList(type) {
      if (type == "A") {
        return this.paperAdList;
      } else {
        return this.promotionsList;
      }

      // switch (type) {
      //     case "Paper Advertisement":
      //       return this.paperAdList;
      //     case "Website Advertisement":
      //       return this.webAdList;
      //     case "Website Advertisement Promotions":
      //       return this.webAdPromotionsList;
      //     case "Social Media":
      //       return this.socialMediaPromotionList;
      //     case "Onsite-Sign Board":
      //       return this.signBoardPromotionList;
      //     case "Brochure":
      //       return this.brochurePromotionList;
      //     case "E-flyer":
      //       return this.eflyerPromotionList;
      //       case "Google Ads":
      //       return this.googleAdList;

      //     default:
      //       return [];
      //   }
    },
    unsavedPromotion(isUnsavedPromotion) {
      this.isUnsavedPromotion = isUnsavedPromotion;
    },
    unsavedPromotionAlert(value) {
      console.log("unsavedPromotionAlert", value);
      this.isUnsavedPromotion = value;
    },
    changeCompleteButtonVisibility(value) {
      this.isCompletedButtonDisabled = value;
    },
    async createCommunicationTrail(
      deadline,
      promotionBudget,
      pid,
      alert,
      n,
      time
    ) {
      this.setProcessing(true);

      if (alert == "Promotion plan completed!") {
        var summary = `\n\n${this.getCostSummaryText()}`;
      } else {
        summary = "";
      }
      const options = {
        data: {
          propertyId: pid,
          type: "Promotion",
          // ownerId: this.propertyDetailObj.sellerId,

          // ownerName: this.propertyDetailObj.sellerName,
          ownerId: this.getUser.id,
          ownerName: alert,
          action: `Promotion Plan ${n + 1}`,
          comment: `${deadline} \n${
            promotionBudget ? promotionBudget : ""
          } ${summary}`,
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
    getCostSummaryText() {
      let summary = "";

      // Newspaper Advertisement Promotions
      const paper = this.getSelectedTypeTotal("Paper Advertisement");
      if (paper?.list?.length > 0) {
        summary += `Newspaper: ${this.getWithCommas(paper.fullTotal)}\n`;
        paper.list.forEach((item) => {
          const name = item.paperName || item.promotionId;
          const total =
            item.designCost + item.publisingCost + item.republishCost;
          summary += `  - ${name}: ${this.getWithCommas(total)}\n`;
        });
      }

      // Website Advertisement Promotions
      const webPromotions = this.getSelectedTypeTotal(
        "Website Advertisement Promotions"
      );
      if (webPromotions?.list?.length > 0) {
        summary += `Website Advertisement Promotions: ${this.getWithCommas(
          webPromotions.fullTotal
        )}\n`;
        webPromotions.list.forEach((item) => {
          const name = item.siteName || item.promotionId;
          const total =
            item.designCost + item.publisingCost + item.republishCost;
          summary += `  - ${name}: ${this.getWithCommas(total)}\n`;
        });
      }

      // Website Advertisement
      const web = this.getSelectedTypeTotal("Website Advertisement");
      if (web?.list?.length > 0) {
        summary += `Website Advertisement: ${this.getWithCommas(
          web.fullTotal
        )}\n`;
        web.list.forEach((item) => {
          const name = item.siteName || item.promotionId;
          const total =
            item.designCost + item.publisingCost + item.republishCost;
          summary += `  - ${name}: ${this.getWithCommas(total)}\n`;
        });
      }

      // Social Media
      const social = this.getSelectedTypeTotal("Social Media");
      if (social?.list?.length > 0) {
        summary += `Social Media: ${this.getWithCommas(social.fullTotal)}\n`;
        social.list.forEach((item) => {
          const name = item.platformName || item.promotionId;
          const total =
            item.designCost + item.publisingCost + item.republishCost;
          summary += `  - ${name}: ${this.getWithCommas(total)}\n`;
        });
      }

      // ✅ Grouped common types
      const commonTypes = [
        "Onsite-Sign Board",
        "Onsite-Banner",
        "Onsite-Hoarding",
        "Brochure",
        "E-flyer",
        "Google Ads",
      ];

      commonTypes.forEach((type) => {
        const data = this.getSelectedTypeTotal(type);
        if (data?.list?.length > 0) {
          summary += `${type}: ${this.getWithCommas(data.fullTotal)}\n`;
          data.list.forEach((item) => {
            const name = item.promotionId;
            const total =
              item.designCost + item.publisingCost + item.republishCost;
            summary += `  - ${name}: ${this.getWithCommas(total)}\n`;
          });
        }
      });

      return summary.trim();
    },

    getStaffList() {
      this.setProcessing(true);
      const options = {
        data: {},
      };

      Service.getStaffList(
        options,
        (response) => {
          console.log("response", response.data);
          // if (response.data.length > 0) {
          //   response.data.forEach((element) => {
          //     element.createdAtReadable = CommonFunctions.getReadableDateTime(
          //       element.createdAt
          //     );
          //   });
          // }

          //this.staffList = Response.data;
          this.staffList = response.data.map((staff) => ({
            staffId: staff.staffId, // Ensure this matches the correct field for the unique ID
            staffEmails: staff.emails,
            displayText: `${staff.fullName}`, // Combine full name and mobile number
          })).sort((a, b) => a.displayText.localeCompare(b.displayText));
          this.setProcessing(false);
        },
        (error) => {
          console.log("error", error);
          this.setProcessing(false);
        }
      );
    },
    getProperty() {
      if (this.propertyDetailObj.propertyClass == PropertyTypeEnums.APARTMENT) {
        this.getApartmentDetails(this.propertyDetailObj.pid);
      } else if (
        this.propertyDetailObj.propertyClass == PropertyTypeEnums.HOUSE
      ) {
        this.getHouseDetails(this.propertyDetailObj.pid);
      } else if (
        this.propertyDetailObj.propertyClass == PropertyTypeEnums.LAND
      ) {
        this.getLandDetails(this.propertyDetailObj.pid);
      }
    },
    getApartmentDetails(id) {
      console.log("Inside get Apt");
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getApartment(
        options,
        (res) => {
          console.log("getApartment", res.data);
          this.newPropertyDetailObj = res.data;
          if (this.newPropertyDetailObj.promotionUser) {
            var findIndex = this.staffList.findIndex(
              (x) => x.staffId == this.newPropertyDetailObj.promotionUser
            );
            this.selectedPromotionUser = this.staffList[findIndex];
          } else {
            this.selectedPromotionUser = null;
          }
        },
        (err) => {
          console.log(err);
        }
      );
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
          console.log("Got House", res.data);
          this.newPropertyDetailObj = res.data;
          if (this.newPropertyDetailObj.promotionUser) {
            var findIndex = this.staffList.findIndex(
              (x) => x.staffId == this.newPropertyDetailObj.promotionUser
            );
            this.selectedPromotionUser = this.staffList[findIndex];
          } else {
            this.selectedPromotionUser = null;
          }
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    getLandDetails(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getLand(
        options,
        (res) => {
          console.log(res.data);
          this.newPropertyDetailObj = res.data;
          if (this.newPropertyDetailObj.promotionUser) {
            var findIndex = this.staffList.findIndex(
              (x) => x.staffId == this.newPropertyDetailObj.promotionUser
            );
            this.selectedPromotionUser = this.staffList[findIndex];
          } else {
            this.selectedPromotionUser = null;
          }
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    async updateProperty() {
      console.log(
        "Inside update- newPropertyDetailObj",
        this.newPropertyDetailObj
      );
      if (this.selectedPromotionUser != null) {
        this.newPropertyDetailObj.promotionUser =
          this.selectedPromotionUser.staffId;
      }

      if (this.propertyDetailObj.propertyClass == PropertyTypeEnums.APARTMENT) {
        this.updateApartment(this.newPropertyDetailObj);
      } else if (
        this.propertyDetailObj.propertyClass == PropertyTypeEnums.HOUSE
      ) {
        this.updateHouse(this.newPropertyDetailObj);
      } else if (
        this.propertyDetailObj.propertyClass == PropertyTypeEnums.LAND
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
          console.log(res);
          this.$emit("property-data-edited", res.data);
          EventBus.emit("property-data-edited", res.data);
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

    // refresh(obj) {
    //   if (obj) {
    //     this.getPromotionsList();
    //     this.selectedTab = obj.id;
    //   }
    // },
    // refresh(id) {
    //   console.log(id);
    //   if (id == this.selectedTab && this.item.promotionId == this.selectedTab) {
    //     this.getPromotionsList();
    //   }
    // },
  },

  // requiredCategoriesRule() {
  //   var isOneSelected = false;
  //   this.promotionPlanObj.promotionTypes.forEach((element) => {
  //     if(element == true) {
  //       isOneSelected = true;
  //     }
  //   });
  //     return isOneSelected;
  //   },
  // mounted() {
  //   EventBus.on("refresh-promotions-list", this.refresh);
  // },
  // beforeUnmount() {
  //   EventBus.off("refresh-promotions-list", this.refresh);
  // },
};
</script>

<style scoped>
.custom-tab {
  white-space: normal !important;
  word-break: break-word !important;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  min-width: 0;
  max-width: 100%;
  padding: 8px;
}

.tab-text {
  white-space: normal;
  word-break: break-word;
  max-width: 100%;
  overflow-wrap: break-word;
  display: block;
}

/* .overlay-custom {
  position: absolute !important;
} */
.checkbox-label-small ::v-deep(.v-label) {
  font-size: 12px !important;
}
</style>
