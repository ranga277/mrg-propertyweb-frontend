<template>
  <div class="pa-4" style="flex: 1 0 auto; overflow-y: auto; height: 100%">
    <v-row
      class="rowContainerWrapper"
      style="border-radius: 10px; border: 1px solid #d3d3d3; height: 100%"
    >
      <v-col
        cols="3"
        style="border-radius: 5px; display: flex; flex-direction: column"
        class="pa-1 d-flex main-v-card-border-color-class"
      >
        <div style="display: flex; flex: 1 0 auto; height: 100px">
          <v-row
            class="rowContainerWrapper"
            style="border-radius: 10px; border: 1px solid #d3d3d3"
            :style="{ 'overflow-y': scrollNotNeeded ? 'none' : 'auto' }"
          >
            <v-card
              variant="flat"
              style="background-color: transparent; display: block; width: 100%"
              class="ma-0 pa-0"
            >
              <v-tabs
                direction="vertical"
                v-model="selectedTypeTab"
                :items="promotionTypesList"
                key="tabs-key"
                density="compact"
                show-arrows
                grow
                width="100%"
                :disabled="isUnsavedPromotion"
              >
                <template v-slot:tab="{ item }">
                  <v-tab
                    height="100%"
                    width="100%"
                    :value="item.type"
                    style="
                      border-top-left-radius: 5px;
                      border-top-right-radius: 5px;
                      background-color: white;
                      font-weight: bold;
                      font-size: 12px;
                      white-space: normal;
                      word-break: break-word;
                      text-align: center;
                      padding: 8px;
                      display: block;
                      width: 100%;
                    "
                    @click="tabTypeChanged(item.type)"
                  >
                    <div style="display: block; width: 100%">
                      <div
                        class="pa-2"
                        style="display: block; width: 100%; border-radius: 5px"
                        :style="
                          item.type === selectedTypeTab
                            ? 'background-color: #F3A2A0;border: 1px solid #D3D3D3;'
                            : 'border: 1px solid #D3D3D3 ;'
                        "
                      >
                        <div
                          style="
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                          "
                        >
                          <span class="tab-text">
                            {{ item.tabName }}
                          </span>
                          <div>
                            <!-- <v-chip
                              v-chip
                              text-color="white"
                              size="x-small"
                              class="mr-0"
                            > -->
                            <span>{{ getSelectedTypeCount(item.type) }} </span>
                            <!-- </v-chip> -->
                            <v-icon class="ml-2 mr-0">mdi-chevron-right</v-icon>
                          </div>
                        </div>
                      </div>

                      <div
                        style="display: block; padding-left: 20px; width: 100%"
                      >
                    
                        <v-tabs
                          v-if="
                            item.tabName == 'Paper Advertisement' &&
                            expandedTab == item.type
                          "
                          width="100%"
                          direction="vertical"
                          v-model="selectedTab"
                          :items="paperAdList"
                          key="tabs-key"
                          density="compact"
                          show-arrows
                        >
                          <template v-slot:tab="{ item }">
                            <v-tab
                              height="100%"
                              width="100%"
                              :value="item.promotionId"
                              elevation="4"
                              style="
                                border-top-left-radius: 5px;
                                border-top-right-radius: 5px;
                                background-color: white;
                                font-weight: bold;
                                font-size: 12px;
                                white-space: normal;
                                word-break: break-word;
                                text-align: center;
                                padding: 8px;
                                display: block;
                                width: 100%;
                                border: 1px solid #d3d3d3;
                              "
                              selectedClass="custom-selected-sub-Tab"
                              class="mr-0 secondary-txt-color custom-tab"
                              @click="tabChanged(item)"
                            >
                              <div style="display: block; width: 100%">
                                <div
                                  style="
                                    display: flex;
                                    justify-content: space-between;
                                    align-items: left;
                                  "
                                >
                                  <span class="tab-text">
                                    {{ item.paperName }} ({{
                                      item.promotionId
                                    }})
                                  </span>

                                  <v-icon class="ml-2 mr-0"
                                    >mdi-chevron-right</v-icon
                                  >
                                </div>
                              </div>
                              <!-- Promo Item {{ item.index + 1 }} -->
                            </v-tab>
                          </template>
                        </v-tabs>
                        <v-tabs
                          v-if="
                            item.tabName == 'Web Ads' &&
                            expandedTab == item.type
                          "
                          width="100%"
                          direction="vertical"
                          v-model="selectedTab"
                          :items="webAdList"
                          key="tabs-key"
                          density="compact"
                          show-arrows
                        >
                          <template v-slot:tab="{ item }">
                            <v-tab
                              height="100%"
                              width="100%"
                              :value="item.promotionId"
                              elevation="4"
                              style="
                                border-top-left-radius: 5px;
                                border-top-right-radius: 5px;
                                background-color: white;
                                font-weight: bold;
                                font-size: 12px;
                                white-space: normal;
                                word-break: break-word;
                                text-align: center;
                                padding: 8px;
                                display: block;
                                width: 100%;
                                border: 1px solid #d3d3d3;
                              "
                              selectedClass="custom-selected-sub-Tab"
                              class="mr-0 secondary-txt-color custom-tab"
                              @click="tabChanged(item)"
                            >
                              <div style="display: block; width: 100%">
                                <div
                                  style="
                                    display: flex;
                                    justify-content: space-between;
                                    align-items: left;
                                  "
                                >
                                  <span class="tab-text">
                                    {{ item.siteName }} ({{ item.promotionId }})
                                  </span>
                                  <v-icon class="ml-2 mr-0"
                                    >mdi-chevron-right</v-icon
                                  >
                                </div>
                              </div>
                              <!-- Promo Item {{ item.index + 1 }} -->
                            </v-tab>
                          </template>
                        </v-tabs>
                        <v-tabs
                          v-if="
                            item.tabName == 'Web Ad Promotions' &&
                            expandedTab == item.type
                          "
                          width="100%"
                          direction="vertical"
                          v-model="selectedTab"
                          :items="webAdPromotionsList"
                          key="tabs-key"
                          density="compact"
                          show-arrows
                        >
                          <template v-slot:tab="{ item }">
                            <v-tab
                              height="100%"
                              width="100%"
                              :value="item.promotionId"
                              elevation="4"
                              style="
                                border-top-left-radius: 5px;
                                border-top-right-radius: 5px;
                                background-color: white;
                                font-weight: bold;
                                font-size: 12px;
                                white-space: normal;
                                word-break: break-word;
                                text-align: center;
                                padding: 8px;
                                display: block;
                                width: 100%;
                                border: 1px solid #d3d3d3;
                              "
                              selectedClass="custom-selected-sub-Tab"
                              class="mr-0 secondary-txt-colo custom-tabr"
                              @click="tabChanged(item)"
                            >
                              <div style="display: block; width: 100%">
                                <div
                                  style="
                                    display: flex;
                                    justify-content: space-between;
                                    align-items: left;
                                  "
                                >
                                  <span class="tab-text">
                                    {{ item.siteName }} ({{ item.promotionId }})
                                  </span>
                                  <v-icon class="ml-2 mr-0"
                                    >mdi-chevron-right</v-icon
                                  >
                                </div>
                              </div>
                              <!-- Promo Item {{ item.index + 1 }} -->
                            </v-tab>
                          </template>
                        </v-tabs>
                        <v-tabs
                          v-if="
                            item.tabName == 'Social Media' &&
                            expandedTab == item.type
                          "
                          direction="vertical"
                          v-model="selectedTab"
                          :items="socialMediaPromotionList"
                          key="tabs-key"
                          density="compact"
                          show-arrows
                          style="display: flex; flex-wrap: wrap; width: 100%"
                        >
                          <template v-slot:tab="{ item }">
                            <v-tab
                              height="100%"
                              width="100%"
                              :value="item.promotionId"
                              elevation="4"
                              style="
                                border-top-left-radius: 5px;
                                border-top-right-radius: 5px;
                                background-color: white;
                                font-weight: bold;
                                font-size: 12px;
                                white-space: normal;
                                word-break: break-word;
                                padding: 8px;
                                display: block;
                                width: 100%;
                                border: 1px solid #d3d3d3;
                              "
                              selectedClass="custom-selected-sub-Tab"
                              class="mr-0 secondary-txt-color custom-tab"
                              @click="tabChanged(item)"
                            >
                              <div style="display: block; width: 100%">
                                <div
                                  style="
                                    display: flex;
                                    justify-content: space-between;
                                    align-items: left;
                                  "
                                >
                                  <span class="tab-text">
                                    {{ item.platformName }} ({{
                                      item.promotionId
                                    }})
                                  </span>
                                  <v-icon class="ml-2 mr-0"
                                    >mdi-chevron-right</v-icon
                                  >
                                </div>
                              </div>
                              <!-- Promo Item {{ item.index + 1 }} -->
                            </v-tab>
                          </template>
                        </v-tabs>
                        <v-tabs
                          v-if="
                            item.tabName == 'Onsite-Sign Board' &&
                            expandedTab == item.type
                          "
                          width="100%"
                          direction="vertical"
                          v-model="selectedTab"
                          :items="signBoardPromotionList"
                          key="tabs-key"
                          density="compact"
                          show-arrows
                        >
                          <template v-slot:tab="{ item }">
                            <v-tab
                              height="100%"
                              width="100%"
                              :value="item.promotionId"
                              elevation="4"
                              style="
                                border-top-left-radius: 5px;
                                border-top-right-radius: 5px;
                                background-color: white;
                                font-weight: bold;
                                font-size: 12px;
                                white-space: normal;
                                word-break: break-word;
                                text-align: center;
                                padding: 8px;
                                display: block;
                                width: 100%;
                                border: 1px solid #d3d3d3;
                              "
                              selectedClass="custom-selected-sub-Tab"
                              class="mr-0 secondary-txt-color custom-tab"
                              @click="tabChanged(item)"
                            >
                              <div style="display: block; width: 100%">
                                <div
                                  style="
                                    display: flex;
                                    justify-content: space-between;
                                    align-items: left;
                                  "
                                >
                                  <span class="tab-text">
                                    {{ item.promotionId }}
                                  </span>
                                  <v-icon class="ml-2 mr-0"
                                    >mdi-chevron-right</v-icon
                                  >
                                </div>
                              </div>
                              <!-- Promo Item {{ item.index + 1 }} -->
                            </v-tab>
                          </template>
                        </v-tabs>
                        <v-tabs
                          v-if="
                            item.tabName == 'Brochure/HandBill' &&
                            expandedTab == item.type
                          "
                          width="100%"
                          direction="vertical"
                          v-model="selectedTab"
                          :items="brochurePromotionList"
                          key="tabs-key"
                          density="compact"
                          show-arrows
                        >
                          <template v-slot:tab="{ item }">
                            <v-tab
                              height="100%"
                              width="100%"
                              :value="item.promotionId"
                              elevation="4"
                              style="
                                border-top-left-radius: 5px;
                                border-top-right-radius: 5px;
                                background-color: white;
                                font-weight: bold;
                                font-size: 12px;
                                white-space: normal;
                                word-break: break-word;
                                text-align: center;
                                padding: 8px;
                                display: block;
                                width: 100%;
                                border: 1px solid #d3d3d3;
                              "
                              selectedClass="custom-selected-sub-Tab"
                              class="mr-0 secondary-txt-color custom-tab"
                              @click="tabChanged(item)"
                            >
                              <div style="display: block; width: 100%">
                                <div
                                  style="
                                    display: flex;
                                    justify-content: space-between;
                                    align-items: left;
                                  "
                                >
                                  <span class="tab-text">
                                    {{ item.promotionId }}
                                  </span>
                                  <v-icon class="ml-2 mr-0"
                                    >mdi-chevron-right</v-icon
                                  >
                                </div>
                              </div>
                              <!-- Promo Item {{ item.index + 1 }} -->
                            </v-tab>
                          </template>
                        </v-tabs>
                        <v-tabs
                          v-if="
                            item.tabName == 'E-flyer' &&
                            expandedTab == item.type
                          "
                          width="100%"
                          direction="vertical"
                          v-model="selectedTab"
                          :items="eflyerPromotionList"
                          key="tabs-key"
                          density="compact"
                          show-arrows
                        >
                          <template v-slot:tab="{ item }">
                            <v-tab
                              height="100%"
                              width="100%"
                              :value="item.promotionId"
                              elevation="4"
                              style="
                                border-top-left-radius: 5px;
                                border-top-right-radius: 5px;
                                background-color: white;
                                font-weight: bold;
                                font-size: 12px;
                                white-space: normal;
                                word-break: break-word;
                                text-align: center;
                                padding: 8px;
                                display: block;
                                width: 100%;
                                border: 1px solid #d3d3d3;
                              "
                              selectedClass="custom-selected-sub-Tab"
                              class="mr-0 secondary-txt-color custom-tab"
                              @click="tabChanged(item)"
                            >
                              <div style="display: block; width: 100%">
                                <div
                                  style="
                                    display: flex;
                                    justify-content: space-between;
                                    align-items: left;
                                  "
                                >
                                  <span class="tab-text">
                                    {{ item.promotionId }}
                                  </span>
                                  <v-icon class="ml-2 mr-0"
                                    >mdi-chevron-right</v-icon
                                  >
                                </div>
                              </div>
                              <!-- Promo Item {{ item.index + 1 }} -->
                            </v-tab>
                          </template>
                        </v-tabs>
                        <v-tabs
                          v-if="
                            item.tabName == 'Google Ads' &&
                            expandedTab == item.type
                          "
                          width="100%"
                          direction="vertical"
                          v-model="selectedTab"
                          :items="googleAdList"
                          key="tabs-key"
                          density="compact"
                          show-arrows
                        >
                          <template v-slot:tab="{ item }">
                            <v-tab
                              height="100%"
                              width="100%"
                              :value="item.promotionId"
                              elevation="4"
                              style="
                                border-top-left-radius: 5px;
                                border-top-right-radius: 5px;
                                background-color: white;
                                font-weight: bold;
                                font-size: 12px;
                                white-space: normal;
                                word-break: break-word;
                                text-align: center;
                                padding: 8px;
                                display: block;
                                width: 100%;
                                border: 1px solid #d3d3d3;
                              "
                              selectedClass="custom-selected-sub-Tab"
                              class="mr-0 secondary-txt-color custom-tab"
                              @click="tabChanged(item)"
                              :append-icon="mdi - arrow - expand"
                            >
                              <div style="display: block; width: 100%">
                                <div
                                  style="
                                    display: flex;
                                    justify-content: space-between;
                                    align-items: left;
                                  "
                                >
                                  <span class="tab-text">
                                    {{ item.promotionId }}
                                  </span>
                                  <v-icon class="ml-2 mr-0"
                                    >mdi-chevron-right</v-icon
                                  >
                                </div>
                              </div>
                              <!-- Promo Item {{ item.index + 1 }} -->
                            </v-tab>
                          </template>
                        </v-tabs>
                      </div>
                    </div>
                    <!-- Promo Item {{ item.index + 1 }} -->
                  </v-tab>
                </template>
              </v-tabs>
            </v-card>
          </v-row>
        </div>
      </v-col>
      <v-col
        cols="9"
        style="width: 500px; border-radius: 5px"
        class="pa-1 d-flex main-v-card-border-color-class"
      >
        <v-tabs-window
          v-model="selectedTab"
          style="width: 100%; display: flex; flex-direction: column"
          class="custom-v-tab-window-class mt-1"
        >
          <div>
            <v-btn
              @click="addNewPromotion"
              :disabled="isAddButtonDisabled || !isLatest || isCompletedPlan"
              class="main-txt-color-class"
              variant="outlined"
              style="
                font-weight: 600;
                display: flex;
                background-color: white;
                border-color: #e6e8eb;
              "
            >
              <v-icon class="mr-3">mdi-plus-box</v-icon>
              New Promotion
            </v-btn>
          </div>

          <v-tabs-window-item
            style="display: flex; flex-direction: column; flex: 1 0 auto"
            v-for="(item, n) in promotionsList"
            :key="n"
            :value="item.promotionId"
          >
            <PromotionTab
              :item="item"
              :selectedTab="selectedTab"
              :pid="propertyDetailObj.pid"
              :propertyDetailObj="propertyDetailObj"
              :isBuyerRequirementMode="isBuyerRequirementMode"
              :isPublic="isPublic"
              :isLatest="isLatest"
              :isCompletedPlan="isCompletedPlan"
              :promotionPlanId="promotionPlanObj.promotionPlanId"
              :promotionPlanIndex="promotionPlanIndex"
              :promotionsList="promotionsList"
              @addButtonDisable="isAddButtonDisabled = false"
              @updatePromotionsList="updatePromotionsList"
              ref="childRef"
              @Unsaved-changes="unsavedPromotion"
              @logged-in="handleGoogleLogin"
              :Key="promotiontabKey"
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
            <div style="font-size: 18px">Click '+' to add new promotion</div>
          </div>
          <div
            v-if="selectedTab == '' && promotionsList.length != 0"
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
              Select a promotion to view details
            </div>
            <!-- <div style="font-size: 18px">Click '+' to add new promotion</div> -->
          </div>
        </v-tabs-window>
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
//import Service from "@/services/api.service";
//import { PropertyTypeEnums } from "@/commons/enums";
import { mapActions } from "vuex";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import PromotionTab from "@/components/properties/Promotion/PromotionTab.vue";
//import PromotionDetailComponent from "@/components/properties/PromotionDetailComponent.vue";
//import PromotionDetailsComponent from "@/components/properties/Promotion/PromotionDetailsComponent.vue";
//import PromotionsSideBar from "@/components/properties/Promotion/PromotionsSideBar.vue";
import CommonFunctions from "@/commons/CommonFunctions";
import EventBus from "@/commons/EventBus";

export default {
  data() {
    return {
      btnColor: ColorVariables.mainBtnColor,
      primaryBtnColor: ColorVariables.mainTxtColor,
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
        adLink: "",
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
      promotionTypesList: [
        // "Paper Advertisement","Web Ads","Web Ad Promotions","Social Media","Onsite-Sign Board","Brochure/HandBill","E-flyer","Google Ads"
        {
          tabName: "Paper Advertisement",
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
      emittedSelectedTab: "",
      expandTabs: false,
      expandedTab: "",
      isUnsavedPromotion: false,
      promotiontabKey:0
    };
  },
  components: {
    PromotionTab,
    //PromotionDetailComponent
  },
  props: {
    activeTab: String,
    tabType: Object,
    propertyDetailObj: Object,
    buyerId: String,
    pid: String,
    isPublic: Boolean,
    isLatest: Boolean,
    isCompletedPlan: Boolean,
    promotionPlanObj: Object,
    scrollNotNeeded: Boolean,
    isBuyerRequirementMode: Boolean,
    propertyProjectDetailObj: Object,
    promotionPlanIndex: Number,
  },
  watch: {
    propertyDetailObj: function (val) {
      if (Object.keys(val).length > 0 && !this.isPublic) {
        this.promotionsList = [];
        console.log("PromotionsList From parent", this.promotionPlanObj);
        this.getPromotionsList();
      }
    },
    promotionPlanObj: function () {
      this.promotionsList = [];
      console.log("PromotionsList From parent", this.promotionPlanObj);
      this.getPromotionsList();
    },
  },
  created() {
    this.getFullTotal();
    this.promotionsList = [];
    console.log("PromotionsList From parent", this.promotionPlanObj);
    this.getPromotionsList();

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
  emits: ["updatePromotionsList"],
  methods: {
    ...mapActions(["setProcessing"]),
    unsavedPromotion(isUnsavedPromotion) {
      this.isUnsavedPromotion = isUnsavedPromotion;
      if (isUnsavedPromotion) {
        this.$emit("Unsaved-changes", isUnsavedPromotion);
      }
    },
    handleGoogleLogin(loggedIn) {
      this.$emit("logged-in", loggedIn);
    },
    tabTypeChanged(item) {
      this.selectedTypeTab = item;
      this.expandedTab = item;
      //console.log("No Changes", child.isPromotionChanged);
      //this.expandTabs = !this.expandTabs;
      // this.refreshKey = Math.random();
    },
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
        paperName: [],
        durationWeeks: 0,
        duration: {
          type: "",
          times: 0,
        },
        frequency: "",
        demographics: [],
        adSchedule: [],
        siteName: "",
        platformName: "",
        quantity: 0,
        publishTime: 0,
        adSize: "",
        boardNumber: 0,
        destributionMethod: "",
        targetAudience: "",
        designCost: 0.0,
        publisingCost: 0.0,
        carrier: [],
        adContent: {
          text: "",
          attachments: [],
        },
        checklist: {},
        finalAdImage: null,
        adLink: "",
      });
      this.selectedTab =
        this.promotionsList[this.promotionsList.length - 1].promotionId;
      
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
    updatePromotionsList(emittedSelectedTab) {
      
      
      console.log("Emitted", emittedSelectedTab);
      this.emittedSelectedTab = emittedSelectedTab;
      this.$emit("updatePromotionsList");

      //this.getPromotionsList();
      //this.getPromotionsList(emittedSelectedTab);
    },
    getPromotionsList() {
      if (this.emittedSelectedTab == "DELETE OCCURED") {
        for (let i = 0; i < this.promotionsList.length; i++) {
          if (this.promotionsList[i].promotionId == this.selectedTab) {
            if (i == 0) {
              this.emittedSelectedTab = this.promotionsList[i + 1].promotionId;
            } else {
              this.emittedSelectedTab = this.promotionsList[i - 1].promotionId;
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
        EventBus.emit("Unsaved-changes", false);
        this.$emit("Unsaved-changes", false);
      }

      console.log("selected tab before getlist tab", this.selectedTab);
      this.promotionsList = [];
      this.paperAdList = [];
      (this.paperAdList = []),
        (this.webAdList = []),
        (this.webAdPromotionsList = []),
        (this.socialMediaPromotionList = []),
        (this.signBoardPromotionList = []),
        (this.brochurePromotionList = []),
        (this.eflyerPromotionList = []),
        (this.googleAdList = []),
        console.log("selected tab after getlist tab", this.selectedTab);
      this.setProcessing(true);

      ////////////

      console.log("After response", this.selectedTab);
      //this.promotionsList = response.data;
      this.promotionsList = this.promotionPlanObj.promotions;
      if (this.emittedSelectedTab == "NEW") {
        this.selectedTab =
          this.promotionsList[this.promotionsList.length - 1].promotionId;
        this.promotionObj = this.promotionsList[this.promotionsList.length - 1];
        this.selectedTypeTab =
          this.promotionsList[this.promotionsList.length - 1].promotionType;
        this.expandedTab =
          this.promotionsList[this.promotionsList.length - 1].promotionType;
      } else {
        this.selectedTab = this.emittedSelectedTab;
      }
      if (this.promotionsList) {
        this.promotionsList.forEach((element) => {
          switch (element.promotionType) {
            case "Paper Advertisement":
              this.paperAdList.push(element);
              console.log("Paper Ad list", this.paperAdList[0].promotionId);
              break;
            case "Website Advertisement":
              this.webAdList.push(element);
              break;
            case "Website Advertisement Promotions":
              this.webAdPromotionsList.push(element);
              break;
            case "Social Media":
              this.socialMediaPromotionList.push(element);
              break;
            case "Onsite-Sign Board":
              this.signBoardPromotionList.push(element);
              break;
            case "Brochure":
              this.brochurePromotionList.push(element);
              break;
            case "E-flyer":
              this.eflyerPromotionList.push(element);
              break;
            case "Google Ads":
              this.googleAdList.push(element);
              break;

            default:
              break;
          }
        });
      } else {
        this.promotionsList = [];
      }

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
      console.log("Promotion list data", this.promotionsList, this.selectedTab);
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
          //this.promotionObj = this.promotionsList[0];
          // this.selectedTab = this.promotionsList[0].promotionId;
          // this.selectedTypeTab = this.promotionsList[0].promotionType;
          // this.expandedTab = this.promotionsList[0].promotionType;
        } else {
          // if (this.selectedTab == "DELETE OCCURED") {
          //   this.promotionObj =
          //     this.promotionsList[this.promotionsList.length - 1];
          //   this.selectedTab =
          //     this.promotionsList[
          //       this.promotionsList.length - 1
          //     ].promotionId;
          // }
          var findObjAfter = this.promotionsList.find(
            (x) => x.promotionId == this.selectedTab
          );
          console.log("Test tab", findObjAfter);
          if (findObjAfter) {
            this.promotionObj = findObjAfter;
            this.selectedTab = this.promotionObj.promotionId;
          } else {
            //if(emittedSelectedTab == "NEW")
            this.promotionObj =
              this.promotionsList[this.promotionsList.length - 1];
            this.selectedTab =
              this.promotionsList[this.promotionsList.length - 1].promotionId;
          }
        }
      } else {
        this.promotionObj = {};
        this.selectedTab = "";
      }
      console.log("Promotion list data:::::", this.promotionsList);
      this.setProcessing(false);
      this.refreshTabs();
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
      //this.$emit("update-total", fullTotal);
      this.setProcessing(false);
      return fullTotal;
    },
    getSelectedTypeCount(type) {
      var count = 0;
      // var subTypeObj = {
      //   count: 0,
      //   list: [],
      // };

      this.promotionsList.forEach((element) => {
        if (this.promotionsList.promotionId == 1) {
          return;
        } else {
          if (element.promotionType === type) {
            count += 1;
            // subTypeObj.list.push(element);

            // subTypeObj.count +=
            //   element.designCost +
            //   element.publisingCost +
            //   element.republishCost;
            // subTypeObj.list.push(element);
          }
        }
      });
      return count;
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
</style>
