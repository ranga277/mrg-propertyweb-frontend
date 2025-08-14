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
          <div class="text-value-style">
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
          <!-- <div
            :style="{
              color: setSeller(dataObj) == 'Private Seller' ? '#B12721' : '',
              fontWeight: setSeller(dataObj) == 'Private Seller' ? 'bold' : '',
            }"
            class="text-value-style"
          >
            : {{ setSeller(dataObj) }}
          </div> -->
          <div
            :style="{
              color: sellerVal == 'Private Seller' ? '#B12721' : '',
              fontWeight: this.sellerVal == 'Private Seller' ? 'bold' : '',
            }"
            class="text-value-style"
          >
            : {{ sellerVal }}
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
          <div class="text-label-style">Notes</div>
        </v-col>
        {{}}
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            : {{ dataObj.note ? dataObj.note : "---" }}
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
            {{ urlButtonText }}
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
          <div class="text-label-style">Local Authority Area</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">: {{ dataObj.addressTown }}</div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Town</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">: {{ dataObj.localAuthorityArea }}</div>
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
          <div class="text-label-style">Location Verified</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            : {{ dataObj.locationVerified ? "Yes" : "No" }}
          </div>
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
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <div class="text-label-style">Project</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div class="text-value-style">
            :
            {{
              dataObj.projectId
                ? dataObj.projectId + " - " + dataObj.projectName
                : "---"
            }}
          </div>
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper pa-2 main-v-card-border-color-class"
        style="
          border-radius: 10px;
          background-color: #f5f5f5;
          display: flex;
          justify-content: space-between;
          flex: 0;
          cursor: pointer;
        "
        @click="toggleProjectDetails"
      >
        <div>Project Details</div>
        <v-icon v-if="showProjectDetails" @click.stop="toggleProjectDetails">
          mdi-chevron-up
        </v-icon>
        <v-icon v-else @click.stop="toggleProjectDetails">
          mdi-chevron-down
        </v-icon>
      </v-row>
      <v-row
        v-if="showProjectDetails"
        class="rowContainerWrapper pa-3"
        style="
          border-radius: 10px;
          border: 1px solid #d3d3d3;
          height: 400px;
          overflow-y: auto;
          padding: 10px;
        "
      >
        <ApartmentProjectInfo
          :isPublic="isPublic"
          :projectRequestObj="propertyProjectRequestObj"
          :selectedTower="dataObj.towerNoOrName ? dataObj.towerNoOrName : null"
          :unitRequestObj="dataObj"
        />
      </v-row>

      <!-- <v-row
        class="rowContainerWrapper"
        v-if="dataObj.projectId == 'No project'"
      >
        <v-col
          class="pa-0"
          style="display: flex; flex-direction: column; gap: 10px"
        >
          <div class="mr-2">Location :</div>
          {{ dataObj.locationCity }}
        </v-col>
      </v-row> -->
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
      ref="unitDetailsSection"
      @click="toggleSections('UNIT_DETAILS')"
    >
      Unit Details
      <v-icon v-if="showUnitDetails"> mdi-chevron-up </v-icon>
      <v-icon v-else> mdi-chevron-down </v-icon>
    </v-row>

    <div v-if="showUnitDetails">
      <div style="display: flex; flex-direction: row; gap: 4px">
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="2">
            <div class="text-label-style">Tower Number/Name</div>
          </v-col>
          <v-col class="pa-0" cols="12" md="3">
            <div class="text-value-style">
              &nbsp; &nbsp; &nbsp; &nbsp;:
              {{ dataObj.towerNoOrName ? dataObj.towerNoOrName : "---" }}
            </div>
          </v-col>
          <v-col
            v-if="dataObj.towerNoOrName"
            class="pa-0 pl-4"
            cols="12"
            md="3"
            style="align-self: center"
          >
            <li
              style="font-weight: bold; list-style-type: none; color: #93211c"
            >
              Tower Age :
              {{
                dataObj.yearOfConstruction
                  ? claculateAge(dataObj.yearOfConstruction)
                  : "---"
              }}
            </li>
          </v-col>
        </v-row>
      </div>

      <div style="display: flex; flex-direction: row" class="pt-2">
        <div
          style="display: flex; flex-direction: column; gap: 0px; width: 40%"
        >
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="6">
              <div class="text-label-style">Unit Number</div>
            </v-col>
            <v-col class="pa-0" cols="12" md="4">
              <div class="text-value-style">
                : {{ dataObj.unitNo ? dataObj.unitNo : "---" }}
              </div>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="6">
              <div class="text-label-style">Floor Number</div>
            </v-col>
            <v-col class="pa-0" cols="12" md="4">
              <div class="text-value-style">
                : {{ dataObj.floorNo ? dataObj.floorNo : "---" }}
              </div>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="6">
              <div class="text-label-style">No of Units on the Floor</div>
            </v-col>
            <v-col class="pa-0" cols="12" md="4">
              <div class="text-value-style">
                :
                {{
                  dataObj.noOfUnitsOnFloor ? dataObj.noOfUnitsOnFloor : "---"
                }}
              </div>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="6">
              <div class="text-label-style">Number of Rooms</div>
            </v-col>
            <v-col class="pa-0" cols="12" md="4">
              <div class="text-value-style">
                : {{ dataObj.noOfRooms ? dataObj.noOfRooms : "---" }}
              </div>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="6">
              <div class="text-label-style">Number of A/C</div>
            </v-col>
            <v-col class="pa-0" cols="12" md="4">
              <div class="text-value-style">
                : {{ dataObj.noOfACs ? dataObj.noOfACs : "---" }}
              </div>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="6">
              <div class="text-label-style">Attached Bathrooms</div>
            </v-col>
            <v-col class="pa-0" cols="12" md="4">
              <div class="text-value-style">
                :
                {{
                  dataObj.noOfAttachedBathrooms
                    ? dataObj.noOfAttachedBathrooms
                    : "---"
                }}
              </div>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="6">
              <div class="text-label-style">Common Bathrooms</div>
            </v-col>
            <v-col class="pa-0" cols="12" md="4">
              <div class="text-value-style">
                :
                {{
                  dataObj.noOfCommonBathrooms
                    ? dataObj.noOfCommonBathrooms
                    : "---"
                }}
              </div>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="6">
              <div class="text-label-style">Unit Area Sqft</div>
            </v-col>
            <v-col class="pa-0" cols="12" md="4">
              <div class="text-value-style">
                : {{ dataObj.unitAreaSqft ? dataObj.unitAreaSqft : "---" }}
              </div>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="6">
              <div class="text-label-style">Number of Balconies</div>
            </v-col>
            <v-col class="pa-0" cols="12" md="4">
              <div class="text-value-style">
                : {{ dataObj.noOfBalconies ? dataObj.noOfBalconies : "---" }}
              </div>
            </v-col>
          </v-row>
        </div>

        <div
          style="display: flex; flex-direction: column; gap: 8px; width: 60%"
        >
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="3">
              <div class="text-label-style" style="font-weight: 600">
                Unit Direction
              </div>
            </v-col>
            <v-col class="pa-0" cols="12" md="9">
              <div class="text-value-style">
                : {{ dataObj.unitDirection ? dataObj.unitDirection : "---" }}
              </div>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="3">
              <div class="text-label-style" style="font-weight: 600">
                Condition
              </div>
            </v-col>
            <v-col class="pa-0" cols="12" md="9">
              <div class="text-value-style">
                : {{ dataObj.condition ? dataObj.condition : "---" }}
              </div>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="3">
              <div class="text-label-style" style="font-weight: 600">Views</div>
            </v-col>
            <v-col class="pa-0" cols="12" md="9">
              <div class="text-value-style">
                :
                {{ dataObj.views.length > 0 ? dataObj.views.join(",") : "---" }}
              </div>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="3">
              <div class="text-label-style">Occupied Status</div>
            </v-col>
            <v-col class="pa-0" cols="12" md="9">
              <div class="text-value-style">
                : {{ dataObj.occupation ? dataObj.occupation : "---" }}
              </div>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="3">
              <div class="text-label-style">Furniture</div>
            </v-col>
            <v-col class="pa-0" cols="12" md="9">
              <div
                style="display: flex; align-items: center"
                class="text-value-style"
              >
                : {{ dataObj.furniture }}
                <!-- <v-radio-group v-model="dataObj.furniture" readonly inline hide-details density="compact"
                :color="primaryColor">
                <div style="display: flex; gap: 3%; flex: 1">
                  <v-radio label="Unfurnished" value="Unfurnished" :color="primaryColor"></v-radio>
                  <v-radio label="Furnished" value="Furnished" :color="primaryColor"></v-radio>
                  <v-radio label="Semi Furnished" value="Semi Furnished" :color="primaryColor"></v-radio>
                </div>
              </v-radio-group> -->
              </div>
            </v-col>
          </v-row>

          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0" cols="12" md="3">
              <v-checkbox
                v-model="dataObj.maidRoom"
                class="mr-4"
                readonly
                hide-details
                density="compact"
                :color="primaryColor"
              >
                <template v-slot:label>
                  <span class="text-label-style">Maid room</span>
                </template>
              </v-checkbox>
            </v-col>
            <v-col class="pa-0" cols="12" md="4">
              <v-checkbox
                v-model="dataObj.maidToiletAndBathroom"
                readonly
                class="mr-4"
                hide-details
                density="compact"
                :color="primaryColor"
              >
                <template v-slot:label>
                  <span class="text-label-style">Maid Toilet & Bath</span>
                </template>
              </v-checkbox>
            </v-col>
          </v-row>
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0 text-label-style" cols="12" md="3">
              No of Parking</v-col
            >
            <v-col class="pa-0" cols="12" md="9">
              <div class="text-value-style">
                : {{ dataObj.noOfParkings ? dataObj.noOfParkings : "---" }}
              </div>
            </v-col>
          </v-row>

          <v-row class="rowContainerWrapper">
            <v-col class="pa-0" cols="12" md="12">
              <v-table
                density="compact"
                style="
                  border: 2px;
                  border-color: #d3d3d3;
                  border-style: solid;
                  border-radius: 10px;
                "
              >
                <thead style="background-color: #e9e9e9">
                  <tr>
                    <th class="text-left">
                      <span class="text-label-style"> Covered </span>
                    </th>
                    <th class="text-left text-label-style">
                      <span class="text-label-style"> Uncovered </span>
                    </th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>
                      {{
                        getGroupedParkingSlots("Covered")
                          .map((item) => item.identification)
                          .join(", ")
                      }}
                    </td>

                    <td>
                      {{
                        getGroupedParkingSlots("Uncovered")
                          .map((item) => item.identification)
                          .join(", ")
                      }}
                    </td>
                  </tr>
                </tbody>
              </v-table>
            </v-col>
          </v-row>
        </div>

        <!-- <div>------</div>

        <div
          v-for="(item, n) in dataObj.parkings"
          :key="n"
          style="display: flex; flex-direction: column; gap: 10px"
          class="main-v-card-border-color-class pa-2 list-wrapper-background-color"
        >
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0" cols="12" md="3">
              <v-radio-group
                v-model="item.covered"
                inline
                hide-details
                density="compact"
                bg-color="white"
                :color="primaryColor"
                readonly
              >
                <v-radio label="Covered" value="Covered"></v-radio>
                <v-radio
                  class="ml-2"
                  label="Uncovered"
                  value="Uncovered"
                ></v-radio>
              </v-radio-group>
            </v-col>
            <v-col class="pa-0" cols="12" md="4">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center; gap: 10px"
              >
                Slot Identification
                <v-text-field
                  v-model="item.identification"
                  variant="outlined"
                  hide-details
                  density="compact"
                  bg-color="white"
                  placeholder="Enter slot identification"
                  readonly
                ></v-text-field>
              </v-row>
            </v-col>
          </v-row>
        </div> -->
        <!-- <v-row
                  class="rowContainerWrapper"
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                  "
                >
                  Layout of the unit
                  <div style="text-decoration: underline; color: #366bfd">
                    View layout
                  </div>
                </v-row> -->
      </div>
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
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="2" style="align-self: center">
            <div class="text-label-style">Foreigners Only</div>
          </v-col>
          <v-col
            class="pa-0"
            cols="12"
            md="10"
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
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="2">
            <div class="text-label-style">Minimum Term</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="10">
            : {{ dataObj.rentInformation.minimumTermMonths + " months" }}
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="2">
            <div class="text-label-style">Rent in Advance</div>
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
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="2">
            <div class="text-label-style">Security Deposit</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="2">
            :
            {{
              dataObj.rentInformation.securityDeposit
                ? getWithCommas(dataObj.rentInformation.securityDeposit)
                : "---"
            }}
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="2" style="align-self: center">
            <div class="text-label-style">Monthly Rent</div>
          </v-col>
          <v-col
            class="pa-0"
            cols="12"
            md="10"
            style="display: flex; align-items: center; gap: 3%"
          >
            <span class="text-value-style">
              : {{ getWithCommas(dataObj.rentInformation.rentFee) }}
            </span>
            <v-checkbox
              readonly
              v-model="dataObj.rentInformation.negotiable"
              density="compact"
              hide-details
              label="Negotiable"
              :color="primaryColor"
            ></v-checkbox>
            <v-checkbox
              readonly
              v-model="dataObj.rentInformation.includeManagementFee"
              density="compact"
              hide-details
              label="Including management fee"
              :color="primaryColor"
            ></v-checkbox>
          </v-col>
        </v-row>
        <v-row
          v-if="dataObj.rentInformation.includeManagementFee == false"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-col class="pa-0" cols="12" md="2">
            <div class="text-label-style">Management Fee</div>
          </v-col>
          <v-col
            class="pa-0"
            cols="12"
            md="10"
            style="display: flex; align-items: center; gap: 3%"
          >
            <span class="text-value-style">
              :
              {{
                dataObj.rentInformation.managementFee
                  ? getWithCommas(dataObj.rentInformation.managementFee) +
                    " / " +
                    dataObj.rentInformation.managementFeeType.toLowerCase()
                  : "---"
              }}
            </span>
            <v-checkbox
              readonly
              v-model="dataObj.rentInformation.includingSinkingFund"
              density="compact"
              hide-details
              :color="primaryColor"
              label="Including sinking fund"
            ></v-checkbox>
          </v-col>
        </v-row>
        <v-row
          v-if="dataObj.rentInformation.includingSinkingFund == false"
          class="rowContainerWrapper"
        >
          <v-col class="pa-0" cols="12" md="2">
            <div class="text-label-style">Sinking Fund</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="10">
            :
            {{
              dataObj.rentInformation.sinkingFund
                ? getWithCommas(dataObj.rentInformation.sinkingFund)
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
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="2" style="align-self: center">
            <div class="text-label-style">Deed Status</div>
          </v-col>
          <v-col
            class="pa-0"
            cols="12"
            md="10"
            style="display: flex; align-items: center"
          >
            :
            <v-checkbox
              v-model="dataObj.sellInformation.deedStatus"
              value="In Hand"
              density="compact"
              hide-details
              label="Deeds in hand "
              readonly
              :color="primaryColor"
            ></v-checkbox>
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="2" style="align-self: center">
            <div class="text-label-style">Status of Payment</div>
          </v-col>
          <v-col
            class="pa-0"
            cols="12"
            md="10"
            style="display: flex; align-items: center"
          >
            :
            <v-radio-group
              readonly
              v-model="dataObj.sellInformation.paymentStatus"
              inline
              hide-details
              density="compact"
              :color="primaryColor"
            >
              <div style="display: flex; flex: 1; gap: 3%">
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
        </v-row>

        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="2">
            <div class="text-label-style">Management Fee</div>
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
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="2">
            <div class="text-label-style">Sinking Fund</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="10">
            :
            {{
              dataObj.sellInformation.sinkingFund
                ? getWithCommas(dataObj.sellInformation.sinkingFund)
                : "---"
            }}
          </v-col>
        </v-row>

        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="2" style="align-self: center">
            <div class="text-label-style">Price</div>
          </v-col>
          <v-col
            class="pa-0"
            cols="12"
            md="10"
            style="display: flex; align-items: center; gap: 3%"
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
          </v-col>
        </v-row>

        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" cols="12" md="2">
            <div class="text-label-style">Price in Foreign Currency</div>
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
      Contact Person Details for Inspection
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
        <v-col class="pa-0 text-label-style" cols="12" md="3">
          Inspection Person Name
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="9">
          :
          {{
            dataObj.inspectionPersonName ? dataObj.inspectionPersonName : "---"
          }}
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="3">
          Inspection Person Contact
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
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="3">
          Inspection Person Instruction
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
import { PropertyTypeEnums } from "@/commons/enums";
import SubCategoriesJson from "@/components/defaultJsons/subCategoriesJson.json";
import { UserRoleEnums } from "@/commons/enums";
import { mapGetters } from "vuex";
import ApartmentProjectInfo from "@/components/properties/ProjectInfo/ApartmentProjectInfo.vue";
import Service from "@/services/api.service";
import { mapActions } from "vuex";
import { FilteringOperators } from "@/commons/enums";

export default {
  data() {
    return {
      FilteringOperators,
      CommonFunctions,
      primaryColor: ColorVariables.mainTxtColor,
      primaryBtnColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      dataObj: {},
      propertyProjectRequestObj: {},
      categoryList: [],
      rent: false,
      sell: false,
      showProjectDetails: false,
      sellerObj: {},
      sellerVal: "",
      promotionHeaders: [
        { title: "Name", key: "name" },
        { title: "Description", key: "description" },
      ],
      urlButtonText: "Copy",
      showUnitDetails: false,
      showRentDetails: false,
      showSellDetails: false,
      showContactDetails: false,
      showPromotionDetails: false,
      showOtherDetails: false,
      expandAll: false,
      promotionUser: "",
      inspectionUser: "",
      staffList: [],
    };
  },
  mounted() {
    this.getStaffList();
  },
  components: {
    ApartmentProjectInfo,
  },
  props: {
    unitRequestObj: Object,
    isPublic: Boolean,
    projectRequestObj: Object,
    isBuyerRequirementMode: Boolean,
    hideContactInfo: Boolean,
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
    projectRequestObj: {
      handler: function (val) {
        if (Object.keys(val).length > 0) {
          this.propertyProjectRequestObj = val;
        }
      },
      deep: true,
    },
    showUnitDetails(newVal) {
      if (newVal) {
        this.$nextTick(() => {
          this.$refs.unitDetailsSection?.$el?.scrollIntoView({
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
  created() {
    this.dataObj = this.unitRequestObj;
    this.getSeller(this.dataObj.sellerId);
    this.propertyProjectRequestObj = this.projectRequestObj;
    this.categoryList = JSON.parse(JSON.stringify(SubCategoriesJson))[
      PropertyTypeEnums.APARTMENT
    ];
    this.setRentOrSell(this.dataObj.rentOrSell);
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  methods: {
    ...mapActions(["setProcessing"]),
    filterCategoryList(list) {
      if (
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        var tempArr = [];
        if (this.getUserDetails?.propertyClass == PropertyTypeEnums.APARTMENT) {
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
    getOverseasCurrentTime() {
      return CommonFunctions.getOverseasCurrentTime(
        this.sellerObj.overseasNumber.timeZone
      );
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
    setSellerName(item) {
      console.log("Get seller", this.sellerObj.type);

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
              // return (
              //   (item.sellerSalutation + " " + item.sellerName).substring(
              //     0,
              //     spliceLength
              //   ) + "..."
              // );
            } else {
              if (item.sellerName.length > 0) {
                if (this.sellerObj.type == "COOPERATE") {
                  this.sellerVal = item.sellerName;
                } else {
                  this.sellerVal =
                    item.sellerSalutation + " " + item.sellerName;
                }
              } else {
                this.sellerVal = "---";
              }
            }
          } else {
            this.sellerVal = "Private Seller";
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
                this.sellerVal = "---";
              }
            }
          } else {
            this.sellerVal = "Private Seller";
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
            this.sellerVal = "---";
          }
        }
      }
    },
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
    getWithCommas(data) {
      return CommonFunctions.numberWithCommas(data);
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
    toggleProjectDetails() {
      this.showProjectDetails = !this.showProjectDetails;
    },
    toggleSections(name) {
      switch (name) {
        case "UNIT_DETAILS":
          this.showUnitDetails = !this.showUnitDetails;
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

        case "PROMOTION_DETAILS":
          this.showPromotionDetails = !this.showPromotionDetails;
          break;

        case "OTHER_DETAILS":
          this.showOtherDetails = !this.showOtherDetails;
          break;

        case "EXPAND_ALL":
          this.expandAll = true;
          this.showUnitDetails = true;
          this.showRentDetails = true;
          this.showSellDetails = true;
          this.showContactDetails = true;
          this.showPromotionDetails = true;
          this.showOtherDetails = true;
          break;

        case "COLLAPSE_ALL":
          this.expandAll = false;
          this.showUnitDetails = false;
          this.showRentDetails = false;
          this.showSellDetails = false;
          this.showContactDetails = false;
          this.showPromotionDetails = false;
          this.showOtherDetails = false;
          break;

        default:
          break;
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

    getGroupedParkingSlots(type) {
      var slots = [];

      if (type == "Covered") {
        slots = this.dataObj.parkings.filter(
          (item) => item.covered == "Covered"
        );
      } else {
        slots = this.dataObj.parkings.filter(
          (item) => item.covered == "Uncovered"
        );
      }

      return slots;
    },
    getReadableDateTime(timestamp) {
      // const commonFunctions = new CommonFunctions();
      return CommonFunctions.getReadableDateTime(timestamp);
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
    copyLocation(locationLatitude, locationLongitude) {
      if (!locationLatitude || !locationLongitude) {
        console.error("Invalid location coordinates");
        return;
      }

      const url = `https://www.google.com/maps/search/?api=1&query=${locationLatitude},${locationLongitude}`;
      this.copyObsoleteURL(url);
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
    //  getStaffList() {
    //   const options = {
    //     data: {
    //       filterData: [
    //         {
    //           property: "type",
    //           value: "CEO",
    //           operator: FilteringOperators.STRING_NOT_EQUAL,

    //         },
    //       ]
    //     },
    //   };
    //    console.log("STAFF List", "");
    //   Service.getStaffList(
    //     options,

    //     (response) => {
    //       console.log("STAFF List", response);
    //       this.staffList = response.data.map((staff) => ({
    //         staffId: staff.staffId,

    //          displayText: `${staff.salutation} ${staff.fullName} `,
    //       }));
    //     },
    //     (error) => {
    //       console.log(error);
    //     }
    //   );
    // },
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

<style scoped>
/* Removes the dropdown arrow icon */
.no-arrow-select .v-field__append-inner {
  display: none !important;
}

/* Optional: Removes any remaining focus effects */
.no-arrow-select .v-field__outline {
  display: none !important;
}
</style>
