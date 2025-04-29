<template>
  <v-navigation-drawer
    v-model="drawer"
    temporary
    persistent
    location="right"
    class="customNavigationDrawer navigation-drawer-background-class"
    width="400"
    style="display: flex; flex-direction: column"
  >
    <v-row
      class="rowContainerWrapper pa-2"
      style="
        display: flex;
        gap: 10px;
        flex: 0;
        align-items: center;
        font-weight: bold;
        border-bottom: 1px solid #cbcbcb;
      "
    >
      <v-icon @click="closeNavigation"> mdi-close </v-icon>
      <div class="main-txt-color-class" style="font-size: 18px">
        Communication Trial
      </div>
    </v-row>
    <v-divider style="flex: 0"></v-divider>
    <div class="pa-4" style="flex: 1 0 auto; overflow-y: auto; height: 100px">
      <div class="mb-2" style="font-weight: bold">Receiver</div>
      <v-text-field
        class="custom-error-field mb-3"
        hide-details
        variant="outlined"
        density="compact"
        v-model="receiverEmail"
        placeholder="Add the email"
        required
      >
      </v-text-field>
      <div class="mb-2" style="font-weight: bold">Comment</div>
      <v-textarea
        type="text"
        placeholder="Type your comment here..."
        v-model="comment"
        density="compact"
        rows="2"
        variant="outlined"
        hide-details
      ></v-textarea>
    </div>
    <div
      class="pa-3 list-wrapper-background-color"
      style="border-top: 1px solid #cbcbcb"
    >
      <div
        style="
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          gap: 5%;
        "
      >
        <v-btn
          variant="outlined"
          :color="btnColor"
          width="200px"
          style="background-color: white; font-weight: bold"
          :disabled="receiverEmail == '' || comment == ''"
          @click="saveChanges"
          >Send</v-btn
        >
      </div>
    </div>
    <!-- {{ selectedStatus }} -->
  </v-navigation-drawer>
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      drawer: false,
      btnColor: ColorVariables.mainBtnColor,
      selectedStatus: {},
      showDialog: false,
      receiverEmail: "",
      comment: "",
      primaryTo: [],
      emailSubject: "Notification Regarding Promotional Item",
    };
  },
  props: {
    showAddToCommunicationTrailDrawer: Boolean,
    promotionObj: Object,
  },
  watch: {
    showAddToCommunicationTrailDrawer: function (val) {
      if (val) {
        this.selectedStatus = {};
        this.drawer = true;
      }
    },
  },
  emits: ["close-navigation-drawer-emitted", "send-mail-emitted"],
  computed: {
    ...mapGetters(["getUser"]),
  },
  methods: {
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    getStatusesWithoutCurrentState(states, currentState) {
      var filteredData = [];
      if (states.length > 0) {
        filteredData = states.filter((x) => x.label != currentState.label);
      }
      return filteredData;
    },
    async saveChanges() {
      console.log("Inside save changes");
      await this.sendEmail();
    },
    async sendEmail() {
      this.primaryTo.push(this.receiverEmail);
      console.log(
        "login user Email1 to promotion",
        sessionStorage.getItem("userEmail")
      );

      this.userEmail = sessionStorage.getItem("userEmail")
        ? sessionStorage.getItem("userEmail")
        : null; 
      console.log("login user Email2  to promotion", this.userEmail);

      if (this.userEmail) {
        switch (this.promotionObj.promotionType) {
          case "Paper Advertisement":
            this.emailTempalteDetailBody = `
              <ul>
                <li><strong>Promotion ID:</strong> ${this.promotionObj.promotionId}</li>
                <li><strong>Promotion Type:</strong> ${this.promotionObj.promotionType}</li>
                <li><strong>Paper Name:</strong> ${this.promotionObj.paperName}</li>
              </ul>
              <p>${this.comment}</p>
              <p>Regards,<br/>${this.getUser.username}</p>
              `;
            break;

          case "Website Advertisement":
          case "Website Advertisement Promotions":
            this.emailTempalteDetailBody = `
              <ul>
                <li><strong>Promotion ID:</strong> ${this.promotionObj.promotionId}</li>
                <li><strong>Promotion Type:</strong> ${this.promotionObj.promotionType}</li>
                <li><strong>Site Name:</strong> ${this.promotionObj.siteName}</li>
              </ul>
              <p>${this.comment}</p>
              <p>Regards,<br/>${this.getUser.username}</p>
            `;
            break;

          case "Social Media":
            this.emailTempalteDetailBody = `
              <ul>
                <li><strong>Promotion ID:</strong> ${this.promotionObj.promotionId}</li>
                <li><strong>Promotion Type:</strong> ${this.promotionObj.promotionType}</li>
                <li><strong>Platform Name:</strong> ${this.promotionObj.platformName}</li>
              </ul>
              <p>${this.comment}</p>
              <p>Regards,<br/>${this.getUser.username}</p>
            `;
            break;

          default:
            break;
        }

        const boundary = "boundary_string";
        const email = [
          "To: " + this.primaryTo.join(", "),
          "From:" + this.userEmail,
          //"Cc:" + this.ccTo.join(",") + "," + this.IccTo.join(","),
          "Subject:" + this.emailSubject,
          "MIME-Version: 1.0",
          // "Content-Type: text/html; charset=UTF-8",
          "Content-Type: multipart/mixed; boundary=" + boundary,
          "",
          "--" + boundary,
          "Content-Type: text/html; charset=UTF-8",
          "",
          this.emailTempalteDetailBody,
        ];

        // Join the email parts into a single string
        email.push("--" + boundary + "--");
        const emailString = email.join("\n");
        console.log(emailString);

        // Encode email in Base64 URL-safe format
        const base64EncodedEmail = btoa(
          unescape(encodeURIComponent(emailString))
        )
          .replace(/\+/g, "-")
          .replace(/\//g, "_")
          .replace(/=+$/, "");

        const options = {
          data: JSON.stringify({
            raw: base64EncodedEmail,
          }),
        };
        EventBus.emit("showToast", {
          type: "loading",
          message: "Sending email...",
          toastId: "00001",
        });

        Service.sendEmail(
          options,
          (response) => {
            EventBus.emit("showToast", {
              type: "update",
              message: "Email sent! " + response.data.labelIds[0],
              toastId: "00001",
              updateTo: "success",
              autoClose: 5000,
            });
            this.comment = "";
            this.receiverEmail = "";
            this.selectedEmailType = null;
            this.files = [];
            this.primaryTo = this.primaryToEmails;
            this.ccTo = this.ccToEmails;
            this.IccTo = null;
            this.NotifyAgentDialog = false;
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
          message: "You are not logged into your Gmail account.",
          toastId: "00003",
        });
      }
    },

    closeNavigation() {
      this.drawer = false;
      this.selectedStatus = {};
      this.$emit("close-navigation-drawer-emitted", this.drawer);
    },
    closeDialog() {
      this.showDialog = false;
      this.closeNavigation();
    },
  },
};
</script>
<style scoped>
.warning-button {
  background-color: white !important;
  color: #aa0011 !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}
</style>
