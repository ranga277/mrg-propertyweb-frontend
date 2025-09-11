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
        Communication Trail
      </div>
    </v-row>
    <v-divider style="flex: 0"></v-divider>
    <div class="pa-4" style="flex: 1 0 auto; overflow-y: auto; height: 100px">
      <div class="mb-2" style="font-weight: bold">Selected Promotions</div>
      <div class="mt-1">
        <v-chip
          v-for="item in selectedPromotions"
          :key="item.promotionId"
          class="ma-1"
        >
          {{
            item.promotionType === "Paper Advertisement"
              ? item.paperName
              : item.promotionType === "Website Advertisement"
              ? item.siteName
              : item.promotionType === "Social Media"
              ? item.platformName
              : item.promotionType
          }}
        </v-chip>
      </div>
      <v-select
        multiple
        v-model="selectedPromotions"
        hide-details
        density="compact"
        variant="outlined"
        :items="promotionsList"
        @update:modelValue="insidePromotionList"
        class="mb-3"
        label="Select promotions"
      >
        <!-- Dropdown items -->
        <template v-slot:item="{ props, item }">
          <v-list-item
            v-bind="props"
            :title="
              item.raw.promotionType === 'Paper Advertisement'
                ? item.raw.promotionType + ': ' + item.raw.paperName
                : item.raw.promotionType === 'Website Advertisement'
                ? item.raw.promotionType + ': ' + item.raw.siteName
                : item.raw.promotionType === 'Social Media'
                ? item.raw.promotionType + ': ' + item.raw.platformName
                : item.raw.promotionType
            "
          ></v-list-item>
        </template>

        <template v-slot:selection="">
          <!-- nothing is rendered -->
        </template>
      </v-select>

      <div class="mb-2" style="font-weight: bold">Option</div>
      <v-select
        density="compact"
        variant="outlined"
        hide-details
        v-model="option"
        :items="['Update', 'Delete']"
        class="multi-line-select mb-3"
      >
      </v-select>
      <div class="mb-2" style="font-weight: bold">Receiver</div>
      <v-text-field
        class="custom-error-field mb-3"
        hide-details
        variant="outlined"
        density="compact"
        v-model="receiverEmail"
        placeholder="Add the email"
        required
        :rules="[emailRule]"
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
      <!-- Attachments -->
      <div class="d-flex align-center">
        <h4 class="mt-3 mr-0">Attachments</h4>

        <div class="mr-2" style="margin-top: 10px">
          <v-btn
            @click="triggerFileInput('audioUploader')"
            style="height: 28px"
          >
            <v-img
              src="@/assets/img/communicationTrailAddAttachmentAudio.svg"
              width="25"
              height="25"
              contain
            />
          </v-btn>
          <input
            ref="audioUploader"
            type="file"
            accept="audio/*"
            multiple
            style="display: none"
            @change="handleFileUpload($event, 'audio')"
          />
        </div>
        <div class="mr-2" style="margin-top: 10px">
          <v-btn
            @click="triggerFileInput('imageUploader')"
            multiple
            style="height: 28px"
          >
            <v-img
              src="@/assets/img/communicationTrailAddAttachmentImage.svg"
              width="25"
              height="25"
              contain
            />
          </v-btn>
          <input
            ref="imageUploader"
            type="file"
            accept="image/*"
            multiple
            style="display: none"
            @change="handleFileUpload($event, 'image'), (attachment = 'image')"
          />
        </div>

        <div class="mr-2" style="margin-top: 10px">
          <v-btn
            @click="triggerFileInput('linkUploader')"
            multiple
            style="height: 28px"
            density="compact"
          >
            <v-img
              src="@/assets/img/communicationTrailAddAttachmentLink.svg"
              width="25"
              height="25"
              contain
            />
          </v-btn>
          <input
            ref="linkUploader"
            type="file"
            accept=".url,.webloc"
            style="display: none"
            @change="handleFileUpload($event, 'link')"
          />
        </div>
      </div>

      <div class="d-flex align-center" style="margin-top: 10px">
        <div
          class="pa-2 rounded-lg mt-2 ml-0"
          style="
            border: gainsboro solid 1px;
            min-height: 150px;
            width: 600px;
            font-size: 12px;
          "
        >
          <div>
            <v-row>
              <v-col
                v-for="(document, index) in attachments"
                :key="index"
                cols="2"
                class="position-relative"
              >
                <v-btn
                  icon
                  size="small"
                  class="position-absolute top-1 right-0"
                  @click="removeAttachment(index)"
                  style="z-index: 1; width: 25px; height: 25px"
                >
                  <v-icon>mdi-close</v-icon>
                </v-btn>
                <div
                  v-if="document.mediaType === 'audio'"
                  class="audio-thumbnail"
                  @click="handleMediaPreview(document.documentId, 'audio')"
                >
                  <div class="audio-thumbnail-inner" style="cursor: pointer">
                    <v-icon size="40" class="audio-icon"
                      >mdi-play-circle</v-icon
                    >
                    <p>{{ document.name }}</p>
                  </div>
                </div>
                <div v-if="document.mediaType === 'image'">
                  <v-img
                    :src="getMedia(document.documentId, true)"
                    aspect-ratio="1.5"
                    class="rounded-lg"
                  >
                  </v-img>
                  <p>{{ document.name }}</p>
                </div>
              </v-col>
            </v-row>
          </div>
        </div>
      </div>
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
          :disabled="
            receiverEmail == '' || comment == '' || !isValidEmail(receiverEmail)
          "
          @click="saveChanges"
          >Send</v-btn
        >
      </div>
    </div>
    <!-- {{ selectedStatus }} -->
  </v-navigation-drawer>
  <v-dialog v-model="mediaPreviewDialog" max-width="1024">
    <v-card>
      <!-- Dialog Close Button -->
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn icon @click="mediaPreviewDialog = false">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-card-actions>
      <v-card-text class="d-flex justify-center">
        <!-- Image Viewer -->
        <img
          v-if="selectedMedia.type === 'image'"
          :src="selectedMedia.src"
          alt="Full View"
          style="max-width: 100%; height: auto"
        />
        <!-- Audio Player -->
        <audio
          v-else-if="selectedMedia.type === 'audio'"
          ref="dialogAudioPlayer"
          controls
        >
          <source :src="selectedMedia.src" type="audio/mp3" />
          Your browser does not support the audio element.
        </audio>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapActions, mapGetters } from "vuex";

export default {
  data() {
    return {
      drawer: false,
      btnColor: ColorVariables.mainBtnColor,
      showDialog: false,
      receiverEmail: "",
      comment: "",
      primaryTo: [],
      emailSubject: "Notification Regarding Promotional Item",
      attachments: [],
      emailFiles: [],
      selectedMedia: { src: "", type: "image" },
      mediaPreviewDialog: false,
      emailRule: (value) =>
        !value ||
        /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(value) ||
        "Please enter a valid email",
      selectedPromotions: [],
      option: "",
      referenceNo: "",
      emailTempalteDetailBody: "",
      signature:"",
    };
  },
  props: {
    showAddToCommunicationTrailDrawer: Boolean,
    promotionObj: Object,
    propertyId: String,
    promotionsList: Array,
    promotionPlanIndex: Number,
    propertyDetailObj: Object,
  },
  // created() {
  //   console.log("PromotionsList in Com Trail", this.promotionsList);
  // },
  watch: {
    showAddToCommunicationTrailDrawer: function (val) {
      if (val) {
        this.drawer = true;
      }
    },
  },
  emits: ["close-navigation-drawer-emitted", "send-mail-emitted"],
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  methods: {
    ...mapActions(["setProcessing"]),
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
      await this.generateReferenceNo();
      const time = Math.floor(new Date().getTime() / 1000);
      await this.createCommunicationTrail(
        this.receiverEmail,
        this.comment,
        time
      );
      await this.sendEmail();
    },
    async sendEmail() {
      EventBus.emit("loading-occured", true);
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
        if(!this.signature){
          await this.fetchSignature();
        }
        this.selectedPromotions.forEach((element) => {
          switch (element.promotionType) {
            case "Paper Advertisement":
              this.emailTempalteDetailBody += `
              <ul>
                <li><strong>Promotion ID:</strong> ${element.promotionId}</li>
                <li><strong>Promotion Type:</strong> ${element.promotionType}</li>
                <li><strong>Paper Name:</strong> ${element.paperName}</li>
              </ul>
              `;
              break;

            case "Website Advertisement":
            case "Website Advertisement Promotions":
              this.emailTempalteDetailBody += `
              <ul>
                <li><strong>Promotion ID:</strong> ${element.promotionId}</li>
                <li><strong>Promotion Type:</strong> ${element.promotionType}</li>
                <li><strong>Site Name:</strong> ${element.siteName}</li>
              </ul>
            `;
              break;

            case "Social Media":
              this.emailTempalteDetailBody += `
              <ul>
               <li><strong>Promotion ID:</strong> ${element.promotionId}</li>
                <li><strong>Promotion Type:</strong> ${element.promotionType}</li>
                <li><strong>Platform Name:</strong> ${element.platformName}</li>
              </ul>
            `;
              break;

            default:
              this.emailTempalteDetailBody += `
              <ul>
               <li><strong>Promotion ID:</strong> ${element.promotionId}</li>
                <li><strong>Promotion Type:</strong> ${element.promotionType}</li>
              </ul>
            `;
              break;
          }
        });
        this.emailTempalteDetailBody += `
              <p><strong>Property ID: </strong>${this.propertyId}</p>
              <p><strong>Reference No: </strong>${this.referenceNo}</p>
              <p>${this.comment}</p>
              <p>Regards,<br/>${this.signature}</p>`;

        const boundary = "boundary_string";
        const email = [
          "To: " + this.primaryTo.join(", "),
          "From:" + this.userEmail,
          //"Cc:" + this.ccTo.join(",") + "," + this.IccTo.join(","),
          "Subject:" +
            this.propertyId + " - "+ this.propertyDetailObj.sellerName+ " - " + 
            "Advertisement " +
            this.option +
            " Request",
          "MIME-Version: 1.0",
          // "Content-Type: text/html; charset=UTF-8",
          "Content-Type: multipart/mixed; boundary=" + boundary,
          "",
          "--" + boundary,
          "Content-Type: text/html; charset=UTF-8",
          "",
          this.emailTempalteDetailBody,
        ];

        // if (this.emailFiles.length > 0) {
        //   for (const attachment of this.emailFiles) {
        //     try {
        //       const base64Content = await this.fileToBase64(attachment); // Convert file to Base64
        //       email.push(
        //         "--" + boundary,
        //         `Content-Type: ${attachment.type}; name="${attachment.name}"`,
        //         "Content-Transfer-Encoding: base64",
        //         `Content-Disposition: attachment; filename="${attachment.name}"`,
        //         "",
        //         base64Content
        //       );
        //     } catch (error) {
        //       console.error("Error converting file to Base64:", error);
        //       EventBus.emit("showToast", {
        //         type: "error",
        //         message: "Failed to process attachments.",
        //         toastId: "00004",
        //       });
        //       return;
        //     }
        //     // Close the email boundary
        //     // email.push("--boundary_string--");
        //   }
        // }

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
            EventBus.emit("loading-occured", false);
            EventBus.emit("showToast", {
              type: "update",
              message: "Email sent! " + response.data.labelIds[0],
              toastId: "00001",
              updateTo: "success",
              autoClose: 5000,
            });
            this.comment = "";
            this.receiverEmail = "";
            this.attachments = [];
            this.emailFiles = [];
            this.selectedEmailType = null;
            this.files = [];
            this.primaryTo = [];
            this.ccTo = [];
            this.IccTo = null;
            (this.selectedPromotions = []),
              (this.option = ""),
              this.closeNavigation();
          },
          (error) => {
            EventBus.emit("loading-occured", false);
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
        EventBus.emit("loading-occured", false);
        EventBus.emit("alert", {
          type: "warning",
          message: "You are not logged into your Gmail account.",
          toastId: "00003",
        });
      }
    },

    fileToBase64(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result.split(",")[1]); // Remove the data URL prefix
        reader.onerror = (error) => reject(error);
      });
    },

    closeNavigation() {
      this.drawer = false;
      this.comment = "";
      this.receiverEmail = "";
      this.attachments = [];
      this.selectedEmailType = null;
      this.files = [];
      this.primaryTo = [];
      this.ccTo = [];
      this.IccTo = null;
      this.$emit("close-navigation-drawer-emitted", this.drawer);
    },

    async createCommunicationTrail(type, comment, time) {
      this.setProcessing(true);
      const options = {
        data: {
          propertyId: this.promotionObj.pid,
          type: "Promotion",
          // ownerId: this.propertyDetailObj.sellerId,

          // ownerName: this.propertyDetailObj.sellerName,
          ownerId: this.getUser.id,
          ownerName: this.option + " Request",
          action: type,
          comment: "Reference No: " + this.referenceNo + "\n" + comment,
          actionAt: time,
          attachments: this.attachments,
        },
      };
      console.log("Promotion communication trail entry data", options.data);
      this.setProcessing(false);

      Service.createCommunicationTrail(
        options,
        (response) => {
          console.log("Promotion communication trail entry added!", response);
          this.Alert.success("Entry added to Communication trail!", true);
          this.showDialog = false;
          EventBus.emit("promotion-entry-added");
          this.setProcessing(false);
        },
        (error) => {
          console.log(error);
          EventBus.emit("showToast", {
            type: "error",
            message: error.response.data.fault.description,
            toastId: "00002",
          });
          this.setProcessing(false);
        }
      );
    },
    triggerFileInput(refName) {
      this.$refs[refName].click();
    },
    handleFileUpload(e, mediaType, type = "UPLOAD") {
      Array.from(e.target.files).forEach((file) => {
        this.emailFiles.push(file);
      });
      const files = Array.from(e.target.files || e.dataTransfer.files); // Convert FileList to Array

      if (!files.length) return;

      files.forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          // Add media type checks here if needed
          if (type === "UPLOAD") {
            this.uploadImage(file, mediaType);
          } else if (type === "REPLACE") {
            this.replaceImage(file, mediaType);
          }
        };
        reader.readAsDataURL(file);
      });
      //document.getElementById("attachmentAddButton").scrollIntoView();
      // Reset the input so that re-selecting the same files triggers the change event again
      e.target.value = "";
    },
    removeAttachment(index) {
      this.attachments.splice(index, 1);
    },
    handleMediaPreview(docId, type) {
      this.selectedMedia.type = type;
      this.selectedMedia.src = this.getMedia(docId, false);
      if (type === "audio") {
        // Play the audio immediately when clicked
        this.$nextTick(() => {
          const audioElement = this.$refs.dialogAudioPlayer;
          if (audioElement) {
            audioElement.play();
          }
        });
      }
      this.mediaPreviewDialog = true;
    },
    getMedia(docId, isThumb) {
      const options = {
        isThumb: isThumb,
        id: docId,
      };

      return Service.getMedia(options) + "&random=" + Math.random();
    },
    replaceImage(image) {
      EventBus.emit("loading-occured", true);
      let formData = new FormData();
      formData.append("name", "sample");
      formData.append("description", "sample description");
      if (image) {
        formData.append("file", image);
        formData.append("mediaType", this.getMediaType(image));
      }
      formData.append("type", "COM_TRAIL_DOC");
      const options = {
        data: formData,
      };
      Service.uploadForExistDocument(
        options,
        (response) => {
          if (response.status === 200) {
            var obj = response.data;
            const options = {
              isThumb: true,
              id: response.data.documentId,
            };
            obj.documentUrl =
              Service.getMedia(options) + "&random=" + Math.random();

            var index = this.documents.findIndex(
              (x) => x.documentId == options.id
            );
            if (index != -1) {
              this.documents[index].documentUrl = obj.documentUrl;
            }
            EventBus.emit("loading-occured", false);
            obj = {};
          }
        },
        (error) => {
          EventBus.emit("loading-occured", false);
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    uploadImage(image, mediaType) {
      EventBus.emit("loading-occured", true);
      let formData = new FormData();
      formData.append("name", image.name.slice(0, 17) + "...");
      formData.append("description", "sample description");
      if (image) {
        formData.append("file", image);
        formData.append("mediaType", mediaType);
      }
      formData.append("type", "COM_TRAIL_DOC");
      const options = {
        data: formData,
      };
      Service.createDocument(
        options,
        (response) => {
          if (response.status === 200) {
            var obj = response.data;
            const options = {
              isThumb: true,
              id: response.data.documentId,
            };
            obj.documentUrl =
              Service.getMedia(options) + "&random=" + Math.random();

            this.attachments.push(obj);
            console.log(this.attachments);
            EventBus.emit("loading-occured", false);
            obj = {};
          }
        },
        (error) => {
          EventBus.emit("loading-occured", false);
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    isValidEmail(value) {
      const regex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
      return regex.test(value);
    },
    insidePromotionList() {
      console.log("PromotionsList in Com Trail", this.promotionsList);
    },
    async generateReferenceNo() {
      this.referenceNo =
        this.propertyId + "-Promo_Plan_" + this.promotionPlanIndex + "-";
      this.selectedPromotions.forEach((element, index) => {
        if (index < this.selectedPromotions.length - 1) {
          this.referenceNo += element.promotionId + ":";
        } else {
          this.referenceNo += element.promotionId;
        }
      });
    },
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
