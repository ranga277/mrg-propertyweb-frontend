<template>
  <v-dialog v-model="dialog" persistent max-width="800">
    <template v-slot:activator="{ props: activatorProps }">
      <v-btn
        v-bind="activatorProps"
        :disabled="!userEmail"
        @click="setDocument"
      >
        <v-icon start class="bg-grey rounded-lg">mdi-plus</v-icon> Offer
        Sheet</v-btn
      >
    </template>

    <template v-slot:default="{ isActive }">
      <v-container fill-height class="d-flex justify-center align-center">
        <v-card class="pa-4" width="600">
          <v-card-title class="headline ma-2 d-flex">
            Offer Sheet

            <v-spacer></v-spacer>
            <!-- Pushes the cross icon to the right -->

            <v-icon
              @click="
                isActive.value = false;
                clearDoc();
              "
              >mdi-close</v-icon
            >
          </v-card-title>

          <v-card-text style="max-height: 60vh; overflow-y: auto">
            <!-- <v-row justify="center" no-gutters>
              <v-col cols="12" class="d-flex justify-center align-center">
                <v-img :aspect-ratio="1" class="bg-white rounded" src="@/assets/img/googeForm.svg"
                  style="border-radius: 5px; height: 100px; width: 100px; max-width: 100px;" cover></v-img>
              </v-col>
            </v-row> -->
            <v-row no-gutters>
              <v-col cols="12">
                <v-radio-group
                  v-model="selectedTemplate"
                  color="red-darken-3"
                  label="Created Offer Sheets"
                  class="bold-label"
                >
                  <div
                    class="d-flex justify-center align-center"
                    v-for="(form, index) in currentGoogleForms"
                    :key="index"
                  >
                    <v-radio :label="form.name" :value="form.id"> </v-radio>
                    <v-btn
                      color="primary"
                      variant="flat"
                      style="height: 25px"
                      @click="openOfferSheetTamplate(form.id)"
                      >View</v-btn
                    >
                  </div>
                </v-radio-group>
                <v-radio-group
                  v-model="selectedTemplate"
                  color="red-darken-3"
                  label="Select From New Template"
                  class="bold-label"
                >
                  <div
                    v-for="(template, index) in offerSheetTemplates"
                    class="d-flex justify-center align-center"
                    :key="index"
                    just
                  >
                    <v-radio :label="template.name" :value="template.id">
                    </v-radio>
                    <v-btn
                      color="primary"
                      variant="flat"
                      style="height: 25px"
                      @click="openOfferSheetTamplate(template.id)"
                      >View</v-btn
                    >
                  </div>
                </v-radio-group>
              </v-col>
            </v-row>
            <v-row no-gutters>
              <v-col md="1">
                <div class="ma-1">
                  <span class="label-text-style"> Email</span>
                </div>
              </v-col>

              <v-col class="d-flex" md="11">
                <span class="text-label-style ma-1">:</span>

                <div style="width: 100%; min-width: 300px">
                  <v-combobox
                    v-model="emailTo"
                    multiple
                    variant="underlined"
                    chips
                    closable-chips
                    hide-selected
                    hide-details
                    density="compact"
                  >
                  </v-combobox>
                </div>
              </v-col>
            </v-row>
            <v-row no-gutters>
              <v-col md="1">
                <div class="ma-1">
                  <span class="label-text-style"> CC</span>
                </div>
              </v-col>

              <v-col class="d-flex" md="11">
                <span class="text-label-style ma-1">:</span>

                <div style="width: 100%; min-width: 300px">
                  <v-combobox
                    v-model="ccTo"
                    multiple
                    variant="underlined"
                    chips
                    closable-chips
                    hide-selected
                    hide-details
                    density="compact"
                  >
                  </v-combobox>
                </div>
              </v-col>
            </v-row>

            <v-row justify="center" no-gutters class="ma-2">
              <v-col cols="12" class="d-flex justify-center align-center">
                <v-btn @click="manageGoogleForm" :disabled="!enableCreate"
                  >Share the Offer Sheet</v-btn
                >
              </v-col>
            </v-row>
            <!-- <v-row v-else justify="center" no-gutters class="ma-2">
              <v-col cols="12" class="d-flex justify-center align-center">
                <v-btn @click="createGoogleForm" :disabled="enableCreate">Create & Share the Offer Sheet </v-btn>
              </v-col>
            </v-row> -->
          </v-card-text>
        </v-card>
      </v-container>
    </template>
  </v-dialog>
</template>
<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import globals from "@/globals";
import { PropertyTypeEnums } from "@/commons/enums";
import { mapGetters } from "vuex";
import { CommonEnums } from "@/commons/enums";

export default {
  components: {},
  data() {
    return {
      dialog: false,
      currentGoogleFormId: null,
      userEmail: null,
      buyerPrimaryEmail: null,
      offerSheetTemplates: [],
      selectedTemplate: null,
      emailTo: [],
      ccTo: [],
      buyerCCEmail: [],
      seller: null,
      radioValue: "true",
      enableCreate: false,
      currentGoogleForms: null,
      ceoEmails: [],
      currentUserEmails: [],
      signature: null,
      emailBody: null,
    };
  },
  props: {
    propertyDetailObj: Object,
    buyer: Object,
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  mounted() {
    this.getOfferSheetTamplate();
    this.setDocument();
    this.getStaffList();
    if (this.buyer) {
      // this.enableCreate = false;
      this.setBuyerEmail();
    }
  },
  watch: {
    buyer: {
      handler(newValue, oldValue) {
        if (newValue !== oldValue) {
          // this.enableCreate = false;
          this.setBuyerEmail();
        }
      },
      deep: true, // Watch for nested changes
    },
    emailTo: {
      handler() {
        this.updateenableCreate();
      },
      deep: false,
    },
    selectedTemplate() {
      this.updateenableCreate();
    },
  },
  methods: {
    updateenableCreate() {
      console.log("CONTROLL", this.emailTo.length, this.selectedTemplate);
      this.enableCreate =
        this.emailTo.length > 0 && this.selectedTemplate !== null;
    },
    clearDoc() {
      this.dialog = false;
      this.selectedTemplate = null;
      // this.currentGoogleFormId=null;
      // this.currentGoogleForms=null;
    },

    setDocument() {
      this.searchGoogleForm();

      this.getSeller();
    },

    openOfferSheetTamplate(id) {
      console.log("openOfferSheetTamplate", id);
      console.log(`${globals.GOOGLE_FORM_API}${id}`);
      window.open(`${globals.GOOGLE_FORM_API}${id}`, "_blank");
    },

    getOfferSheetTamplate() {
      Service.searchGoogleFormTamplates(
        (response) => {
          if ((this, this.propertyDetailObj.rentOrSell == "RENT")) {
            this.offerSheetTemplates = response.rent;
          } else if ((this, this.propertyDetailObj.rentOrSell == "SELL")) {
            this.offerSheetTemplates = response.sell;
          }

          console.log(response);
        },
        (error) => {
          console.log(error);
          this.Alert.error(
            error.response
              ? error?.response?.data?.fault?.description
              : "Something went wrong !",
            true
          );
        }
      );
    },

    getSelectedTemplate() {
      const selected = this.offerSheetTemplates.find(
        (template) => template.id === this.selectedTemplate
      );
      return selected;
    },

    createGoogleForm() {
      // this.enableCreate = true;

      let copyFolderId = "";

      let fileName = "";
      let newTitle = "";
      if (
        this.propertyDetailObj.propertyClass === PropertyTypeEnums.HOUSE &&
        this.propertyDetailObj.rentOrSell === "SELL"
      ) {
        copyFolderId = globals.HOUSE_SELL_FOLDER;

        newTitle =
          "SALE OF HOUSE AT" +
          (this.propertyDetailObj.addressAssessmentNo
            ? this.propertyDetailObj.addressAssessmentNo + ", "
            : "") +
          (this.propertyDetailObj.addressStreetName
            ? this.propertyDetailObj.addressStreetName + ", "
            : "") +
          (this.propertyDetailObj.addressTown
            ? this.propertyDetailObj.addressTown + " "
            : "") +
          (this.propertyDetailObj.sellerSalutation &&
          this.propertyDetailObj.sellerName
            ? "- OWNED BY " + this.setSellerName(this.propertyDetailObj)
            : "") +
          (this.propertyDetailObj.propertyId
            ? "(" + this.propertyDetailObj.propertyId + ")"
            : "");
      } else if (
        this.propertyDetailObj.propertyClass === PropertyTypeEnums.HOUSE &&
        this.propertyDetailObj.rentOrSell === "RENT"
      ) {
        copyFolderId = globals.HOUSE_RENT_FOLDER;
        newTitle =
          "LEASE OF HOUSE AT " +
          (this.propertyDetailObj.addressAssessmentNo
            ? this.propertyDetailObj.addressAssessmentNo + ", "
            : "") +
          (this.propertyDetailObj.addressStreetName
            ? this.propertyDetailObj.addressStreetName + ", "
            : "") +
          (this.propertyDetailObj.addressTown
            ? this.propertyDetailObj.addressTown + " "
            : "") +
          (this.propertyDetailObj.sellerSalutation &&
          this.propertyDetailObj.sellerName
            ? "- OWNED BY " + this.setSellerName(this.propertyDetailObj)
            : "") +
          (this.propertyDetailObj.propertyId
            ? "(" + this.propertyDetailObj.propertyId + ")"
            : "");
      } else if (
        this.propertyDetailObj.propertyClass === PropertyTypeEnums.APARTMENT &&
        this.propertyDetailObj.rentOrSell === "RENT"
      ) {
        copyFolderId = globals.APARTMENT_RENT_FOLDER;
        newTitle =
          "LEASE OF APARTMENT AT " +
          (this.project?.address ? this.project.address : "") +
          (this.propertyDetailObj.sellerSalutation &&
          this.propertyDetailObj.sellerName
            ? "- OWNED BY " + this.setSellerName(this.propertyDetailObj)
            : "") +
          (this.propertyDetailObj.propertyId
            ? " (" + this.propertyDetailObj.propertyId + ")"
            : "");
      } else if (
        this.propertyDetailObj.propertyClass === PropertyTypeEnums.APARTMENT &&
        this.propertyDetailObj.rentOrSell === "SELL"
      ) {
        copyFolderId = globals.APARTMENT_SELL_FOLDER;
        newTitle =
          "SALE OF APARTMENT AT " +
          (this.propertyDetailObj.sellerSalutation &&
          this.propertyDetailObj.sellerName
            ? "- OWNED BY " + this.setSellerName(this.propertyDetailObj)
            : "") +
          (this.propertyDetailObj.propertyId
            ? "(" + this.propertyDetailObj.propertyId + ")"
            : "");
      } else if (
        this.propertyDetailObj.propertyClass === PropertyTypeEnums.LAND &&
        this.propertyDetailObj.rentOrSell === "SELL"
      ) {
        copyFolderId = globals.LAND_SELL_FOLDER;
        newTitle =
          "SALE OF LAND AT " +
          (this.propertyDetailObj.addressAssessmentNo
            ? this.propertyDetailObj.addressAssessmentNo + ", "
            : "") +
          (this.propertyDetailObj.addressStreetName
            ? this.propertyDetailObj.addressStreetName + ", "
            : "") +
          (this.propertyDetailObj.addressTown
            ? this.propertyDetailObj.addressTown + " "
            : "") +
          (this.propertyDetailObj.sellerSalutation &&
          this.propertyDetailObj.sellerName
            ? "- OWNED BY " + this.setSellerName(this.propertyDetailObj)
            : "") +
          (this.propertyDetailObj.propertyId
            ? "(" + this.propertyDetailObj.propertyId + ")"
            : "");
      } else {
        copyFolderId = globals.LAND_RENT_FOLDER;
        newTitle =
          "LEASE OF LAND AT " +
          (this.propertyDetailObj.addressAssessmentNo
            ? this.propertyDetailObj.addressAssessmentNo + ", "
            : "") +
          (this.propertyDetailObj.addressStreetName
            ? this.propertyDetailObj.addressStreetName + ", "
            : "") +
          (this.propertyDetailObj.addressTown
            ? this.propertyDetailObj.addressTown + " "
            : "") +
          (this.propertyDetailObj.sellerSalutation &&
          this.propertyDetailObj.sellerName
            ? "- OWNED BY " + this.setSellerName(this.propertyDetailObj)
            : "") +
          (this.propertyDetailObj.propertyId
            ? "(" + this.propertyDetailObj.propertyId + ")"
            : "");
      }
      fileName =
        this.propertyDetailObj.propertyId +
        " : " +
        this.getSelectedTemplate()?.name;

      const oprions = {
        templateId: this.selectedTemplate,
        copyFolderId: copyFolderId,
        fileName: fileName,
        newTitle: newTitle,
        propertyObj: this.propertyDetailObj,
      };

      if (this.buyerPrimaryEmail) {
        EventBus.emit("showToast", {
          type: "loading",
          message: "Offer sheet is being created...",
          toastId: "00001",
        });
        Service.createGoogleForm(
          oprions,

          (res) => {
            console.log("script excecuted>>>>>", res);
            this.currentGoogleFormId = res.data;
            this.getEmailTempalteDetail();

            // this.dialog = false;
          },
          (error) => {
            console.log(error);
          }
        );
      }
    },
    setSellerName(item) {
      if (item.sellerName.length > 0) {
        console.log(">>>>>>>>> item.sellerName", this.seller);
        if (this.seller) {
          if (this.seller.type == "COOPERATE") {
            return item.sellerName;
          } else {
            return item.sellerSalutation + " " + item.sellerName;
          }
        }
      } else {
        return "---";
      }
    },
    getSeller() {
      const options = {
        id: this.propertyDetailObj.sellerId,
      };
      console.log(options);
      Service.getSeller(
        options,
        (response) => {
          this.seller = response.data;
        },
        (error) => {
          console.log("Error creating event:", error);
        }
      );
    },

    // const email = [
    //       "To: " + this.primaryTo.join(", "),
    //       "From:" + this.userEmail,
    //       "Cc:" + this.ccTo.join(",") + "," + this.IccTo.join(","),
    //       "Subject:" + this.emailSubject,
    //       "MIME-Version: 1.0",
    //       // "Content-Type: text/html; charset=UTF-8",
    //       "Content-Type: multipart/mixed; boundary=" + boundary,
    //       "",
    //       "--" + boundary,
    //       "Content-Type: text/html; charset=UTF-8",
    //       "",
    //       this.emailTempalteDetailBody,
    //     ];

    sendEmail() {
      let toEmail = this.emailTo;
      let cc = [...this.ccTo, ...this.currentUserEmails, ...this.ceoEmails];
      let formEmail = this.userEmail;

      if (!formEmail) {
        EventBus.emit("showToast", {
          type: "error",
          message: "You are not logged into your Gmail account.",
          toastId: "00003",
        });
        return;
      }

      if (toEmail) {
        // const boundary = "boundary_string";

        const email = [
          "To:" + toEmail.join(", "),
          "Cc:" + cc.join(","),
          "From:" + formEmail,
          "Subject: Property Offer Sheet",
          "MIME-Version: 1.0",
          "Content-Type: text/html; charset=UTF-8",
          "",
          this.emailBody,
          // "<html>",
          // "<body>",
          // "<p>Hello,</p>",
          // "<p>Please fill out the form using the link below:</p>",
          // `<p><a href="https://docs.google.com/forms/d/${this.currentGoogleFormId}/viewform" target="_blank">Google Form</a></p>`,
          // "<p>Best regards,</p>",
          // "<p>Your Team</p>",
          // "</body>",
          // "</html>",
        ].join("\n");

        console.log("Z>>>>>>");
        // Encode email in Base64 URL-safe format
        // Encode email in Base64 URL-safe format
        const base64EncodedEmail = btoa(email)
          .replace(/\+/g, "-")
          .replace(/\//g, "_")
          .replace(/=+$/, "");
        console.log("Y>>>>", options.data);
        const options = {
          data: JSON.stringify({
            raw: base64EncodedEmail,
          }),
        };
        console.log("Q>>>>", options.data);

        Service.sendEmail(
          options,
          (response) => {
            console.log("QQQQQQQQQQQQQQQQQQQQQQQ", response);
            EventBus.emit("showToast", {
              type: "update",
              message: "Offer sheet  " + response.data.labelIds[0] + "!",
              toastId: "00001",
              updateTo: "success",
              autoClose: 5000,
            });

            this.createOfferSheet();
            // this.sendNotification();
          },
          (error) => {
            EventBus.emit("showToast", {
              type: "update",
              message: error,
              toastId: "00001",
              updateTo: "error",
              autoClose: 5000,
            });
            console.log("Error creating event:", error);
          }
        );
      }
      // else {
      //   EventBus.emit("showToast", {
      //     type: "error",
      //     message: "Buyer PRIMARY email is not set",
      //     toastId: "00003",
      //   });
      // }
    },
    sendNotification() {
      let toEmail = [...this.currentUserEmails, ...this.ceoEmails];
      console.log("toEmail", toEmail);
      let formEmail = this.userEmail;

      if (!formEmail) {
        EventBus.emit("showToast", {
          type: "error",
          message: "You are not logged into your Gmail account.",
          toastId: "00003",
        });
        return;
      }

      if (toEmail) {
        // const boundary = "boundary_string";

        const email = [
          "To:" + toEmail.join(", "),
          "From:" + formEmail,
          "Subject: Property Offer Sheet",
          "MIME-Version: 1.0",
          "Content-Type: text/html; charset=UTF-8",
          "",
          this.emailBody,
          // "<html>",
          // "<body>",
          // "<p>Hello,</p>",
          // "<p>This is a notification of propery rent:</p>",
          // `<p><a href="https://docs.google.com/forms/d/${this.currentGoogleFormId}/viewform" target="_blank">Google Form</a></p>`,

          // "</body>",
          // "</html>",
        ].join("\n");

        console.log("XEMAIL>>>>",email);
        // Encode email in Base64 URL-safe format
        // Encode email in Base64 URL-safe format
        const base64EncodedEmail = btoa(email)
          .replace(/\+/g, "-")
          .replace(/\//g, "_")
          .replace(/=+$/, "");

        const options = {
          data: JSON.stringify({
            raw: base64EncodedEmail,
          }),
        };
        console.log("ZZZZZZ>>", options.data);
        Service.sendEmail(
          options,
          (response) => {
            EventBus.emit("showToast", {
              type: "update",
              message: "Offer sheet  " + response.data.labelIds[0] + "!",
              toastId: "00001",
              updateTo: "success",
              autoClose: 5000,
            });

            this.createOfferSheet();
          },
          (error) => {
            EventBus.emit("showToast", {
              type: "update",
              message: error,
              toastId: "00001",
              updateTo: "error",
              autoClose: 5000,
            });
            console.log("Error creating event:", error);
          }
        );
      }
      // else {
      //   EventBus.emit("showToast", {
      //     type: "error",
      //     message: "Buyer PRIMARY email is not set",
      //     toastId: "00003",
      //   });
      // }
    },
    searchGoogleForm() {
      this.userEmail = sessionStorage.getItem("userEmail")
        ? sessionStorage.getItem("userEmail")
        : null;
      if (!this.userEmail) {
        EventBus.emit("showToast", {
          type: "error",
          message: "You are not logged into your Gmail account.",
          toastId: "00003",
        });
        return;
      }
      Service.searchGoogleForm(
        this.propertyDetailObj,

        (res) => {
          // console.log("script excecuted>>>>>", res)
          this.currentGoogleForms = res;
          this.fetchSignature();
        },
        (error) => {
          console.log(error);
        }
      );
    },
    manageGoogleForm() {
      const exists = this.offerSheetTemplates.some(
        (template) => template.id === this.selectedTemplate
      );
      if (exists) {
        this.createGoogleForm();
      } else {
        this.currentGoogleFormId = this.selectedTemplate;
        this.shareGoogleForm();
      }
    },

    shareGoogleForm() {
      //  this.setBuyerEmail();
      // this.enableCreate = true;

      if (this.buyerPrimaryEmail) {
        EventBus.emit("showToast", {
          type: "loading",
          message: "Offer sheet is being shared...",
          toastId: "00001",
        });
        this.getEmailTempalteDetail();

        // this.enableCreate = false;
      }
    },

    createOfferSheet() {
      const options = {
        data: {
          pid: this.propertyDetailObj.pid,
          buyerId: this.buyer.buyerId,
          sellerId: this.propertyDetailObj.sellerId,
          name: "offerSheet",
          data: {
            offerFormId: this.currentGoogleFormId,
            offerInfoSheetResponded: false,
            clientDeclinedOffer: false,
            currentLandlordInfoOfTenant: "",
            shareOfferwithLandlord: false,
            receivedFeedback: "",
            paymentFrequencyLR: "",
            IsPaymentFrequencyLR: false,
            IsperiodicRentIncrementLR: false,
            periodicRentIncrementPrecentageLR: "",
            periodicRentIncrementFrequencyLR: "",
            IsRentalTermLR: false,
            rentalTermLR: "",
            IsRentInAdvanceMethodLR: false,
            rentInAdvanceMethodLR: "",
            IsSecurityDepositLR: false,
            securityDepositLR: "",
            IsdateOfCommencementLR: false,
            dateOfCommencementLR: "",
            rentInAdvanceCommentLR: "",

            paymentFrequencyTR: "",
            IsPaymentFrequencyTR: false,
            IsperiodicRentIncrementTR: false,
            periodicRentIncrementPrecentageTR: "",
            periodicRentIncrementFrequencyTR: "",
            IsRentalTermTR: false,
            rentalTermTR: "",
            IsRentInAdvanceMethodTR: false,
            rentInAdvanceMethodTR: "",
            IsSecurityDepositTR: false,
            securityDepositTR: "",
            IsdateOfCommencementTR: false,
            dateOfCommencementTR: "",
            rentInAdvanceCommentTR: "",
          },
        },
      };
      Service.AddAppointmentEvent(
        options,
        (response) => {
          this.dialog = false;
          // this.enableCreate = false;

          console.log(response.data);
          this.$emit("get-offers");
          this.clearDoc();
        },
        (error) => {
          console.log(error);
          this.Alert.error(
            error.response
              ? error?.response?.data?.fault?.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    setBuyerEmail() {
      this.emailTo = [];
      this.ccTo = [];

      if (this.buyer?.buyerEmails.length > 0) {
        // this.eventData.inviteesList.push(this.appointmentDetails.buyer.buyerEmails[0]);

        this.buyerPrimaryEmail = this.buyer.buyerEmails
          .filter((email) => email.type === "Primary")
          .map((email) => email.name);

        if (this.buyerPrimaryEmail.length > 0) {
          this.emailTo = this.buyerPrimaryEmail;
        }
        // else {
        //   EventBus.emit("showToast", {
        //     type: "error",
        //     message: "Buyer PRIMARY email is not set",
        //     toastId: "00003",
        //   });

        //   return;
        // }
        this.buyerCCEmail = this.buyer.buyerEmails
          .filter((email) => email.type === "CC")
          .map((email) => email.name);

        if (this.buyerCCEmail.length > 0) {
          this.ccTo = this.buyerCCEmail;
          console.log(this.ccTo);
        }
      }
      // else {
      //   EventBus.emit("showToast", {
      //     type: "error",
      //     message: "Buyer PRIMARY email is not set",
      //     toastId: "00003",
      //   });
      //   return;
      // }
    },
    getStaffList() {
      const options = {
        data: {},
      };
      Service.getStaffList(
        options,

        (response) => {
          console.log("response", response.data);
          this.officerList = response.data.map((staff) => ({
            satffId: staff.staffId, // Ensure this matches the correct field for the unique ID
            staffEmails: staff.emails,
            displayText: `${staff.fullName} - ${staff.mobileNumber}`, // Combine full name and mobile number
          }));

          response.data.forEach((staff) => {
            if (staff.type === "CEO" || staff.id === this.getUser.id) {
              this.ceoEmails = staff.emails
                .filter((email) => email.type === "Primary")
                .map((email) => email.name);
            }
          });

          this.currentUserEmails = this.getUserDetails.emails
            .filter((email) => email.type === "Primary")
            .map((email) => email.name);

          console.log("this.ceoEmails", this.ceoEmails);
          console.log(response.data);
          console.log(this.getUser);
          console.log(this.getUserDetails);
        },
        (error) => {
          console.log(error);
        }
      );
    },
    getEmailTempalteDetail() {
      console.log("getEmailTempalte");

      const options = {
        data: {
          type: CommonEnums.OFFER_SHEET_EMAIL_BODY,
          name: CommonEnums.OFFER_SHEET_EMAIL_BODY,
        },
      };

      Service.getEmailTempalteDetail(
        options,
        (response) => {
          console.log("getEmailTempalte");
          this.emailBody = response.data.value.content;
          const buyerName =
            this.buyer.salutation + this.buyer.displayText.split("-")[0];

          if (this.emailBody) {
            this.emailBody = this.emailBody
              .replace("BuyerName", buyerName)
              .replace("SenderName", this.signature)
              .replace(
                "/FormLink",
                `https://docs.google.com/forms/d/${this.currentGoogleFormId}/viewform`
              );
            // console.log("email Body", this.emailBody);
            this.sendEmail();
          } else {
            console.error("emailBodydata is undefined or null");
          }
        },
        (error) => {
          console.log("Error creating event:", error);
        }
      );
    },
    fetchSignature() {
      Service.fetchSignature(
        {},
        (resopnse) => {
          //   console.log(">>>>>>>>Signature", signature);
          this.signature = resopnse.data.sendAs[0].signature;
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: "Error fetching signature: " + error,
            toastId: "00003",
          });
          console.log("Error fetching signature:", error);
        }
      );
    },
  },
};
</script>
<style scoped>
.bold-label .v-label {
  font-weight: bold;
}
</style>
