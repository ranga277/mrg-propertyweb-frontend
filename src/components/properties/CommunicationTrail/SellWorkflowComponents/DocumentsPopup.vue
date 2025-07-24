<template>
  <div>
    <v-row no-gutters class="rowContainerWrapper">
      <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          no-gutters
          class="rowContainerWrapper"
          style="font-weight: bold"
        >
          Calling for Documents (Buyer)
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.priceAgreement"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div >Price Agreement Reached</div>
        </v-row>

        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.requestBuyerToAppointNotary"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Request buyer to appoint Notary</div>
        </v-row>

        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.requestBuyerToAppointLendingInstitution"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>
            Request buyer to Appoint Lending Institution if Part Financed
          </div>
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.notaryContactDetailsReceived"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Notary Contact Details Received?</div>
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.lendingInstitutionContactDetailsReceived"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Lending Institution Contact Details Received?</div>
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="
              dataObj.isPreliminaryListOfDocumentsRequiredForTitleClearance
            "
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>
            Send Preliminary List of Documents Required for the Title Clearance
            to the Seller
          </div>

          <v-text-field
            v-model="
              dataObj.preliminaryListOfDocumentsRequiredForTitleClearance
            "
            class="pa-0"
            style="width: 150px; height: 30px"
            hide-details
            density="compact"
            variant="outlined"
          ></v-text-field>
        </v-row>

        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          no-gutters
          style="font-weight: bold"
        >
          Receiving Documents from Seller
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.copyOfTitleDeed"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Copy of the Title Deed OR Bimsaviya certificate</div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.titleReport"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Title Report (If Available)</div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.copyOfSurveyPlan"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>
            Copy of Survey Plan/ Blocking out Plan - Approved by Local Authority
          </div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.certifiedExtractsOfTitle"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>
            Certified extracts of Title Obtained from the Area Land Registry
            Covering 30 Years (If Applicable)
          </div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.buildingLineCertificate"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Street/Building Line Certificate (obtained within 3 months)</div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.nonVestingCertificate"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Non-vesting Certificate (obtained within 3 months)</div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.ownershipCertificate"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Ownership Certificate (obtained within 3 months)</div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.copyOfLastAssessmentNotice"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Copy of Last Assessment Notice</div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.copyOfLastAssessmentRatesPaidReceipt"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Copy of Last Assessment Rates Paid Receipt</div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.copyOfPreviousDeeds"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div >
            Copies of any Previous Deeds/ Case Records/ Plans pertaining to the
            Property (Covering 30 years)
          </div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.copyOfApprovedBuildingPlan"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Copy of approved Building Plan</div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.copyOfCertificateOfConformity"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Copy of Certificate of Conformity (COC)</div>
        </v-row>
        <v-row
          v-if="pClass === 'APARTMENT'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.proofOfUtilityBillSettlement"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>
            Proof of settlement of utility bills up to the date of closing
            (required at closing).
          </div>
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.draftSaleAndPurchaseAgreement"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>
            Draft Sale and Purchase Agreement ( specifying conditions of sale) -
            (To be done once the title is cleared by the purchaser's lawyer)
          </div>
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.copyOfNationalIdentityCard"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>
            Copy of National Identity Card/ Driving License/ Passport of the
            seller
          </div>
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.copyOfSpecialPowerOfAttorney"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Copy of Special Power of Attorney (If applicable)</div>
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.copyOfPowerOfAttorneyID"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Copy of Power of Attorney's ID card</div>
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.copyOfAffidavit"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Copy of Affidavit ( If applicable)</div>
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.copyOfPassport"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Copy of Passport (Non - Sri Lankan Citizens)</div>
        </v-row>

        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          no-gutters
        >
          Checklist for Mortgage Property
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.receivedMortgageBalance"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>
            Received Mortgage Balance (Check with relevant lending institutions
            if there is a pending mortgage)
          </div>
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.letterOfConfirmationMortgage"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>
            Letter of Confirmation from the Mortgage Institution confirming
            documents under their custody and their agreement to release them
            upon full settlement
          </div>
        </v-row>

        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          no-gutters
          style="font-weight: bold"
        >
          Additional Clearances (Only if Applicable)
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.zoningApprovals"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Zoning Approvals</div>
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.udaClearances"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>UDA Clearances</div>
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.nbroImplications"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>NBRO Implications</div>
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.rdaClearances"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>RDA Clearances</div>
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.drainageLineClearances"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>Drainage/ Sewerage Line Clearances</div>
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.ppc"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>PPC</div>
        </v-row>

        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          no-gutters
          style="font-weight: bold"
        >
          Seller/ Previous owner is a Limited Liability Company
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          no-gutters
          class="ma-0 pa-0"
        >
          <v-radio-group
            color="red-darken-3"
            v-model="dataObj.previousOwnerLLC"
          >
            <v-radio label="Yes" value="Yes" class="ma-0 pa-0"></v-radio>
            <v-radio label="No" value="No" class="ma-0 pa-0"></v-radio>
          </v-radio-group>
        </v-row>
        <v-expansion-panels v-if="pClass === 'HOUSE' || pClass === 'LAND'">
          <v-expansion-panel class="ma-0">
            <v-expansion-panel-title>
              If the Seller is/ the Previous Owner was a Limited Liability
              Company, Checklist
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  label=""
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.certificateOfIncorporation"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <div>Form 4 - Certificate of Incorporation</div>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  label=""
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.articlesOfAssociation"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <div>Articles of Association (Certified Copy)</div>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  label=""
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.coardOfDirectors"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <div>Form 1 0r 20 - Board of Directors</div>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  label=""
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.companyNameChange"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <div>
                  Form 3 - Company Name Change (If any changes in the company
                  name during ownership)
                </div>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  label=""
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.companyAddressChange"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <div>
                  Form 13- Company Address Change (If any changes in the company
                  address during ownership)
                </div>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  label=""
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.lastAnnualReturn"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <div>Form 15 - Last Annual Return prior to the Transaction</div>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  label=""
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.resolutionOfBoardToSell"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <div>Resolution of the Board to Sell the Property</div>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  label=""
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.resolutionOfBoardToCancelBankingFacility"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <div>
                  Resolution of the Board to Cancel the Banking Facility (if any
                  Mortgage is involved this will be required to cancel the
                  mortgage)
                </div>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  label=""
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.shareholderResolution"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <div>
                  The Shareholder's Resolution (if the transaction is a major
                  transaction)
                </div>
              </v-row>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>

        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          class="rowContainerWrapper"
          no-gutters
          style="font-weight: bold"
        >
          Event a Testamentary Case is involved
        </v-row>
        <v-row
          v-if="pClass === 'HOUSE' || pClass === 'LAND'"
          no-gutters
          class="ma-0 pa-0"
        >
          <v-radio-group
            color="red-darken-3"
            v-model="dataObj.testamentaryCaseInvolved"
          >
            <v-radio label="Yes" value="Yes" class="ma-0 pa-0"></v-radio>
            <v-radio label="No" value="No" class="ma-0 pa-0"></v-radio>
          </v-radio-group>
        </v-row>
        <v-expansion-panels v-if="pClass === 'HOUSE' || pClass === 'LAND'">
          <v-expansion-panel class="ma-0">
            <v-expansion-panel-title>
              In the event a Testamentary Case is involved
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  label=""
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.petition"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <div>Petition</div>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  label=""
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.affidavit"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <div>Affidavit</div>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  label=""
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.letterOfAdministration"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <div>Letter of Administration</div>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  label=""
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.inventory"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <div>Inventory</div>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  label=""
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.finalAccount"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <div>Final Account</div>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  label=""
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.schemeOfDistribution"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <div>Scheme of Distribution (If Any)</div>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-checkbox
                  label=""
                  color="red-darken-3"
                  hide-details
                  density="compact"
                  v-model="dataObj.lastJournalEntry"
                  class="ma-0 pa-0"
                ></v-checkbox>
                <div>
                  Last Journal Entry showing the Terminal of Proceedings
                </div>
              </v-row>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>

        <v-row
          v-if="pClass === 'APARTMENT'"
          no-gutters
          style="font-weight: bold"
        >
          Ownership Proof
        </v-row>
        <v-row
          v-if="pClass === 'APARTMENT'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.verifiedSellersOwnership"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>
            Verified the seller's ownership through the original deed or title
            document
          </div>
        </v-row>
        <v-row
          v-if="pClass === 'APARTMENT'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.sellerHasClearTitle"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>
            Seller has a clear and marketable title (free from disputes or
            encumbrances)
          </div>
        </v-row>

        <v-row
          v-if="pClass === 'APARTMENT'"
          no-gutters
          style="font-weight: bold"
        >
          Approvals and Permits
        </v-row>
        <v-row
          v-if="pClass === 'APARTMENT'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.verifiedApartmentHasAllApprovals"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>
            Verified the apartment has all necessary approvals (e.g., building
            plan approval, CoC, CMAC, and fire safety clearance)
          </div>
        </v-row>

        <v-row
          v-if="pClass === 'APARTMENT'"
          no-gutters
          style="font-weight: bold"
        >
          Society/ Association NOC
        </v-row>
        <v-row
          v-if="pClass === 'APARTMENT'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.obtainedNOC"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>
            Obtained a No Objection Certificate (NOC) from the housing society
            or apartment association
          </div>
        </v-row>
        <v-row
          v-if="pClass === 'APARTMENT'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.noPendingDues"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>
            No pending dues or disputes (e.g., maintenance charges, property
            taxes, utility bills) - confirmed
          </div>
        </v-row>

        <v-row
          v-if="pClass === 'APARTMENT'"
          no-gutters
          style="font-weight: bold"
        >
          Loan Clearance (if applicable)
        </v-row>
        <v-row
          v-if="pClass === 'APARTMENT'"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.sellerClearedLoan"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>
            Seller cleared the loan and obtained a loan closure certificate from
            the bank.
          </div>
        </v-row>

        <v-row
          class="rowContainerWrapper pa-3"
          style="
            display: flex;
            align-items: center;
            justify-content: flex-end;
            flex: 0;
          "
        >
          {{
            "Last Updated: " +
            formatDate(
              documentWorkflow?.updatedAt !== 0
                ? documentWorkflow?.updatedAt
                : documentWorkflow?.createdAt
            )
          }}
          <v-col cols="12" class="d-flex justify-center">
            <v-btn @click="actionClicked()">
              {{ this.listId ? "Update Changes" : "Save Changes" }}
            </v-btn>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
export default {
  data() {
    return {
      documentWorkflow: {},
      dataObj: {},
      listId: null,
    };
  },
  props: {
    pid: String,
    buyerId: String,
    sellerId: String,
    pClass: String,
  },
  created() {
    this.getDetailLists();
  },
  watch: {
    buyerId: {
      handler(newValue, oldValue) {
        if (newValue !== oldValue && (oldValue != null || newValue != null)) {
          this.getDetailLists();
        }
      },
      deep: true,
    },
  },
  methods: {
    actionClicked() {
      if (this.listId) {
        this.updateDetails(this.listId);
      } else {
        this.saveDetails();
      }
    },
    getDetailLists() {
      const options = {
        data: {
          pid: this.pid,
          buyerId: this.buyerId,
          sellerId: this.sellerId,
          name: "documentWorkflow",
        },
      };

      Service.getBuyerAppointments(
        options,
        (response) => {
          if (response.data.length > 0) {
            this.documentWorkflow = response.data[0];
            this.listId = response.data[0].id;
            this.dataObj = response.data[0].data;
          } else {
            this.resetData();
          }
          this.$emit("data-loaded", this.dataObj);
        },
        (error) => {
          console.log(error);
        }
      );
    },
    resetData() {
      this.dataObj = {
        sellerAppointLowyer: false,
        willUseServices: false,
        buyerAppointLowyer: false,
      };
      this.listId = null;
    },

    saveDetails() {
      const options = {
        data: {
          pid: this.pid,
          buyerId: this.buyerId,
          sellerId: this.sellerId,
          name: "documentWorkflow",
          data: this.dataObj,
        },
      };
      console.log(options);

      Service.AddAppointmentEvent(
        options,
        (response) => {
          console.log(response.data);
          EventBus.emit("showToast", {
            type: "success",
            message: `Saved Changes`,
            toastId: "00001",
          });
          this.getDetailLists();
          // this.$emit("appointment-create-clicked");
          this.$emit("close-panel");
        },
        (error) => {
          console.log(error);
        }
      );
    },
    updateDetails(id) {
      const options = {
        data: {
          id: id,
          pid: this.pid,
          buyerId: this.buyerId,
          sellerId: this.sellerId,
          name: "documentWorkflow",
          data: this.dataObj,
        },
      };

      Service.AddAppointmentEvent(
        options,
        (response) => {
          console.log(response.data);
          EventBus.emit("showToast", {
            type: "success",
            message: `Updated Changes`,
            toastId: "00001",
          });
          this.getDetailLists();
          // this.$emit("appointment-create-clicked");
          this.$emit("close-panel");
        },
        (error) => {
          console.log(error);
        }
      );
    },
    onInput(event, propertyKey) {
      let input = event.target.value.replace(/[^0-9.]/g, "");
      if (input.length > 1 && input.startsWith("0")) {
        input = input.slice(1);
      }

      let [integer, decimal] = input.split(".");

      if (integer) {
        integer = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      }

      if (decimal) {
        decimal = decimal.substring(0, 2);
      }
      this[`${propertyKey}Formatted`] = decimal
        ? `${integer}.${decimal}`
        : integer;
      this.dataObj[propertyKey] = parseFloat(input) || 0;
    },
    blockFirstZero(event, propertyKey) {
      if (this[`${propertyKey}Formatted`].length === 0 && event.key === "0") {
        event.preventDefault();
      }
    },
    formatProperties(value) {
      if (value == 0) return "";
      else return Math.round(value).toLocaleString("en-US");
    },
    formatDate(epoch) {
      if (!epoch) return "-";
      const date = new Date(epoch * 1000); // multiply by 1000 here
      return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(date);
    },
  },
};
</script>

<style></style>
