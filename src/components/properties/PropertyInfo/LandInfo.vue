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
        <v-col class="pa-0 text-value-style" cols="12" md="2">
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
          <div class="text-label-style">Referral Name</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            : {{ dataObj.sourceData.salutation }}
            {{ dataObj.sourceData.name ? dataObj.sourceData.name : "---" }}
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
          <!-- <div class="text-value-style" :style="{
            color: setSeller(dataObj) == 'Private Seller' ? '#B12721' : '',
            fontWeight: setSeller(dataObj) == 'Private Seller' ? 'bold' : '',
          }">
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
        <v-col class="pa-0 text-label-style" cols="12" md="2">
          <div>Seller Status</div>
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
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <v-row class="rowContainerWrapper text-label-style">
            Extent (perches)
          </v-row>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <v-row class="rowContainerWrapper text-value-style">
            : {{ dataObj.landAreaPerch ? dataObj.landAreaPerch : "---" }}
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <v-row class="rowContainerWrapper text-label-style">
            Price Per Perch
          </v-row>
        </v-col>
        <v-col class="pa-0" cols="12" md="2">
          <v-row class="rowContainerWrapper text-value-style">
            :
            {{
              dataObj.pricePerPerch
                ? getWithCommas(dataObj.pricePerPerch)
                : "---"
            }}
          </v-row>
        </v-col>
        <v-col class="pa-0 d-flex" cols="12" md="8">
          <div class="text-value-style">Total Value</div>

          <div class="text-value-style">
            :
            {{ dataObj.totalValue ? getWithCommas(dataObj.totalValue) : "---" }}
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Price</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            :
            {{
              dataObj.rentOrSell == "SELL"
                ? dataObj.sellInformation.price
                  ? getWithCommas(dataObj.sellInformation.price)
                  : "---"
                : dataObj.rentInformation.rentFee
                ? getWithCommas(dataObj.rentInformation.rentFee)
                : "---"
            }}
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
      <!-- <v-row
        v-if="dataObj.ownership == 'One of Owners'"
        class="rowContainerWrapper"
      >
        <v-col class="pa-0 text-label-style" cols="12" md="2">
          <div>Owners</div>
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
        <v-col class="pa-0 text-label-style" cols="12" md="2">
          <div>notes</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            : {{ dataObj.note ? dataObj.note : "---" }}
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="2">
          <div>Exclusive Property</div>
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
        <v-col
          class="pa-0 text-label-style"
          cols="12"
          md="2"
          style="align-self: center"
        >
          <div>Property Sub Categories</div>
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
      Land Location Details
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
            Assessment Number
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
          <v-row class="rowContainerWrapper text-value-style">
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
      ref="landDetailsSection"
      @click="toggleSections('LAND_DETAILS')"
    >
      Land Details
      <v-icon v-if="showLandDetails"> mdi-chevron-up </v-icon>
      <v-icon v-else> mdi-chevron-down </v-icon>
    </v-row>

    <div
      v-if="showLandDetails"
      style="display: flex; flex-direction: row"
      class="pt-2"
    >
      <div style="display: flex; flex-direction: column; width: 35%">
        <v-row no-gutters>
          <span class="mr-2 text-label-style">Property Grade : </span>
          <div class="text-value-style">
            {{ dataObj.propertyGrade ?? "---" }}
          </div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0" cols="12" md="5">
            <v-row class="rowContainerWrapper text-label-style">
              Approved Survey Plan
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="7">
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center"
            >
              :
              <v-checkbox
                v-model="dataObj.approvedSurveyPlan"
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
          v-if="dataObj.approvedSurveyPlan"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0" cols="12" md="5">
            <v-row class="rowContainerWrapper text-label-style">
              Approved Date
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="7">
            <v-row
              class="rowContainerWrapper text-value-style"
              style="display: flex; align-items: center"
            >
              :
              {{
                dataObj.approvedDate != 0
                  ? getApprovedDate(dataObj.approvedDate)
                  : "---"
              }}
            </v-row>
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
          v-if="
            approvedYearsDifference !== null && approvedYearsDifference > 10
          "
        >
          <v-col class="pa-0" cols="12" md="5">
            <v-row class="rowContainerWrapper text-label-style">
              Resurvey Required
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="7">
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center"
            >
              :
              <v-checkbox-btn
                hide-details
                density="compact"
                :model-value="true"
                :color="primaryColor"
                readonly
              ></v-checkbox-btn>
            </v-row>
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="5">
            <v-row class="rowContainerWrapper text-label-style">
              Extent (perches)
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
            <v-row class="rowContainerWrapper text-label-style"> Shape </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="7">
            <v-row class="rowContainerWrapper text-value-style">
              : {{ dataObj.landShape ? dataObj.landShape : "---" }}
            </v-row>
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="5">
            <v-row class="rowContainerWrapper text-label-style">
              Direction
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="7">
            <v-row class="rowContainerWrapper text-value-style">
              : {{ dataObj.direction ? dataObj.direction : "---" }}
            </v-row>
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="5">
            <v-row class="rowContainerWrapper text-label-style">
              Soil Condition
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="7">
            <v-row class="rowContainerWrapper text-value-style">
              : {{ dataObj.soilCondition ? dataObj.soilCondition : "---" }}
            </v-row>
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0 text-label-style" cols="12" md="5">
            <v-row class="rowContainerWrapper"> Road Frontage </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="7">
            <v-row class="rowContainerWrapper text-value-style">
              : {{ dataObj.roadFrontage ? dataObj.roadFrontage : "---" }}
            </v-row>
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0 text-label-style" cols="12" md="5">
            <v-row class="rowContainerWrapper"> Road Condiion </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="7">
            <v-row class="rowContainerWrapper text-value-style">
              : {{ dataObj.accessRoad ? dataObj.accessRoad : "---" }}
            </v-row>
          </v-col>
        </v-row>
      </div>

      <div style="display: flex; flex-direction: column; width: 65%">
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="4">
            <v-row class="rowContainerWrapper text-label-style">
              Road Width (ft)
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="8">
            <v-row class="rowContainerWrapper text-value-style">
              : {{ dataObj.roadWidth ? dataObj.roadWidth : "---" }}
            </v-row>
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="4">
            <v-row class="rowContainerWrapper text-label-style">
              Application
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="8">
            <div style="display: flex; align-items: center">
              :
              <div
                style="
                  display: flex;
                  gap: 5px;
                  flex-wrap: wrap;
                  font-size: 15px;
                "
              >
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
        >
          <v-col class="pa-0" cols="12" md="4">
            <v-row class="rowContainerWrapper"> Main Road Facing </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="8">
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center"
            >
              :
              <v-checkbox
                v-model="dataObj.mainRoadFacing"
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
          <v-col class="pa-0" cols="12" md="4">
            <v-row class="rowContainerWrapper text-label-style">
              Livable House Available
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="8">
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center"
            >
              :
              <v-checkbox
                v-model="dataObj.houseAvailable"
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
          style="display: flex; align-items: center"
          v-if="dataObj.rentOrSell == 'SELL'"
        >
          <v-col class="pa-0" cols="12" md="4">
            <v-row class="rowContainerWrapper text-label-style">
              House @ Land value
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="8">
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center"
            >
              :
              <v-checkbox
                v-model="dataObj.houseAtLandValue"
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
          <v-col class="pa-0" cols="12" md="4">
            <v-row class="rowContainerWrapper text-label-style"
              >Related House Property ID
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="8">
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
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="4">
            <v-row class="rowContainerWrapper text-label-style"> Views </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="8">
            <v-row class="rowContainerWrapper text-value-style">
              :
              {{ dataObj.views.length > 0 ? dataObj.views.join(", ") : "---" }}
            </v-row>
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="4">
            <v-row class="rowContainerWrapper text-label-style">
              Neighborhood
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="8">
            <v-row class="rowContainerWrapper text-value-style">
              : {{ dataObj.neighbourhood ? dataObj.neighbourhood : "---" }}
            </v-row>
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="4">
            <v-row class="rowContainerWrapper text-label-style">
              Noise and Pollution
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="8">
            <v-row class="rowContainerWrapper text-value-style">
              :
              {{
                dataObj.noiseAndPopulation ? dataObj.noiseAndPopulation : "---"
              }}
            </v-row>
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="4">
            <v-row class="rowContainerWrapper text-label-style">
              Land Level
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="8">
            <v-row class="rowContainerWrapper text-value-style">
              : {{ dataObj.level ? dataObj.level : "---" }}
            </v-row>
          </v-col>
        </v-row>

        <v-row
          class="rowContainerWrapper"
          v-if="dataObj.level != 'Same as Road level'"
        >
          <v-col class="pa-0" cols="12" md="4">
            <v-row class="rowContainerWrapper text-label-style">
              Level Diff(ft)
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="8">
            <v-row class="rowContainerWrapper text-value-style">
              :
              {{ dataObj.levelDifference ? dataObj.levelDifference : "---" }}
            </v-row>
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0" cols="12" md="4">
            <v-row class="rowContainerWrapper text-label-style">
              Flood Risk
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="8">
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center"
            >
              :
              <v-checkbox
                v-model="dataObj.floodRisk"
                hide-details
                density="compact"
                :color="primaryColor"
                readonly
              >
              </v-checkbox>
            </v-row>
          </v-col>
        </v-row>
      </div>
    </div>

    <v-col class="pa-0">
      <div
        style="
          display: flex;
          border-bottom: 1px solid black;
          font-size: 20px;
          font-weight: bold;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
        "
        ref="boundaryDetailsSection"
        @click="toggleSections('BOUNDARY_DETAILS')"
      >
        Boundaries
        <v-icon v-if="showBoundaryDetails"> mdi-chevron-up </v-icon>
        <v-icon v-else> mdi-chevron-down </v-icon>
      </div>
      <div v-if="showBoundaryDetails">
        <div
          v-if="
            dataObj.boundaries &&
            dataObj.boundaries.filter((item) => item.selected).length > 0
          "
          style="
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div
            v-for="(item, idx) in dataObj.boundaries.filter(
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
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="2">
            <v-row class="rowContainerWrapper text-label-style">
              Comment
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="10">
            <v-row class="rowContainerWrapper text-value-style">
              : {{ dataObj.comment ? dataObj.comment : "---" }}
            </v-row>
          </v-col>
        </v-row>
      </div>
    </v-col>

    <v-col class="pa-0">
      <div
        style="
          display: flex;
          border-bottom: 1px solid black;
          font-size: 20px;
          font-weight: bold;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
        "
        ref="utilityDetailsSection"
        @click="toggleSections('UTILITY_DETAILS')"
      >
        Utilities & Infrastructure
        <v-icon v-if="showUtilityDetails"> mdi-chevron-up </v-icon>
        <v-icon v-else> mdi-chevron-down </v-icon>
      </div>
      <div v-if="showUtilityDetails">
        <div
          v-if="
            dataObj.utilitiesAndInfrastructure &&
            dataObj.utilitiesAndInfrastructure.filter((item) => item.selected)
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
            v-for="(item, idx) in dataObj.utilitiesAndInfrastructure.filter(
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
      </div>
    </v-col>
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
                ? dataObj.rentInformation.securityDepositMonths + "months"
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
          v-if="!dataObj.rentInformation.includeManagementFee"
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
        <v-row class="rowContainerWrapper" v-if="dataObj.rentOrSell == 'SELL'">
          <v-col class="pa-0" cols="12" md="2">
            <v-row class="rowContainerWrapper text-label-style">
              Price Per Perch
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="10">
            <v-row class="rowContainerWrapper text-value-style">
              :
              {{
                dataObj.pricePerPerch
                  ? getWithCommas(dataObj.pricePerPerch)
                  : "---"
              }}
            </v-row>
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper" v-if="dataObj.rentOrSell == 'SELL'">
          <v-col class="pa-0" cols="12" md="2">
            <v-row class="rowContainerWrapper text-label-style">
              Total Value
            </v-row>
          </v-col>
          <v-col class="pa-0" cols="12" md="10">
            <v-row class="rowContainerWrapper text-value-style">
              :
              {{
                dataObj.totalValue ? getWithCommas(dataObj.totalValue) : "---"
              }}
            </v-row>
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
          v-if="!dataObj.sellInformation.includeManagementFee"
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
          <v-col class="pa-0 text-label-style" cols="12" md="3">
            <div>Price in Foreign Currency</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="9">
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
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="3">
          <div class="text-label-style">Key is With Us</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="9">
          <div class="text-value-style">
            : {{ dataObj.keyIsAvailable ? "Yes" : "No" }}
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
                <span class="text-label-style">{{ item.name }}</span>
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
                <span class="text-label-style">
                  {{ item.name }}
                </span>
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
                <span class="text-label-style">
                  {{ item.name }}
                </span>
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
                <span class="text-label-style">
                  {{ item.name }}
                </span>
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
                <span class="text-label-style">
                  {{ item.name }}
                </span>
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
      @click="toggleSections('PROMOTION_DETAILS')"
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
              {{ item.description }}
            </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="rowContainerWrapper pt-4">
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
      applicationList: [
        {
          name: "Residential",
          value: "RESIDENTIAL",
        },
        {
          name: "Agricultural",
          value: "AGRICULTURAL",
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
      urlButtonText: "Copy",
      sellerObj: {},
      sellerVal: "",
      showLocationDetails: false,
      showLandDetails: false,
      showBoundaryDetails: false,
      showUtilityDetails: false,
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
    showLandDetails(newVal) {
      if (newVal) {
        this.$nextTick(() => {
          this.$refs.landDetailsSection?.$el?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }
    },
    showBoundaryDetails(newVal) {
      if (newVal) {
        this.$nextTick(() => {
          this.$refs.boundaryDetailsSection?.$el?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }
    },
    showUtilityDetails(newVal) {
      if (newVal) {
        this.$nextTick(() => {
          this.$refs.utilityDetailsSection?.$el?.scrollIntoView({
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
    approvedYearsDifference() {
      if (!this.dataObj.approvedDate) return null;
      const approvedDate = new Date(this.dataObj.approvedDate);
      const currentDate = new Date();
      const diffYears = currentDate.getFullYear() - approvedDate.getFullYear();
      return diffYears;
    },
  },
  created() {
    this.dataObj = this.unitRequestObj;
    this.getSeller(this.dataObj.sellerId);
    this.categoryList = JSON.parse(JSON.stringify(SubCategoriesJson))[
      PropertyTypeEnums.LAND
    ];
    this.setRentOrSell(this.dataObj.rentOrSell);
  },
  methods: {
    ...mapActions(["setProcessing"]),
    getApprovedDate(epoch) {
      return CommonFunctions.getReadableDate(epoch / 1000);
    },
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
        if (this.getUserDetails?.propertyClass == PropertyTypeEnums.LAND) {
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
    getReadableDateTime(timestamp) {
      // const commonFunctions = new CommonFunctions();
      return CommonFunctions.getReadableDateTime(timestamp);
    },
    toggleSections(name) {
      switch (name) {
        case "LOCATION_DETAILS":
          this.showLocationDetails = !this.showLocationDetails;
          break;

        case "LAND_DETAILS":
          this.showLandDetails = !this.showLandDetails;
          break;

        case "BOUNDARY_DETAILS":
          this.showBoundaryDetails = !this.showBoundaryDetails;
          break;

        case "UTILITY_DETAILS":
          this.showUtilityDetails = !this.showUtilityDetails;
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
          this.showLandDetails = true;
          this.showBoundaryDetails = true;
          this.showUtilityDetails = true;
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
          this.showLandDetails = false;
          this.showBoundaryDetails = false;
          this.showUtilityDetails = false;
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