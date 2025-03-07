<template>
  <div
    v-if="activeTab === tabType.PROMOTIONS"
    style="display: flex; flex: 1 0 auto"
  >
    <v-row
      class="rowContainerWrapper mt-2"
      :style="{ 'overflow-y': scrollNotNeeded ? 'none' : 'auto' }"
    >
      <v-col
        class="pa-0"
        style="display: flex; flex-direction: column; gap: 10px; flex: 1 0 auto"
      >
        <v-row
          class="rowContainerWrapper"
          style="border-radius: 10px; border: 1px solid #d3d3d3"
          :style="{ 'overflow-y': scrollNotNeeded ? 'none' : 'auto' }"
        >
          <v-col style="display: flex; flex-direction: column; gap: 10px">
            <div
              class="pa-3"
              style="
                display: flex;
                flex-direction: column;
                flex: 1 0 auto;
                border-radius: 10px;
                background-color: white;
                height: 100px;
              "
            >
              <div style="font-weight: bold" class="py-3">Promotions List</div>
              <v-row style="flex: 0" class="pa-3">
                <v-col
                  cols="10"
                  style="width: 500px; border-radius: 5px"
                  class="pa-1 d-flex main-v-card-border-color-class list-wrapper-background-color"
                >
                  <v-btn
                    class="mr-1 main-bg-color-class"
                    @click="addNewPromotion"
                    :disabled="isAddButtonDisabled"
                  >
                    <div class="d-flex flex-column align-center">
                      <v-img src="@/assets/addIcon.svg" height="20" width="20">
                      </v-img>
                    </div>
                  </v-btn>
                  <v-card
                    variant="flat"
                    style="background-color: transparent"
                    class="ma-0 pa-0"
                  >
                    <v-tabs
                      v-model="selectedTab"
                      :items="promotionsList"
                      key="tabs-key"
                      density="compact"
                      show-arrows
                    >
                      <template v-slot:tab="{ item }">
                        <v-tab
                          :value="item.promotionId"
                          elevation="4"
                          style="
                            border-top-left-radius: 5px;
                            border-top-right-radius: 5px;
                            background-color: white;
                            font-weight: bold;
                          "
                          :style="
                            item.promotionId === selectedTab
                              ? 'border: 2px solid;'
                              : 'border: 1px solid gray ;'
                          "
                          selectedClass="custom-selectedTab"
                          class="mr-1 secondary-txt-color"
                          @click="tabChanged(item)"
                        >
                          {{
                            item.promotionId == 1 ? "NEW" : getTabValue(item)
                          }}
                          <!-- Promo Item {{ item.index + 1 }} -->
                        </v-tab>
                      </template>
                    </v-tabs>
                  </v-card>
                </v-col>
                <v-col
                  cols="2"
                  style="
                    color: #366bfd;
                    display: flex;
                    justify-content: end;
                    align-items: center;
                  "
                  class="py-3"
                  >Total: {{ getWithCommas(getFullTotal()) }}
                  <!-- <v-btn
            variant="plain"
            density="compact"
            icon="mdi-arrow-expand"
            class="ml-2 mr-0"
            @click="overlay = !overlay"
          >
          </v-btn> -->
                  <v-icon color="#366bfd" class="ml-2 mr-0"
                    >mdi-arrow-expand</v-icon
                  >

                  <v-overlay
                    v-model="overlay"
                    activator="parent"
                    location-strategy="connected"
                    scroll-strategy="close"
                  >
                    <v-card
                      style="
                        border-radius: 18px;
                        width: 400px;
                        max-height: 80vh;
                        overflow: hidden;
                      "
                    >
                      <v-card-title class="headline ma-3 d-flex">
                        <v-spacer></v-spacer>
                        <v-icon @click="overlay = false" size="small"
                          >mdi-close</v-icon
                        >
                      </v-card-title>

                      <v-card-text
                        style="
                          font-size: 15px;
                          overflow-y: auto;
                          max-height: 60vh;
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
                            >{{ getWithCommas(getFullTotal()) }}</v-col
                          >
                        </v-row>
                        <v-row
                          v-if="
                            getSelectedTypeTotal('Paper Advertisement')?.list
                              ?.length > 0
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
                              getWithCommas(getSelectedTypeTotal("Paper Advertisement")
                                .fullTotal)
                            }}</v-col
                          >
                        </v-row>
                        <v-row
                          v-if="
                            getSelectedTypeTotal('Paper Advertisement')?.list
                              ?.length > 0
                          "
                          style="justify-content: center"
                        >
                          <v-icon
                            v-if="showPaperCostDetails"
                            color="#B12721"
                            style="border-radius: 5px; cursor: pointer"
                            size="30"
                            @click="toggleDetails('News Paper')"
                            class="pr-3"
                            >mdi-chevron-up</v-icon
                          >
                          <v-icon
                            v-if="!showPaperCostDetails"
                            color="#B12721"
                            style="border-radius: 5px; cursor: pointer"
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
                              style="
                                display: flex;
                                justify-content: right;
                                align-items: center;
                              "
                            >
                              {{
                                getWithCommas(costItem.designCost +
                                costItem.publisingCost +
                                costItem.republishCost)
                              }}
                              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
                            </v-col>
                          </v-row>
                        </div>
                        <v-row
                          v-if="
                            getSelectedTypeTotal('Website Advertisement')?.list
                              ?.length > 0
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
                              getWithCommas(getSelectedTypeTotal("Website Advertisement")
                                .fullTotal)
                            }}</v-col
                          >
                        </v-row>
                        <v-row
                          v-if="
                            getSelectedTypeTotal('Website Advertisement')?.list
                              ?.length > 0
                          "
                          style="justify-content: center"
                        >
                          <v-icon
                            v-if="showWebCostDetails"
                            color="#B12721"
                            style="border-radius: 5px; cursor: pointer"
                            size="30"
                            @click="toggleDetails('Website Advertisement')"
                            class="pr-3"
                            >mdi-chevron-up</v-icon
                          >
                          <v-icon
                            v-if="!showWebCostDetails"
                            color="#B12721"
                            style="border-radius: 5px; cursor: pointer"
                            size="30"
                            class="pr-3"
                            @click="toggleDetails('Website Advertisement')"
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
                                getWithCommas(costItem.designCost +
                                costItem.publisingCost +
                                costItem.republishCost)
                              }}
                              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
                            </v-col>
                          </v-row>
                        </div>
                        <v-row
                          v-if="
                            getSelectedTypeTotal('Social Media')?.list?.length >
                            0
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
                              getWithCommas(getSelectedTypeTotal("Social Media").fullTotal)
                            }}</v-col
                          >
                        </v-row>
                        <v-row
                          v-if="
                            getSelectedTypeTotal('Social Media')?.list?.length >
                            0
                          "
                          style="justify-content: center"
                        >
                          <v-icon
                            v-if="showSocialMediaCostDetails"
                            color="#B12721"
                            style="border-radius: 5px; cursor: pointer"
                            size="30"
                            @click="toggleDetails('Social Media')"
                            class="pr-3"
                            >mdi-chevron-up</v-icon
                          >
                          <v-icon
                            v-if="!showSocialMediaCostDetails"
                            color="#B12721"
                            style="border-radius: 5px; cursor: pointer"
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
                              style="
                                display: flex;
                                justify-content: right;
                                align-items: center;
                              "
                            >
                              {{
                                getWithCommas(costItem.designCost +
                                costItem.publisingCost +
                                costItem.republishCost)
                              }}
                              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
                            </v-col>
                          </v-row>
                        </div>
                        <v-row
                          v-if="
                            getSelectedTypeTotal('Onsite-Sign Board')?.list
                              ?.length > 0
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
                              getWithCommas(getSelectedTypeTotal("Onsite-Sign Board")
                                .fullTotal)
                            }}</v-col
                          >
                        </v-row>
                        <v-row
                          v-if="
                            getSelectedTypeTotal('Onsite-Sign Board')?.list
                              ?.length > 0
                          "
                          style="justify-content: center"
                        >
                          <v-icon
                            v-if="showSignBoardCostDetails"
                            color="#B12721"
                            style="border-radius: 5px; cursor: pointer"
                            size="30"
                            @click="toggleDetails('Onsite- Sign Board')"
                            class="pr-3"
                            >mdi-chevron-up</v-icon
                          >
                          <v-icon
                            v-if="!showSignBoardCostDetails"
                            color="#B12721"
                            style="border-radius: 5px; cursor: pointer"
                            size="30"
                            class="pr-3"
                            @click="toggleDetails('Onsite- Sign Board')"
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
                              style="
                                display: flex;
                                justify-content: right;
                                align-items: center;
                              "
                            >
                              {{
                                getWithCommas(costItem.designCost +
                                costItem.publisingCost +
                                costItem.republishCost)
                              }}
                              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
                            </v-col>
                          </v-row>
                        </div>
                        <v-row
                          v-if="
                            getSelectedTypeTotal('Onsite-Banner')?.list
                              ?.length > 0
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
                              getWithCommas(getSelectedTypeTotal("Onsite-Banner").fullTotal)
                            }}</v-col
                          >
                        </v-row>
                        <v-row
                          v-if="
                            getSelectedTypeTotal('Onsite-Banner')?.list
                              ?.length > 0
                          "
                          style="justify-content: center"
                        >
                          <v-icon
                            v-if="showBannerCostDetails"
                            color="#B12721"
                            style="border-radius: 5px; cursor: pointer"
                            size="30"
                            @click="toggleDetails('Onsite- Banner')"
                            class="pr-3"
                            >mdi-chevron-up</v-icon
                          >
                          <v-icon
                            v-if="!showBannerCostDetails"
                            color="#B12721"
                            style="border-radius: 5px; cursor: pointer"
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
                              style="
                                display: flex;
                                justify-content: right;
                                align-items: center;
                              "
                            >
                              {{
                                getWithCommas(costItem.designCost +
                                costItem.publisingCost +
                                costItem.republishCost)
                              }}
                              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
                            </v-col>
                          </v-row>
                        </div>
                        <v-row
                          v-if="
                            getSelectedTypeTotal('Onsite-Hoarding')?.list
                              ?.length > 0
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
                              getWithCommas(getSelectedTypeTotal("Onsite-Hoarding").fullTotal)
                            }}</v-col
                          >
                        </v-row>
                        <v-row
                          v-if="
                            getSelectedTypeTotal('Onsite-Hoarding')?.list
                              ?.length > 0
                          "
                          style="justify-content: center"
                        >
                          <v-icon
                            v-if="showHoardingCostDetails"
                            color="#B12721"
                            style="border-radius: 5px; cursor: pointer"
                            size="30"
                            @click="toggleDetails('Onsite- Hoarding')"
                            class="pr-3"
                            >mdi-chevron-up</v-icon
                          >
                          <v-icon
                            v-if="!showHoardingCostDetails"
                            color="#B12721"
                            style="border-radius: 5px; cursor: pointer"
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
                              style="
                                display: flex;
                                justify-content: right;
                                align-items: center;
                              "
                            >
                              {{
                                getWithCommas(costItem.designCost +
                                costItem.publisingCost +
                                costItem.republishCost)
                              }}
                              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
                            </v-col>
                          </v-row>
                        </div>
                        <v-row
                          v-if="
                            getSelectedTypeTotal('Brochure')?.list?.length > 0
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
                              getWithCommas(getSelectedTypeTotal("Brochure").fullTotal)
                            }}</v-col
                          >
                        </v-row>
                        <v-row
                          v-if="
                            getSelectedTypeTotal('Brochure')?.list?.length > 0
                          "
                          style="justify-content: center"
                        >
                          <v-icon
                            v-if="showBrochureCostDetails"
                            color="#B12721"
                            style="border-radius: 5px; cursor: pointer"
                            size="30"
                            @click="toggleDetails('Brochure')"
                            class="pr-3"
                            >mdi-chevron-up</v-icon
                          >
                          <v-icon
                            v-if="!showBrochureCostDetails"
                            color="#B12721"
                            style="border-radius: 5px; cursor: pointer"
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
                                getWithCommas(costItem.designCost +
                                costItem.publisingCost +
                                costItem.republishCost)
                              }}
                              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
                            </v-col>
                          </v-row>
                        </div>
                        <v-row
                          v-if="
                            getSelectedTypeTotal('E-flyer')?.list?.length > 0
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
                              getWithCommas(getSelectedTypeTotal("E-flyer").fullTotal)
                            }}</v-col
                          >
                        </v-row>
                        <v-row
                          v-if="
                            getSelectedTypeTotal('E-flyer')?.list?.length > 0
                          "
                          style="justify-content: center"
                        >
                          <v-icon
                            v-if="showEflyerCostDetails"
                            color="#B12721"
                            style="border-radius: 5px; cursor: pointer"
                            size="30"
                            @click="toggleDetails('E-Flyer')"
                            class="pr-3"
                            >mdi-chevron-up</v-icon
                          >
                          <v-icon
                            v-if="!showEflyerCostDetails"
                            color="#B12721"
                            style="border-radius: 5px; cursor: pointer"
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
                                getWithCommas(costItem.designCost +
                                costItem.publisingCost +
                                costItem.republishCost)
                              }}
                              <!-- {{ costItem.designCost == 0.0 || costItem.publisingCost == 0.0 || costItem.republishCost == 0.0 ? 0 : costItem.designCost+costItem.publisingCost+costItem.republishCost }} -->
                            </v-col>
                          </v-row>
                        </div>
                      </v-card-text>
                    </v-card>
                  </v-overlay>
                </v-col>
              </v-row>
              <v-tabs-window
                v-model="selectedTab"
                style="flex: 1 0 auto; display: flex; flex-direction: column"
                class="custom-v-tab-window-class mt-1"
              >
                <v-tabs-window-item
                  style="display: flex; flex-direction: column; flex: 1 0 auto"
                  v-for="(item, n) in promotionsList"
                  :key="n"
                  :value="item.promotionId"
                >
                  <PromotionTab
                    :item="item"
                    :pid="propertyDetailObj.pid"
                    @addButtonDisable="isAddButtonDisabled = false"
                    @updatePromotionsList="getPromotionsList"
                  />
                </v-tabs-window-item>
                <div
                  v-if="promotionsList.length == 0"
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
                    No promotions are available
                  </div>
                  <div style="font-size: 18px">
                    Click '+' to add new promotion
                  </div>
                </div>
              </v-tabs-window>
            </div>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </div>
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
//import { PropertyTypeEnums } from "@/commons/enums";
import { mapActions } from "vuex";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import PromotionTab from "@/components/properties/Promotion/PromotionTab.vue";
import CommonFunctions from "@/commons/CommonFunctions";

export default {
  data() {
    return {
      btnColor: ColorVariables.mainBtnColor,
      selectedTab: "",
      tabsKey: 0,
      promotionsList: [],
      isAddButtonDisabled: false,
      dataObj: {},
      id: "",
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
        status: "",
      },
      totalDialogVisible: false,
      overlay: false,
      x: "",
      showPaperCostDetails: false,
      showWebCostDetails: false,
      showSocialMediaCostDetails: false,
      showSignBoardCostDetails: false,
      showBannerCostDetails: false,
      showHoardingCostDetails: false,
      showBrochureCostDetails: false,
      showEflyerCostDetails: false,
    };
  },
  components: {
    PromotionTab,
  },
  props: {
    activeTab: String,
    tabType: Object,
    propertyDetailObj: Object,
    buyerId: String,
    pid: String,
    isPublic: Boolean,
    isBuyerRequirementMode: Boolean,
    scrollNotNeeded: Boolean,
  },
  watch: {
    propertyDetailObj: function (val) {
      if (Object.keys(val).length > 0 && !this.isPublic) {
        this.getPromotionsList();
      }
    },
  },
  created() {
    this.getFullTotal();
    //this.getPromotionsList();
  },
  computed: {
    // promotionsWithIndex() {
    //   return this.promotionsList.map((promotion, index) => ({
    //     ...promotion,
    //     index,
    //   }));
    // },
  },
  mounted() {
    this.getFullTotal();

    setInterval(() => {
      this.getFullTotal();
    }, 1000);
  },
  methods: {
    ...mapActions(["setProcessing"]),
    tabChanged(item) {
      //this.x = item.promotionId;
      this.selectedTab = item.promotionId;
      this.promotionObj = item;
      // this.refreshKey = Math.random();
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
    addNewPromotion() {
      //this.selectedTab = this.promotionsList[length-1].promotionId;
      this.isAddButtonDisabled = true;
      this.promotionsList.push({
        promotionId: "1",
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
          attachments: [],
        },
        finalAdImage: null,
        status: "",
        republishCost: 0.0,
      });
      this.selectedTab =
        this.promotionsList[this.promotionsList.length - 1].promotionId;
    },
    getPromotionsList(emittedSelectedTab) {
      if (emittedSelectedTab == "DELETE OCCURED") {
        for (let i = 0; i < this.promotionsList.length; i++) {
          if (this.promotionsList[i].promotionId == this.selectedTab) {
            if (i == 0) {
              emittedSelectedTab = this.promotionsList[i + 1].promotionId;
            } else {
              emittedSelectedTab = this.promotionsList[i - 1].promotionId;
            }
          }
        }
        var findObj = this.promotionsList.find(
          (x) => x.promotionId == this.selectedTab
        );
        console.log("Test tab", findObj);
        if (findObj) {
          this.promotionObj = findObj;
          this.selectedTab = this.promotionObj.promotionId;
        }
      }

      console.log("selected tab before getlist tab", this.selectedTab);
      this.promotionsList = [];

      console.log("selected tab after getlist tab", this.selectedTab);
      this.setProcessing(true);
      const options = {
        id: this.pid,
        data: {},
      };
      console.log("Before response", this.selectedTab);
      Service.getPromotionsList(
        options,
        (response) => {
          if (response) {
            this.selectedTab = emittedSelectedTab;
            console.log("After response", this.selectedTab);
            this.promotionsList = response.data;
            //     for (let i = 0; i < this.promotionsList.length; i++) {
            // const dateEpoch = new Date(this.promotionsList[i].publishDate).getTime();
            // this.promotionsList[i].publishDate = dateEpoch;

            // const today = new Date().toISOString().split("T")[0];
            // const timeEpoch = new Date(
            //   `${today}T${this.promotionsList[i].publishTime}`
            // ).getTime();
            // this.promotionsList[i].publishTime = timeEpoch;
            //   break;
            // }
            console.log(
              "Promotion list data",
              this.promotionsList,
              this.selectedTab
            );
            if (this.promotionsList.length > 0) {
              // if (this.selectedTab == 1) {    //NEW item
              //   this.selectedTab =
              //     this.promotionsList[
              //       this.promotionsList.length - 1
              //     ].promotionId;
              // }
              console.log("selected tab", this.selectedTab);
              if (!this.selectedTab) {
                //onload
                this.promotionObj = this.promotionsList[0];
                this.selectedTab = this.promotionsList[0].promotionId;
              } else {
                // if (this.selectedTab == "DELETE OCCURED") {
                //   this.promotionObj =
                //     this.promotionsList[this.promotionsList.length - 1];
                //   this.selectedTab =
                //     this.promotionsList[
                //       this.promotionsList.length - 1
                //     ].promotionId;
                // }
                var findObj = this.promotionsList.find(
                  (x) => x.promotionId == this.selectedTab
                );
                console.log("Test tab", findObj);
                if (findObj) {
                  this.promotionObj = findObj;
                  this.selectedTab = this.promotionObj.promotionId;
                } else {
                  //if(emittedSelectedTab == "NEW")
                  this.promotionObj =
                    this.promotionsList[this.promotionsList.length - 1];
                  this.selectedTab =
                    this.promotionsList[
                      this.promotionsList.length - 1
                    ].promotionId;
                }
              }
            } else {
              this.promotionObj = {};
              this.selectedTab = "";
            }
            console.log("Promotion list data:::::", this.promotionsList);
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
    getFullTotal() {
      this.setProcessing(true);
      var fullTotal = 0.0;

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
            element.designCost + element.publisingCost + element.republishCost;
        }
      });
      this.$emit("update-total", fullTotal);
      this.setProcessing(false);
      return fullTotal;
    },
    getSelectedTypeTotal(type) {
      var subTypeObj = {
        fullTotal: 0.0,
        list: [],
      };

      this.promotionsList.forEach((element) => {
        if (this.promotionsList.promotionId == 1) {
          return;
        } else {
          if (element.promotionType === type) {
            subTypeObj.list.push(element);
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
      return subTypeObj;
    },
    toggleDetails(type) {
      switch (type) {
        case "News Paper":
          this.showPaperCostDetails = !this.showPaperCostDetails;
          break;
        case "Website Advertisement":
          this.showWebCostDetails = !this.showWebCostDetails;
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
  // mounted() {
  //   EventBus.on("refresh-promotions-list", this.refresh);
  // },
  // beforeUnmount() {
  //   EventBus.off("refresh-promotions-list", this.refresh);
  // },
};
</script>

<style scoped>
/* .custom-dialog {
  position: absolute;
    right: 0;
    margin: 0;
    min-height: 100%;
}
.absolute {
  position: absolute;
} */
</style>
