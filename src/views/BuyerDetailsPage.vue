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
              @click="goToBuyersPage"
              size="30"
              style="border-radius: 8px"
            >
              mdi-chevron-left
            </v-icon>
            <div
              style="font-size: 23px; font-weight: bold"
              class="main-txt-color-class"
            >
            {{ getTitle("Buyer") }} Details
            </div>
          </div>
          <div>
            <v-btn
              @click="editBuyer"
              class="main-btn-theme-class"
              variant="outlined"
              style="font-weight: 600; display: flex; background-color: white"
            >
              <v-icon class="mr-3">mdi-pencil</v-icon>
              Edit {{ getTitle("Buyer") }}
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
                  class="px-3 pt-3"
                  :class="!showDetails ? 'pb-3' : ''"
                >
                {{ getTitle("Buyer") }} Information 
                  <span v-if="!showDetails">
                    {{
                          buyerObj.fullName && buyerObj.salutation
                            ? buyerObj.salutation + " " + buyerObj.fullName
                            : "---"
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
                  <v-col cols="6" class="pb-0">
                    <div style="display: flex; gap: 3%; align-items: center">
                      <div class="info-header">Name :</div>
                      <div class="info-text">
                        {{
                          buyerObj.fullName && buyerObj.salutation
                            ? buyerObj.salutation + " " + buyerObj.fullName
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
                      <div class="info-header">Emails :</div>
                      <div class="info-text">
                        <div
                          v-if="buyerObj.emails.length > 0"
                          class="info-text"
                          style="
                            display: flex;
                            align-items: center;
                            column-gap: 10px;
                            flex-wrap: wrap;
                          "
                        >
                          <div
                            v-for="(item, idx) in buyerObj.emails"
                            :key="idx"
                          >
                            {{
                              idx == buyerObj.emails.length - 1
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
                      <div class="info-header">Mobile Number :</div>
                      <div class="info-text">
                        {{
                          buyerObj.mobileNumber ? buyerObj.mobileNumber : "---"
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
                          buyerObj.whatsAppNumber
                            ? buyerObj.whatsAppNumber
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
                        {{ buyerObj.address ? buyerObj.address : "---" }}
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
                        {{ buyerObj.country ? buyerObj.country : "Sri Lanka" }}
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
                          buyerObj.overseasNumber
                            ? getCurrentTime(buyerObj.overseasNumber.timeZone)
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
                        {{ buyerObj.idNumber ? buyerObj.idNumber : "---" }}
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
              stateChangeType="BUYERS"
              :item="buyerObj"
              :itemId="$route.params.id"
              @refresh-status-changes-emitted="refreshStatusChanges"
            />
            <!-- <v-row
              class="rowContainerWrapper pb-2 px-3 my-2 main-v-card-border-color-class"
              style="
                padding-top: 5px;
                font-weight: bold;
                flex: 0;
                border-radius: 10px;
                background-color: white;
              "
            >
              Buyer Requirement list
            </v-row> -->
            <v-row class="mx-0 mb-0 mt-2">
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
                <BuyerRequirement :buyerId="$route.params.id" />
              </div>
            </v-row>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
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
  </div>
</template>

<script>
import EventBus from "../commons/EventBus";
import Service from "@/services/api.service";
import { mapActions } from "vuex";
import BuyerRequirement from "@/components/buyers/BuyerRequirement.vue";
import StateChangeComponent from "@/components/StateChangeComponent.vue";
import NewDocumentUploadNavigationDrawer from "@/components/NewDocumentUploadNavigationDrawer.vue";
import ImageUploadNavigationDrawer from "@/components/ImageUploadNavigationDrawer.vue";
import VideoUploadNavigationDrawer from "@/components/VideoUploadNavigationDrawer.vue";
import ImageChangeOrderNavigationDrawer from "@/components/ImageChangeOrderNavigationDrawer.vue";
import VideoChangeOrderNavigationDrawer from "@/components/VideoChangeOrderNavigationDrawer.vue";
import { StaffTypesEnums } from "@/commons/enums";
import { mapGetters } from "vuex";
// import PropertyDetailsComponent from "@/components/properties/PropertyDetailsComponent.vue";

export default {
  data() {
    return {
      drawer: false,
      selectedProperty: {},
      buyerId: null,
      buyerObj: {
        id: "",
        fullName: "",
        emails: [],
        contactNumbers: "",
        whatsAppNumber: "",
        address: "",
        overseasNumber: "",
        // secondEmail: "",
        sourceType: "",
        dateOfAdvertisement: "",
        status: "",
        createdAt: "",
        updatedAt: "",
      },
      loadingData: false,
      showDetails: false,
    };
  },

  components: {
    BuyerRequirement,
    StateChangeComponent,
    // PropertyDetailsComponent,
    NewDocumentUploadNavigationDrawer,
    ImageUploadNavigationDrawer,
    VideoUploadNavigationDrawer,
    ImageChangeOrderNavigationDrawer,
    VideoChangeOrderNavigationDrawer,
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },

  created() {
    this.setData();
  },
  mounted() {
    EventBus.on("open-interest-property-detail-view", this.openDrawer);
  },
  beforeUnmount() {
    EventBus.off("open-interest-property-detail-view", this.openDrawer);
  },

  methods: {
    ...mapActions(["setProcessing"]),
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
    openDrawer(item) {
      //if open in new route page below code should enable
      this.$router.push({
        path: "/properties/" + item.pid + "/" + item.propertyClass,
        query: { id: this.$route.params.id, last: "b_d" },
      });

      //if open in drawer below code should enable
      // this.selectedProperty = item;
      // this.drawer = true;
    },
    closeNaviationDrawer() {
      this.drawer = false;
      EventBus.emit("close-property-detail-navigation-drawer");
      this.selectedProperty = {};
    },
    setData() {
      let buyerId = this.$route.params.id;

      if (buyerId && buyerId !== "x") {
        this.buyerId = buyerId;
        this.getBuyer();
      } else {
        var errmsg = this.getTitle('Buyer') + " ID not found !";
        this.Alert.error(errmsg,
            true
          );
      }
    },
    refreshStatusChanges() {
      this.setData();
    },
    toggleDetails() {
      this.showDetails = !this.showDetails;
    },
    editBuyer() {
      this.$router.push("/buyers/modify/" + this.$route.params.id);
    },
    goToBuyersPage() {
      this.$router.push("/buyers");
    },
    getBuyer() {
      this.loadingData = true;
      const options = {
        id: this.buyerId,
        data: {},
      };

      Service.getBuyer(
        options,
        (response) => {
          this.loadingData = false;
          this.buyerObj = response.data;
        },
        (error) => {
          this.loadingData = false;
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    getTitle(title){
      if(this.getUser && (this.getUser.type == "AGENT" || (this.getUser.type == "STAFF" && this.getUser.roles.some(
          (role) => role === StaffTypesEnums.BDE
        )))){
        if (this.getUserDetails.transactionType == "RENT") {
          return "Tenant";
        } else if (this.getUserDetails.transactionType == "SELL") {
          return "Buyer";
        } else {
          return title;
        }
      }else{
        return title;
      }
    }
  },
};
</script>

<style scoped>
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
