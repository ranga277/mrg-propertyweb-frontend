<template>
  <v-dialog v-model="dialog" persistent max-width="1200">
    <template v-slot:activator="{ props: activatorProps }">
      <v-btn v-bind="activatorProps" :disabled="!userEmail || !buyer" @click="setDocument, getStaffList();">
        <v-icon start class="bg-grey rounded-lg">mdi-plus</v-icon> Offer
        Sheet</v-btn>
    </template>

    <template v-slot:default="{ isActive }">
      <v-container fill-height class="d-flex justify-center align-center">
        <v-card class="pa-4" width="1000">
          <v-card-title class="headline ma-2 d-flex">
            Offer Sheet

            <v-spacer></v-spacer>
            <!-- Pushes the cross icon to the right -->
            <v-btn @click="
              isActive.value = false;
            clearDoc();">
              <v-icon>mdi-close</v-icon>

            </v-btn>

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
                <v-radio-group v-model="selectedTemplate" color="red-darken-3"
                  style="border: 1px solid #000000; padding: 10px; border-radius: 8px; margin-bottom: 5px">
                  <strong>Select From New Template</strong>
                  <!-- <template v-slot:label>
    <span class="label-bold">Select From New Template</span>
  </template> -->

                  <div v-for="(template, index) in offerSheetTemplates" class="d-flex justify-center align-center"
                    :key="index" just>
                    <v-radio :label="template.name" :value="template.id">
                    </v-radio>
                    <v-btn color="primary" variant="flat" style="height: 25px"
                      @click="openOfferSheetTamplate(template.id)">View</v-btn>
                  </div>
                </v-radio-group>
                <v-row justify="center" no-gutters class="ma-2">
                  <v-col cols="12" class="d-flex justify-center align-center">
                    <v-btn @click="manageGoogleForm" :disabled="!enableCreate || isShareOfferSheetOn"> Create Offer
                      Sheet</v-btn>
                  </v-col>
                </v-row>

                <v-radio-group v-model="selectedTemplate" color="red-darken-3"
                  style="border: 1px solid #000000; padding: 10px; border-radius: 8px; margin-bottom: 5px;">
                  <strong>Offer Sheets</strong>
                  <!-- {{ currentGoogleForms }} -->
                  <div class="d-flex justify-center align-center" v-for="(form, index) in currentGoogleForms"
                    :key="index">
                    <!-- <v-radio
  :label="form.name + ' - ' + formatLocalTime(form.createdTime)"
  :value="form.id"
  
/> -->
                    <v-radio :label="form.name" :value="form.id" />
                    <v-btn color="primary" variant="flat" style="height: 25px"
                      @click="openOfferSheetTamplate(form.id)">View</v-btn>
                  </div>
                </v-radio-group>

              </v-col>
            </v-row>
          </v-card-text>
          <v-card-text style="padding-bottom: 0">
            <v-row no-gutters>
              <v-col md="1">
                <div class="ma-1">
                  <span class="label-text-style"> Email</span>
                </div>
              </v-col>

              <v-col class="d-flex" md="11">
                <span class="text-label-style ma-1">:</span>

                <div style="width: 100%; min-width: 300px">
                  <v-combobox v-model="emailTo" multiple variant="underlined" chips closable-chips hide-selected
                    hide-details density="compact">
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
                  <v-combobox v-model="ccTo" multiple variant="underlined" chips closable-chips hide-selected
                    hide-details density="compact">
                  </v-combobox>
                </div>
              </v-col>
            </v-row>

            <v-row justify="center" no-gutters class="ma-2">
              <v-col cols="12" class="d-flex justify-center align-center">
                <v-btn @click="NotiConfirmation = true" :disabled="!enableShare || isShareOfferSheetOn"> Share Offer
                  Sheet
                </v-btn>
              </v-col>
            </v-row>
          </v-card-text>
          <!-- <v-row v-else justify="center" no-gutters class="ma-2">
              <v-col cols="12" class="d-flex justify-center align-center">
                <v-btn @click="createGoogleForm" :disabled="enableCreate">Create & Share the Offer Sheet </v-btn>
              </v-col>
            </v-row> -->

        </v-card>
      </v-container>
    </template>
  </v-dialog>
  <v-dialog v-model="NotiConfirmation" persistent max-width="1000">
    <v-card width="500">
      <v-card-title class="headline ma-2 d-flex">
        Notification Setting Confirmation

        <v-spacer></v-spacer>
        <v-btn @click="NotiConfirmation = false, notifyOn = false, setCEOmail = false, SetNotifi1 = false">
          <v-icon>mdi-close</v-icon>

        </v-btn>


      </v-card-title>
      <v-card-text>
         <v-checkbox color="red-darken-3" hide-details density="compact" v-model="publishForm"
          label="Click 'Publish', then click 'Manage', in general access section set 'Anyone with the link' in responder view. Click 'Done' and click 'Publish'"></v-checkbox>
        <v-checkbox color="red-darken-3" hide-details density="compact" v-model="notifyOn"
          label="Notify on form responses"></v-checkbox>
        <v-checkbox color="red-darken-3" hide-details density="compact" v-model="setCEOmail"
          label="Set CEO's Mail "></v-checkbox>
        <v-checkbox color="red-darken-3" hide-details density="compact" v-model="SetNotifi1"
          label="Set Send notificatiion after every 1 response"></v-checkbox>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn @click="manageGoogleForm" :disabled="!SetNotifi1 || !setCEOmail || !notifyOn || !publishForm" class="ma-2 border"
          color="blue">Confirm</v-btn>
      </v-card-actions>
    </v-card>


  </v-dialog>
  <LoadingComponent :loadingText="'Please Wait...'" :loading="loading" />
</template>
<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import globals from "@/globals";
import { PropertyTypeEnums } from "@/commons/enums";
import { mapGetters } from "vuex";
import { CommonEnums, BIMSARA_EMAIL } from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";

export default {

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
      signature: '',
      emailBody: null,
      isShareOfferSheetOn: false,
      loading: false,
      enableShare: false,
      NotiConfirmation: false,
      notifyOn: false,
      publishForm:false,
      setCEOmail: false,
      SetNotifi1: false,
      appartmemtAddress:'',
    };
  },
  components: {
    LoadingComponent
  },
  props: {
    propertyDetailObj: Object,
    buyer: Object,
  },

  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  mounted() {
    if (sessionStorage.getItem("loggedIn") == "true") {
      this.getOfferSheetTamplate();

    }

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
   propertyDetailObj: {
  async handler(newValue) {
    console.log("property detail changed");
    if (
      newValue.propertyClass === PropertyTypeEnums.APARTMENT &&
      newValue.rentOrSell === "SELL"
    ) {
      this.appartmemtAddress = await this.getProjectAddress(newValue.projectId);
      console.log("Fetched address:", this.appartmemtAddress);
    }
  },
  deep: true,
  immediate: true,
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

      if (this.offerSheetTemplates && this.offerSheetTemplates.length > 0) {



        const exists = this.offerSheetTemplates.some(
          (template) => template.id === this.selectedTemplate
        );
        if (exists) {
          this.enableShare = false;
          this.enableCreate = this.selectedTemplate !== null;

        } else {
          this.enableCreate = false;
          this.enableShare =
            this.emailTo.length > 0 && this.selectedTemplate !== null;

        }
      } else {
        // this.Alert.error("No offer sheet template found",

        //   true
        // );
        console.log("No offer sheet template found");

      }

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

     createGoogleForm(fileName) {
      // this.enableCreate = true;
      console.log("fileName",fileName);

      const { newTitle, copyFolderId } = this.setTitel();




      const oprions = {
        templateId: this.selectedTemplate,
        copyFolderId: copyFolderId,
        fileName: fileName,
        newTitle: newTitle,
        propertyObj: this.propertyDetailObj,
      };
      console.log("oprions",oprions);


      // if (this.buyerPrimaryEmail) {
      // EventBus.emit("showToast", {
      //   type: "loading",
      //   message: "Offer sheet is being created...",
      //   toastId: "00001",
      // });

      Service.createGoogleForm(
        oprions,

        (res) => {
          console.log("script excecuted for create >>>>>", res);
          this.currentGoogleFormId = res.data;
          // this.getEmailTempalteDetail(oprions.newTitle);   

          // this.dialog = false;
          this.searchGoogleForm();

          this.selectedTemplate = null;
          this.loading = false;
          this.isShareOfferSheetOn = false;
        },
        (error) => {
        
          console.log("script excecuted for error >>>>>", error);
            this.searchGoogleForm();
            
          this.selectedTemplate = null;
          this.loading = false;
          this.isShareOfferSheetOn = false;
          // this.Alert.error(
          //   error.response
          //     ? error?.response?.data?.fault?.description
          //     : "Something went wrong !",
          //   true
          // );
          // this.loading = false;
        }
      );
      
      // }
    },

    setTitel() {



      let newTitle = "";
      let copyFolderId = "";
      if (
        this.propertyDetailObj.propertyClass === PropertyTypeEnums.HOUSE &&
        this.propertyDetailObj.rentOrSell === "SELL"
      ) {
        copyFolderId = globals.HOUSE_SELL_FOLDER;
        // Offer Sheet – 3-Bedroom  House, # 60, Lake Road, Boralesgamuwa (Ref: SH15262) 

       newTitle='Offer Sheet - ' + this.propertyDetailObj.noOfBedrooms + "-Bedroom House, # " +(this.propertyDetailObj.addressAssessmentNo
            ? this.propertyDetailObj.addressAssessmentNo + ", "
            : "") + 
          (this.propertyDetailObj.addressStreetName
            ? this.propertyDetailObj.addressStreetName + ", "
            : "") +
              (this.propertyDetailObj.addressTown
            ? this.propertyDetailObj.addressTown + " "
            : "") +
            " (Ref: " + this.propertyDetailObj.propertyId + ")";


        // newTitle =
        //   "Formal Submission of Offer to Purchase the Property at " +
        //   (this.propertyDetailObj.addressAssessmentNo
        //     ? this.propertyDetailObj.addressAssessmentNo + ", "
        //     : "") +
        //   (this.propertyDetailObj.addressStreetName
        //     ? this.propertyDetailObj.addressStreetName + ", "
        //     : "") +
        //   (this.propertyDetailObj.addressTown
        //     ? this.propertyDetailObj.addressTown + " "
        //     : "");
      } else if (
        this.propertyDetailObj.propertyClass === PropertyTypeEnums.HOUSE &&
        this.propertyDetailObj.rentOrSell === "RENT"
      ) {
        copyFolderId = globals.HOUSE_RENT_FOLDER;
        newTitle =
          "Help the Landlord Make an Informed Decision - " +
          (this.propertyDetailObj.addressAssessmentNo
            ? this.propertyDetailObj.addressAssessmentNo + ", "
            : "") +
          (this.propertyDetailObj.addressStreetName
            ? this.propertyDetailObj.addressStreetName + ", "
            : "") +
          (this.propertyDetailObj.addressTown
            ? this.propertyDetailObj.addressTown + " "
            : "");
      } else if (
        this.propertyDetailObj.propertyClass === PropertyTypeEnums.APARTMENT &&
        this.propertyDetailObj.rentOrSell === "RENT"
      ) {
        copyFolderId = globals.APARTMENT_RENT_FOLDER;
        newTitle =
          "Help the Landlord Make an Informed Decision - " +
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
        // Offer Sheet – 3-Bedroom Apartment, # C/5/J, Prime Residencies, Colombo 05 (Ref: SA13821) 
        newTitle =
          "Offer Sheet - " + this.propertyDetailObj.noOfRooms + "-Bedroom Apartment, # "
          + (this.propertyDetailObj.unitNo
            ? this.propertyDetailObj.unitNo + ", "
            : "") + this.appartmemtAddress
            //  + await this.getProjectAddress(this.propertyDetailObj.projectId)
            + ' (Ref: ' +this.propertyDetailObj.propertyId+ ')';
          
      } else if (
        this.propertyDetailObj.propertyClass === PropertyTypeEnums.LAND &&
        this.propertyDetailObj.rentOrSell === "SELL"
      ) {
        copyFolderId = globals.LAND_SELL_FOLDER;
        // Offer Sheet – 7.5-Perch Land, # 8/4, 6th Lane, Pagoda Road, Nugegoda (Ref: SL14651) 
        newTitle =
          "Offer Sheet - " + this.propertyDetailObj.landAreaPerch + "-Perch Land, # " +
          (this.propertyDetailObj.addressAssessmentNo
            ? this.propertyDetailObj.addressAssessmentNo + ", "
            : "") +
          (this.propertyDetailObj.addressStreetName
            ? this.propertyDetailObj.addressStreetName + ", "
            : "") +
          (this.propertyDetailObj.addressTown
            ? this.propertyDetailObj.addressTown + " "
            : "")
             + ' (Ref: ' +this.propertyDetailObj.propertyId+ ')';


      } else {
        copyFolderId = globals.LAND_RENT_FOLDER;
        newTitle =
          "Help the Landlord Make an Informed Decision -  " +
          (this.propertyDetailObj.addressAssessmentNo
            ? this.propertyDetailObj.addressAssessmentNo + ", "
            : "") +
          (this.propertyDetailObj.addressStreetName
            ? this.propertyDetailObj.addressStreetName + ", "
            : "") +
          (this.propertyDetailObj.addressTown
            ? this.propertyDetailObj.addressTown + " "
            : "");


           
      }
      
      newTitle = newTitle.toUpperCase();
      console.log( " newTitle",newTitle);
      return { newTitle, copyFolderId }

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

    sendEmail(title) {

      const htmlTemplate = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>
    #scoped-email {
      font-family: Verdana, sans-serif;
      line-height: 1.6;
      background-color: rgb(255, 255, 255); 
      color: rgb(11, 83, 148);
    }
    #scoped-email p {
      margin: 10px 0;
    }
    #scoped-email ul, #scoped-email ol {
      margin: 10px 0 10px 20px;
    }
    #scoped-email a {
      color: rgb(11,83,148);
      text-decoration: none;
    }
    #scoped-email a:hover {
      text-decoration: underline;
      color: rgb(11,83,148);
    }
    #scoped-email table {
      border-collapse: collapse;
      margin-top: 10px;
    }
    #scoped-email th, #scoped-email td {
      border: 1px solid #000;
      padding: 8px; 
      vertical-align: top;
      text-align: left;
    }
  </style>
</head>
<body>
  <div id="scoped-email">
    %%BODY_CONTENT%%
  </div>
</body>
</html>
`;

      let emailBody = htmlTemplate.replace(
        "%%BODY_CONTENT%%",
        this.emailBody
      );

      if (globals.DEFAULT_CALENDAR == "cal-prop-web") {
        this.ccTo = this.ccTo.filter(email => email != BIMSARA_EMAIL);
      } else if (!this.ccTo.includes(this.BIMSARA_EMAIL)) {
        this.ccTo.push(this.BIMSARA_EMAIL);
      }

      let cc = this.ccTo;
      let toEmail = this.emailTo;


      let formEmail = this.userEmail;

      if (!formEmail) {
        EventBus.emit("alert", {
          type: "warning",
          message: "You are not logged into your Gmail account.",
          toastId: "00003",
        });
        this.loading = false;
        return;
      }

      if (toEmail) {
        try {
          const email = [
            "To:" + toEmail.join(", "),
            "Cc:" + cc.join(","),
            "From:" + formEmail,
            "Subject:" + title,
            "MIME-Version: 1.0",
            "Content-Type: text/html; charset=UTF-8",
            "",
            emailBody,
          ].join("\n");

          // Encode email in Base64 URL-safe format
          // const base64EncodedEmail = btoa(email)
          //   .replace(/\+/g, "-")
          //   .replace(/\//g, "_")
          //   .replace(/=+$/, "");

          const base64EncodedEmail = this.encodeToBase64Unicode(email);

          const options = {
            data: JSON.stringify({
              raw: base64EncodedEmail,
            }),
          };

          Service.sendEmail(
            options,
            (response) => {
              // EventBus.emit("showToast", {
              //   type: "",
              //   message: "Offer sheet " + response.data.labelIds[0] + "!",
              //   toastId: "00001",
              //   updateTo: "success",
              //   autoClose: 5000,
              // });
              EventBus.emit("showToast", {
                type: "success",
                message: "Offer sheet " + response.data.labelIds[0] + "!",
                toastId: "00001",
              });

              this.createCommunicationTrailOfferSheet();
              this.createOfferSheet();
              // this.sendNotification();
            },
            (error) => {
              this.loading = false;
              // EventBus.emit("showToast", {
              //   type: "update",
              //   message: error,
              //   toastId: "00001",
              //   updateTo: "error",
              //   autoClose: 5000,
              // });
              EventBus.emit("showToast", {
                type: "error",
                message: "Something went wrong while sending the email.",
                toastId: "00004",
              });
              console.log("Error sending email:", error);
            }
          );
        } catch (err) {
          console.error("Unexpected error in sendEmail:", err);
          EventBus.emit("showToast", {
            type: "error",
            message: "Something went wrong while sending the email.",
            toastId: "00004",
          });
        }
      }
    },

    encodeToBase64Unicode(str) {
      const utf8Bytes = new TextEncoder().encode(str);
      let binary = "";
      utf8Bytes.forEach((b) => (binary += String.fromCharCode(b)));
      return btoa(binary)
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");
    },

    sendNotification() {
      let toEmail = [...this.currentUserEmails, ...this.ceoEmails];
      let formEmail = this.userEmail;

      if (!formEmail) {
        EventBus.emit("alert", {
          type: "warning",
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

        console.log(email);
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

        Service.sendEmail(
          options,
          (response) => {
            // EventBus.emit("showToast", {
            //   type: "update",
            //   message: "Offer sheet  " + response.data.labelIds[0] + "!",
            //   toastId: "00001",
            //   updateTo: "success",
            //   autoClose: 5000,
            // });
            EventBus.emit("showToast", {
              type: "success",
              message: "Offer sheet  " + response.data.labelIds[0] + "!",
              toastId: "00001",
            });

            this.createOfferSheet();
          },
          (error) => {
            // EventBus.emit("showToast", {
            //   type: "update",
            //   message: error,
            //   toastId: "00001",
            //   updateTo: "error",
            //   autoClose: 5000,
            // });
            EventBus.emit("showToast", {
              type: "error",
              message: error,
              toastId: "00004",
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
      // console.log("searchGoogleForm >>>>>", this.propertyDetailObj)
      this.userEmail = sessionStorage.getItem("userEmail")
        ? sessionStorage.getItem("userEmail")
        : null;
      if (!this.userEmail) {
        EventBus.emit("alert", {
          type: "warning",
          message: "You are not logged into your Gmail account.",
          toastId: "00003",
        });
        return;
      }
      Service.searchGoogleForm(
        this.propertyDetailObj,

        (res) => {
          console.log("searchGoogleForm >>>>>", res)
          this.currentGoogleForms = res ? res : [];

        },
        (error) => {
          console.log("searchGoogleForm  error >>>>>", error)
          console.log(error);
        }
      );
    },
    manageGoogleForm() {
      this.notifyOn = false,
        this.setCEOmail = false,
        this.SetNotifi1 = false,
        this.NotiConfirmation = false;
      this.loading = true;
      this.isShareOfferSheetOn = true;
      let ExistingForm = null;
      let fileName = "";
      console.log("offerSheetTemplates", this.currentGoogleForms);
      const exists = this.offerSheetTemplates.some(
        (template) => template.id === this.selectedTemplate
      );
      if (exists) {
        fileName = this.propertyDetailObj.propertyId + " : " + this.getSelectedTemplate()?.name;

        ExistingForm = this.currentGoogleForms.length > 0 ? (this.currentGoogleForms.find(form => form.name === fileName) || {}).id : null;
        // console.log("ExistingForm ", ExistingForm);
        if (ExistingForm) {
          this.loading = false;
          this.isShareOfferSheetOn = false;
          this.Alert.info(
            "This offer sheet has already been created",
            false
          );
          return

        }



      } else {
        ExistingForm = this.selectedTemplate;
        console.log(ExistingForm);

      }



      if (!ExistingForm) {
        this.createGoogleForm(fileName);


      } else {

        this.currentGoogleFormId = ExistingForm;


        this.shareGoogleForm();


      }
    },

     shareGoogleForm() { 
      //  this.setBuyerEmail();
      // this.enableCreate = true;
      const { newTitle, copyFolderId } = this.setTitel();
      console.log(copyFolderId);

      // if (this.buyerPrimaryEmail) {
      // EventBus.emit("showToast", {
      //   type: "loading",
      //   message: "Offer sheet is being shared...",
      //   toastId: "00001",
      // });
      this.getEmailTempalteDetail(newTitle);

      // this.enableCreate = false;
      // }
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
          this.isShareOfferSheetOn = false;
          this.loading = false;

          this.searchGoogleForm();
          console.log(response.data);
          this.$emit("get-offers");
          this.clearDoc();
        },
        (error) => {
          console.log(error);
          this.loading = false;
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
    formatLocalTime(utcTime) {
      const date = new Date(utcTime);
      return `${date.toLocaleDateString()} at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    },
    getStaffList() {
      const options = {
        data: {},
      };
      Service.getStaffList(
        options,

        (response) => {
          // this.officerList = response.data.map((staff) => ({
          //   satffId: staff.staffId, // Ensure this matches the correct field for the unique ID
          //   staffEmails: staff.emails,
          //   displayText: `${staff.fullName} - ${staff.mobileNumber}`, // Combine full name and mobile number
          // }));

          // response.data.forEach((staff) => {
          //   if (staff.type === "CEO" || staff.id === this.getUser.id) {
          //     this.ceoEmails = staff.emails
          //       .filter((email) => email.type === "Primary")
          //       .map((email) => email.name);
          //   }
          // });



          this.currentUserEmails = this.getUserDetails.emails
            .filter((email) => email.type === "Primary")
            .map((email) => email.name);
          console.log(response.data);
          console.log(this.getUser);
          console.log(this.getUserDetails);
          this.ccTo = [...this.currentUserEmails];
          this.ccTo.push(BIMSARA_EMAIL);

        },
        (error) => {
          console.log(error);
        }
      );
    },
    async getEmailTempalteDetail(title) {
      await this.fetchSignature();
      const options = {
        data: {
          type: CommonEnums.OFFER_SHEET_EMAIL_BODY,
          name: CommonEnums.OFFER_SHEET_EMAIL_BODY,
        },
      };

      Service.getEmailTempalteDetail(
        options,
        (response) => {
          this.emailBody = response.data.value.content;
          // const buyerName =
          //   this.buyer.salutation + " " + this.buyer.displayText.split("-")[0].trim();
          const buyerName = this.buyer.displayText.split("-")[0].trim();
          console.log("buyerName", buyerName + ",");
          console.log("buyerName", this.emailBody + ",");
          if (this.emailBody) {
            this.emailBody = this.emailBody
              .replace("BuyerName", buyerName)
              .replace("SenderName", this.signature)
              .replace(
                "/FormLink",
                `https://docs.google.com/forms/d/${this.currentGoogleFormId}/viewform`
              );
            console.log("email Body", this.emailBody);
            this.sendEmail(title);
          } else {
            console.error("emailBodydata is undefined or null");
            this.loading = false;
          }
        },
        (error) => {
          console.log("Error creating event:", error);
          this.loading = false;
        }
      );
    },
    // fetchSignature() {
    //   Service.fetchSignature(
    //     {},
    //     (resopnse) => {
    //       this.signature = resopnse.data.sendAs[0].signature;
    //     },
    //     (error) => {
    //       EventBus.emit("showToast", {
    //         type: "error",
    //         message: "Error fetching signature: " + error,
    //         toastId: "00003",
    //       });
    //       console.log("Error fetching signature:", error);
    //     }
    //   );
    // },

    async fetchSignature() {
      try {
        const signature = await new Promise((resolve, reject) => {
          Service.fetchSignature(
            {},
            (response) => {
              const signatureText = response.data.sendAs[0].signature;
              this.signature = signatureText;
              resolve(signatureText);
            },
            (error) => {
              EventBus.emit("showToast", {
                type: "error",
                message: "Error fetching signature: " + error,
                toastId: "00003",
              });
              console.error("Error fetching signature:", error);
              reject(error);
            }
          );
        });

        // Optional: do something after it's loaded
        console.log("Signature loaded:", signature);
      } catch (error) {
        console.error("Error fetching signature:", error);
      }
    },
    createCommunicationTrailOfferSheet() {
      const time = Math.floor(new Date().getTime() / 1000);
      const options = {
        data: {
          propertyId: this.propertyDetailObj.pid,
          type: "Offer Sheet",
          // ownerId: id,
          ownerName: "Offer Sheet SENT",
          action: "Offer Sheet SENT",
          // comment: `Offer Sheet sent on : ${this.getReadableDateTime(time)}`, 
          actionAt: time,
          attachments: [],
        },
      };
      console.log(options.data);


      Service.createCommunicationTrail(
        options,
        (response) => {
          console.log(response);
          this.getCommunicationTrailsCount();
          this.loading = false;
        },
        (error) => {
          console.error(error);
          this.loading = false;
          EventBus.emit("showToast", {
            type: "error",
            message: error.response.data.fault.description,
            toastId: "00002",
          });
        }
      );
    },
    getCommunicationTrailsCount() {

      this.$emit("get-Tratil-count");

    },

    getReadableDateTime(timestamp) {
      // const commonFunctions = new CommonFunctions();
      return CommonFunctions.getReadableDateTime(timestamp);
    },
    async getProjectAddress(id) {
     
      const options = { id: id, data: {} };

      return new Promise((resolve) => {
        Service.getApartmentProject(
          options,
          (res) => {
            // this.setProcessing(false);
            console.log("res.data.address",res.data.address)
            resolve(res.data.address);
          },
          (err) => {
            // this.setProcessing(false);
            console.error(err);
            resolve(""); // fallback address
          }
        );
      });
    },



  },
};
</script>
<style scoped>
.bold-label .v-label {
  font-weight: bold;
}

.label-bold {
  font-weight: bold;

}
</style>
