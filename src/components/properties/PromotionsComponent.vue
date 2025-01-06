<template>
  <div
    v-if="activeTab === tabType.PROMOTIONS"
    style="display: flex; flex-direction: column; flex: 1 0 auto"
  >
    <div
      class="pa-3"
      style="
        display: flex;
        flex-direction: column;
        flex: 1 0 auto;
        border-radius: 10px;
        background-color: white;
      "
    >
      <div style="font-weight: bold" class="py-3">Promotions List</div>
      <v-row style="flex: 0" class="pa-3">
        <div
          style="width: 1520px; border-radius: 5px"
          class="pa-1 d-flex main-v-card-border-color-class list-wrapper-background-color"
        >
          <v-btn class="mr-1 main-bg-color-class" @click="addNewPromotion" :disabled="isAddButtonDisabled">
            <div class="d-flex flex-column align-center">
              <v-img src="@/assets/addIcon.svg" height="20" width="20"> </v-img>
            </div>
          </v-btn>
          <v-card>
            <v-tabs
              v-model="selectedTab"
              :items="promotionsList"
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
                  Promo Item {{}}
                </v-tab>
              </template>
            </v-tabs>
          </v-card>
        </div>
      </v-row>
      <!-- <li v-for="(item, idx) in promotionsList" :key="idx">
  {{ idx }} {{ item }} 
</li> -->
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
            :selectedTab="selectedTab"
            :pid="propertyDetailObj.pid"
            @addButtonDisable="isAddButtonDisabled=false"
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
          <div style="font-size: 18px">Click '+' to add new promotion</div>
        </div>
      </v-tabs-window>
    </div>
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
//import { PropertyTypeEnums } from "@/commons/enums";
import { mapActions } from "vuex";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import PromotionTab from "@/components/properties/Promotion/PromotionTab.vue";

export default {
  data() {
    return {
      btnColor: ColorVariables.mainBtnColor,
      selectedTab: "",
      promotionsList: [],
      // promotionsList: [
      //   {
      //     promotionId: "1",
      //     promotionType: "Paper Advertisement",
      //     paperName: "Lankadeepa",
      //     publishDate: 1232231131223,
      //     adSize: "A4",
      //     designCost: 1000.0,
      //     publisingCost: 4000.0,
      //     adContent: {
      //       text: "Sale",
      //       attachments: [
      //         {
      //           documentId: "e8a5062c-8e46-4ca2-b133-1feecc1d7270",
      //         },
      //       ],
      //     },
      //     finalAdImage: {
      //       documentId: "e8a5062c-8e46-4ca2-b133-1feecc1d7270",
      //     },
      //     state: "",
      //   },
      //   {
      //     promotionId: "2",
      //     promotionType: "Website Advertisement",
      //     siteName: "Ikman.lk",
      //     publishDate: 1232231131223,
      //     adSize: "Size 1",
      //     designCost: 2000,
      //     publisingCost: 4000,
      //     adContent: {
      //       text: "Sale",
      //       attachments: [
      //         {
      //           documentId: "e8a5062c-8e46-4ca2-b133-1feecc1d7270",
      //         },
      //       ],
      //     },
      //     finalAdImage: {
      //       documentId: "e8a5062c-8e46-4ca2-b133-1feecc1d7270",
      //     },
      //     state: "",
      //   },
      //   {
      //     promotionId: "3",
      //     promotionType: "Social Media",
      //     platformName: "Facebook Marketplace",
      //     publishDate: 1232231131223,
      //     adSize: "A4",
      //     designCost: 1000,
      //     publisingCost: 4000,
      //     adContent: {
      //       text: "Sale",
      //       attachments: [
      //         {
      //           documentId: "e8a5062c-8e46-4ca2-b133-1feecc1d7270",
      //         },
      //       ],
      //       link: "https://link.lk",
      //     },
      //     finalAdImage: {
      //       documentId: "e8a5062c-8e46-4ca2-b133-1feecc1d7270",
      //     },
      //     state: "",
      //   },
      //   {
      //     promotionId: "4",
      //     promotionType: "Onsite-Sign Board",
      //     adSize: "1*2",
      //     designCost: 1000,
      //     publisingCost: 4000,
      //     adContent: {
      //       text: "Sale",
      //       attachments: [
      //         {
      //           documentId: "e8a5062c-8e46-4ca2-b133-1feecc1d7270",
      //         },
      //       ],
      //     },
      //     finalAdImage: {
      //       documentId: "e8a5062c-8e46-4ca2-b133-1feecc1d7270",
      //     },
      //     state: "",
      //   },
      //   {
      //     promotionId: "5",
      //     promotionType: "Onsite-Banner",
      //     adSize: "1*2",
      //     designCost: 1000,
      //     publisingCost: 4000,
      //     adContent: {
      //       text: "For sale",
      //       attachments: [
      //         {
      //           documentId: "e8a5062c-8e46-4ca2-b133-1feecc1d7270",
      //         },
      //       ],
      //     },
      //     finalAdImage: {
      //       documentId: "e8a5062c-8e46-4ca2-b133-1feecc1d7270",
      //     },
      //     state: "",
      //   },
      //   {
      //     promotionId: "6",
      //     promotionType: "Onsite-Hoarding",
      //     adSize: "1*2",
      //     designCost: 1000,
      //     publisingCost: 4000,
      //     adContent: {
      //       text: "For sale",
      //       attachments: [
      //         {
      //           documentId: "e8a5062c-8e46-4ca2-b133-1feecc1d7270",
      //         },
      //       ],
      //     },
      //     finalAdImage: {
      //       documentId: "e8a5062c-8e46-4ca2-b133-1feecc1d7270",
      //     },
      //     state: "",
      //   },
      //   {
      //     promotionId: "7",
      //     promotionType: "Brochure",
      //     adSize: "A4",
      //     quantity: 2000,
      //     designCost: 1000,
      //     publisingCost: 4000,
      //     adContent: {
      //       text: "For sale",
      //       attachments: [
      //         {
      //           documentId: "e8a5062c-8e46-4ca2-b133-1feecc1d7270",
      //         },
      //       ],
      //     },
      //     finalAdImage: {
      //       documentId: "e8a5062c-8e46-4ca2-b133-1feecc1d7270",
      //     },
      //     state: "",
      //   },
      //   {
      //     promotionId: "8",
      //     promotionType: "E-flyer",
      //     publishDate: 1232231131223,
      //     publishTime: 12322311223,
      //     designCost: 1000,
      //     publisingCost: 4000,
      //     finalAdImage: {
      //       documentId: "e8a5062c-8e46-4ca2-b133-1feecc1d7270",
      //     },
      //     state: "",
      //   },
      // ],
      
      isAddButtonDisabled: false,
      dataObj: {},
      id: "",
      promotionObj: {
        promotionId: null,
        promotionType: "Paper Advertisement",
        paperName: "",
        publishDate: null,
        adSize: "",
        designCost: 0.0,
        publisingCost: 0.0,
        adContent: {
          text: "",
          attachments: [
            {
              documentId: "72c4dc40-450e-4dfd-9303-71ea5d4634cd",
            },
          ],
        },
        finalAdImage: {
          documentId: "72c4dc40-450e-4dfd-9303-71ea5d4634cd",
        },
        state: "",
      },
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
  },
  watch: {
    propertyDetailObj: function (val) {
      if (Object.keys(val).length > 0) {
        this.getPromotionsList();
      }
    },
  },
  mounted() {},
  created() {
    //this.getPromotionsList();
  },
  methods: {
    ...mapActions(["setProcessing"]),
    tabChanged(item) {
      this.selectedTab = item.promotionId;
      this.promotionObj = item;
      // this.refreshKey = Math.random();
    },
    addNewPromotion() {
      //this.selectedTab = this.promotionsList[length-1].promotionId;
      this.isAddButtonDisabled = true;
      this.promotionsList.push({ promotionId: 1,
        promotionType: "Paper Advertisement",
        paperName: "",
        publishDate: null,
        adSize: "",
        designCost: 0.0,
        publisingCost: 0.0,
        adContent: {
          text: "",
          attachments: [
            {
              documentId: "72c4dc40-450e-4dfd-9303-71ea5d4634cd",
            },
          ],
        },
        finalAdImage: {
          documentId: "72c4dc40-450e-4dfd-9303-71ea5d4634cd",
        },
        state: "",
        });
        this.selectedTab = this.promotionsList[this.promotionsList.length-1].promotionId;
        
    },
    getPromotionsList() {
      this.setProcessing(true);
      const options = {
        id: this.pid,
        data: {
          descending: false,

          orderFields: ["createdAt asc"],
        },
      };

      Service.getPromotionsList(
        options,
        (response) => {
          if (response) {
            this.promotionsList = response.data;
            console.log("Promotion list data", this.promotionsList);
            if (this.promotionsList.length > 0) {
              if (this.selectedTab == "") {
                this.promotionObj = this.promotionsList[0];
                this.selectedTab = this.promotionsList[0].promotionId;
              } else {
                var findObj = this.promotionsList.find(
                  (x) => x.promotionId == this.selectedTab
                );
                if (findObj) {
                  this.promotionObj = findObj;
                } else {
                  this.promotionObj = this.promotionsList[0];
                  this.selectedTab = this.promotionsList[0].promotionId;
                }
              }
            } else {
              this.promotionObj = {};
              this.selectedTab = "";
            }
            this.setProcessing(false);
          }
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00002",
          });
          this.setProcessing(false);
        }
      );
    },
    refresh(id) {
      console.log(id);
      if (id == this.selectedTab && this.item.promotionId == this.selectedTab) {
        this.getPromotionsList();
      }
    },
  },
};
</script>

<style></style>
