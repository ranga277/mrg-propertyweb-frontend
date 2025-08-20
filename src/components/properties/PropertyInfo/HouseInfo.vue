<template>
  <v-col
    style="display: flex; flex-direction: column; gap: 4px"
    :style="{
      height: isBuyerRequirementMode ? 'none' : '100px',
      flex: isBuyerRequirementMode ? 'none' : '1 0 auto',
    }"
  >
    <div style="display: flex; flex-direction: column; gap: 4px">
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center; flex: 0"
      >
        <v-col class="pa-0" cols="12" md="2">
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center; gap: 10px"
          >
            <div style="display: flex; gap: 5px" class="text-label-style">
              Sales Division
            </div>
          </v-row>
        </v-col>
        <v-col class="pa-0" cols="12" md="2">
          <div>
            :
            {{
              dataObj.rentOrSell
                ? dataObj.rentOrSell == "BOTH"
                  ? "Rent or Sell"
                  : dataObj.rentOrSell == "RENT"
                  ? "Rent"
                  : dataObj.rentOrSell == "SELL"
                  ? "Sell"
                  : "Undefined"
                : "---"
            }}
            <!-- <div style="display: flex; align-items: center">
                <v-checkbox
                  class="mr-4"
                  v-model="rent"
                  density="compact"
                  label="Rent"
                  :color="primaryColor"
                  hide-details
                  readonly
                >
                </v-checkbox>
                <v-checkbox
                  v-model="sell"
                  density="compact"
                  label="Sell"
                  :color="primaryColor"
                  hide-details
                  readonly
                >
                </v-checkbox>
              </div> -->
          </div>
        </v-col>
        <v-col class="pa-0" cols="8" md="8" style="display: flex">
          <v-row
            class="rowContainerWrapper d-flex align-center"
            style="gap: 20px; align-items: center"
          >
            <v-row
              v-if="
                dataObj.rentAgentId &&
                (dataObj.rentOrSell == 'RENT' || dataObj.rentOrSell == 'BOTH')
              "
              class="rowContainerWrapper d-flex align-center"
              style="justify-content: flex-end; gap: 10px"
            >
              <div class="mr-2 text-label-style">Rent Franchisee :</div>
              <div class="text-value-style">
                {{
                  dataObj.rentAgentSalutation && dataObj.rentAgentName
                    ? dataObj.rentAgentSalutation + " " + dataObj.rentAgentName
                    : "---"
                }}
              </div>
            </v-row>
            <v-row
              v-if="
                dataObj.sellAgentId &&
                (dataObj.rentOrSell == 'SELL' || dataObj.rentOrSell == 'BOTH')
              "
              class="rowContainerWrapper d-flex align-center"
              style="justify-content: flex-end; gap: 10px"
            >
              <div class="mr-2 text-label-style">Sell Franchisee :</div>
              <div class="text-value-style">
                {{
                  dataObj.sellAgentSalutation && dataObj.sellAgentName
                    ? dataObj.sellAgentSalutation + " " + dataObj.sellAgentName
                    : "---"
                }}
              </div>
            </v-row>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">ID</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            : {{ dataObj.propertyId ? dataObj.propertyId : "---" }}
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Created At</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="4">
          <div class="text-value-style">
            : {{ getReadableDateTime(dataObj.createdAt) }}
          </div>
        </v-col>
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Updated At</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="4">
          <div class="text-value-style">
            :
            {{
              dataObj.updatedAt == 0
                ? "---"
                : getReadableDateTime(dataObj.updatedAt)
            }}
          </div>
        </v-col>
      </v-row>
      <v-row
        v-if="dataObj.propertyId?.includes('-')"
        class="rowContainerWrapper"
      >
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Available At</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-value-style">
            :
            {{
              dataObj.availableAt == 0
                ? "---"
                : getReadableDateTime(dataObj.availableAt)
            }}
          </div>
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        v-if="dataObj.sourceType == 'Referral'"
      >
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Referral Name</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            : {{ dataObj.sourceData.salutation }}
            {{ dataObj.sourceData.name ? dataObj.sourceData.name : "---" }}
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Source</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            : {{ dataObj.sourceType ? dataObj.sourceType : "---" }}
          </div>
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        v-if="dataObj.sourceType == 'Referral'"
      >
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Referral Mobile</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            :
            {{
              dataObj.sourceData.contactNumber
                ? dataObj.sourceData.contactNumber
                : "---"
            }}
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="mr-2 text-label-style">Seller Name</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <!-- <div
             class="text-value-style"
            :style="{
              color: setSeller(dataObj) == 'Private Seller' ? '#B12721' : '',
              fontWeight: setSeller(dataObj) == 'Private Seller' ? 'bold' : '',
            }"
          >
            : {{ setSeller(dataObj) }}
          </div> -->
          <div
            class="text-value-style"
            :style="{
              color: this.sellerVal == 'Private Seller' ? '#B12721' : '',
              fontWeight: this.sellerVal == 'Private Seller' ? 'bold' : '',
            }"
          >
            : {{ this.sellerVal }}
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Seller Mobile</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            :
            {{ dataObj.sellerMobile ? dataObj.sellerMobile : "---" }}
          </div>
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        v-if="
          sellerObj.otherContactNumbers &&
          sellerObj.otherContactNumbers.length >= 1
        "
      >
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Other Contact Numbers</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            <span
              v-if="
                sellerObj.otherContactNumbers &&
                sellerObj.otherContactNumbers.length >= 1 &&
                sellerObj.otherContactNumbers[0].contactNumber
              "
            >
              <template
                v-if="
                  sellerObj.otherContactNumbers[0].salutation ||
                  sellerObj.otherContactNumbers[0].name
                "
                ><span>
                  :
                  {{
                    [
                      sellerObj.otherContactNumbers[0].salutation,
                      sellerObj.otherContactNumbers[0].name,
                    ]
                      .filter(Boolean)
                      .join(" ")
                  }}-
                </span>
              </template>
              <span>{{ sellerObj.otherContactNumbers[0].contactNumber }}</span>
            </span>
            <span
              v-if="
                sellerObj.otherContactNumbers &&
                sellerObj.otherContactNumbers.length >= 2 &&
                sellerObj.otherContactNumbers[0].contactNumber
              "
            >
              <template
                v-if="
                  sellerObj.otherContactNumbers[1].salutation ||
                  sellerObj.otherContactNumbers[1].name
                "
              >
                ,
                {{
                  [
                    sellerObj.otherContactNumbers[1].salutation,
                    sellerObj.otherContactNumbers[1].name,
                  ]
                    .filter(Boolean)
                    .join(" ")
                }}-
              </template>
              {{ sellerObj.otherContactNumbers[1].contactNumber }}
            </span>
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Seller Email</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            :
            {{
              sellerObj.emails && sellerObj.emails.length >= 1
                ? sellerObj.emails[0].name
                : "---"
            }}
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div
            class="text-label-style"
            v-if="
              sellerObj.overseasNumber && sellerObj.overseasNumber.contactNumber
            "
          >
            Seller Overseas Phone No
          </div>
        </v-col>
        <v-col class="pa-0" cols="12" md="2">
          <div
            class="text-value-style"
            v-if="
              sellerObj.overseasNumber && sellerObj.overseasNumber.contactNumber
            "
          >
            : +{{ sellerObj.overseasNumber.countryCode
            }}{{ sellerObj.overseasNumber.contactNumber }}
          </div>
        </v-col>
        <v-col class="pa-0 d-flex" cols="12" md="8">
          <div
            class="text-value-style"
            v-if="
              sellerObj.overseasNumber && sellerObj.overseasNumber.contactNumber
            "
          >
            Overseas Current Time
          </div>

          <div
            class="text-value-style"
            v-if="
              sellerObj.overseasNumber && sellerObj.overseasNumber.contactNumber
            "
          >
            : <strong>{{ getOverseasCurrentTime() }}</strong>
          </div>
        </v-col>
      </v-row>

      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Seller Status</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            : {{ dataObj.ownership ? dataObj.ownership : "---" }}
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper" v-if="(dataObj.ownership == 'Joint Owners' || dataObj.ownership == 'Power of Attorney') &&
                dataObj.owners &&
                dataObj.owners.length >= 1
              ">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Owners</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div
            class="text-value-style"
            v-if="
              dataObj.owners &&
              dataObj.owners.length >= 1 &&
              dataObj.owners[0].name
            "
          >
            <div
              v-for="(item, index) in dataObj.owners"
              :key="index"
              style="margin-bottom: 4px;"
            >
              <template v-if="item.salutation || item.name">
                <span v-if="index === 0">:</span>
                <span v-if="index != 0">&nbsp;</span>
                {{ [item.salutation, item.name].filter(Boolean).join(' ') }}
              </template>

              <span v-if="item.contactNumber"> - {{ item.contactNumber }}</span>
              <span v-if="item.email"> - {{ item.email }}</span>
            </div>
          </div>

        </v-col>
      </v-row>
      <!-- <v-row
        v-if="dataObj.ownership == 'One of Owners'"
        class="rowContainerWrapper"
      >
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Owners</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            : {{ dataObj.owners ? dataObj.owners : "---" }}
          </div>
        </v-col>
      </v-row> -->
      <v-row
        v-if="dataObj.ownership == 'Power of Attorney'"
        class="rowContainerWrapper"
      >
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">notes</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            : {{ dataObj.note ? dataObj.note : "---" }}
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <v-row class="rowContainerWrapper text-label-style"> Address </v-row>
        </v-col>
        <v-col
          class="pa-0"
          cols="12"
          md="10"
          style="display: flex; gap: 10px; align-items: center"
        >
          <div class="text-value-style">
            :

            {{
              dataObj.addressAssessmentNo ||
              dataObj.addressStreetName ||
              dataObj.addressTown
                ? (dataObj.addressAssessmentNo
                    ? "No." + dataObj.addressAssessmentNo + ", "
                    : "") +
                  (dataObj.addressStreetName
                    ? dataObj.addressStreetName + ", "
                    : "") +
                  (dataObj.addressTown ? dataObj.addressTown + ". " : "")
                : "---"
            }}
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <v-row class="rowContainerWrapper text-label-style"> Location </v-row>
        </v-col>
        <v-col
          class="pa-0"
          cols="12"
          md="10"
          style="display: flex; gap: 10px; align-items: center"
        >
          <div class="text-value-style">
            :
            {{
              dataObj.province &&
              dataObj.district &&
              dataObj.locationCity &&
              dataObj.dsDivision
                ? dataObj.province +
                  ", " +
                  dataObj.district +
                  " District, " +
                  dataObj.locationCity +
                  " City, " +
                  dataObj.dsDivision +
                  " District Secretory Division"
                : "---"
            }}
          </div>
          <v-btn
            v-if="isPublic == false || (isPublic && dataObj.isLocationCanShare)"
            :color="primaryColor"
            style="color: white"
            size="small"
            @click="
              copyLocation(dataObj.locationLatitude, dataObj.locationLongitude)
            "
            outlined
          >
            <v-icon left>mdi-content-copy</v-icon>
            {{ buttonText }}
          </v-btn>
          <v-btn
            v-if="isPublic == false || (isPublic && dataObj.isLocationCanShare)"
            :color="primaryColor"
            style="color: white"
            size="small"
            @click="
              goToLocation(dataObj.locationLatitude, dataObj.locationLongitude)
            "
            outlined
          >
            <v-icon left>mdi-map-marker</v-icon>
            Open in Maps
          </v-btn>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Exclusive Property</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            : {{ dataObj.exclusive ? "Yes" : "No" }}
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Location Verified</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            : {{ dataObj.locationVerified ? "Yes" : "No" }}
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">CA Status</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            :
            {{
              dataObj.commissionAgreementStatus
                ? dataObj.commissionAgreementStatus
                : "---"
            }}
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Property Inspection Status</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-value-style">
            :
            {{
              dataObj.propertyInspectionStatus
                ? dataObj.propertyInspectionStatus
                : "---"
            }}
          </div>
        </v-col>
        <v-col
          class="pa-0"
          cols="12"
          md="1"
          v-if="
            dataObj.propertyInspectionStatus &&
            dataObj.propertyInspectionStatus != 'Dispensed With'
          "
        >
          <div class="text-label-style">Inspection User</div>
        </v-col>
        <v-col
          class="pa-0 ml-3"
          cols="12"
          md="2"
          v-if="
            dataObj.propertyInspectionStatus &&
            dataObj.propertyInspectionStatus != 'Dispensed With'
          "
        >
          <div class="text-value-style">
            :
            {{
              dataObj.inspectionUser
                ? getInspactionUser(dataObj.inspectionUser)
                : "---"
            }}
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2" style="align-self: center">
          <div class="text-label-style">Property Sub Categories</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div style="display: flex; align-items: center">
            :
            <div
              style="display: flex; gap: 5px; flex-wrap: wrap; font-size: 15px"
            >
              <div
                v-for="(item, idx) in filterCategoryList(categoryList)"
                :key="idx"
                style="
                  display: flex;
                  gap: 10px;
                  align-items: center;
                  width: fit-content;
                "
              >
                <v-checkbox
                  :color="primaryColor"
                  v-model="dataObj.categories"
                  :value="item.value"
                  :label="item.name"
                  hide-details
                  density="compact"
                  readonly
                ></v-checkbox>
                <!-- <div style="width: 100%">
                          {{ item.name }}
                        </div> -->
              </div>
            </div>
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Recommended</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            : {{ dataObj.recommended ? "Yes" : "No" }}
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Commission Agreement Required</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            : {{ dataObj.caRequired ? "Yes" : "No" }}
          </div>
        </v-col>
      </v-row>
    </div>
    <v-row
      class="rowContainerWrapper"
      style="
        font-weight: bold;
        font-size: 16px;
        display: flex;
        align-items: center;
        justify-content: flex-end;
      "
      ref="unitDetailsSection"
    >
      {{ expandAll ? "Collapse All" : "Expand All" }}
      <v-icon v-if="expandAll" @click.stop="toggleSections('COLLAPSE_ALL')">
        mdi-chevron-up
      </v-icon>
      <v-icon v-else @click.stop="toggleSections('EXPAND_ALL')">
        mdi-chevron-down
      </v-icon>
    </v-row>
    <v-row
      class="rowContainerWrapper"
      style="
        font-size: 20px;
        border-bottom: 1px solid black;
        font-weight: bold;
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
      "
      ref="locationDetailsSection"
      @click="toggleSections('LOCATION_DETAILS')"
    >
      House Location Details
      <v-icon v-if="showLocationDetails"> mdi-chevron-up </v-icon>
      <v-icon v-else> mdi-chevron-down </v-icon>
    </v-row>
    <div
      v-if="showLocationDetails"
      style="display: flex; flex-direction: column; gap: 4px"
    >
      <!-- <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div>Name</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <v-row class="rowContainerWrapper">
            : {{ dataObj.name ? dataObj.name : "---" }}
          </v-row>
        </v-col>
      </v-row> -->
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <v-row class="rowContainerWrapper text-label-style">
            House Assessment Number
          </v-row>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <v-row class="rowContainerWrapper text-value-style">
            :
            {{
              dataObj.addressAssessmentNo ? dataObj.addressAssessmentNo : "---"
            }}
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <v-row class="rowContainerWrapper text-label-style">
            Street Name
          </v-row>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <v-row class="rowContainerWrapper text-value-style">
            :
            {{ dataObj.addressStreetName ? dataObj.addressStreetName : "---" }}
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <v-row class="rowContainerWrapper text-label-style"> Town </v-row>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <v-row class="rowContainerWrapper text-label-style">
            : {{ dataObj.addressTown ? dataObj.addressTown : "---" }}
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <v-row class="rowContainerWrapper text-label-style"> Location </v-row>
        </v-col>
        <v-col
          class="pa-0"
          cols="12"
          md="10"
          style="display: flex; gap: 10px; align-items: center"
        >
          <div class="text-value-style">
            :
            {{
              dataObj.province &&
              dataObj.district &&
              dataObj.locationCity &&
              dataObj.dsDivision
                ? dataObj.province +
                  ", " +
                  dataObj.district +
                  " District, " +
                  dataObj.locationCity +
                  " City, " +
                  dataObj.dsDivision +
                  " District Secretory Division"
                : "---"
            }}
          </div>
          <v-btn
            v-if="isPublic == false || (isPublic && dataObj.isLocationCanShare)"
            :color="primaryColor"
            style="color: white"
            @click="
              copyLocation(dataObj.locationLatitude, dataObj.locationLongitude)
            "
            outlined
          >
            <v-icon left>mdi-content-copy</v-icon>
            {{ buttonText }}
          </v-btn>
          <v-btn
            v-if="isPublic == false || (isPublic && dataObj.isLocationCanShare)"
            :color="primaryColor"
            style="color: white"
            size="small"
            @click="
              goToLocation(dataObj.locationLatitude, dataObj.locationLongitude)
            "
            outlined
          >
            <v-icon left>mdi-map-marker</v-icon>
            Open in Maps
          </v-btn>
        </v-col>
      </v-row>
      <v-row v-if="dataObj.obsoleteURL" class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <v-row class="rowContainerWrapper text-label-style">
            Obsolete URL
          </v-row>
        </v-col>
        <v-col
          class="pa-0"
          cols="12"
          md="10"
          style="display: flex; gap: 10px; align-items: center"
        >
          <div class="text-value-style">
            :
            {{ dataObj.obsoleteURL ? dataObj.obsoleteURL : "---" }}
          </div>
          <v-btn
            :color="primaryColor"
            style="color: white"
            size="small"
            @click="copyObsoleteURL(dataObj.obsoleteURL)"
            outlined
          >
            <v-icon left>mdi-content-copy</v-icon>
            {{ urlButtonText }}
          </v-btn>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Location Verified</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            : {{ dataObj.locationVerified ? "Yes" : "No" }}
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <v-row class="rowContainerWrapper text-label-style">
            Local Authority Area
          </v-row>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <v-row class="rowContainerWrapper text-value-style">
            :
            {{
              dataObj.localAuthorityArea ? dataObj.localAuthorityArea : "---"
            }}
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Location Verified</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            : {{ dataObj.locationVerified ? "Yes" : "No" }}
          </div>
        </v-col>
      </v-row>
    </div>
    <v-row
      class="rowContainerWrapper"
      style="
        font-size: 20px;
        border-bottom: 1px solid black;
        font-weight: bold;
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
      "
      ref="houseDetailsSection"
      @click="toggleSections('HOUSE_DETAILS')"
    >
      House Details
      <v-icon v-if="showHouseDetails"> mdi-chevron-up </v-icon>
      <v-icon v-else> mdi-chevron-down </v-icon>
    </v-row>
    <div v-if="showHouseDetails">
      <v-row
        class="rowContainerWrapper mt-2 mb-2"
        style="font-size: 18px; border-bottom: 1px solid gray"
      >
        Room/Bathroom Breakdown
      </v-row>

      <v-row no-gutters align="center">
        <span class="mr-2">Property Grade </span>
        <StarRatingComponent v-model="dataObj.propertyGrade" :disabled="true" />
      </v-row>

      <div style="display: flex; flex-direction: column; gap: 4px">
        <div v-if="dataObj.floors.length > 0" style="border-radius: 10px">
          <v-col
            v-for="(item, idx) in dataObj.floors"
            :key="idx"
            class="pa-0 main-v-card-border-color-class pa-3 list-wrapper-background-color"
            style="border-radius: 10px"
            :class="idx == dataObj.floors.length - 1 ? '' : 'mb-4'"
          >
            <v-row
              class="rowContainerWrapper pb-2"
              style="
                display: flex;
                align-items: center;
                justify-content: space-between;
                border-bottom: 1px solid black;
              "
            >
              <div style="font-weight: bold">
                {{ item.name && item.name != "null" ? item.name : "---" }}
              </div>
              <div style="display: flex; align-items: center; gap: 20px">
                <div>
                  Ground Type :
                  {{
                    item.ground && item.ground != "null" ? item.ground : "---"
                  }}
                </div>
              </div>
            </v-row>
            <v-row
              class="rowContainerWrapper"
              style="
                display: flex;
                align-items: center;
                justify-content: space-between;
              "
            >
              <v-col class="pa-0 pr-3">
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2" cols="10"> No. of Bedrooms </v-col>
                  <v-col class="pa-0 pl-2" cols="2">
                    : {{ item.noOfBedRooms ? item.noOfBedRooms : "---" }}
                  </v-col>
                </v-row>
              </v-col>
              <v-col class="pa-0 px-3">
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2" cols="10">
                    Attached Bathrooms
                  </v-col>
                  <v-col class="pa-0 pl-2" cols="2">
                    :
                    {{
                      item.noOfAttachedBathrooms
                        ? item.noOfAttachedBathrooms
                        : "---"
                    }}
                  </v-col>
                </v-row>
              </v-col>
              <v-col class="pa-0 pl-3">
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2" cols="10"> No. of A/Cs</v-col>
                  <v-col class="pa-0 pl-2" cols="2">
                    : {{ item.noOfACs ? item.noOfACs : "---" }}
                  </v-col>
                </v-row>
              </v-col>
              <v-col class="pa-0 pl-3">
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2" cols="10"> Common Bathrooms </v-col>
                  <v-col class="pa-0 pl-2" cols="2">
                    :
                    {{
                      item.noOfCommonBathrooms
                        ? item.noOfCommonBathrooms
                        : "---"
                    }}
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
            <v-row
              class="rowContainerWrapper mt-5"
              style="
                display: flex;
                align-items: center;
                justify-content: space-between;
              "
            >
              <v-col class="pa-0 pr-2" cols="1"> Other </v-col>
              <v-col class="pa-0 pl-2" cols="11">
                : {{ item.others ? item.others : "---" }}
              </v-col>
            </v-row>
          </v-col>
        </div>
      </div>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 text-label-style" cols="12" md="2">
          <div>Total Bedrooms</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="1">
          <v-row class="rowContainerWrapper text-value-style">
            : {{ dataObj.noOfBedrooms ? dataObj.noOfBedrooms : "---" }}
          </v-row>
        </v-col>
        <v-col class="pa-0 pl-4 text-label-style" cols="12" md="2">
          <div>Total A/Cs</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="1">
          <v-row class="rowContainerWrapper text-value-style">
            : {{ dataObj.noOfACs ? dataObj.noOfACs : "---" }}
          </v-row>
        </v-col>
        <v-col class="pa-0 pl-4 text-label-style" cols="12" md="2">
          <div>Total Attached Bathrooms</div>
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="1">
          <v-row class="rowContainerWrapper">
            :
            {{
              dataObj.noOfAttachedBathrooms
                ? dataObj.noOfAttachedBathrooms
                : "---"
            }}
          </v-row>
        </v-col>
        <v-col class="pa-0 pl-4 text-label-style" cols="12" md="2">
          <div>Common Bathrooms</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="1">
          <v-row class="rowContainerWrapper text-value-style">
            :
            {{
              dataObj.noOfCommonBathrooms ? dataObj.noOfCommonBathrooms : "---"
            }}
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <v-row class="rowContainerWrapper text-label-style">
            Other Rooms
          </v-row>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <v-row class="rowContainerWrapper text-value-style">
            : {{ dataObj.noOfOtherRooms ? dataObj.noOfOtherRooms : "---" }}
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <v-row class="rowContainerWrapper text-label-style">
            No.of Floors
          </v-row>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <v-row class="rowContainerWrapper text-value-style">
            : {{ dataObj.noOfFloors ? dataObj.noOfFloors : "---" }}
          </v-row>
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="font-size: 18px; border-bottom: 1px solid gray"
      >
      </v-row>

      <div style="display: flex; flex-direction: row" class="pt-2">
        <div style="display: flex; flex-direction: column; width: 50%">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                Land Extent (perches)
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row class="rowContainerWrapper text-value-style">
                : {{ dataObj.landAreaPerch ? dataObj.landAreaPerch : "---" }}
              </v-row>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                Area Sqft
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row class="rowContainerWrapper text-value-style">
                : {{ dataObj.houseAreaSqft ? dataObj.houseAreaSqft : "---" }}
              </v-row>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                Condition
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row class="rowContainerWrapper text-value-style">
                : {{ dataObj.condition ? dataObj.condition : "---" }}
              </v-row>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                House Direction
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row class="rowContainerWrapper text-value-style">
                : {{ dataObj.houseDirection ? dataObj.houseDirection : "---" }}
              </v-row>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                Furnished
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row class="rowContainerWrapper text-value-style">
                : {{ dataObj.furniture ? dataObj.furniture : "---" }}
              </v-row>
            </v-col>
          </v-row>

          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                Application
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <div style="display: flex; align-items: center">
                :
                <div style="display: flex; flex-wrap: wrap; font-size: 15px">
                  <div
                    v-for="(item, idx) in applicationList"
                    :key="idx"
                    style="
                      display: flex;
                      gap: 5px;
                      align-items: center;
                      width: fit-content;
                    "
                  >
                    <v-checkbox
                      :color="primaryColor"
                      v-model="dataObj.application"
                      :value="item.value"
                      :label="item.name"
                      hide-details
                      density="compact"
                      readonly
                    ></v-checkbox>
                    <!-- <div style="width: 100%">
                          {{ item.name }}
                        </div> -->
                  </div>
                </div>
              </div>
            </v-col>
          </v-row>
          <!-- <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
            v-if="dataObj.rentOrSell == 'SELL'"
          >
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                Land Available
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                :
                <v-checkbox
                  v-model="dataObj.landAvailable"
                  dense
                  hide-details
                  density="compact"
                  :color="primaryColor"
                  readonly
                >
                </v-checkbox>
              </v-row>
            </v-col>
          </v-row> -->
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
            v-if="dataObj.rentOrSell == 'SELL'"
          >
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                House @ Land value
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                :
                <v-checkbox
                  v-model="dataObj.houseAtLandValue"
                  dense
                  hide-details
                  density="compact"
                  :color="primaryColor"
                  readonly
                >
                </v-checkbox>
              </v-row>
            </v-col>
          </v-row>
          <v-row
            class="rowContainerWrapper"
            v-if="dataObj.houseAtLandValue && dataObj.referencePropertyId"
          >
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style"
                >Related Land Property ID
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row class="rowContainerWrapper text-value-style">
                :
                {{
                  dataObj.referencePropertyId
                    ? dataObj.referencePropertyId
                    : "---"
                }}
              </v-row>
            </v-col>
          </v-row>
        </div>

        <div style="display: flex; flex-direction: column; width: 50%">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                Parking Covered
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row class="rowContainerWrapper text-value-style">
                :
                {{
                  dataObj.noOfCoveredParkings
                    ? dataObj.noOfCoveredParkings
                    : "---"
                }}
              </v-row>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                Parking Uncovered
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row class="rowContainerWrapper text-value-style">
                :
                {{
                  dataObj.noOfUnCoveredParkings
                    ? dataObj.noOfUnCoveredParkings
                    : "---"
                }}
              </v-row>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                Road Condiion
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row class="rowContainerWrapper text-value-style">
                : {{ dataObj.accessRoad ? dataObj.accessRoad : "---" }}
              </v-row>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                Road Width (ft)
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row class="rowContainerWrapper text-value-style">
                : {{ dataObj.roadWidth ? dataObj.roadWidth : "---" }}
              </v-row>
            </v-col>
          </v-row>
          <v-row
            class="rowContainerWrapper"
            v-if="dataObj.rentOrSell == 'RENT'"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                Pets Allowed
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                :
                <v-checkbox
                  v-model="dataObj.petsAllowed"
                  hide-details
                  density="compact"
                  :color="primaryColor"
                  readonly
                >
                </v-checkbox>
              </v-row>
            </v-col>
          </v-row>
          <v-row
            class="rowContainerWrapper pt-2"
            v-if="dataObj.rentOrSell == 'RENT' && dataObj.petsAllowed"
          >
            <v-col class="pa-0" cols="12" md="5">
              <div class="pb-2 text-label-style">
                Conditions
                <!-- {{ requestObj.petsAllowed }} -->
              </div>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row class="rowContainerWrapper text-value-style">
                :
                {{
                  dataObj.petsAllowedCondition
                    ? dataObj.petsAllowedCondition
                    : "---"
                }}
              </v-row>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                Hot Water
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row class="rowContainerWrapper text-value-style">
                : {{ dataObj.hotWater ? dataObj.hotWater.join(", ") : "---" }}
              </v-row>
            </v-col>
          </v-row>
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                3-Phase Electricity
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                :
                <v-checkbox
                  v-model="dataObj.electricity"
                  value="3-Phase"
                  hide-details
                  density="compact"
                  :color="primaryColor"
                  readonly
                >
                </v-checkbox>
              </v-row>
            </v-col>
          </v-row>
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                Solar Electricity</v-row
              >
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                :
                <v-checkbox
                  v-model="dataObj.solar"
                  hide-details
                  density="compact"
                  :color="primaryColor"
                  readonly
                >
                </v-checkbox>
              </v-row>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper" v-if="dataObj.solar">
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style"> Type </v-row>
            </v-col>
            <v-col class="pa-0 pr-4" cols="12" md="3">
              <v-row class="rowContainerWrapper text-value-style">
                : {{ dataObj.solarType ? dataObj.solarType : "---" }}
              </v-row>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper" v-if="dataObj.solar">
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                Power(kWh)
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="3">
              <v-row class="rowContainerWrapper text-value-style">
                :
                {{ dataObj.solarPowerValue ? dataObj.solarPowerValue : "---" }}
              </v-row>
            </v-col>
          </v-row>

          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style">
                Views
              </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row class="rowContainerWrapper text-value-style">
                :
                {{
                  dataObj.views.length > 0 ? dataObj.views.join(", ") : "---"
                }}
              </v-row>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="5">
              <v-row class="rowContainerWrapper text-label-style"> Age </v-row>
            </v-col>
            <v-col class="pa-0" cols="12" md="7">
              <v-row class="rowContainerWrapper text-value-style">
                :
                {{
                  dataObj.yearOfConstruction
                    ? claculateAge(dataObj.yearOfConstruction)
                    : "---"
                }}
              </v-row>
            </v-col>
          </v-row>
        </div>
      </div>
    </div>

    <!-- <v-row class="rowContainerWrapper">
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper"> No.of Other Bathrooms : </v-row>
      </v-col>
      <v-col class="pa-0">
        <v-row class="rowContainerWrapper">
          {{ dataObj.noOfOtherBathrooms ? dataObj.noOfOtherBathrooms : "---" }}
        </v-row>
      </v-col>
    </v-row> -->

    <!-- <v-row
      class="rowContainerWrapper mt-2"
      style="font-size: 20px; border-bottom: 1px solid black"
    >
      Rooms, Bathrooms and Parking
    </v-row> -->

    <v-col class="pa-0">
      <v-row
        class="rowContainerWrapper my-2"
        style="
          font-size: 20px;
          font-weight: bold;
          border-bottom: 1px solid black;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
        "
        ref="individualDetailsSection"
        @click="toggleSections('INDIVIDUAL_DETAILS')"
      >
        Individual House Features
        <v-icon v-if="showIndividualDetails"> mdi-chevron-up </v-icon>
        <v-icon v-else> mdi-chevron-down </v-icon>
      </v-row>
    </v-col>
    <div v-if="showIndividualDetails">
      <v-col class="pa-0">
        <div
          style="display: flex; border-bottom: 1px solid black; font-size: 18px"
        >
          Living And Common Areas
        </div>
        <div
          v-if="
            dataObj.livingAndCommonAreas &&
            dataObj.livingAndCommonAreas.filter((item) => item.selected)
              .length > 0
          "
          style="
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div
            v-for="(item, idx) in dataObj.livingAndCommonAreas.filter(
              (item) => item.selected
            )"
            :key="idx"
            class="d-flex align-center"
          >
            <v-checkbox
              v-model="item.selected"
              hide-details
              :color="primaryColor"
              density="compact"
              readonly
            ></v-checkbox>
            <div>{{ item.name }}</div>
          </div>
        </div>
        <div
          v-else
          style="
            text-align: center;
            border-radius: 10px;
            border: 1px solid #d3d3d3;
          "
          class="mt-2"
        >
          No data available
        </div>
      </v-col>
      <v-col class="pa-0">
        <div
          style="display: flex; border-bottom: 1px solid black; font-size: 18px"
        >
          Bedrooms And Bathrooms
        </div>
        <div
          v-if="
            dataObj.bedroomsAndBathrooms &&
            dataObj.bedroomsAndBathrooms.filter((item) => item.selected)
              .length > 0
          "
          style="
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div
            v-for="(item, idx) in dataObj.bedroomsAndBathrooms.filter(
              (item) => item.selected
            )"
            :key="idx"
            class="d-flex align-center"
          >
            <v-checkbox
              v-model="item.selected"
              hide-details
              :color="primaryColor"
              density="compact"
              readonly
            ></v-checkbox>
            <div>{{ item.name }}</div>
          </div>
        </div>
        <div
          v-else
          style="
            text-align: center;
            border-radius: 10px;
            border: 1px solid #d3d3d3;
          "
          class="mt-2"
        >
          No data available
        </div>
      </v-col>
      <v-col class="pa-0">
        <div
          style="display: flex; border-bottom: 1px solid black; font-size: 18px"
        >
          Kitchen And Dining
        </div>
        <div
          v-if="
            dataObj.kitchenAndDining &&
            dataObj.kitchenAndDining.filter((item) => item.selected).length > 0
          "
          style="
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div
            v-for="(item, idx) in dataObj.kitchenAndDining.filter(
              (item) => item.selected
            )"
            :key="idx"
            class="d-flex align-center"
          >
            <v-checkbox
              v-model="item.selected"
              hide-details
              :color="primaryColor"
              density="compact"
              readonly
            ></v-checkbox>
            <div>{{ item.name }}</div>
          </div>
        </div>
        <div
          v-else
          style="
            text-align: center;
            border-radius: 10px;
            border: 1px solid #d3d3d3;
          "
          class="mt-2"
        >
          No data available
        </div>
      </v-col>
      <v-col class="pa-0">
        <div
          style="display: flex; border-bottom: 1px solid black; font-size: 18px"
        >
          Laundry And Storage
        </div>
        <div
          v-if="
            dataObj.laundryAndStorage &&
            dataObj.laundryAndStorage.filter((item) => item.selected).length > 0
          "
          style="
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div
            v-for="(item, idx) in dataObj.laundryAndStorage.filter(
              (item) => item.selected
            )"
            :key="idx"
            class="d-flex align-center"
          >
            <v-checkbox
              v-model="item.selected"
              hide-details
              :color="primaryColor"
              density="compact"
              readonly
            ></v-checkbox>
            <div>{{ item.name }}</div>
          </div>
        </div>
        <div
          v-else
          style="
            text-align: center;
            border-radius: 10px;
            border: 1px solid #d3d3d3;
          "
          class="mt-2"
        >
          No data available
        </div>
      </v-col>
      <v-col class="pa-0">
        <div
          style="display: flex; border-bottom: 1px solid black; font-size: 18px"
        >
          Staff And Service Quarters
        </div>
        <div
          v-if="
            dataObj.staffAndServiceQuarters &&
            dataObj.staffAndServiceQuarters.filter((item) => item.selected)
              .length > 0
          "
          style="
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div
            v-for="(item, idx) in dataObj.staffAndServiceQuarters.filter(
              (item) => item.selected
            )"
            :key="idx"
            class="d-flex align-center"
          >
            <v-checkbox
              v-model="item.selected"
              hide-details
              :color="primaryColor"
              density="compact"
              readonly
            ></v-checkbox>
            <div>{{ item.name }}</div>
          </div>
        </div>
        <div
          v-else
          style="
            text-align: center;
            border-radius: 10px;
            border: 1px solid #d3d3d3;
          "
          class="mt-2"
        >
          No data available
        </div>
      </v-col>
      <v-col class="pa-0">
        <div
          style="display: flex; border-bottom: 1px solid black; font-size: 18px"
        >
          Security And Safety
        </div>
        <div
          v-if="
            dataObj.securityAndSafety &&
            dataObj.securityAndSafety.filter((item) => item.selected).length > 0
          "
          style="
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div
            v-for="(item, idx) in dataObj.securityAndSafety.filter(
              (item) => item.selected
            )"
            :key="idx"
            class="d-flex align-center"
          >
            <v-checkbox
              v-model="item.selected"
              hide-details
              :color="primaryColor"
              density="compact"
              readonly
            ></v-checkbox>
            <div>{{ item.name }}</div>
          </div>
        </div>
        <div
          v-else
          style="
            text-align: center;
            border-radius: 10px;
            border: 1px solid #d3d3d3;
          "
          class="mt-2"
        >
          No data available
        </div>
      </v-col>
      <v-col class="pa-0">
        <div
          style="display: flex; border-bottom: 1px solid black; font-size: 18px"
        >
          Utility And Technology
        </div>
        <div
          v-if="
            dataObj.utilityAndTechnology &&
            dataObj.utilityAndTechnology.filter((item) => item.selected)
              .length > 0
          "
          style="
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div
            v-for="(item, idx) in dataObj.utilityAndTechnology.filter(
              (item) => item.selected
            )"
            :key="idx"
            class="d-flex align-center"
          >
            <v-checkbox
              v-model="item.selected"
              hide-details
              :color="primaryColor"
              density="compact"
              readonly
            ></v-checkbox>
            <div>{{ item.name }}</div>
          </div>
        </div>
        <div
          v-else
          style="
            text-align: center;
            border-radius: 10px;
            border: 1px solid #d3d3d3;
          "
          class="mt-2"
        >
          No data available
        </div>
      </v-col>
      <v-col
        class="pa-0"
        v-if="
          !isPublic ||
          (isPublic &&
            dataObj.outdoorAndInfrastructure &&
            dataObj.outdoorAndInfrastructure.find(
              (e) => e.name == 'Gated Community'
            ) &&
            dataObj.outdoorAndInfrastructure.find(
              (e) => e.name == 'Gated Community'
            ).selected == false)
        "
      >
        <div
          style="display: flex; border-bottom: 1px solid black; font-size: 18px"
        >
          Outdoor And Infrastructure
        </div>
        <div
          v-if="
            dataObj.outdoorAndInfrastructure &&
            dataObj.outdoorAndInfrastructure.filter((item) => item.selected)
              .length > 0
          "
          style="
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div
            v-for="(item, idx) in dataObj.outdoorAndInfrastructure.filter(
              (item) => item.selected
            )"
            :key="idx"
            class="d-flex align-center"
          >
            <v-checkbox
              v-model="item.selected"
              hide-details
              :color="primaryColor"
              density="compact"
              readonly
            ></v-checkbox>
            <div>{{ item.name }}</div>
            <v-icon v-if="!isPublic && item.gated" class="pl-2">
              mdi-alpha-g-circle
            </v-icon>
          </div>
        </div>
        <div
          v-else
          style="
            text-align: center;
            border-radius: 10px;
            border: 1px solid #d3d3d3;
          "
          class="mt-2"
        >
          No data available
        </div>
      </v-col>
      <v-col
        class="pa-0"
        v-if="
          isPublic &&
          dataObj.outdoorAndInfrastructure &&
          dataObj.outdoorAndInfrastructure.find(
            (e) => e.name == 'Gated Community'
          ) &&
          dataObj.outdoorAndInfrastructure.find(
            (e) => e.name == 'Gated Community'
          ).selected
        "
      >
        <div
          style="display: flex; border-bottom: 1px solid black; font-size: 18px"
        >
          Outdoor And Infrastructure
        </div>
        <div
          v-if="
            dataObj.outdoorAndInfrastructure &&
            dataObj.outdoorAndInfrastructure.filter(
              (item) => item.selected && item.gated == false
            ).length > 0
          "
          style="
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div
            v-for="(item, idx) in dataObj.outdoorAndInfrastructure.filter(
              (item) => item.selected && item.gated == false
            )"
            :key="idx"
            class="d-flex align-center"
          >
            <v-checkbox
              v-model="item.selected"
              hide-details
              :color="primaryColor"
              density="compact"
              readonly
            ></v-checkbox>
            <div>{{ item.name }}</div>
          </div>
        </div>
        <div
          v-else
          style="
            text-align: center;
            border-radius: 10px;
            border: 1px solid #d3d3d3;
          "
          class="mt-2"
        >
          No data available
        </div>
      </v-col>
      <v-col
        class="pa-0"
        v-if="
          isPublic &&
          dataObj.outdoorAndInfrastructure &&
          dataObj.outdoorAndInfrastructure.find(
            (e) => e.name == 'Gated Community'
          ) &&
          dataObj.outdoorAndInfrastructure.find(
            (e) => e.name == 'Gated Community'
          ).selected &&
          dataObj.outdoorAndInfrastructure.filter((e) => e.selected && e.gated)
            .length > 0
        "
      >
        <div
          style="display: flex; border-bottom: 1px solid black; font-size: 18px"
        >
          Gated Community Features
        </div>
        <div
          v-if="
            dataObj.outdoorAndInfrastructure &&
            dataObj.outdoorAndInfrastructure.filter(
              (item) => item.selected && item.gated
            ).length > 0
          "
          style="
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div
            v-for="(item, idx) in dataObj.outdoorAndInfrastructure.filter(
              (item) => item.selected && item.gated
            )"
            :key="idx"
            class="d-flex align-center"
          >
            <v-checkbox
              v-model="item.selected"
              hide-details
              :color="primaryColor"
              density="compact"
              readonly
            ></v-checkbox>
            <div>{{ item.name }}</div>
          </div>
        </div>
        <div
          v-else
          style="
            text-align: center;
            border-radius: 10px;
            border: 1px solid #d3d3d3;
          "
          class="mt-2"
        >
          No data available
        </div>
      </v-col>
      <v-col class="pa-0">
        <div
          style="display: flex; border-bottom: 1px solid black; font-size: 18px"
        >
          Additional Features
        </div>
        <div
          v-if="
            dataObj.additionalFeatures &&
            dataObj.additionalFeatures.filter((item) => item.selected).length >
              0
          "
          style="
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div
            v-for="(item, idx) in dataObj.additionalFeatures.filter(
              (item) => item.selected
            )"
            :key="idx"
            class="d-flex align-center"
          >
            <v-checkbox
              v-model="item.selected"
              hide-details
              :color="primaryColor"
              density="compact"
              readonly
            ></v-checkbox>
            <div>{{ item.name }}</div>
          </div>
        </div>
        <div
          v-else
          style="
            text-align: center;
            border-radius: 10px;
            border: 1px solid #d3d3d3;
          "
          class="mt-2"
        >
          No data available
        </div>
      </v-col>
    </div>

    <div v-if="dataObj.rentOrSell == 'RENT' || dataObj.rentOrSell == 'BOTH'">
      <v-row
        class="rowContainerWrapper my-2"
        style="
          font-weight: bold;
          font-size: 20px;
          border-bottom: 1px solid black;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
        "
        ref="rentDetailsSection"
        @click="toggleSections('RENT_DETAILS')"
      >
        For Rent
        <v-icon v-if="showRentDetails"> mdi-chevron-up </v-icon>
        <v-icon v-else> mdi-chevron-down </v-icon>
      </v-row>
      <div
        v-if="showRentDetails"
        style="display: flex; flex-direction: column; gap: 4px"
      >
        <!-- <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 pr-3"> Status of payment </v-col>
          <v-col class="pa-0 pl-3">
            <v-radio-group
              readonly
              inline
              hide-details
              density="compact"
              v-model="dataObj.rentInformation.paymentStatus"
              :color="primaryColor"
            >
              <div
                style="
                  display: flex;
                  justify-content: flex-end;
                  gap: 10px;
                  flex: 1;
                "
              >
                <v-radio
                  label="Balance to be paid"
                  value="Balance to be paid"
                  :color="primaryColor"
                ></v-radio>
                <v-radio
                  label="Fully paid"
                  value="Fully paid"
                  :color="primaryColor"
                ></v-radio>
              </div>
            </v-radio-group>
          </v-col>
        </v-row> -->
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 text-label-style" cols="12" md="2">
            <div>Foreigners only</div>
          </v-col>
          <v-col class="pa-0" cols="12" md="10">
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center"
            >
              :
              <v-checkbox
                readonly
                hide-details
                v-model="dataObj.rentInformation.onlyForeigners"
                density="compact"
                :color="primaryColor"
              ></v-checkbox>
            </v-row>
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 text-label-style" cols="12" md="2">
            <div>Minimum term</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="10">
            : {{ dataObj.rentInformation.minimumTermMonths + " months" }}
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 text-label-style" cols="12" md="2">
            <div>Rent in advance</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="10">
            :
            {{
              dataObj.rentInformation.rentInAdvanceMonth
                ? dataObj.rentInformation.rentInAdvanceMonth + " months"
                : "---"
            }}
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 text-label-style" cols="12" md="2">
            <div>Security Deposit</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="10">
            :
            {{
              dataObj.rentInformation.securityDeposit
                ? getWithCommas(dataObj.rentInformation.securityDeposit)
                : "---"
            }}
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 text-label-style" cols="12" md="2">
            <div>Security Deposit Duration</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="10">
            :
            {{
              dataObj.rentInformation.securityDepositMonths
                ? dataObj.rentInformation.securityDepositMonths + " months"
                : "---"
            }}
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 text-label-style" cols="12" md="2">
            <div>Monthly Rent</div>
          </v-col>
          <v-col class="pa-0" cols="12" md="10">
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center; gap: 20px"
            >
              <span class="text-value-style">
                : {{ getWithCommas(dataObj.rentInformation.rentFee) }}
              </span>
              <v-checkbox
                readonly
                v-model="dataObj.rentInformation.includeManagementFee"
                density="compact"
                hide-details
                label="Including management fee"
                :color="primaryColor"
              ></v-checkbox>
              <v-checkbox
                readonly
                v-model="dataObj.rentInformation.negotiable"
                density="compact"
                hide-details
                label="Negotiable"
                :color="primaryColor"
              ></v-checkbox>
            </v-row>
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
          v-if="
            !dataObj.rentInformation.includeManagementFee &&
            dataObj.outdoorAndInfrastructure &&
            dataObj.outdoorAndInfrastructure.find(
              (e) => e.name == 'Gated Community'
            ) &&
            dataObj.outdoorAndInfrastructure.find(
              (e) => e.name == 'Gated Community'
            ).selected
          "
        >
          <v-col class="pa-0 text-label-style" cols="12" md="2">
            <div>Management Fee :</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="10">
            :
            {{
              dataObj.rentInformation.managementFee
                ? getWithCommas(dataObj.rentInformation.managementFee) +
                  " / " +
                  dataObj.rentInformation.managementFeeType.toLowerCase()
                : "---"
            }}
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="2">
            <div class="text-label-style">Invoice Fee</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="10">
            :
            {{
              dataObj.rentInformation.invoiceFee
                ? getWithCommas(dataObj.rentInformation.invoiceFee)
                : "---"
            }}
          </v-col>
        </v-row>
      </div>
    </div>
    <div v-if="dataObj.rentOrSell == 'SELL' || dataObj.rentOrSell == 'BOTH'">
      <v-row
        class="rowContainerWrapper my-2"
        style="
          font-weight: bold;
          font-size: 20px;
          border-bottom: 1px solid black;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
        "
        ref="sellDetailsSection"
        @click="toggleSections('SELL_DETAILS')"
      >
        Price To Be Quoted
        <v-icon v-if="showSellDetails"> mdi-chevron-up </v-icon>
        <v-icon v-else> mdi-chevron-down </v-icon>
      </v-row>
      <div
        v-if="showSellDetails"
        style="display: flex; flex-direction: column; gap: 4px"
      >
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
          v-if="
            !dataObj.sellInformation.includeManagementFee &&
            dataObj.outdoorAndInfrastructure &&
            dataObj.outdoorAndInfrastructure.find(
              (e) => e.name == 'Gated Community'
            ) &&
            dataObj.outdoorAndInfrastructure.find(
              (e) => e.name == 'Gated Community'
            ).selected
          "
        >
          <v-col class="pa-0 text-label-style" cols="12" md="2">
            <div>Management Fee</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="10">
            :
            {{
              dataObj.sellInformation.managementFee
                ? getWithCommas(dataObj.sellInformation.managementFee) +
                  " / " +
                  dataObj.sellInformation.managementFeeType.toLowerCase()
                : "---"
            }}
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 text-label-style" cols="12" md="2">
            <div>Price</div>
          </v-col>
          <v-col class="pa-0" cols="12" md="10">
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center; gap: 20px"
            >
              <span class="text-value-style">
                :
                {{
                  dataObj.sellInformation.price
                    ? getWithCommas(dataObj.sellInformation.price)
                    : "---"
                }}
              </span>
              <v-checkbox
                v-model="dataObj.sellInformation.negotiable"
                density="compact"
                hide-details
                :color="primaryColor"
                readonly
                label="Negotiable"
              ></v-checkbox>
            </v-row>
          </v-col>
        </v-row>

        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0 text-label-style" cols="12" md="2">
            <div>Price in Foreign Currency</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="10">
            :
            {{
              dataObj.sellInformation.currencyValue > 0
                ? getWithCommas(
                    dataObj.sellInformation.currencyValue,
                    dataObj.sellInformation.currencyType
                  )
                : "---"
            }}
          </v-col>
        </v-row>
      </div>
    </div>
    <v-row
      v-if="hideContactInfo"
      class="rowContainerWrapper my-2"
      style="
        font-weight: bold;
        font-size: 20px;
        border-bottom: 1px solid black;
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
      "
      ref="contactDetailsSection"
      @click="toggleSections('CONTACT_DETAILS')"
    >
      Contact person details for inspection
      <v-icon v-if="showContactDetails"> mdi-chevron-up </v-icon>
      <v-icon v-else> mdi-chevron-down </v-icon>
    </v-row>
    <div
      v-if="hideContactInfo && showContactDetails"
      style="display: flex; flex-direction: column; gap: 4px"
    >
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="3">
          <div class="text-label-style">Unaccompanied Viewing Permitted</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="9">
          <div class="text-value-style">
            : {{ dataObj.unaccompaniedViewingPermitted ? "Yes" : "No" }}
          </div>
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 text-label-style" cols="12" md="3">
          Inspection person name
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="9">
          :
          {{
            dataObj.inspectionPersonName ? dataObj.inspectionPersonName : "---"
          }}
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 text-label-style" cols="12" md="3">
          Inspection person contact
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="9">
          :
          {{
            dataObj.inspectionPersonContact
              ? dataObj.inspectionPersonContact
              : "---"
          }}
        </v-col>
      </v-row>
      <v-row
        v-if="hideContactInfo"
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <v-col class="pa-0 text-label-style" cols="12" md="3">
          Inspection person instruction
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="9">
          :
          {{
            dataObj.inspectionInstruction
              ? dataObj.inspectionInstruction
              : "---"
          }}
        </v-col>
      </v-row>
      <!-- <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="3">
          Inspection User
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="9">
          :
          {{
            dataObj.inspectionUser
              ? inspectionUser
              : "---"
          }}
        </v-col>
      </v-row> -->
    </div>

    <v-row
      class="rowContainerWrapper my-2 text-label-style"
      style="
        font-weight: bold;
        font-size: 20px;
        border-bottom: 1px solid black;
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
      "
      ref="landmarkDetailsSection"
      @click="toggleSections('LANDMARK_DETAILS')"
    >
      Landmarks and Other Details
      <v-icon v-if="showLandmarkDetails"> mdi-chevron-up </v-icon>
      <v-icon v-else> mdi-chevron-down </v-icon>
    </v-row>
    <div v-if="showLandmarkDetails">
      <v-row class="rowContainerWrapper" v-if="dataObj.landmarks.length > 0">
        <v-col class="pa-0" cols="12" md="5">
          <v-card class="mb-3" variant="outlined" color="#cbcbcb" rounded="lg">
            <v-data-table
              density="compact"
              :headers="landmarksHeaders"
              :items="dataObj.landmarks"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
      </v-row>

      <v-row class="rowContainerWrapper" v-if="dataObj.towns.length > 0">
        <v-col class="pa-0" cols="12" md="5">
          <v-card class="mb-3" variant="outlined" color="#cbcbcb" rounded="lg">
            <v-data-table
              density="compact"
              :headers="townsHeaders"
              :items="dataObj.towns"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
      </v-row>

      <v-row class="rowContainerWrapper" v-if="dataObj.busStops.length > 0">
        <v-col class="pa-0" cols="12" md="5">
          <v-card class="mb-3" variant="outlined" color="#cbcbcb" rounded="lg">
            <v-data-table
              density="compact"
              :headers="busStopsHeaders"
              :items="dataObj.busStops"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
      </v-row>

      <v-row
        class="rowContainerWrapper"
        v-if="dataObj.railwayStations.length > 0"
      >
        <v-col class="pa-0" cols="12" md="5">
          <v-card class="mb-3" variant="outlined" color="#cbcbcb" rounded="lg">
            <v-data-table
              density="compact"
              :headers="railwayStationsHeaders"
              :items="dataObj.railwayStations"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        v-if="dataObj.metroStations.length > 0"
      >
        <v-col class="pa-0" cols="12" md="5">
          <v-card class="mb-3" variant="outlined" color="#cbcbcb" rounded="lg">
            <v-data-table
              density="compact"
              :headers="metroStationsHeaders"
              :items="dataObj.metroStations"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
      </v-row>
    </div>

    <v-row
      class="rowContainerWrapper my-2 text-label-style"
      style="
        font-weight: bold;
        font-size: 20px;
        border-bottom: 1px solid black;
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
      "
      ref="promotionDetailsSection"
      @click.stop="toggleSections('PROMOTION_DETAILS')"
    >
      Promotional and Advertising Data
      <v-icon v-if="showPromotionDetails"> mdi-chevron-up </v-icon>
      <v-icon v-else> mdi-chevron-down </v-icon>
    </v-row>
    <div v-if="showPromotionDetails">
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="3">
          Unique Selling Proposition
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="9">
          :
          {{
            dataObj.uniqueSellingProposition
              ? dataObj.uniqueSellingProposition
              : "---"
          }}
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="3">
          Technical Branded Features
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="9">
          :
          {{
            dataObj.technicalBrandedFeatures
              ? dataObj.technicalBrandedFeatures
              : "---"
          }}
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="3">
          Aesthetic Design Features
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="9">
          :
          {{
            dataObj.aestheticDesignFeatures
              ? dataObj.aestheticDesignFeatures
              : "---"
          }}
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="3">
          Inspection Arrangements
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="9">
          :
          {{
            dataObj.inspectionArrangements
              ? dataObj.inspectionArrangements
              : "---"
          }}
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="3">
          Promotion Plan Status
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="9">
          :
          {{
            dataObj.promotionPlanStatus ? dataObj.promotionPlanStatus : "---"
          }}
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="3">
          Promotion User
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="9">
          :
          {{ dataObj.promotionUser ? promotionUser : "---" }}
        </v-col>
      </v-row>
    </div>

    <v-row
      class="rowContainerWrapper my-2 text-label-style"
      style="
        font-weight: bold;
        font-size: 20px;
        border-bottom: 1px solid black;
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
      "
      ref="otherDetailsSection"
      @click="toggleSections('OTHER_DETAILS')"
    >
      Other Data
      <v-icon v-if="showOtherDetails"> mdi-chevron-up </v-icon>
      <v-icon v-else> mdi-chevron-down </v-icon>
    </v-row>
    <v-row
      class="rowContainerWrapper"
      v-if="
        dataObj.data.promotionItems &&
        dataObj.data.promotionItems.length > 0 &&
        showOtherDetails
      "
    >
      <v-col class="pa-0" cols="12" md="12">
        <v-card class="mb-3" variant="outlined" color="#cbcbcb" rounded="lg">
          <v-data-table
            density="compact"
            :headers="promotionHeaders"
            :items="dataObj.data.promotionItems"
            :fixed-header="true"
            class="custom-table"
            hide-default-footer
          >
            <template v-slot:[`item.name`]="{ item }">
              {{ item.name }}
            </template>
            <template v-slot:[`item.description`]="{ item }">
              <div
                v-html="CommonFunctions.getOtherDataLinks(item.description)"
              ></div>
              <!-- {{ item.description }} -->
            </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>
    <v-row class="rowContainerWrapper">
      <v-col class="pa-0" cols="12" md="2">
        <v-row class="rowContainerWrapper text-label-style"> Comments </v-row>
      </v-col>
      <v-col class="pa-0" cols="12" md="10">
        <v-row class="rowContainerWrapper text-value-style">
          <!-- : {{ dataObj.description ? dataObj.description : "---" }} -->
          <v-textarea
            v-model.trim="dataObj.description"
            placeholder="Comments"
            density="compact"
            bg-color="white"
            hide-details
            rows="6"
            readonly
            variant="outlined"
          />
        </v-row>
      </v-col>
    </v-row>
  </v-col>
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";
import { UserRoleEnums } from "@/commons/enums";
import SubCategoriesJson from "@/components/defaultJsons/subCategoriesJson.json";
import { PropertyTypeEnums } from "@/commons/enums";
import Service from "@/services/api.service";
import { mapActions } from "vuex";
import StarRatingComponent from "@/components/utils/StarRatingComponent.vue";
import { FilteringOperators } from "@/commons/enums";

export default {
  data() {
    return {
      CommonFunctions,
      FilteringOperators,
      primaryColor: ColorVariables.mainTxtColor,
      primaryBtnColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      dataObj: {},
      categoryList: [],
      landmarksHeaders: [
        { title: "Landmarks", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      townsHeaders: [
        { title: "Towns", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      busStopsHeaders: [
        { title: "Bus Stops", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      railwayStationsHeaders: [
        { title: "Railway Stations", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      metroStationsHeaders: [
        { title: "Metro Stations", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      promotionHeaders: [
        { title: "Name", key: "name" },
        { title: "Description", key: "description" },
      ],
      rent: false,
      sell: false,
      buttonText: "Copy",
      applicationList: [
        {
          name: "Residential",
          value: "RESIDENTIAL",
        },
        {
          name: "Commercial",
          value: "COMMERCIAL",
        },
        {
          name: "Semi Commercial",
          value: "SEMI_COMMERCIAL",
        },
        {
          name: "Main Road Facing",
          value: "MAIN_ROAD_FACING",
        },
      ],
      sellerObj: {},
      sellerVal: "",
      urlButtonText: "Copy",
      showLocationDetails: false,
      showHouseDetails: false,
      showIndividualDetails: false,
      showRentDetails: false,
      showSellDetails: false,
      showContactDetails: false,
      showPromotionDetails: false,
      showLandmarkDetails: false,
      showOtherDetails: false,
      expandAll: false,
      promotionUser: "",
      inspectionUser: "",
      staffList: [],
    };
  },
  props: {
    unitRequestObj: Object,
    isPublic: Boolean,
    isBuyerRequirementMode: Boolean,
    hideContactInfo: Boolean,
  },
  mounted() {
    this.getStaffList();
  },
  components: {
    StarRatingComponent,
  },
  watch: {
    unitRequestObj: {
      handler: function (val) {
        if (Object.keys(val).length > 0) {
          this.dataObj = val;
        }
      },
      deep: true,
    },
    dataObj: {
      handler: function (val) {
        if (Object.keys(val).length > 0) {
          this.promotionUser = val.promotionUser
            ? this.getStaff(val.promotionUser, "promotionUser")
            : "";
          this.inspectionUser = val.inspectionUser
            ? this.getStaff(val.inspectionUser, "inspectionUser")
            : "";
        }
      },
      deep: true,
    },
    showLocationDetails(newVal) {
      if (newVal) {
        this.$nextTick(() => {
          this.$refs.locationDetailsSection?.$el?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }
    },
    showHouseDetails(newVal) {
      if (newVal) {
        this.$nextTick(() => {
          this.$refs.houseDetailsSection?.$el?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }
    },
    showIndividualDetails(newVal) {
      if (newVal) {
        this.$nextTick(() => {
          this.$refs.individualDetailsSection?.$el?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }
    },
    showRentDetails(newVal) {
      if (newVal) {
        this.$nextTick(() => {
          this.$refs.rentDetailsSection?.$el?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }
    },
    showSellDetails(newVal) {
      if (newVal) {
        this.$nextTick(() => {
          this.$refs.sellDetailsSection?.$el?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }
    },
    showContactDetails(newVal) {
      if (newVal) {
        this.$nextTick(() => {
          this.$refs.contactDetailsSection?.$el?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }
    },
    showLandmarkDetails(newVal) {
      if (newVal) {
        this.$nextTick(() => {
          this.$refs.landmarkDetailsSection?.$el?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }
    },
    showPromotionDetails(newVal) {
      if (newVal) {
        this.$nextTick(() => {
          this.$refs.promotionDetailsSection?.$el?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }
    },
    showOtherDetails(newVal) {
      if (newVal) {
        this.$nextTick(() => {
          this.$refs.otherDetailsSection?.$el?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }
    },
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  created() {
    this.dataObj = this.unitRequestObj;
    this.getSeller(this.dataObj.sellerId);
    this.categoryList = JSON.parse(JSON.stringify(SubCategoriesJson))[
      PropertyTypeEnums.HOUSE
    ];
    this.setRentOrSell(this.dataObj.rentOrSell);
  },
  methods: {
    ...mapActions(["setProcessing"]),

    getOverseasCurrentTime() {
      return CommonFunctions.getOverseasCurrentTime(
        this.sellerObj.overseasNumber.timeZone
      );
    },
    filterCategoryList(list) {
      if (
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        var tempArr = [];
        if (this.getUserDetails?.propertyClass == PropertyTypeEnums.HOUSE) {
          for (let index = 0; index < list.length; index++) {
            const element = list[index];
            if (this.getUserDetails?.categories.length > 0) {
              if (this.getUserDetails?.categories.includes(element.value)) {
                tempArr.push(element);
              }
            } else {
              break;
            }
          }
        }
        return tempArr;
      } else {
        return list;
      }
    },
    goToLocation(locationLatitude, locationLongitude) {
      if (!locationLatitude || !locationLongitude) {
        console.error("Invalid latitude or longitude");
        return;
      }

      const googleMapsLink = `https://www.google.com/maps?q=${locationLatitude},${locationLongitude}`;
      window.open(googleMapsLink, "_blank");
    },
    copyLocation(locationLatitude, locationLongitude) {
      if (!locationLatitude || !locationLongitude) {
        console.error("Invalid latitude or longitude");
        return;
      }

      // Generate the Google Maps link
      const googleMapsLink = `https://www.google.com/maps?q=${locationLatitude},${locationLongitude}`;

      // Copy the link to the clipboard
      navigator.clipboard
        .writeText(googleMapsLink)
        .then(() => {
          // Update button text to "Copied"
          this.buttonText = "Copied";

          // Reset the button text after 2 seconds
          setTimeout(() => {
            this.buttonText = "Copy";
          }, 2000);
        })
        .catch((error) => {
          console.error("Failed to copy the link to clipboard:", error);
        });
    },
    copyObsoleteURL(url) {
      if (!url) {
        console.error("Invalid url");
        return;
      }

      // Copy the link to the clipboard
      navigator.clipboard
        .writeText(url)
        .then(() => {
          // Update button text to "Copied"
          this.urlButtonText = "Copied";

          // Reset the button text after 2 seconds
          setTimeout(() => {
            this.urlButtonText = "Copy";
          }, 2000);
        })
        .catch((error) => {
          console.error("Failed to copy the link to clipboard:", error);
        });
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    // setSeller(item) {
    //   this.setProcessing(true);
    //   this.getSeller(item.sellerId);
    //   this.setProcessing(false);
    //   return this.sellerVal;
    // },
    getSeller(item) {
      //this.setProcessing(true);
      this.loadingData = true;
      const options = {
        id: item,
        data: {},
      };
      if (this.getUser) {
        Service.getSeller(
          options,
          (response) => {
            this.loadingData = false;
            this.sellerObj = response.data;
            //this.setProcessing(false);
            this.setSellerName(this.dataObj);
          },
          (error) => {
            this.loadingData = false;
            this.Alert.error(
              error.response
                ? error.response.data.fault.description
                : "Something went wrong !",
              true
            );
            //this.setProcessing(false);
          }
        );
      }
    },
    setSellerName(item) {
      const characterLength = 101;
      const spliceLength = 100;

      if (
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        if (this.getUserDetails?.transactionType == "RENT") {
          if (item.rentAgentId == this.getUser?.id) {
            if (
              (item.sellerSalutation + " " + item.sellerName).length >
              characterLength
            ) {
              if (this.sellerObj.type == "COOPERATE") {
                this.sellerVal =
                  item.sellerName.substring(0, spliceLength) + "...";
              } else {
                this.sellerVal =
                  (item.sellerSalutation + " " + item.sellerName).substring(
                    0,
                    spliceLength
                  ) + "...";
              }
            } else {
              if (item.sellerName.length > 0) {
                if (this.sellerObj.type == "COOPERATE") {
                  this.sellerVal = item.sellerName;
                } else {
                  this.sellerVal =
                    item.sellerSalutation + " " + item.sellerName;
                }
              } else {
                return "---";
              }
            }
          } else {
            return "Private Seller";
          }
        } else if (this.getUserDetails?.transactionType == "SELL") {
          if (item.sellAgentId == this.getUser?.id) {
            if (
              (item.sellerSalutation + " " + item.sellerName).length >
              characterLength
            ) {
              if (this.sellerObj.type == "COOPERATE") {
                this.sellerVal =
                  item.sellerName.substring(0, spliceLength) + "...";
              } else {
                this.sellerVal =
                  (item.sellerSalutation + " " + item.sellerName).substring(
                    0,
                    spliceLength
                  ) + "...";
              }
            } else {
              if (item.sellerName.length > 0) {
                if (this.sellerObj.type == "COOPERATE") {
                  this.sellerVal = item.sellerName;
                } else {
                  this.sellerVal =
                    item.sellerSalutation + " " + item.sellerName;
                }
              } else {
                return "---";
              }
            }
          } else {
            return "Private Seller";
          }
        }
      } else {
        if (
          (item.sellerSalutation + " " + item.sellerName).length >
          characterLength
        ) {
          if (this.sellerObj.type == "COOPERATE") {
            this.sellerVal = item.sellerName.substring(0, spliceLength) + "...";
          } else {
            this.sellerVal =
              (item.sellerSalutation + " " + item.sellerName).substring(
                0,
                spliceLength
              ) + "...";
          }
        } else {
          if (item.sellerName.length > 0) {
            if (this.sellerObj.type == "COOPERATE") {
              this.sellerVal = item.sellerName;
            } else {
              this.sellerVal = item.sellerSalutation + " " + item.sellerName;
            }
          } else {
            return "---";
          }
        }
      }
    },
    getWithCommas(data, currencyType = "LKR") {
      return CommonFunctions.numberWithCommas(data, currencyType);
    },
    setRentOrSell(val) {
      if (val == "RENT") {
        this.rent = true;
      } else if (val == "SELL") {
        this.sell = true;
      } else if (val == "BOTH") {
        this.rent = true;
        this.sell = true;
      }
    },
    claculateAge(year) {
      if (year === 0) return "---";
      if (!year) return null;
      const currentDate = new Date();
      var diffYears = currentDate.getFullYear() - year;
      if (diffYears == 0) {
        diffYears = "< 1";
      }
      return diffYears + " Years";
    },
    getReadableDateTime(timestamp) {
      // const commonFunctions = new CommonFunctions();
      return CommonFunctions.getReadableDateTime(timestamp);
    },
    toggleSections(name) {
      switch (name) {
        case "LOCATION_DETAILS":
          this.showLocationDetails = !this.showLocationDetails;
          break;

        case "HOUSE_DETAILS":
          this.showHouseDetails = !this.showHouseDetails;
          break;

        case "INDIVIDUAL_DETAILS":
          this.showIndividualDetails = !this.showIndividualDetails;
          break;

        case "RENT_DETAILS":
          this.showRentDetails = !this.showRentDetails;
          break;

        case "SELL_DETAILS":
          this.showSellDetails = !this.showSellDetails;
          break;

        case "CONTACT_DETAILS":
          this.showContactDetails = !this.showContactDetails;
          break;

        case "LANDMARK_DETAILS":
          this.showLandmarkDetails = !this.showLandmarkDetails;
          break;

        case "PROMOTION_DETAILS":
          this.showPromotionDetails = !this.showPromotionDetails;
          break;

        case "OTHER_DETAILS":
          this.showOtherDetails = !this.showOtherDetails;
          break;

        case "EXPAND_ALL":
          this.expandAll = true;
          this.showLocationDetails = true;
          this.showHouseDetails = true;
          this.showIndividualDetails = true;
          this.showRentDetails = true;
          this.showSellDetails = true;
          this.showContactDetails = true;
          this.showPromotionDetails = true;
          this.showLandmarkDetails = true;
          this.showOtherDetails = true;
          break;

        case "COLLAPSE_ALL":
          this.expandAll = false;
          this.showLocationDetails = false;
          this.showHouseDetails = false;
          this.showIndividualDetails = false;
          this.showRentDetails = false;
          this.showSellDetails = false;
          this.showContactDetails = false;
          this.showPromotionDetails = false;
          this.showLandmarkDetails = false;
          this.showOtherDetails = false;
          break;

        default:
          break;
      }
    },
    getStaff(id, type) {
      const options = {
        id: id,
      };

      Service.getStaff(
        options,
        (response) => {
          if (type === "promotionUser") {
            this.promotionUser = `${response.data.fullName} - ${response.data.mobileNumber}`;
          }
          if (type === "inspectionUser") {
            this.inspectionUser = `${response.data.fullName} - ${response.data.mobileNumber}`;
          }
        },
        (error) => {
          console.log("error", error);
        }
      );
    },
    getStaffList() {
      const options = {
        data: {},
      };
      Service.getFieldOfficersList(
        options,

        (response) => {
          console.log("STAFF List", response);
          this.staffList = response.data.map((staff) => ({
            fullName: staff.fullName,
            displayText: `${staff.fullName} - ${staff.mobileNumber}`,
          }));
        },
        (error) => {
          console.log(error);
        }
      );
    },
    getInspactionUser(inspectionUser) {
      return (
        this.staffList.find((staff) => staff.fullName == inspectionUser)
          ?.displayText || ""
      );
    },
  },
};
</script>

<style></style>
