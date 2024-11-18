<template>
  <div v-if="activeTab === tabType.COMMUNICATION_TRAIL">
    <div style="display: grid; grid-template-columns: 0.5fr 1fr; gap: 2px">
              <div class="pa-3" style="border: gainsboro solid 1px">
                <div class="d-flex align-center justify-space-between">
                  <div>
                    <v-icon>mdi-text-box-outline</v-icon>
                    <span>Communication Trail</span>
                  </div>
                  <div>
                    <v-btn variant="flat" @click="addNewCommunicationTrailEntry"
                      ><v-icon>mdi-plus</v-icon></v-btn
                    >
                  </div>
                </div>
                <div v-for="(item, index) in communicationTrailData" :key="index">
                  <div
                    @click="
                      selectedCommunicationTrailEntry = item;
                      newCommunicationTrailEntry = null;
                    "
                  >
                    <div class="pa-3">
                      <span>{{ item.date }}</span> ->
                      <span>{{ item.message }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="pa-3" style="border: gainsboro solid 1px">
                <div
                  v-if="
                    selectedCommunicationTrailEntry != null &&
                    newCommunicationTrailEntry == null
                  "
                >
                  <span class="font-weight-black"> Preview </span>
    
                  <div>
                    <span>{{ selectedCommunicationTrailEntry.date }}</span> ->
                    <span>{{ selectedCommunicationTrailEntry.message }}</span>
                  </div>
    
                  <div class="d-flex align-center">
                    <div>
                      <v-icon class="mr-1" size="25">mdi-headphones</v-icon>
                    </div>
                    <v-icon class="mr-1" size="25"
                      >mdi-image-multiple-outline</v-icon
                    >
                    <div class="pa-3 mr-1" style="border: gainsboro solid 1px">
                      Attachment will be uploaded here. Upload status can be seen in
                      this area.
                    </div>
                  </div>
                </div>
    
                <div
                  v-else-if="
                    selectedCommunicationTrailEntry == null &&
                    newCommunicationTrailEntry != null
                  "
                >
                  <div class="font-weight-black">New Entry</div>
    
                  <div class="d-flex align-center justify-center">
                    <v-btn
                      class="mx-2"
                      :class="
                        newEntryUserType == CommunicationTrailStateEnums.SELLER
                          ? 'selectedNewEntryUserType'
                          : ''
                      "
                      @click="
                        newEntryUserType = CommunicationTrailStateEnums.SELLER
                      "
                      >Seller</v-btn
                    >
                    <v-btn
                      class="mx-2"
                      @click="newEntryUserType = CommunicationTrailStateEnums.BUYER"
                      :class="
                        newEntryUserType == CommunicationTrailStateEnums.BUYER
                          ? 'selectedNewEntryUserType'
                          : ''
                      "
                      >Buyer</v-btn
                    >
                    <v-btn
                      class="mx-2"
                      @click="newEntryUserType = 'State Change'"
                      :class="
                        newEntryUserType == 'State Change'
                          ? 'selectedNewEntryUserType'
                          : ''
                      "
                      >State Change</v-btn
                    >
                  </div>
    
                  <div v-if="newEntryUserType != 'State Change'">
                    <div>
                      <span class="font-weight-black">Action Keywords</span>(Select
                      Key words)
                    </div>
                    <div
                      class="d-flex align-center pa-2"
                      style="border: gainsboro solid 1px"
                    >
                      <v-btn>{{ CommunicationTrailStateEnums.CLOSE }}</v-btn>
                      <v-btn>{{ CommunicationTrailStateEnums.VISIT }}</v-btn>
                      <v-btn>{{
                        CommunicationTrailStateEnums.OFFER_DECLINE
                      }}</v-btn>
                      <v-btn>{{ CommunicationTrailStateEnums.PROMO }}</v-btn>
                    </div>
                    <div>{{ Date() }} {{ newEntryUserType }} John</div>
                    <div>
                      <v-textarea variant="outlined"></v-textarea>
                    </div>
    
                    <div class="d-flex align-center">
                      <div>
                        <v-icon class="mr-1" size="25">mdi-headphones</v-icon>
                      </div>
                      <v-icon class="mr-1" size="25"
                        >mdi-image-multiple-outline</v-icon
                      >
                      <div class="pa-3 mr-1" style="border: gainsboro solid 1px">
                        Attachment will be uploaded here. Upload status can be seen
                        in this area.
                      </div>
                    </div>
    
                    <div class="d-flex align-center justify-end">
                      <v-btn>Add</v-btn>
                    </div>
                  </div>
    
                  <div v-else>
                    <div>
                      <span class="font-weight-black"> States </span>
                      <span> Select one state update </span>
                    </div>
                    <v-row
                      class="rowContainerWrapper"
                      style="display: flex; align-items: center"
                    >
                      <v-col cols="3">
                        <div style="font-weight: bold">Seller: John Doe</div>
                      </v-col>
                      <v-col cols="3">
                        <div style="display: flex; align-items: center">
                          <div style="font-weight: bold; padding-right: 5px">
                            Buyer:
                          </div>
                          <v-select
                            density="compact"
                            hide-details
                            variant="outlined"
                          ></v-select>
                        </div>
                      </v-col>
                      <v-col cols="6">
                        <div style="font-weight: bold">Property: City-Kandy</div>
                      </v-col>
                    </v-row>
                    <v-row class="rowContainerWrapper">
                      <v-col cols="3" class="py-0">
                        <div
                          style="
                            display: flex;
                            flex-direction: column;
                            border-radius: 10px;
                            padding: 10px;
                            border: 1px solid #d0d0d0;
                          "
                        >
                          <div style="font-weight: 500">Current State</div>
                          <v-btn hide-details style="background-color: #77cc2c"
                            >Active seller</v-btn
                          >
                        </div>
                      </v-col>
                      <v-col cols="3" class="py-0">
                        <div
                          style="
                            display: flex;
                            flex-direction: column;
                            border-radius: 10px;
                            padding: 10px;
                            border: 1px solid #d0d0d0;
                          "
                        >
                          <div style="font-weight: 500">Current State</div>
                          <v-btn hide-details style="background-color: #77cc2c"
                            >Buyer Engaged</v-btn
                          >
                        </div>
                      </v-col>
                      <v-col cols="6" class="py-0">
                        <div
                          style="
                            display: flex;
                            flex-direction: column;
                            border-radius: 10px;
                            padding: 10px;
                            border: 1px solid #d0d0d0;
                            width: 50%;
                          "
                        >
                          <div style="font-weight: 500">Current State</div>
                          <v-btn hide-details style="background-color: #6191f2"
                            >Ready to sell</v-btn
                          >
                        </div>
                      </v-col>
                    </v-row>
                    <v-row class="rowContainerWrapper">
                      <v-col cols="3">
                        <div class="mb-2" style="font-weight: bold">
                          Change state to:
                        </div>
                        <div
                          style="
                            display: flex;
                            flex-direction: column;
                            border-radius: 10px;
                            padding: 10px;
                            border: 1px solid #d0d0d0;
                          "
                        >
                          <div class="mb-2" style="font-weight: 500">
                            Current State
                          </div>
                          <v-btn
                            class="mb-2"
                            hide-details
                            style="background-color: #c0c0c0"
                            >Register</v-btn
                          >
                          <v-btn
                            class="mb-2"
                            hide-details
                            style="background-color: #c0c0c0"
                            >Active</v-btn
                          >
                          <v-btn
                            class="mb-2"
                            hide-details
                            style="background-color: #c0c0c0"
                            >Active seller</v-btn
                          >
                          <v-btn
                            class="mb-2"
                            hide-details
                            style="background-color: #e6312c"
                            >Inactive</v-btn
                          >
                        </div>
                      </v-col>
                      <v-col cols="3">
                        <div class="mb-2" style="font-weight: bold">
                          Change state to:
                        </div>
                        <div
                          style="
                            display: flex;
                            flex-direction: column;
                            border-radius: 10px;
                            padding: 10px;
                            border: 1px solid #d0d0d0;
                          "
                        >
                          <div class="mb-2" style="font-weight: 500">
                            Current State
                          </div>
                          <v-btn
                            class="mb-2"
                            hide-details
                            style="background-color: #c0c0c0"
                            >Register</v-btn
                          >
                          <v-btn
                            class="mb-2"
                            hide-details
                            style="background-color: #c0c0c0"
                            >Active</v-btn
                          >
                          <v-btn
                            class="mb-2"
                            hide-details
                            style="background-color: #c0c0c0"
                            >Buyer engaged</v-btn
                          >
                          <v-btn
                            class="mb-2"
                            hide-details
                            style="background-color: #e6312c"
                            >Inactive</v-btn
                          >
                        </div>
                      </v-col>
                      <v-col cols="6">
                        <div class="mb-2" style="font-weight: bold">
                          Change state to:
                        </div>
                        <div
                          style="
                            display: flex;
                            flex-direction: column;
                            border-radius: 10px;
                            padding: 10px;
                            border: 1px solid #d0d0d0;
                          "
                        >
                          <div class="mb-2" style="font-weight: 500">
                            Current State
                          </div>
                          <v-row class="rowContainerWrapper">
                            <v-col
                              class="pa-0"
                              style="display: flex; flex-direction: column"
                            >
                              <v-btn
                                class="mb-2"
                                hide-details
                                style="background-color: #f9c05d"
                                >Pending</v-btn
                              >
                              <v-btn
                                class="mb-2"
                                hide-details
                                style="background-color: #c0c0c0"
                                >Ready to sell</v-btn
                              >
                              <v-btn
                                class="mb-2"
                                hide-details
                                style="background-color: #bfff88"
                                >Sale confirm</v-btn
                              >
                            </v-col>
                            <v-col
                              class="pa-0 pl-2"
                              style="display: flex; flex-direction: column"
                            >
                              <v-btn
                                class="mb-2"
                                hide-details
                                style="background-color: #ffd829"
                                >Trans - Pending</v-btn
                              >
                              <v-btn
                                class="mb-2"
                                hide-details
                                style="background-color: #0c6e2b"
                                >Trans - Completed</v-btn
                              >
                              <v-btn
                                class="mb-2"
                                hide-details
                                style="background-color: #c0c0c0"
                                >Register</v-btn
                              >
                              <v-btn
                                class="mb-2"
                                hide-details
                                style="background-color: #cdf8f9"
                                >Register - Under buyer</v-btn
                              >
                            </v-col>
                          </v-row>
                        </div>
                      </v-col>
                    </v-row>
                  </div>
                </div>
                <div v-else>
                  <div>
                    Press <v-icon>mdi-plus</v-icon> to add new entry or Click an
                    entry to view its full details
                  </div>
                  <div>
                    Example of an Entry :
                    <div style="border: gainsboro solid 1px" class="pa-2">
                      <div class="d-flex align-center justify-space-between">
                        <div>
                          <span>2021-09-01</span> ->
                          <span>{{ CommunicationTrailStateEnums.PROMO }} - 1</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
  </div>
</template>

<script>
import { CommunicationTrailStateEnums } from "@/commons/enums";
export default {
    data() {
        return {
          CommunicationTrailStateEnums,
          communicationTrailData: [
            {
              date: "2021-09-01",
              message: `${CommunicationTrailStateEnums.PROMO} - 1`,
            },
            {
              date: "2021-09-01",
              message: `${CommunicationTrailStateEnums.SELLER} - 1`,
            },
            {
              date: "2021-09-01",
              message: `${CommunicationTrailStateEnums.OFFER_ACCEPT} - 1`,
            },
          ],
    
          selectedCommunicationTrailEntry: null,
          newCommunicationTrailEntry: null,
          newEntryUserType: CommunicationTrailStateEnums.SELLER,
        };
      },
    props: {
        activeTab: String,
        tabType: Object
    },
    methods: {
        addNewCommunicationTrailEntry() {
          this.selectedCommunicationTrailEntry = null;
          this.newCommunicationTrailEntry = {
            date: new Date(),
            message: `${CommunicationTrailStateEnums.PROMO} - 1`,
          };
        },
    }

}
</script>

<style>

</style>