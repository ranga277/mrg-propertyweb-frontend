<template>
  <v-row class="rowContainerWrapper" style="display: flex; flex: 1 0 auto">
    <v-card
      class="pa-2"
      style="display: flex; flex-direction: column; width: 100%"
      flat
      color="transparent"
    >
      <!-- <v-row
        class="rowContainerWrapper mt-2"
        style="background-color: #f9fafc; flex: 0"
      >
        <v-col class="pb-2">
          <span class="font-weight-black pr-2"> City/State </span>
          <span> Kandy </span>
        </v-col>
        <v-col class="pb-2">
          <span class="font-weight-black pr-2"> Location/map </span>
          <span> Link </span>
        </v-col>
        <v-col class="pb-2">
          <span class="font-weight-black pr-2"> State </span>
          <span> Register </span>
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper mb-2"
        style="background-color: #f9fafc; flex: 0"
      >
        <v-col class="pt-0">
          <span class="font-weight-black pr-2"> Property Type </span>
          <span> House </span>
        </v-col>
        <v-col class="pt-0">
          <span class="font-weight-black pr-2"> Sales Division </span>
          <span> Rent </span>
        </v-col>
        <v-col class="pt-0">
          <span class="font-weight-black pr-2"> Price </span>
          <span> 100k/month </span>
        </v-col>
      </v-row> -->
      <div
        class="main-v-card-border-color-class"
        :style="{
    borderRadius: '10px',
    backgroundColor: (propertyDetailObj.status === 'READY_TO_SELL' && (propertyDetailObj.commissionAgreementStatus !== 'Signed'  || !propertyDetailObj.propertyInspectionStatus || !propertyDetailObj.propertyGrade || !propertyDetailObj.locationVerified)) ? '#FFCCCC' : 'white'
  }"
        v-if="!showOnlySubTabs"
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
            style="
              font-weight: bold;
              display: flex;
              align-items: center;
              gap: 5px;
              justify-content: space-between;
              flex: 1 0 auto;
            "
            class="px-3 pt-3"
            :class="!showDetails ? 'pb-3' : ''"
          >
            <div
              style="
                display: flex;
                gap: 3%;
                align-items: center;
                flex: 1 0 auto;
              "
            >
              <div>
                {{
                  propertyDetailObj.propertyId
                    ? "Property Information" +
                      " - " +
                      propertyDetailObj.propertyId
                    : "Property Information"
                }}
              </div>
              <div
                v-if="
                  propertyDetailObj.referencePropertyId &&
                  propertyDetailObj.application == 'House @ Land Value'
                "
              >
                ->
              </div>
              <div
                :style="{ color: primaryColor }"
                v-if="
                  propertyDetailObj.referencePropertyId &&
                  propertyDetailObj.application == 'House @ Land Value'
                "
              >
                {{
                  propertyDetailObj.referencePropertyId &&
                  propertyDetailObj.application == "House @ Land Value"
                    ? "Related Land Property ID" +
                      " - " +
                      propertyDetailObj.referencePropertyId
                    : ""
                }}
              </div>
            </div>

            <v-btn
              @click="
                getCommonWithGated(
                  CommonEnums.USER_GUIDE_DOC,
                  CommonEnums.PROPERTY_SELECTION_CRITERIA
                )
              "
              color="primary"
              variant="text"
              density="compact"
              class="px-1"
            >
              <span class="text-decoration-underline">
                Property Selection Criteria
              </span>
            </v-btn>
            <v-btn
              @click="
                getCommonWithGated(
                  CommonEnums.USER_GUIDE_DOC,
                  CommonEnums.DATA_VERIFICATION_PROCESS
                )
              "
              color="primary"
              variant="text"
              density="compact"
              class="px-1"
            >
              <span class="text-decoration-underline">
                Data Verification Process
              </span>
            </v-btn>
            <v-btn
              @click="
                getCommonWithGated(
                  CommonEnums.USER_GUIDE_DOC,
                  CommonEnums.COMPANY_INTRODUCTION_CRITERIA
                )
              "
              color="primary"
              variant="text"
              density="compact"
              class="px-1"
            >
              <span class="text-decoration-underline">
                Company Introduction Criteria
              </span>
            </v-btn>

            <v-icon
              v-if="propertyDetailObj.keyIsAvailable"
              color="white"
              size="20"
              style="
                background-color: red;
                border-radius: 50%;
                padding: 15px;
                margin-right: 3%;
              "
              >mdi-key</v-icon
            >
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
          <div
            style="display: flex; flex-direction: row"
            class="pt-2 px-3 pb-3"
          >
            <div
              style="
                display: flex;
                flex-direction: column;
                gap: 3px;
                width: 50%;
              "
            >
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0" cols="12" md="5">
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Seller Name</div>
                  </v-row>
                </v-col>
                <v-col class="pa-0" cols="12" md="7">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div class="info-text">
                      :
                      {{
                        propertyDetailObj.sellerId
                          ?  propertyDetailObj.sellerType == "PERSONAL" ? propertyDetailObj.sellerSalutation + propertyDetailObj.sellerName : propertyDetailObj.sellerName
                          : "---"
                      }}
                    </div>
                  </v-row>
                </v-col>
              </v-row>
              
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0" cols="12" md="5">
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">City / Town</div>
                  </v-row>
                </v-col>
                <v-col class="pa-0" cols="12" md="7">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div class="info-text">
                      :
                      {{
                        propertyDetailObj.locationCity
                          ? propertyDetailObj.locationCity
                          : "---"
                      }}
                    </div>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0" cols="12" md="5">
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Location/map :</div>
                  </v-row>
                </v-col>
                <v-col class="pa-0" cols="12" md="7">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div class="info-text">
                      <!-- {{
                          propertyDetailObj.province &&
                          propertyDetailObj.district &&
                          propertyDetailObj.locationCity &&
                          propertyDetailObj.dsDivision
                            ? getLocation(propertyDetailObj)
                            : "---"
                        }} -->
                      :
                      <v-btn
                        :color="primaryColor"
                        @click="viewLocation"
                        variant="outlined"
                        density="compact"
                      >
                        View
                        <v-icon class="ml-2">mdi-map-marker</v-icon>
                      </v-btn>
                    </div>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0" cols="12" md="5">
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Price</div>
                  </v-row>
                </v-col>
                <v-col class="pa-0" cols="12" md="7">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div class="info-text">
                      :
                      {{
                        setBudget(
                          propertyDetailObj.rentOrSell,
                          propertyDetailObj
                        ) > 0
                          ? getWithCommas(
                              setBudget(
                                propertyDetailObj.rentOrSell,
                                propertyDetailObj
                              )
                            )
                          : "---"
                      }}
                    </div>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0" cols="12" md="5">
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Commission Agreement Status</div>
                  </v-row>
                </v-col>
                <v-col class="pa-0" cols="12" md="7">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div
                      class="info-text"
                      v-if="
                        propertyDetailObj.commissionAgreementStatus &&
                        propertyDetailObj.commissionAgreementStatus == 'Sent'
                      "
                    >
                      : Sent
                    </div>
                    <div
                      class="info-text"
                      v-else-if="
                        propertyDetailObj.commissionAgreementStatus &&
                        propertyDetailObj.commissionAgreementStatus ==
                          'Informed'
                      "
                    >
                      :
                      {{
                        "Sent -> Informed " +
                        (propertyDetailObj.commissionAgreementInformedMethod
                          ? "(" +
                            propertyDetailObj.commissionAgreementInformedMethod +
                            ")"
                          : "")
                      }}
                    </div>
                    <div
                      class="info-text"
                      v-else-if="
                        propertyDetailObj.commissionAgreementStatus &&
                        propertyDetailObj.commissionAgreementStatus == 'Signed'
                      "
                    >
                      :
                      {{
                        "Sent -> Informed " +
                        (propertyDetailObj.commissionAgreementInformedMethod
                          ? "(" +
                            propertyDetailObj.commissionAgreementInformedMethod +
                            ")"
                          : "") +
                        " -> Signed"
                      }}
                    </div>
                    <div class="info-text" v-else>: ---</div>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0" cols="12" md="5">
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Property Inspection Status</div>
                  </v-row>
                </v-col>
                <v-col class="pa-0" cols="12" md="7">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div class="info-text">
                      :
                      {{
                        propertyDetailObj.propertyInspectionStatus
                          ? propertyDetailObj.propertyInspectionStatus
                          : "---"
                      }}
                    </div>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0" cols="12" md="5">
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Source Type</div>
                  </v-row>
                </v-col>
                <v-col class="pa-0" cols="12" md="7">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div class="info-text">
                      :
                      {{
                          propertyDetailObj.sourceType ? propertyDetailObj.sourceType : "---"
                        }}
                    </div>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0" cols="12" md="5">
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Created At</div>
                  </v-row>
                </v-col>
                <v-col class="pa-0" cols="12" md="7">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div class="info-text">
                      :
                      {{ getReadableDateTime(propertyDetailObj.createdAt) }}
                    </div>
                  </v-row>
                </v-col>
              </v-row>
            </div>

            <div style="display: flex; flex-direction: column; width: 50%">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0" cols="12" md="5">
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Seller Mobile</div>
                  </v-row>
                </v-col>
                <v-col class="pa-0" cols="12" md="7">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div class="info-text">
                      :
                      {{
                        propertyDetailObj.sellerId
                          ? propertyDetailObj.sellerMobile
                          : "---"
                      }}
                    </div>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0" cols="12" md="5">
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Property Grade</div>
                  </v-row>
                </v-col>
                <v-col class="pa-0" cols="12" md="7">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <template v-if="propertyDetailObj.propertyClass === PropertyTypeEnums.HOUSE">
                      : <StarRatingComponent v-model="propertyDetailObj.propertyGrade" :disabled="true" />
                    </template>

                    <div class="info-text" v-else>
                      :
                      {{
                        propertyDetailObj.propertyGrade
                          ? propertyDetailObj.propertyGrade
                          : "---"
                      }}
                    </div>
                  </v-row>
                </v-col>
              </v-row>

              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0" cols="12" md="5">
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Promotional Deadline</div>
                  </v-row>
                </v-col>
                <v-col class="pa-0" cols="12" md="7">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div class="info-text">
                      <span
                        >: {{ formatPromotionDate(promotionDeadline) }}</span
                      >
                      <span style="color: #93211c">
                        ({{ getDaysLeft(promotionDeadline) }})</span
                      >
                    </div>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0" cols="12" md="5">
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Promotional Target Budget</div>
                  </v-row>
                </v-col>
                <v-col class="pa-0" cols="12" md="7">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div class="info-text">
                      :
                      {{
                        promotionBudget > 0
                          ? getWithCommas(promotionBudget)
                          : "---"
                      }}
                    </div>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0" cols="12" md="5">
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Promotional Total Cost</div>
                  </v-row>
                </v-col>
                <v-col class="pa-0" cols="12" md="7">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div class="info-text">
                      : {{ getWithCommas(fullPromotionTotal) }}
                      <!-- {{
                          propertyDetailObj.promotionalTargetBudget > 0
                            ? getWithCommas(propertyDetailObj.promotionalTargetBudget)
                            : "---"
                        }} -->
                    </div>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
                v-if="propertyDetailObj.sourceType == 'Referral' ? true : false"
              >
                <v-col class="pa-0" cols="12" md="5">
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Referral Name</div>
                  </v-row>
                </v-col>
                <v-col class="pa-0" cols="12" md="7">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div class="info-text">
                      :
                      {{
                          propertyDetailObj.sourceData.name ? propertyDetailObj.sourceData.name : "---"
                        }}
                    </div>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0" cols="12" md="5">
                  <v-row class="rowContainerWrapper">
                    <div class="info-header">Updated At</div>
                  </v-row>
                </v-col>
                <v-col class="pa-0" cols="12" md="7">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div class="info-text">
                      :
                      
                      {{ propertyDetailObj.updatedAt == 0 ? '---' : getReadableDateTime(propertyDetailObj.updatedAt) }}
                    </div>
                  </v-row>
                </v-col>
              </v-row>

              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0" cols="12" md="5"></v-col>
                <v-col class="pa-0" cols="12" md="7"></v-col>
              </v-row>
            </div>
          </div>
        </div>
      </div>
      <!-- {{ selectedProperty }} -->
      <div
        class="main-v-card-border-color-class pa-2 mt-2"
        style="
          border-radius: 10px;
          background-color: white;
          display: flex;
          flex-direction: column;
          flex: 1 0 auto;
        "
      >
        <div
          v-if="
            !showOnlySubTabs &&
            propertyDetailObj.status != PropertyStatusEnums.INCOMPLETED
          "
          style="
            display: flex;
            justify-content: center;
            align-items: center;
            position: relative;
          "
        >
          <div>
            <v-tabs v-model="activeTab" :items="tabs" :color="primaryColor">
              <template v-slot:tab="{ item }">
                <v-tab
                  :disabled="
                    item.value == tabType.PROPERTY_DOCS &&
                    propertyDetailObj.status == PropertyStatusEnums.REGISTERED || isUnsavedPromotion
                  "
                  :value="item.value"
                  @click="changeTab(item.value)"
                  density="compact"
                  height="25"
                  style="
                    border-bottom: 0.9px;
                    border-bottom-color: #666666;
                    border-bottom-style: solid;
                  "
                >
                  <div class="d-flex flex-column">
                    <span>{{ item.name }}</span>
                  </div>
                </v-tab>
              </template>
            </v-tabs>
          </div>
          <!-- Online Status-->
          <v-tooltip
            :text="
              userEmail ? userEmail : 'Please sign into your google account'
            "
            location="bottom"
          >
            <template #activator="{ props }">
              <div class="btn-online-status" v-bind="props">
                <v-icon :color="backgroundColor">mdi-account</v-icon>
              </div>
            </template>
          </v-tooltip>
        </div>

        <div
          style="
            display: flex;
            justify-content: center;
            align-items: center;
            height: 25px;
          "
          v-if="
            activeTab != tabType.COMMUNICATION_TRAIL &&
            activeTab != tabType.STATE_CHANGE &&
            activeTab != tabType.PROMOTIONS &&
            activeTab != tabType.SALES_AGREEMENT &&
            propertyDetailObj.status != PropertyStatusEnums.INCOMPLETED
          "
        >
          <div>
            <v-tabs
              :color="primaryColor"
              v-model="activeSubTab"
              :items="subTabs"
            >
              <template v-slot:tab="{ item }">
                <v-tab
                  :disabled="
                    (item.value == 'IMAGES' || item.value == 'VIDEOS') &&
                    propertyDetailObj.status == PropertyStatusEnums.REGISTERED
                  "
                  :value="item.value"
                  @click="changeSubTab(item.value)"
                  density="compact"
                  height="25"
                  style="
                    border-bottom: 0.9px;
                    border-bottom-color: #666666;
                    border-bottom-style: solid;
                  "
                >
                  <div class="d-flex flex-column">
                    <span>{{ item.name }}</span>
                  </div>
                </v-tab>
              </template>
            </v-tabs>
          </div>
        </div>

        <PropertyDocsPredefinedComponent
          :activeTab="activeSubTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
        />
        <PropertyInfoComponent
          :activeTab="activeSubTab"
          :tabType="tabType"
          :isPublic="isPublic"
          :scrollNotNeeded="scrollNotNeeded"
          :isBuyerRequirementMode="isBuyerRequirementMode"
          :propertyDetailObj="propertyDetailObj"
          :propertyProjectDetailObj="propertyProjectDetailObj"
          :hideContactInfo="true"
        />
        <CommunicationTrailComponent
          :activeTab="activeTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
          :isPublic="isPublic"
          :isBuyerRequirementMode="isBuyerRequirementMode"
          @logged-in="handleGoogleLogin"
        />
        <PropertyImagesComponent
          :activeTab="activeSubTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
          :showOnlySubTabs="showOnlySubTabs"
          :isBuyerRequirementMode="isBuyerRequirementMode"
        />
        <PropertyVideosComponent
          :activeTab="activeSubTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
          :showOnlySubTabs="showOnlySubTabs"
          :isBuyerRequirementMode="isBuyerRequirementMode"
        />
        <PropertyDocsAdditonalComponent
          :activeTab="activeSubTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
          @logged-in="handleGoogleLogin"
        />
        <PropertyStateChangeComponent
          :activeTab="activeTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
          :isPublic="isPublic"
          :isBuyerRequirementMode="isBuyerRequirementMode"
        />
        <PromotionsComponent
          :activeTab="activeTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
          :pid="propertyDetailObj.pid"
          :isPublic="isPublic"
          :isBuyerRequirementMode="isBuyerRequirementMode"
          :propertyProjectDetailObj="propertyProjectDetailObj"
          @update-total="updateTotal"
          @logged-in="handleGoogleLogin"
        />
        <SalesAgreemenComponent
          :activeTab="activeTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
          @logged-in="handleGoogleLogin"
        />
      </div>
    </v-card>
  </v-row>
  <ViewAcceptableLocationDialog
    :title="'View Property Location'"
    :isRadiusInputAvailable="false"
    :showLocationsDialog="showLocationsDialog"
    :locationPinsLimit="1"
    :selectedLocationObj="selectedLocationObj"
    @close-dialog-view-location="closeViewLocationsDialog"
  />

  <!-- <v-dialog
    v-model="showCriteriaDialog"
    max-width="800"
    persistent
    hide-overlay
  >
    <v-card>
      <v-card-title class="headline">
        {{ criteriaText.name }}
      </v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="12">
            <v-textarea
              v-model="criteriaText.body"
              label="Criteria"
              density="compact"
              variant="outlined"
              bg-color="white"
              readonly
              rows="5"
              hide-details
            ></v-textarea>
          </v-col>
        </v-row>
        <v-row>
          <div class="pa-5">
            <div v-html="text"></div>
          </div>
        </v-row>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>

        <v-btn color="blue darken-1" text @click="showCriteriaDialog = false">
          Close
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog> -->
  <RichTextEditorPopup
    v-model="showCriteriaDialog"
    :items="criteriaData"
    :documentType="RichTextEditorEnums.DOCUMENT_VIEW"
    :readOnlyEditor="true"
  />
</template>

<script>
import PropertyInfoComponent from "./PropertyInfoComponent.vue";
import PropertyDocsPredefinedComponent from "./PropertyDocsPredefinedComponent.vue";
import CommunicationTrailComponent from "./CommunicationTrailComponent.vue";
import PropertyImagesComponent from "./PropertyImagesComponent.vue";
import PropertyVideosComponent from "./PropertyVideosComponent.vue";
import PropertyDocsAdditonalComponent from "./PropertyDocsAdditonalComponent.vue";
import PropertyStateChangeComponent from "./PropertyStateChangeComponent.vue";
import PromotionsComponent from "./PromotionsComponent.vue";
import SalesAgreemenComponent from "./SalesAgreemenComponent.vue";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import EventBus from "@/commons/EventBus";
import { mapActions } from "vuex";
import Service from "@/services/api.service";
import { CommonEnums } from "@/commons/enums";
import RichTextEditorPopup from "./CommunicationTrail/popups/RichTextEditorPopup.vue";

import {
  PropertyStatusEnums,
  PropertyTypeEnums,
  UserRoleEnums,
  RichTextEditorEnums,
} from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";
import ViewAcceptableLocationDialog from "@/components/ViewAcceptableLocationDialog.vue";
import StarRatingComponent from "../utils/StarRatingComponent.vue";

export default {
  data() {
    return {
      PropertyStatusEnums,
      RichTextEditorEnums,
      PropertyTypeEnums,
      propertyDetailObj: {},
      propertyProjectDetailObj: {},
      showDetails: false,
      activeTab: "",
      tabType: {
        PROPERTY_DOCS: "PROPERTY_DOCS",
        PROPERTY_INFO: "PROPERTY_INFO",
        COMMUNICATION_TRAIL: "COMMUNICATION_TRAIL",
        PREDEFINED: "PREDEFINED",
        ADDITIONAL: "ADDITIONAL",
        INFO: "INFO",
        IMAGES: "IMAGES",
        VIDEOS: "VIDEOS",
        STATE_CHANGE: "STATE_CHANGE",
        PROMOTIONS: "PROMOTIONS",
        SALES_AGREEMENT: "SALES_AGREEMENT",
      },
      tabs: [
        // {
        //   name: "Communication Trail",
        //   value: "COMMUNICATION_TRAIL",
        // },
        // {
        //   name: "Property Docs",
        //   value: "PROPERTY_DOCS",
        // },
        // {
        //   name: "Property Info",
        //   value: "PROPERTY_INFO",
        // },
        // {
        //   name: "Change Status",
        //   value: "STATE_CHANGE",
        // },
        // {
        //   name: "Promotions",
        //   value: "PROMOTIONS",
        // },
      ],
      activeSubTab: "",
      subTabs: [],
      primaryColor: ColorVariables.mainTxtColor,
      showLocationsDialog: false,
      selectedLocationObj: {},

      CommonEnums,
      showCriteriaDialog: false,
      criteriaText: "",
      criteriaData: [],
      selectedCriteriaType: "",
      fullPromotionTotal: 0,
      promotionDeadline: 0,
      promotionBudget: 0,
      loggedIn: sessionStorage.getItem("loggedIn") === "true",
      userEmail: "",
      isUnsavedPromotion: false,
    };
  },

  components: {
    PropertyInfoComponent,
    PropertyDocsPredefinedComponent,
    CommunicationTrailComponent,
    PropertyImagesComponent,
    PropertyVideosComponent,
    PropertyDocsAdditonalComponent,
    PropertyStateChangeComponent,
    PromotionsComponent,
    ViewAcceptableLocationDialog,
    SalesAgreemenComponent,
    RichTextEditorPopup,
    StarRatingComponent
  },
  props: {
    selectedProperty: Object,
    initSelectedTab: String,
    showOnlySubTabs: Boolean,
    isPublic: Boolean,
    scrollNotNeeded: Boolean,
    isBuyerRequirementMode: Boolean,
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
    backgroundColor() {
      return this.loggedIn ? "green" : "grey";
    },
  },
  created() {
    if (this.initSelectedTab && this.isPublic) {
      this.changeTab(this.initSelectedTab);
    }
    this.propertyDetailObj = {};
    this.propertyProjectDetailObj = {};
    if (Object.keys(this.selectedProperty).length > 0) {
      // switch (this.selectedProperty.propertyClass) {
      //   case PropertyTypeEnums.APARTMENT:
      //     this.getApartment(this.selectedProperty.pid);
      //     break;
      //   case PropertyTypeEnums.HOUSE:
      //     this.getHouse(this.selectedProperty.pid);
      //     break;
      //   case PropertyTypeEnums.COMMERCIAL_PROPERTY:
      //     break;
      //   case PropertyTypeEnums.LAND:
      //     break;

      //   default:
      //     break;
      // }
      if (this.isPublic) {
        this.getPublicPropertyDetails(this.selectedProperty.pid);
      } else {
        this.getProperty(this.selectedProperty.pid);
      }
    }
  },
  mounted() {
    EventBus.on(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.on(
      "Unsaved-changes",
      this.unsavedPromotionAlert
    );
  },
  beforeUnmount() {
    EventBus.off(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.off(
      "Unsaved-changes",
      this.UnsavedPromotionAlert
    );
  },
  watch: {
    selectedProperty: function (val) {
      this.propertyDetailObj = {};
      this.propertyProjectDetailObj = {};
      if (Object.keys(val).length > 0) {
        // switch (val.propertyClass) {
        //   case PropertyTypeEnums.APARTMENT:
        //     this.getApartment(val.pid);
        //     break;
        //   case PropertyTypeEnums.HOUSE:
        //     this.getHouse(val.pid);
        //     break;
        //   case PropertyTypeEnums.COMMERCIAL_PROPERTY:
        //     break;
        //   case PropertyTypeEnums.LAND:
        //     break;

        //   default:
        //     break;
        // }
        if (this.isPublic) {
          this.getPublicPropertyDetails(val.pid);
        } else {
          this.getProperty(val.pid);
        }
      }
    },
  },
  methods: {
    ...mapActions(["setProcessing"]),
    handleGoogleLogin(loggedIn) {
      this.loggedIn = loggedIn;
      this.userEmail = sessionStorage.getItem("userEmail");
    },
    viewLocation() {
      var obj = {};
      obj.lat = this.propertyDetailObj.locationLatitude;
      obj.latitude = this.propertyDetailObj.locationLatitude;
      obj.lng = this.propertyDetailObj.locationLongitude;
      obj.longitude = this.propertyDetailObj.locationLongitude;
      obj.cities = [];
      obj.cities.push(this.propertyDetailObj.locationCity);
      obj.province = this.propertyDetailObj.province;
      obj.district = this.propertyDetailObj.district;
      obj.dsDivision = this.propertyDetailObj.dsDivision;
      obj.sortIndex = 0;
      this.selectedLocationObj = obj;
      this.showLocationsDialog = true;
    },
    closeViewLocationsDialog() {
      this.showLocationsDialog = false;
      this.selectedLocationObj = {};
    },
    getLocation(obj) {
      if (obj.province && obj.district && obj.locationCity && obj.dsDivision) {
        return (
          obj.province +
          ", " +
          obj.district +
          " District, " +
          obj.locationCity +
          " City, " +
          obj.dsDivision +
          " District Secretory Division"
        );
      } else return "";
    },
    setBudget(searchedTransactionType, item) {
      var returnBudget = 0;
      switch (searchedTransactionType) {
        case "SELL":
          returnBudget =
            Object.keys(item.sellInformation).length > 0
              ? item.sellInformation.price
              : 0;
          break;
        case "RENT":
          returnBudget =
            Object.keys(item.rentInformation).length > 0
              ? item.rentInformation.rentFee
              : 0;
          break;

        default:
          break;
      }
      return returnBudget;
    },
    setMainTabs(propertyDetailObj) {
      if (Object.keys(propertyDetailObj).length > 0) {
        if (
          Object.keys(propertyDetailObj).length > 0 &&
          this.checkUserPermissions([
            UserRoleEnums.BDE,
            UserRoleEnums.FRANCHISEE,
          ])
        ) {
          if (this.getUserDetails.transactionType == "RENT") {
            if (propertyDetailObj.rentAgentId == this.getUser.id) {
              this.tabs = [
                {
                  name: "Communication Trail",
                  value: "COMMUNICATION_TRAIL",
                },
                {
                  name: "Property Docs",
                  value: "PROPERTY_DOCS",
                },
                {
                  name: "Property Info",
                  value: "PROPERTY_INFO",
                },
                {
                  name: "Change Status",
                  value: "STATE_CHANGE",
                },
                {
                  name: "Promotions",
                  value: "PROMOTIONS",
                },
                {
                  name: "Commission Agreement",
                  value: "SALES_AGREEMENT",
                },
              ];
              this.activeTab = this.initSelectedTab
                ? this.initSelectedTab
                : "PROPERTY_INFO";
              if (this.activeTab) {
                this.changeTab(this.activeTab);
              }
            } else {
              this.tabs = [
                // {
                //   name: "Communication Trail",
                //   value: "COMMUNICATION_TRAIL",
                // },
                {
                  name: "Property Docs",
                  value: "PROPERTY_DOCS",
                },
                {
                  name: "Property Info",
                  value: "PROPERTY_INFO",
                },
                {
                  name: "Change Status",
                  value: "STATE_CHANGE",
                },
                {
                  name: "Promotions",
                  value: "PROMOTIONS",
                },
              ];
              this.activeTab = this.initSelectedTab
                ? this.initSelectedTab
                : "PROPERTY_DOCS";
              if (this.activeTab) {
                this.changeTab(this.activeTab);
              }
            }
          } else if (this.getUserDetails.transactionType == "SELL") {
            if (propertyDetailObj.sellAgentId == this.getUser.id) {
              this.tabs = [
                {
                  name: "Communication Trail",
                  value: "COMMUNICATION_TRAIL",
                },
                {
                  name: "Property Docs",
                  value: "PROPERTY_DOCS",
                },
                {
                  name: "Property Info",
                  value: "PROPERTY_INFO",
                },
                {
                  name: "Change Status",
                  value: "STATE_CHANGE",
                },
                {
                  name: "Promotions",
                  value: "PROMOTIONS",
                },
                {
                  name: "Commission Agreement",
                  value: "SALES_AGREEMENT",
                },
              ];
              this.activeTab = this.initSelectedTab
                ? this.initSelectedTab
                : "PROPERTY_INFO";
              if (this.activeTab) {
                this.changeTab(this.activeTab);
              }
            } else {
              this.tabs = [
                // {
                //   name: "Communication Trail",
                //   value: "COMMUNICATION_TRAIL",
                // },
                {
                  name: "Property Docs",
                  value: "PROPERTY_DOCS",
                },
                {
                  name: "Property Info",
                  value: "PROPERTY_INFO",
                },
                {
                  name: "Change Status",
                  value: "STATE_CHANGE",
                },
                {
                  name: "Promotions",
                  value: "PROMOTIONS",
                },
              ];
              this.activeTab = this.initSelectedTab
                ? this.initSelectedTab
                : "PROPERTY_DOCS";
              if (this.activeTab) {
                this.changeTab(this.activeTab);
              }
            }
          }
        } else {
          if (Object.keys(propertyDetailObj).length > 0) {
            this.tabs = [
              ...(this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
                ? []
                : [
                    {
                      name: "Communication Trail",
                      value: "COMMUNICATION_TRAIL",
                    },
                  ]),
              {
                name: "Property Docs",
                value: "PROPERTY_DOCS",
              },
              {
                name: "Property Info",
                value: "PROPERTY_INFO",
              },
              ...(this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
                ? []
                : [
                    {
                      name: "Change Status",
                      value: "STATE_CHANGE",
                    },
                  ]),

              ...(this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
                ? []
                : [
                    {
                      name: "Promotions",
                      value: "PROMOTIONS",
                    },
                  ]),
              ...(this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
                ? []
                : [
                    {
                      name: "Commission Agreement",
                      value: "SALES_AGREEMENT",
                    },
                  ]),
            ];
            this.activeTab = this.initSelectedTab
              ? this.initSelectedTab
              : this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
              ? "PROPERTY_DOCS"
              : "PROPERTY_INFO";
            if (this.activeTab) {
              this.changeTab(this.activeTab);
            }
          } else {
            this.tabs = [];
          }
        }
      } else {
        this.tabs = [];
      }
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    closeNavigationDrawer() {
      this.activeTab = "PROPERTY_INFO";
      this.activeSubTab = "";
      this.subTabs = [];
      this.propertyDetailObj = {};
      this.propertyProjectDetailObj = {};
      this.showDetails = true;
    },
    getPublicPropertyDetails(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getPublicPropertyDetails(
        options,
        (response) => {
          this.propertyDetailObj = response.data;

          if (this.propertyDetailObj.status != PropertyStatusEnums.INCOMPLETED)
            this.setMainTabs(this.propertyDetailObj);
          else {
            this.tabs = [
              {
                name: "Property Info",
                value: "PROPERTY_INFO",
              },
            ];
            this.activeTab = "PROPERTY_INFO";
            if (this.activeTab) {
              this.changeTab(this.activeTab);
            }
          }
          EventBus.emit("property-detail-obj-emitted", this.propertyDetailObj);
          if (
            this.propertyDetailObj.projectId &&
            this.propertyDetailObj.propertyClass == PropertyTypeEnums.APARTMENT
          )
            this.getPublicApartmentProject(this.propertyDetailObj.projectId);
          this.setProcessing(false);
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
    getProperty(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getProperty(
        options,
        (response) => {
          this.propertyDetailObj = response.data;
          if (this.propertyDetailObj.status != PropertyStatusEnums.INCOMPLETED)
            this.setMainTabs(this.propertyDetailObj);
          else {
            this.tabs = [
              {
                name: "Property Info",
                value: "PROPERTY_INFO",
              },
            ];
            this.activeTab = "PROPERTY_INFO";
            if (this.activeTab) {
              this.changeTab(this.activeTab);
            }
          }
          EventBus.emit("property-detail-obj-emitted", this.propertyDetailObj);
          if (
            this.propertyDetailObj.projectId &&
            this.propertyDetailObj.propertyClass == PropertyTypeEnums.APARTMENT
          )
            this.getApartmentProject(this.propertyDetailObj.projectId);
          this.setProcessing(false);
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
    getApartment(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getApartment(
        options,
        (response) => {
          this.propertyDetailObj = response.data;
          if (this.propertyDetailObj.projectId)
            this.getApartmentProject(this.propertyDetailObj.projectId);
          this.setProcessing(false);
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
    getHouse(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getHouse(
        options,
        (response) => {
          this.propertyDetailObj = response.data;
          this.setProcessing(false);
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
    getPublicApartmentProject(id) {
      // this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getPublicApartmentProject(
        options,
        (response) => {
          this.propertyProjectDetailObj = response.data;
          EventBus.emit(
            "property-project-detail-obj-emitted",
            this.propertyProjectDetailObj
          );
          // this.setProcessing(false);
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          // this.setProcessing(false);
        }
      );
    },
    getApartmentProject(id) {
      // this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getApartmentProject(
        options,
        (response) => {
          this.propertyProjectDetailObj = response.data;
          EventBus.emit(
            "property-project-detail-obj-emitted",
            this.propertyProjectDetailObj
          );
          // this.setProcessing(false);
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          // this.setProcessing(false);
        }
      );
    },
    toggleDetails() {
      this.showDetails = !this.showDetails;
    },
    changeTab(type) {
      console.log("type", type);
      this.activeTab = type;
      switch (type) {
        case "PROPERTY_DOCS":
          this.subTabs = [
            {
              name: "Predifined",
              value: "PREDEFINED",
            },
            {
              name: "Additional",
              value: "ADDITIONAL",
            },
          ];
          this.activeSubTab = "PREDEFINED";
          break;

        case "PROPERTY_INFO":
          this.subTabs = [
            {
              name: "Info",
              value: "INFO",
            },
            {
              name: "Images",
              value: "IMAGES",
            },
            {
              name: "Videos",
              value: "VIDEOS",
            },
          ];
          this.activeSubTab = "INFO";
          console.log("heere");
          break;

        case "COMMUNICATION_TRAIL":
          this.subTabs = [];
          this.activeSubTab = "";
          break;

        case "STATE_CHANGE":
          this.subTabs = [];
          this.activeSubTab = "";
          break;

        case "PROMOTIONS":
          this.subTabs = [];
          this.activeSubTab = "";
          break;

        case "SALES_AGREEMENT":
          this.subTabs = [];
          this.activeSubTab = "";
          break;

        default:
          break;
      }
    },
    changeSubTab(type) {
      // console.log("subType", type);
      this.activeSubTab = type;
    },
    getWithCommas(data) {
      return CommonFunctions.numberWithCommas(data);
    },

    getCommonWithGated(type, name) {
      CommonEnums;

      this.setProcessing(true);
      const options = {
        data: {
          type: type,
        },
      };

      Service.getCommonWithGated(
        options,
        (response) => {
          this.setProcessing(false);

          if (response.data && response.data.length > 0) {
            if (type === CommonEnums.USER_GUIDE_DOC) {
              for (let i = 0; i < response.data.length; i++) {
                if (name === response.data[i].name) {
                  this.criteriaText = response.data[i].value.contentText;
                  this.criteriaData = [`${response.data[i].value.content}`];
                  this.selectedCriteriaType = name;
                  this.showCriteriaDialog = true;
                }
              }
            }
          }
          // this.commonWithGated = response.data;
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
    formatPromotionDate(epoch) {
      if (!epoch) return "---";

      const deadlineDate = new Date(epoch * 1000);
      const currentDate = new Date();

      deadlineDate.setHours(0, 0, 0, 0);
      currentDate.setHours(0, 0, 0, 0);

      // Calculate the time difference in days
      const diffTime = Math.floor(
        (deadlineDate - currentDate) / (1000 * 60 * 60 * 24)
      );

      // Format date as DD/MM/YY
      const formattedDate = deadlineDate.toLocaleDateString("en-US", {
        month: "2-digit",
        day: "2-digit",
        year: "2-digit",
      });

      if (diffTime == 1) {
        return `${formattedDate}`;
      } else if (diffTime > 1) {
        return `${formattedDate}`;
      } else if (diffTime == -1) {
        return `${formattedDate} `;
      } else if (diffTime < -1) {
        return `${formattedDate}`;
      } else {
        return `${formattedDate}`;
      }
    },

    getDaysLeft(epoch) {
      if (!epoch) return "---";

      const deadlineDate = new Date(epoch * 1000);
      const currentDate = new Date();

      deadlineDate.setHours(0, 0, 0, 0);
      currentDate.setHours(0, 0, 0, 0);

      // Calculate the time difference in days
      const diffTime = Math.floor(
        (deadlineDate - currentDate) / (1000 * 60 * 60 * 24)
      );

      if (diffTime == 1) {
        return `${diffTime} day left`;
      } else if (diffTime > 1) {
        return `${diffTime} days left`;
      } else if (diffTime == -1) {
        return `${Math.abs(diffTime)} day ago`;
      } else if (diffTime < -1) {
        return `${Math.abs(diffTime)} days ago`;
      } else {
        return `Today`;
      }
    },

    updateTotal(value) {
      console.log("Total cost", value);
      this.fullPromotionTotal = value.totalCost;
      this.promotionBudget = value.promotionBudget;
      this.promotionDeadline = value.promotionDeadline;
    },

    getReadableDateTime(timestamp) {
      // const commonFunctions = new CommonFunctions();
      return CommonFunctions.getReadableDateTime(timestamp);
    },
    unsavedPromotionAlert(value) {
      console.log("unsavedPromotionAlert", value);
      this.isUnsavedPromotion = value;
    },
  },
};
</script>

<style scoped>
.selectedTab {
  background-color: white !important;
  /* border: 1px solid #0b2f74 !important; */
  border-radius: 10px !important;
  color: black;
}

.selectedNewEntryUserType {
  background-color: #008b8b;
  color: white;
}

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
.btn-online-status {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 1000;
  cursor: pointer;
}
</style>
