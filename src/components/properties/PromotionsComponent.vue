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
        publishDate: null,
        publishTime: null,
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
        status: "",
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
    isPublic: Boolean,
    isBuyerRequirementMode: Boolean
  },
  watch: {
    propertyDetailObj: function (val) {
      if (Object.keys(val).length > 0 && !this.isPublic) {
        this.getPromotionsList();
      }
    },
    promotionsList: function (val) {
      if (Object.keys(val).length > 0) {
        // const dateEpoch = new Date(this.promotionObj.publishDate).getTime();
        // this.promotionObj.publishDate = dateEpoch;

        // const today = new Date().toISOString().split("T")[0];
        // const timeEpoch = new Date(
        //   `${today}T${this.promotionObj.publishTime}`
        // ).getTime();
        // this.promotionObj.publishTime = timeEpoch;
        //this.getPromotionsList();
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
            
          ],
        },
        finalAdImage: null,
        status: "",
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
