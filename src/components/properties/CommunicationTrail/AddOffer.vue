<template>
  <v-dialog max-width="500" v-model="dialog">
    <template v-slot:activator="{ props: activatorProps }">
      <v-btn v-bind="activatorProps" :disabled="!buyer || !userEmail"> <v-icon start class="bg-grey rounded-lg">mdi-plus</v-icon> Offer Sheet</v-btn>
    </template>

    <template v-slot:default="{ isActive }">
      <v-container fill-height class="d-flex justify-center align-center">
        <v-card title="Offer Sheet" class="pa-4" width="400">
          <v-card-text class="text-center">
            <v-row justify="center" no-gutters>
              <v-col cols="12" class="d-flex justify-center align-center">
                <v-img :aspect-ratio="1" class="bg-white rounded" src="@/assets/img/googeForm.svg"
                  style="border-radius: 5px; height: 100px; width: 100px; max-width: 100px;" cover></v-img>
              </v-col>
            </v-row>
            <v-row justify="center" no-gutters class="ma-1">
              <v-col cols="12" class="d-flex justify-center align-center">
                <v-btn @click="openOfferSheetTamplate">View Sheet Tamplate</v-btn>
              </v-col>
            </v-row>


            <v-row v-if="currentGoogleFormId" justify="center" no-gutters class="ma-1">
              <v-col cols="12" class="d-flex justify-center align-center">
                <v-btn @click="shareGoogleForm">Share the Offer Sheet</v-btn>
              </v-col>
            </v-row>
            <v-row v-else justify="center" no-gutters class="ma-1">
              <v-col cols="12" class="d-flex justify-center align-center">
                <v-btn @click="createGoogleForm" >Create & Share the Offer Sheet </v-btn>
              </v-col>
            </v-row>

          </v-card-text>

          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn text="Close" @click="isActive.value = false"></v-btn>
          </v-card-actions>
        </v-card>
      </v-container>


    </template>
  </v-dialog>

</template>
<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";



export default {

  components: {


  },
  data() {
    return {
      dialog: false,
      currentGoogleFormId:null,
      userEmail:null,
      buyerPrimaryEmail:null,
    }
  },
  props: {

    propertyDetailObj: Object,
    buyer: Object

  },
  mounted(){
    this.searchGoogleForm();

  },
  methods: {
    openOfferSheetTamplate() {

      Service.getOfferSheetTamplate(this.propertyDetailObj.propertyClass, this.propertyDetailObj.rentOrSell);
    },

    createGoogleForm() {
    this.setBuyerEmail();
   


  if(this.buyerPrimaryEmail){
    EventBus.emit("showToast", {
          type: "loading",
          message: "Offer sheet is being created...",
          toastId: "00001",
        });
      Service.createGoogleForm(

        this.propertyDetailObj,

        (res) => {
          console.log("script excecuted>>>>>", res)
          this.currentGoogleFormId=res.data;
          this.sendEmail();
          // this.dialog = false;


        },
        (error) => {
          console.log(error);
        }

      );
    }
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
      let toEmail = this.buyerPrimaryEmail[0];
      let formEmail =this.userEmail;

     




        if(!formEmail){
          EventBus.emit("showToast", {
          type: "error",
          message: "You are not logged into your Gmail account.",
          toastId: "00003",
        });
        return

        }



      if (toEmail) {
        // const boundary = "boundary_string";




        const email = [
          "To:" + toEmail,
          "From:" + formEmail,
          "Subject: Property Offer Sheet",
          "MIME-Version: 1.0",
          "Content-Type: text/html; charset=UTF-8",
          "",
          "<html>",
          "<body>",
          "<p>Hello,</p>",
          "<p>Please fill out the form using the link below:</p>",
          `<p><a href="https://docs.google.com/forms/d/${this.currentGoogleFormId}/viewform" target="_blank">Google Form</a></p>`,
          "<p>Best regards,</p>",
          "<p>Your Team</p>",
          "</body>",
          "</html>",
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
            EventBus.emit("showToast", {
              type: "update",
              message: "Offer sheet  " + response.data.labelIds[0] +"!",
              toastId: "00001",
              updateTo: "success",
              autoClose: 5000,
            });
           
          
            this.createOfferSheet()
            this.dialog = false;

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
      } else {
        EventBus.emit("showToast", {
          type: "error",
          message: "Buyer PRIMARY email is not set",
          toastId: "00003",
        });
      }
    },
    searchGoogleForm() {
      this.userEmail = sessionStorage.getItem("userEmail")
        ? sessionStorage.getItem("userEmail")
        : null;
        if(!this.userEmail){
          EventBus.emit("showToast", {
          type: "error",
          message: "You are not logged into your Gmail account.",
          toastId: "00003",
        });
        return

        }
      Service.searchGoogleForm(

        this.propertyDetailObj,

        (res) => {
          console.log("script excecuted>>>>>", res)
          this.currentGoogleFormId=res
        
          


        },
        (error) => {
          console.log(error);
        }

      );
    },
    shareGoogleForm(){
     this.setBuyerEmail();


    if(this.buyerPrimaryEmail){
      EventBus.emit("showToast", {
          type: "loading",
          message: "Offer sheet is being shared...",
          toastId: "00001",
        });
      this.sendEmail();
      }
    },
    createOfferSheet(){
      const options={
        data:{
          pid: this.propertyDetailObj.pid,
          buyerId: this.buyer.buyerId,
          sellerId: this.propertyDetailObj.sellerId,
          name: "offerSheet", 
          data:{
            offerFormId:this.currentGoogleFormId,
             offerInfoSheetResponded: false,
                    clientDeclinedOffer: false,
                    currentLandlordInfoOfTenant: "",
                    shareOfferwithLandlord: false,
                    receivedFeedback: "",
                    paymentFrequency: "",
                    IsPaymentFrequency: false,
                    periodicRentIncrement: "",
                    IsperiodicRentIncrement: false,
                    IsRentalTerm: false,
                rentalTerm: "",
                IsRentInAdvanceMethod: false,
                rentInAdvanceMethod: "",
                IsSecurityDeposit: false,
                securityDeposit: "",
                IsdateOfCommencement: false,
                dateOfCommencement: ""
            

          }
   

        }
      }
      Service.saveBuyerAppointmentDetails(
        options,
        (response)=>{
          console.log(response.data);
          this.$emit("get-offers");
        },
        (error)=>{
          console.log(error);
        }

      )

    },
       setBuyerEmail(){
         if (this.buyer.buyerEmails.length > 0) {
        // this.eventData.inviteesList.push(this.appointmentDetails.buyer.buyerEmails[0]);


        this.buyerPrimaryEmail = this.buyer.buyerEmails
          .filter((email) => email.type === "Primary")
          .map((email) => email.name);

          if(!(this.buyerPrimaryEmail.length > 0)){
           EventBus.emit("showToast", {
          type: "error",
          message: "Buyer PRIMARY email is not set",
          toastId: "00003",
        });
        return

          }

    



      }else{
       EventBus.emit("showToast", {
          type: "error",
          message: "Buyer PRIMARY email is not set",
          toastId: "00003",
        });
        return
      }

  },
 
}

}

</script>
