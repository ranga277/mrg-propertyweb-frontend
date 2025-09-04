<template>
  <div
    v-if="activeTab === tabType.SALES_AGREEMENT"
    style="display: flex; flex-direction: column; flex: 1 0 auto"
    class="scrollable-div"
  >
    <v-row class="rowContainerWrapper ma-0 pa-0">
      <v-col>
        <v-row>
          <v-col cols="7" md="7">
            <v-row no-gutters>
              <v-col md="3">
                <div class="ma-1">
                  <span class="label-text-style">Seller Name</span>
                </div>
              </v-col>
              <v-col class="d-flex align-center" md="9">
                <span class="text-label-style ma-1">:</span>

                <div class="d-flex align-center">
                  <!-- <p style="color: black; font-size: 13px">
                    {{ this.seller ? this.seller.salutation : "" }}
                  </p> -->
                  <p style="color: black; font-size: 13px">
                    {{ setSellerName(propertyDetailObj) }}
                  </p>
                </div>
              </v-col>
            </v-row>

            <v-row no-gutters>
              <v-col md="3">
                <div class="ma-1">
                  <span class="label-text-style">Sender Name</span>
                </div>
              </v-col>
              <v-col class="d-flex align-center" md="9">
                <span class="text-label-style ma-1">:</span>
                <!-- {{ this.propertyDetailObj }} -->

                <div class="" style="color: black; font-size: 13px">
                  <p>{{ getUserDetails.salutation }}</p>
                </div>
                <div class="" style="color: black; font-size: 13px">
                  <p>{{ getUserDetails.fullName }}</p>
                </div>
              </v-col>
            </v-row>
          </v-col>
          <v-col cols="1" md="1"> </v-col>
          <v-col cols="4" md="4">
            <div class="mt-1">
              <v-select
                v-model="selectedTemplateType"
                :items="templateTypes"
                item-title="name"
                item-value="type"
                variant="outlined"
                density="compact"
                hide-details
                label="Select Commission Agreement Type"
                @update:modelValue="getEmailTempalte()"
              ></v-select>
            </div>
            <div class="mt-1">
              <v-select
                :disabled="!selectedTemplateType"
                v-model="selectedEmailType"
                :items="emailTemplates"
                item-title="name"
                item-value="type"
                variant="outlined"
                density="compact"
                hide-details
                label="Select Commission Agreement"
                @update:modelValue="updateText"
              >
                <template #item="{ props, item }">
                  <v-list-item
                    v-bind="props"
                    :style="{
                      backgroundColor: item.raw.color ? item.raw.color : '',
                    }"
                  >
                    <!-- <v-list-item-title>{{ item.raw.name }}</v-list-item-title> -->
                  </v-list-item>
                </template>
              </v-select>
            </div>
          </v-col>
        </v-row>

        <v-row>
          <v-divider class="mb-5"></v-divider>
        </v-row>

        <v-row no-gutters class="ma-0 pa-0 mt-1">
          <v-col cols="12" md="12">
            <v-row no-gutters>
              <v-col md="1">
                <div class="ma-1">
                  <span class="label-text-style"> Primary</span>
                </div>
              </v-col>
              <v-col class="d-flex" md="11">
                <span class="text-label-style ma-1">:</span>

                <div style="width: 100%; min-width: 300px">
                  <!-- <v-combobox
                    v-model="inputToEmail"
                    :items="primarySetToemails"
                    label="Select or Type an Email"
                  

                    clearable
                  variant="solo"
                    :rules="emailRules"
                    @update:modelValue="handlePrimaryToEmailInput"
                  ></v-combobox> -->
                  <v-combobox
                    v-model="primaryTo"
                    multiple
                    variant="underlined"
                    chips
                    hide-selected
                    hide-details
                    density="compact"
                    readonly
                  >
                  </v-combobox>
                </div>
                <!-- <div class="ma-1">
              <v-btn color="primary" @click="addToEmails" class="ma-2" :disabled="!isEmailValid">
                Add
              </v-btn>
                                  </div> -->
              </v-col>
            </v-row>

            <!--                         
                        <v-row  no-gutters >
                <v-col cols="12" class="d-flex align-center ml-12">
                <v-chip-group>
                    
                  <v-chip 
                    v-for="(email, index) in primaryTo" 
                    :key="index"
                    closable 
                    @click:close="removePrimaryTo(email)"
                  >
                    {{ email }}
                  </v-chip>
                </v-chip-group>
              </v-col>
            </v-row> -->

            <v-row no-gutters class="ma-0 pa-0 mt-1 ml-1">
              <v-col cols="1" md="1">
                <div>
                  <span class="label-text-style"> CC</span>
                </div>
              </v-col>
              <v-col class="d-flex" cols="11" md="11">
                <span class="label-text-style">:</span>
                <div class="ml-1" style="width: 100%; min-width: 300px">
                  <!-- <v-combobox
                    v-model="inputToCCEmail"
                    :items="ccSetToemails"
                    label="Select or Type an Email"
                  

                    clearable
                    variant="solo"
                    :rules="emailRules"
                    @update:modelValue="handleCCToEmailInput"
                  ></v-combobox> -->
                  <v-combobox
                    v-model="ccTo"
                    multiple
                    variant="underlined"
                    chips
                    density="compact"
                    hide-details
                    readonly
                  >
                  </v-combobox>
                </div>
                <!-- <div class="ma-1">
                <v-btn color="primary" @click="addToCCEmails" class="ma-2" :disabled="!isEmailValid2">
                  Add
                </v-btn>
                </div> -->
              </v-col>
            </v-row>
            <!-- <v-row  no-gutters class="ma-0 pa-0 ml-12" >
                      
                        <v-chip-group>
                          <v-chip 
                            v-for="(email, index) in ccTo" 
                            :key="index"
                            closable 
                            @click:close="removeCCTo(index)"
                          >
                            {{ email }}
                          </v-chip>
                        </v-chip-group>
                  
                    </v-row> -->

            <!-- 
                                <v-row no-gutters>

                                    <div class="ma-1 ">
                                        <span class="label-text-style"> Sender's E signature:</span>
                                    </div>
                                    <div class="ma-1">
                                        <v-btn @click="selectSignature">signature</v-btn>
                                        <input type="file" ref="fileInput" accept="image/*" style="display: none"
                                            @change="handleFileUpload">



                                    </div>

                                </v-row> -->

            <v-row no-gutters class="ma-0 pa-0 mt-1 ml-1">
              <v-col cols="1" md="1">
                <div>
                  <span class="label-text-style"> ICC</span>
                </div>
              </v-col>
              <v-col cols="11" class="d-flex" md="11">
                <span class="label-text-style">:</span>
                <div class="ml-1" style="width: 100%; min-width: 300px">
                  <!-- <v-combobox
                  v-model="inputToCCEmail"
                  :items="ccSetToemails"
                  label="Select or Type an Email"
                

                  clearable
                  variant="solo"
                  :rules="emailRules"
                  @update:modelValue="handleCCToEmailInput"
                ></v-combobox> -->
                  <v-combobox
                    v-model="IccTo"
                    multiple
                    variant="underlined"
                    chips
                    density="compact"
                    hide-details
                    readonly
                  >
                  </v-combobox>
                </div>
                <!-- <div class="ma-1">
              <v-btn color="primary" @click="addToCCEmails" class="ma-2" :disabled="!isEmailValid2">
                Add
              </v-btn>
              </div> -->
              </v-col>
            </v-row>

            <v-row no-gutters class="ma-0 pa-0 mt-1 ml-1">
              <v-col cols="1" md="1">
                <div>
                  <span class="label-text-style"> Subject</span>
                </div>
              </v-col>
              <v-col class="d-flex align-center" cols="11" md="11">
                <span class="label-text-style">:</span>
                <div class="ml-1" style="width: 100%">
                  <!-- {{ this.propertyDetailObj.landAreaPerch }} -->

                  <v-text-field
                    v-model="emailSubject"
                    hide-details
                    variant="underlined"
                    density="compact"
                    class="pa-0"
                  ></v-text-field>
                </div>
              </v-col>
            </v-row>
          </v-col>
        </v-row>

        <!-- <v-row no-gutters class="ma-0 pa-0 mt-1">
          <v-col cols="12" md="12">
            <v-row>
              <v-col cols="1" md="1">
                <v-icon
                  left
                  small
                  class="ml-3"
                  @click="triggerFileInput('fileUploader')"
                  >mdi-paperclip</v-icon
                >
                <input
                  ref="fileUploader"
                  type="file"
                  multiple
                  style="display: none"
                  @change="handleFileUpload($event, 'image')"
                />
              </v-col>
              <v-col class="d-flex align-center" cols="11" md="11">
                <span class="label-text-style">:</span>
                <div
                  style="min-height: 40px; padding: 4px; width: 100%"
                  class="ml-1"
                >
                
                  <v-chip
                    v-for="(file, index) in files"
                    :key="index"
                    class="pa-1"
                    color="primary"
                  >
                    {{ file.name }}
                    <v-icon @click="removeFile(index)" class="ml-2" color="blue"
                      >mdi-close</v-icon
                    >
                  </v-chip>
                </div>
              </v-col>
            </v-row>
          </v-col>
        </v-row> -->

        <v-row style="display: flex; flex: 1 0 auto; margin-top: 0">
          <v-col cols="12" md="12">
            <span class="label-text-style">Email Preview</span>
            <div
              style="
                background-color: rgba(245, 245, 245, 0.5);
                border: 1px solid;
                border-color: gainsboro;
                border-radius: 5px;
                min-height: 180px;
                padding: 10px;
              "
            >
              <!-- <div class="ma-1 d-flex">
                        <p class="ma-1">Dear</p>
                        <p class="ma-1">{{ propertyDetailObj.sellerSalutation }}</p>
                        <p class="ma-1">{{ propertyDetailObj.sellerName }}</p>

                    </div> -->

              <!-- Use v-html to render the HTML string -->
              <div
                v-html="emailTempalteDetailBody"
                style="white-space: normal"
              ></div>

              <!-- 
                    <v-textarea v-model="emailTempalteDetailBody" density="compact" variant="plain" bg-color="white"
                        readonly>

                    </v-textarea> -->
              <!-- <v-img v-if="imageUrl" :src="imageUrl" max-width="200"></v-img>  -->
            </div>
            <div class="d-flex justify-center align-center ma-1">
              <v-btn
                :disabled="
                  !primaryTo.length ||
                  !emailSubject ||
                  !emailTempalteDetailBody ||
                  isEmailSending
                "
                @click="sendEmail"
              >
                Send Email
              </v-btn>
            </div>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
    <!-- </div> -->

    <v-dialog v-model="loading" persistent class="top-right-dialog">
      <v-card color="white" dark width="200">
        <v-card-text>
          Please Wait...
          <v-progress-circular
            indeterminate
            color="blue"
            class="ml-3"
          ></v-progress-circular>
        </v-card-text>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import { mapActions, mapGetters } from "vuex";
import { CommonEnums, EMAIL_ATTACHMENT, BIMSARA_EMAIL } from "@/commons/enums";
import globals from "@/globals";
export default {
  data() {
    return {
      // emailTypeDescription:"",
      CommonEnums,
      files: [],
      signature: null,
      selectedTemplateType: null,
      selectedEmailType: null,
      selectedItem: "",
      primarySetToemails: [],
      ccSetToemails: [],
      userEmail: null,
      emailTempalteDetail: null,
      emailTempalteDetailBody: null,
      project: null,
      subjects: [
        //    {propertyCategory: "HOUSE", type: "SELL", subject: "SALE OF " + this.propertyDetailObj.landAreaPerch + "PERCH LAND AT NO ." + this.propertyDetailObj.addressAssessmentNo + "," + this.propertyDetailObj.addressStreetName + "," + this.propertyDetailObj.addressTown + "- OWNED BY " + this.propertyDetailObj.sellerSalutation + " " + this.propertyDetailObj.sellerName },
        //     { propertyCategory: "HOUSE", type: "RENT", subject: "LEASE OF " + this.propertyDetailObj.landAreaPerch + "PERCH LAND AT NO ." + this.propertyDetailObj.addressAssessmentNo + "," + this.propertyDetailObj.addressStreetName + "," + this.propertyDetailObj.addressTown + "- OWNED BY " + this.propertyDetailObj.sellerSalutation + " " + this.propertyDetailObj.sellerName },
        //         { propertyCategory: "APARTMENT", type: "SELL", subject: "This is the subject of property Category APARTMENT_SELL" },
        //         { propertyCategory: "APARTMENT", type: "RENT", subject: "This is the subject of property Category APARTMENT_RENT" },
        //         { propertyCategory: "LAND", type: "SELL", subject: "This is the subject of property Category LAND_SELL" },
        //         { propertyCategory: "LAND", type: "RENT", subject: "This is the subject of property Category LAND_RENT" },
      ],
      subject: "",
      emailSubject: "",

      primaryToEmails: [],
      ccToEmails: [],
      primaryTo: [],
      ccTo: [],
      // IccTo: [""],
      IccTo: [BIMSARA_EMAIL, "compliance@bimsara.com"],

      emailTypes: [
        { id: 1, name: "Work", description: "This is the description of work" },
        {
          id: 2,
          name: "Personal",
          description: "This is the Personal email type",
        },
        { id: 3, name: "Other", description: "This is the Other category" },
      ],
      emailTemplates: [
        // {name: "red", color: '#e53935'},
        // {name: "blue", color: '#1e88e5'},
        // {name: "None"},
      ],
      isEmailSending: false,
      seller: null,
      emailContent: {
        form: null,
        to: null,
        emailTypeDescription: "",
        subject: "",
      },

      inputToEmail: "",
      inputToCCEmail: "",
      // emailList: ["john@example.com", "jane@example.com", "doe@example.com"],
      isEmailValid: false,
      isEmailValid2: false,
      loading: false,
      templateTypes: [],
      ownerBy:"",

      emailRules: [
        // v => !!v || "Email is required",
        (v) =>
          !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Enter a valid email", // Email format validation
      ],

      // commissionAgreemetICC: {
      //   "Commission Agreement - Land Sales": [
      //     "bimsara@bimsara.com",
      //     "apartmanets@bimsara.com",
      //     "houses@bimsara.com",
      //     "lands@bimsara.com",
      //   ],
      //   "Commission Agreement - Land Sales2": [
      //     "mrana@ou.ac.lk",
      //     "pasi@gmail.com",
      //   ],
      // },
    };
  },
  props: {
    activeTab: String,
    tabType: Object,
    propertyDetailObj: Object,
    // isPublic: Boolean,
    // isBuyerRequirementMode: Boolean
  },
  mounted() {
    console.log("active Tab", this.activeTab);
  },
  created() {
    if(globals.API_URL.includes('propertyweb-api-s')){
      this.IccTo = [];
    }
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
    //     isEmailValid (){

    //   if (!this.inputEmail) return false;
    //   return /.+@.+\..+/.test(this.inputEmail);

    //   },
    senderName() {
      var str = "";
      if (this.propertyDetailObj.rentOrSell == "SELL") {
        if (this.propertyDetailObj.propertyClass == "APARTMENT") {
          str = "Bimsara APARTMENTS - Bimasara Real Estate";
        } else if (this.propertyDetailObj.propertyClass == "HOUSE") {
          str = "Bimsara HOUSES - Bimasara Real Estate";
        } else if (this.propertyDetailObj.propertyClass == "LAND") {
          str = "Bimsara LANDS - Bimasara Real Estate";
        }
      } else if (this.propertyDetailObj.rentOrSell == "RENT") {
        str = "Bimsara RENTALS - Bimasara Real Estate";
      }

      return str;
    },
  },
  watch: {
    propertyDetailObj: {
      handler(newVal) {
        console.log(newVal);
        if (newVal) {
          // console.log("Updated propertyDetailObj:", newVal);
          if (newVal.sellerId) {
            this.getSeller();
          }

          if (newVal.projectId) {
            this.getProject();
          }

          if (this.propertyDetailObj.rentOrSell == "SELL") {
            this.templateTypes = [
              {
                name: "Outstation",
                type: CommonEnums.SELL_CA_OUTSTATION,
              },
              {
                name: "Within The Area",
                type: CommonEnums.SELL_CA_WITHIN_THE_AREA,
              },
            ];
          } else {
            this.templateTypes = [
              {
                name: "Outstation",
                type: CommonEnums.RENTAL_CA_OUTSTATION,
              },
              {
                name: "Within The Area",
                type: CommonEnums.RENTAL_CA_WITHIN_THE_AREA,
              },
            ];
          }
        }
      },
      immediate: true,
    },
    getUserDetails: {
      handler(newVal) {
        if (newVal) {
          // console.log("Updated propertyDetailObj:", newVal);
          // this.getAccount();
        }
      },
      immediate: true,
    },
    activeTab(val) {
      if (val !== this.tabType.SALES_AGREEMENT) {
        return;
      }

      // console.log("SALES_AGREEMENT");

      this.initializeGapi();
    },

    // selectedEmailType(newVal) {
    //   if (newVal) {
    //     this.IccTo=this.selectedEmailType && this.commissionAgreemetICC[this.selectedEmailType] ? this.commissionAgreemetICC[this.selectedEmailType]:[];
    //     this.getEmailTempalteDetail();
    //   }
    // },

    //
  },

  methods: {
    ...mapActions(["setProcessing"]),
    initializeGapi() {
      console.log("Calling initializeGapi>>>>>>>");
      // Check if the user is already logged in
      if (sessionStorage.getItem("loggedIn") == "true") {
        this.$emit("logged-in", "true");
        // console.log("User is already signed in");
        // return this.getCalendarsList();
        return;
      }

      // If GAPI is already initialized, attempt to sign in
      if (Service.initialized) {
        return Service.signIn(
          () => {
            this.$emit("logged-in", "true"); // Call your method AFTER successful sign-in
            // this.getCalendarsList(); // Then call getCalendarsList()
          },
          (error) => console.error("Sign-in error:", error)
        );
      }
    },

    selectSignature() {
      this.$refs.fileInput.click();
    },
    removeFile(index) {
      this.files.splice(index, 1);
    },
    triggerFileInput(refName) {
      this.$refs[refName].click();
    },

    handleFileUpload(event) {
      Array.from(event.target.files).forEach((file) => {
        this.files.push(file);
      });

      console.log(this.files);
    },
    updateText() {
      // this.selectedItem = this.emailTypes.find(
      //   (item) => item.id === this.selectedEmailType
      // );
      // this.emailContent.emailTypeDescription = this.selectedItem
      //   ? this.selectedItem.description
      //   : "";

      // this.IccTo =
      //   this.selectedEmailType &&
      //   this.commissionAgreemetICC[this.selectedEmailType]
      //     ? this.commissionAgreemetICC[this.selectedEmailType]
      //     : [];
      if (sessionStorage.getItem("userEmail")) {
        this.fetchSignature();
      } else {
        this.selectedTemplateType = null;
        this.selectedEmailType = null;
        this.emailTempalteDetailBody = "";
        // this.IccTo = null;
        EventBus.emit("alert", {
          type: "warning",
          message: "You are not logged into your Gmail account.",
          toastId: "00003",
        });
      }
    },
    // fetchSignature() {
    //   Service.fetchSignature(
    //     {},
    //     (resopnse) => {
    //       //   console.log(">>>>>>>>Signature", signature);
    //       const signature = resopnse.data.sendAs[0].signature;

    //       if (this.emailTempalteDetailBody) {
    //         this.emailTempalteDetailBody = this.emailTempalteDetailBody.replace(
    //           "SenderName",
    //           signature
    //         ); // Append signature here
    //       } else {
    //         console.error("emailTempalteDetailBodydata is undefined or null");
    //       }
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
    fetchSignature() {
      Service.fetchSignature(
        {},
        (resopnse) => {
          //   console.log(">>>>>>>>Signature", signature);
          this.signature = resopnse.data.sendAs[0].signature;
          this.getEmailTempalteDetail();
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

    handleEmailInput(newEmails) {
      this.primaryTo = newEmails.filter((email) => this.isValidEmail(email)); // Allow only valid emails
    },
    isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },

    fileToBase64(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result.split(",")[1]); // Remove the data URL prefix
        reader.onerror = (error) => reject(error);
      });
    },

    async sendEmail() {
      this.loading = true;
      this.isEmailSending = true;
      console.log("login user Email1", sessionStorage.getItem("userEmail"));

      this.userEmail = sessionStorage.getItem("userEmail")
        ? sessionStorage.getItem("userEmail")
        : null;
      console.log("login user Email2", this.userEmail);
      //             const encodedBody = btoa(
      //   new TextEncoder().encode(this.emailTempalteDetailBody).reduce((data, byte) => data + String.fromCharCode(byte), "")
      // );
      if (this.userEmail) {
        try {
          this.files = await this.searchFilseInFolder();

          console.log("Files loaded:", this.files);
        } catch (error) {
          this.isEmailSending = false;
          this.loading = false;

          console.error("Failed to load files", error);
          EventBus.emit("alert", {
            type: "warning",
            message: "Attachment are messing!",
            toastId: "00001",
            updateTo: "error",
          });
        }

        // console.log("hiii")
        //         const email = [
        //           "To: mrana@ou.ac.lk",
        //           "From: me",
        //           "Subject: Test Email",
        //           "MIME-Version: 1.0",
        //           "Content-Type: text/plain; charset=UTF-8",
        //           "",
        //           "Hello, this is a test email.",
        //         ].join("\n");
        //       const Icc = this.selectedEmailType && this.commissionAgreemetICC[this.selectedEmailType]
        // ? ","+ this.commissionAgreemetICC[this.selectedEmailType].join(",")
        // : "";
        let ccTemp = "";
     
        if (globals.DEFAULT_CALENDAR == "cal-prop-web") {
          ccTemp = this.ccTo.join(",");
        } else {
          ccTemp = this.ccTo.join(",") + "," + this.IccTo.join(",");
        }
        

        const boundary = "boundary_string";
        const email = [
          "To: " + this.primaryTo.join(", "),
          `From: ${this.senderName} <${this.userEmail}>`,
         
          "Cc:" + ccTemp,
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
        // ].join("\n");
        // console.log(email);

        if (this.files.length > 0) {
          for (const attachment of this.files) {
            try {
              // const base64Content = await this.fileToBase64(attachment); // Convert file to Base64
              const base64Content = await this.blobToBase64(attachment.content); //Convert Blob to Base64
              email.push(
                "--" + boundary,
                `Content-Type: ${attachment.type}; name="${attachment.name}"`,
                "Content-Transfer-Encoding: base64",
                `Content-Disposition: attachment; filename="${attachment.name}"`,
                "",
                base64Content
              );
            } catch (error) {
              this.isEmailSending = false;
              this.loading = false;
              console.error("Error converting file to Base64:", error);
              EventBus.emit("showToast", {
                type: "error",
                message: "Failed to process attachments.",
                toastId: "00004",
              });
              return;
            }
            // Close the email boundary
            // email.push("--boundary_string--");
          }

          // email.push("--" + boundary + "--");
          // const boundary = "boundary_string";
          // const email = [
          //   "To: madu92rana@gmail.com",
          //   "From: mrana@ou.ac.lk",
          //   "Subject: Property Agreement and Attachments",
          //   "MIME-Version: 1.0",
          //   "Content-Type: multipart/mixed; boundary=" + boundary,
          //   "",
          //   "--" + boundary,
          //   "Content-Type: text/plain; charset=UTF-8",
          //   "",
          //   "If the property remains unsold 12 months from the commencement of this agreement, you may simply notify us via email to cancel the agreed arrangements at no risk to you.",
          //   "",
          //   "We have also attached our company profile and testimonials along with the ISO 9001:2015 accreditation for your reference. Please feel free to contact us if you require further clarifications on the matter and we are glad to explain.",
          //   "",
          //   "Upon receiving your consent and full property information, we will be in touch with you on further action.",
          //   "",
          //   "Google Reviews by our valued clients: https://cutt.ly/ZH5iMgS",
          //   "Client Testimonials: https://cutt.ly/qH5F2zi",
          //   "",
          //   "Kind regards,",
          //   "",
          //   "--" + boundary,
          //   "Content-Type: image/png; name=image6.png",
          //   "Content-Transfer-Encoding: base64",
          //   "Content-Disposition: attachment; filename=image6.png",
          //   "",
          //   "iVBORw0KGgoAAAANSUhEUgAAA3IAAAJOCAYAAADyGDWDAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAAEnQAABJ0Ad5mH3gAAP+lSURBVHhe7P0LtyTJku4H3eq6P1MPLmpRoogXQWAwAMGnCILUokRioL87XaX97W3mbu4Zeep03x5M38HsTA97m5t7eHhknDx16sv/6R/+8+9/eMQXH7+LhBv4UjYfY0/jFdw01gEFk+bQXfjmHt6UJ3xRgu/fvy/6Gaz+hvt3Xop/zFBjBfYYcqC+Lx31mPq1sfXh2/7lp5+WLvj2hy9djFQzz0/LRzpsS5bNzpE5dtxP5NL4vn75yfGdA/+fRL9Ij+pr+X8tHzd0riUFOR+HUZ/Hr/c3iZyGb5K/ifmm18/ScR6/lV0jc+h3JYU6xk0x1pM8QL/mwZCgBTlcrLIo5VQzLz6vJOhzO87xOhdF6b9t1MC6D49NGH7NN+iiNVDPmfmmk9cLZsRUDy+IVse8X+B4JXPerknEo7TYGSoaojkozyU3OqSvqba1/zlnjKPGUh7T3jZXN3zSaadm9W0LATMO3nMZhdadJC0+dKxNrhtTmsOhe3ym6sfxyOm6DIWKhXqva1+9WAdcGysAm96ksWbEooF0F8DzzluD7f3F67Fslr+pXiaDBi8dshZEu9ZY2UxF+gqyXYeqBMOa3R5B6yHNu3QkxlIteju1l4+ALvvaAAdf1El5Vy4E5jHXdrUyEYOf82DX+e06vC+y2ZhPjuZdh5KseojF1rmRzUeOPvwflNe+5DOrfizLhmcY09RnafWL4vQPzduCeeDzXDzo3MAceSydtgPDx+NlrRQmb8ixvZ1vyAcvUNtaV/A6Zk2Vrlw7Jiv2AajLd2J6+",
          //   "--" + boundary + "--"
          // ];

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
          // EventBus.emit("showToast", {
          //   type: "loading",
          //   message: "Sending email...",
          //   toastId: "00001",
          // });
          this.loading = true;
          Service.sendEmail(
            options,
            (response) => {
              // EventBus.emit("showToast", {
              //   type: "update",
              //   message: "Email sent! " + response.data.labelIds[0],
              //   toastId: "00001",
              //   updateTo: "success",
              //   autoClose: 5000,
              // });
              EventBus.emit("showToast", {
                type: "success",
                message: "Email sent!",
                toastId: response.data.labelIds[0],
              });
              this.loading = false;
              this.emailTempalteDetailBody = "";
              this.selectedEmailType = null;
              this.files = [];
              this.primaryTo = this.primaryToEmails;
              this.ccTo = this.ccToEmails;
              // this.IccTo = null;
              this.isEmailSending = false;
              this.ownerBy="";
            },
            (error) => {
              EventBus.emit("showToast", {
                type: "update",
                message: error,
                toastId: "00001",
                updateTo: "error",
                autoClose: 5000,
              });
              this.isEmailSending = false;
              this.loading = false;
              console.log("Error creating event:", error);
            }
          );
        } else {
          this.loading = false;
          this.isEmailSending = false;
          EventBus.emit("alert", {
            type: "warning",
            message: "Attachment are messing !",
            toastId: "00003",
          });
        }
      } else {
        this.loading = false;
        this.isEmailSending = false;
        EventBus.emit("alert", {
          type: "warning",
          message: "You are not logged into your Gmail account.",
          toastId: "00001",
        });
      }
    },

    blobToBase64(blob) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          // remove `data:*/*;base64,` header
          const base64 = reader.result.split(",")[1];
          resolve(base64);
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    },

    handlePrimaryToEmailInput(value) {
      this.isEmailValid = /.+@.+\..+/.test(value);
    },
    handleCCToEmailInput(value) {
      this.isEmailValid2 = /.+@.+\..+/.test(value);
    },
    addToEmails() {
      const emailExists = this.primaryTo.some(
        (email) => email === this.inputToEmail
      );

      if (!emailExists && this.inputToEmail) {
        // Add the email only if it doesn't exist and is not empty
        this.primaryTo.push(this.inputToEmail);
      }

      // this.primarySetToemails = this.primarySetToemails.filter(emailObj => emailObj !== this.inputToEmail);
      this.inputToEmail = "";
      this.isEmailValid = false;
    },
    removePrimaryTo(emailToRemove) {
      //     const emailExists = this.primaryToEmails.some(email => email === this.primaryTo[index]);
      //     if (emailExists) {
      //   // Add the email only if it doesn't exist and is not empty
      //   this.primarySetToemails.push(this.primaryTo[index]);
      //     }
      this.primaryTo = this.primaryTo.filter(
        (email) => email !== emailToRemove
      );
      console.log(this.primaryTo);
    },

    addToCCEmails() {
      const emailExists = this.ccTo.some(
        (email) => email === this.inputToCCEmail
      );

      if (!emailExists && this.inputToCCEmail) {
        // Add the email only if it doesn't exist and is not empty
        this.ccTo.push(this.inputToCCEmail);
      }

      //    this.ccSetToemails = this.ccSetToemails.filter(emailObj => emailObj !== this.inputToCCEmail);
      this.inputToCCEmail = "";
      this.isEmailValid2 = false;
    },
    removeCCTo(index) {
      //    const emailExists = this.ccToEmails.some(email => email === this.ccTo[index]);
      //    if (emailExists) {
      //  // Add the email only if it doesn't exist and is not empty
      //  this.ccSetToemails.push(this.ccTo[index]);
      //    }

      this.ccTo.splice(index, 1);
    },
    // handleBlur() {
    //   // If the typed email is valid, allow the Add button to be enabled
    // //   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    //   this.isEmailValid = true;
    // },
    // handleFocus() {
    //   // Allow typing and prevent input from disappearing
    // //   this.isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.inputEmail);
    //   this.isEmailValid = true;
    // },
    getEmailTypes() {
      // const options={};
      // Service.getEmailTypes(
      //     options,
      //     (resopnse) => {
      //         this.emailTypes=resopnse.data;
      //     },
      //     (error)=>{
      //         console.log(error);
      //     }
      // )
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

          this.categorizeToEmails();
          this.setToemails = this.selerEmails;
          console.log(this.seller);
          this.setSubject();
        },
        (error) => {
          console.log("Error creating event:", error);
        }
      );
    },

    setSellerName(item) {
      if (item.sellerName.length > 0) {
        console.log(">>>>>>>>> item.sellerName", this.seller);
        if (this.seller) {
          if (this.seller.type == "COOPERATE") {
            return item.sellerName.trim();
          } else {
            return item.sellerSalutation.trim() + " " + item.sellerName.trim();
          }
        }
      } else {
        return "---";
      }
    },

    getAccount() {
      // console.log(this.getUserDetails);
      // const options = {
      //         id: this.getUser.id,
      //         };
      //         Service.getAgent(
      //         options,
      //         (response) => {
      //          this.Account=response.data;
      //         //  console.log("hiiiiiiihiiiiiiiiiiii");
      //         //  console.log(this.Account);
      //         //  this.categorizeToEmails();
      //         //  this.setToemails=this.selerEmails;
      //         //  console.log(this.seller);
      //         },
      //         (error) => {
      //           console.log("Error creating event:", error);
      //         }
      //       );
    },

    categorizeToEmails() {
      // Separate emails into Primary and CC arrays
      this.primaryToEmails = this.seller.emails
        .filter((email) => email.type === "Primary")
        .map((email) => email.name);
      //   this.primarySetToemails=this.primaryToEmails;
      if(this.propertyDetailObj.ownership=="Absolute Owner"){
            this.primaryTo = this.primaryToEmails;

        }else if (this.propertyDetailObj.owners.length > 0){
          this.primaryTo= this.propertyDetailObj.owners.map(owner => owner.email);
        }

    

      this.ccToEmails = this.seller.emails
        .filter((email) => email.type === "CC")
        .map((email) => email.name);
      //   this.ccSetToemails=this.ccToEmails;
      this.ccTo = this.ccToEmails;
    },
    getEmailTempalte() {
      this.emailTemplates = [];
      this.selectedEmailType = null;
      const options = {
        data: {
          type: this.selectedTemplateType,
        },
      };

      Service.getEmailTempalte(
        options,
        (response) => {
          console.log("getEmailTempalte");
          console.log(response.data);
          for (let i = 0; i < response.data.length; i++) {
            let text = response.data[i];
            text = text.split("_").join(" ");
            text = text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
            if (response.data[i] == "COMBINED_EX_VS_NE") {
              text = "Combined EX Vs NE";
            } else if (response.data[i] == "EXCLUSIVE") {
              text = "Exclusive";
            } else if (response.data[i] == "NON_EXCLUSIVE") {
              text = "Non Exclusive";
            } else if (response.data[i] == "PRIVATE_NE") {
              text = "Private NE";
            }
            this.emailTemplates.push({
              name: text,
              type: response.data[i],
            });
            //[ "COMBINED_EX_VS_NE", "EXCLUSIVE_", "NON_EXCLUSIVE", "PRIVATE_NE" ]
            const colorMap = {
              COMBINED_EX_VS_NE: "#ADD8E6", // light blue
              EXCLUSIVE: "#F08080", // light coral
              NON_EXCLUSIVE: "#90EE90", // light green
              PRIVATE_NE: "#FAFAD2", // light yellow
            };

            this.emailTemplates.forEach((template) => {
              if (colorMap[template.type]) {
                template.color = colorMap[template.type];
              }
            });
          }
          // this.emailTemplates = response.data;
        },
        (error) => {
          console.log("Error creating event:", error);
        }
      );
    },
    getEmailTempalteDetail() {
      console.log("getEmailTempalte");

      const options = {
        data: {
          type: this.selectedTemplateType,
          name: this.selectedEmailType,
        },
      };

      Service.getEmailTempalteDetail(
        options,
        (response) => {
          console.log("getEmailTempalte");
          // console.log(response.data);
          this.emailTempalteDetail = response.data;
          // this.emailTempalteDetailBody = this.emailTempalteDetail.body;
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

          // if (
          //   this.emailTempalteDetail.body.trim().startsWith("<!DOCTYPE html>")
          // ) {
          //   this.emailTempalteDetailBody = this.emailTempalteDetail.body;
          // } else {
          // let htmlContent = this.emailTempalteDetail.value.content;
          let htmlContentRaw = this.emailTempalteDetail.value.content;
          // let htmlContent = this.restructureQuillLists(htmlContentRaw);

          this.emailTempalteDetailBody = htmlTemplate.replace(
            "%%BODY_CONTENT%%",
            htmlContentRaw
          );
          // }
          // this.emailTempalteDetailBody = this.emailTempalteDetail.body.datareplace("{{name}}",this.getUserDetails.fullName);


          // const sellerName = this.setSellerName(this.propertyDetailObj);


          
          //   const senderName =
          //     this.getUserDetails.salutation + " " + this.getUserDetails.fullName;
          if (this.emailTempalteDetailBody) {
            this.emailTempalteDetailBody = this.emailTempalteDetailBody
              .replace("SellerName", this.ownerBy)
              .replace("SenderName", this.signature);
            // const base64Encoded = btoa(unescape(encodeURIComponent(this.emailTempalteDetailBody)));
          } else {
            console.error("emailTempalteDetailBodydata is undefined or null");
          }
        },
        (error) => {
          console.log("Error creating event:", error);
        }
      );
    },
    async searchFilseInFolder() {
      const folderName = EMAIL_ATTACHMENT;
      try {
        const files = await new Promise((resolve, reject) => {
          Service.searchFilseInFolder(
            folderName,
            (res) => {
              console.log("files", res);
              resolve(res);
            },
            (error) => {
              console.error(error);
              reject(error);
            }
          );
        });
        console.log("files", files);

        return files;
      } catch (error) {
        console.error(error);
        throw error; // Re-throw if you want calling code to handle the error
      }
    },

    // Usage

    restructureQuillLists(htmlString) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlString, "text/html");

      const olTypeMap = {
        0: "1", // decimal
        1: "a", // lower-alpha
        2: "i", // lower-roman
      };

      const lists = doc.body.querySelectorAll("ol, ul");

      lists.forEach((list) => {
        const items = Array.from(list.children).filter(
          (el) => el.tagName === "LI"
        );

        const stack = [];

        function createList(indent, baseTagName) {
          const tagName = baseTagName; // 'ol' or 'ul'
          const newList = doc.createElement(tagName);
          // console.log("List Item", list.hasAttribute('type'));
          if (tagName === "ol" && !list.hasAttribute("type")) {
            newList.type = olTypeMap[indent] || "1";
          } else if (tagName === "ol" && list.hasAttribute("type")) {
            newList.type = list.getAttribute("type");
          }
          return newList;
        }

        list.innerHTML = "";

        items.forEach((li) => {
          // Get indent level
          let indent = 0;
          const indentClass = Array.from(li.classList).find((cls) =>
            cls.startsWith("ql-indent-")
          );
          if (indentClass) {
            indent = parseInt(indentClass.replace("ql-indent-", ""), 10);
          }

          // If stack is empty, start a new list with this indent
          if (stack.length === 0) {
            const newRootList = createList(indent, list.tagName.toLowerCase());
            stack.push({ indent, listElement: newRootList });
          }

          // Pop stack if we're outdenting
          while (stack.length > 0 && indent < stack[stack.length - 1].indent) {
            stack.pop();
          }

          if (stack.length === 0 || indent > stack[stack.length - 1].indent) {
            // Try to nest under last <li>
            const parentLi =
              stack.length > 0
                ? stack[stack.length - 1].listElement.lastElementChild
                : null;
            const newNestedList = createList(
              indent,
              list.tagName.toLowerCase()
            );

            if (parentLi) {
              parentLi.appendChild(newNestedList);
            } else {
              // No parent <li> available, create new list at same level
              list.parentNode.insertBefore(newNestedList, list.nextSibling);
            }

            stack.push({ indent, listElement: newNestedList });
          } else if (indent !== stack[stack.length - 1].indent) {
            // Realign stack
            while (
              stack.length > 0 &&
              indent < stack[stack.length - 1].indent
            ) {
              stack.pop();
            }
            if (stack.length === 0) {
              const newList = createList(indent, list.tagName.toLowerCase());
              stack.push({ indent, listElement: newList });
            }
          }

          stack[stack.length - 1].listElement.appendChild(li);
        });

        if (stack.length > 0) {
          list.replaceWith(stack[0].listElement);
        }
      });

      return doc.body.innerHTML;
    },
    setSubject() {
      
      if (!this.propertyDetailObj) return;
 
      if(this.propertyDetailObj. ownership == "Absolute Owner"){
        this.ownerBy=this.setSellerName(this.propertyDetailObj)

      }else if (this.propertyDetailObj.owners.length > 0){
        const owners = this.propertyDetailObj.owners.map(owner => `${owner.salutation} ${owner.name}`);

if (owners.length === 1) {
  this.ownerBy = owners[0];
} else if (owners.length === 2) {
  this.ownerBy = `${owners[0]} and ${owners[1]}`;
} else if (owners.length > 2) {
  const last = owners.pop();
  this.ownerBy = `${owners.join(", ")} and ${last}`;
}

      }
      this.subjects = [
        // {propertyCategory: "HOUSE", type: "SELL", subject: "SALE OF " + this.propertyDetailObj.landAreaPerch + "PERCH LAND AT NO ." + this.propertyDetailObj.addressAssessmentNo + "," + this.propertyDetailObj.addressStreetName + "," + this.propertyDetailObj.addressTown + "- OWNED BY " + this.propertyDetailObj.sellerSalutation + " " + this.propertyDetailObj.sellerName },
        {
          propertyCategory: "HOUSE",
          type: "SELL",
          subject:
            "SALE OF HOUSE AT " +
            (this.propertyDetailObj.addressAssessmentNo
              ? this.propertyDetailObj.addressAssessmentNo.trim() + ", "
              : "") +
            (this.propertyDetailObj.addressStreetName
              ? this.propertyDetailObj.addressStreetName.trim() + ", "
              : "") +
            (this.propertyDetailObj.addressTown
              ? this.propertyDetailObj.addressTown.trim() + " "
              : "") +
            (this.propertyDetailObj.sellerSalutation &&
            this.propertyDetailObj.sellerName.trim()
              ? " - OWNED BY " + this.ownerBy
              : "") +
            (this.propertyDetailObj.propertyId
              ? " - (PROPERTY ID: " + this.propertyDetailObj.propertyId + ")"
              : ""),
        },
        {
          propertyCategory: "HOUSE",
          type: "RENT",
          subject:
            "LEASE OF HOUSE AT " +
            (this.propertyDetailObj.addressAssessmentNo
              ? this.propertyDetailObj.addressAssessmentNo.trim() + ", "
              : "") +
            (this.propertyDetailObj.addressStreetName
              ? this.propertyDetailObj.addressStreetName.trim() + ", "
              : "") +
            (this.propertyDetailObj.addressTown
              ? this.propertyDetailObj.addressTown.trim() + " "
              : "") +
            (this.propertyDetailObj.sellerSalutation &&
            this.propertyDetailObj.sellerName
              ? " - OWNED BY " + this.ownerBy
              : "") +
            (this.propertyDetailObj.propertyId
              ? " - (PROPERTY ID: " + this.propertyDetailObj.propertyId + ")"
              : ""),
        },
        {
          propertyCategory: "APARTMENT",
          type: "SELL",
          subject:
            "SALE OF APARTMENT AT " +
            (this.project?.address ? this.project.address : "") +
            (this.propertyDetailObj.sellerSalutation &&
            this.propertyDetailObj.sellerName
              ? " - OWNED BY " + this.ownerBy
              : "") +
            (this.propertyDetailObj.propertyId
              ? " - (PROPERTY ID: " + this.propertyDetailObj.propertyId + ")"
              : ""),
        },
        {
          propertyCategory: "APARTMENT",
          type: "RENT",
          subject:
            "LEASE OF APARTMENT AT " +
            (this.project?.address ? this.project.address : "") +
            (this.propertyDetailObj.sellerSalutation &&
            this.propertyDetailObj.sellerName
              ? " - OWNED BY " + this.ownerBy
              : "") +
            (this.propertyDetailObj.propertyId
              ? " - (PROPERTY ID: " + this.propertyDetailObj.propertyId + ")"
              : ""),
        },
        {
          propertyCategory: "LAND",
          type: "SELL",
          subject:
            "SALE OF LAND AT " +
            (this.propertyDetailObj.addressAssessmentNo
              ? this.propertyDetailObj.addressAssessmentNo.trim() + ", "
              : "") +
            (this.propertyDetailObj.addressStreetName
              ? this.propertyDetailObj.addressStreetName.trim() + ", "
              : "") +
            (this.propertyDetailObj.addressTown
              ? this.propertyDetailObj.addressTown.trim() + " "
              : "") +
            (this.propertyDetailObj.sellerSalutation &&
            this.propertyDetailObj.sellerName
              ? " - OWNED BY " + this.ownerBy
              : "") +
            (this.propertyDetailObj.propertyId
              ? " - (PROPERTY ID: " + this.propertyDetailObj.propertyId + ")"
              : ""),
        },
        {
          propertyCategory: "LAND",
          type: "RENT",
          subject:
            "LEASE OF LAND AT " +
            (this.propertyDetailObj.addressAssessmentNo
              ? this.propertyDetailObj.addressAssessmentNo.trim() + ", "
              : "") +
            (this.propertyDetailObj.addressStreetName
              ? this.propertyDetailObj.addressStreetName.trim() + ", "
              : "") +
            (this.propertyDetailObj.addressTown
              ? this.propertyDetailObj.addressTown.trim() + " "
              : "") +
            (this.propertyDetailObj.sellerSalutation &&
            this.propertyDetailObj.sellerName
              ? " - OWNED BY " + this.ownerBy
              : "") +
            (this.propertyDetailObj.propertyId
              ? " - (PROPERTY ID: " + this.propertyDetailObj.propertyId + ")"
              : ""),
        },
      ];

      this.subject = this.subjects.find(
        (sub) =>
          sub.propertyCategory === this.propertyDetailObj.propertyClass &&
          sub.type === this.propertyDetailObj.rentOrSell
      );
      this.emailSubject = this.subject?.subject.toUpperCase() || "";
    },
    getProject() {
      console.log("getProject");
      console.log(this.propertyDetailObj.projectId);
      const options = {
        id: this.propertyDetailObj.projectId,
      };

      Service.getApartmentProject(
        options,
        (response) => {
          this.project = response.data;
          console.log(this.project.address);
          this.setSubject();
        },
        (error) => {
          console.log("Error creating event:", error);
        }
      );
    },
  },
};
</script>


<style scoped>
p {
  color: black;
  margin: 0;
}

.custom-textarea {
  max-height: 600px;
  overflow-y: auto;
}

.rowContainerWrapper {
  margin: 0 !important;
  padding: 0 !important;
}

.scrollable-div {
  display: flex;
  flex: 1 0 auto;
  margin-bottom: 0px;
  height: 400px;
  overflow-y: auto;
}

wrapped-combobox .v-input__control {
  white-space: normal;
  /* Allows wrapping */
  width: 100%;
  /* Ensures the combobox can expand to fit the content */
}

.wrapped-combobox .v-combobox__input {
  min-width: 100%;
  /* Allow it to grow horizontally */
}

.v-text-field .v-field--active input,
.v-text-field .v-field--no-label input {
  padding: 0px;
  font-size: 13px;
}

.label-text-style {
  font-size: 14px;
  font-weight: bold;
}
.top-right-dialog {
  position: fixed;

  top: 10px;
  width: auto;
  width: 280px;
}

/* Or if you want global styles (in your main CSS file) */
</style>