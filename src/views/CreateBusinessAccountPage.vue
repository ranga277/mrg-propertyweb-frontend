<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper" style="flex: 0">
      <v-col cols="12" class="colContainerWrapper px-3 pb-0">
        <div
          style="
            display: flex;
            justify-content: space-between;
            align-items: center;
          "
        >
          <div style="display: flex; align-items: center">
            <v-btn
              class="mr-2"
              icon
              style="
                border: 2px solid #001d5a;
                border-radius: 15px;
                background-color: transparent;
              "
              @click="goToClientsPage"
            >
              <v-icon style="color: #001d5a; font-weight: bold">
                mdi-chevron-left
              </v-icon>
            </v-btn>
            <div style="font-size: 30px; font-weight: bold; color: #001d5a">
              Business Accounts >
              {{
                $route.params.id != "x"
                  ? "Update Business User"
                  : "Create New Accounts"
              }}
            </div>
          </div>

          <div style="display: flex; gap: 20px">
            <div
              style="
                background-color: rgba(228, 238, 255, 1);
                border-radius: 8px;
                display: flex;
                gap: 20px;
                align-items: center;
              "
              class="px-4 py-2"
            >
              <v-img
                style="background-color: white; border-radius: 50px"
                src="@/assets/img/lightModeIcon.svg"
                width="30px"
                height="30px"
              ></v-img>
              <v-img
                style="background-color: white; border-radius: 50px"
                src="@/assets/img/darkModeIcon.svg"
                width="30px"
                height="30px"
              ></v-img>
            </div>
          </div>
        </div>
      </v-col>
    </v-row>
    <v-row class="rowContainerWrapper py-3 px-3" style="flex: 0">
      <div style="width: 100%">
        <div style="">
          <v-col cols="12" class="colContainerWrapper pa-0">
            <v-card
              class="mb-2 pa-2"
              style="
                background-color: white;
                border-radius: 5px;
                font-size: 18px;
                font-weight: bold;
              "
            >
              <div
                style="font-weight: bold; color: #0b2f74; padding-bottom: 5px"
              >
                User Details
              </div>
              <div
                style="
                  display: grid;
                  grid-template-columns: 1fr 1fr 1fr;
                  row-gap: 5px;
                  column-gap: 5px;
                "
              >
                <div>
                  <div style="display: flex">
                    Business Name:
                    <div style="color: red" v-if="$route.params.id == 'x'">
                      *
                    </div>
                  </div>
                  <v-text-field
                    placeholder="Business Name"
                    :rules="[rules.required]"
                    density="compact"
                    variant="outlined"
                    v-model="businessName"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </div>
                <div>
                  <div style="display: flex">
                    Represantative Name:
                    <div style="color: red" v-if="$route.params.id == 'x'">
                      *
                    </div>
                  </div>
                  <v-text-field
                    placeholder="Represantative Name"
                    :rules="[rules.required]"
                    variant="outlined"
                    density="compact"
                    v-model="represantativeName"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </div>
                <div>
                  <div style="display: flex">
                    Business Address:
                    <div style="color: red" v-if="$route.params.id == 'x'">
                      *
                    </div>
                  </div>
                  <v-text-field
                    placeholder="Business Address"
                    :rules="[rules.required]"
                    variant="solo"
                    density="compact"
                    v-model="businessAddress"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </div>
              </div>
              <div style="display: flex; align-items: center">
                Financial Type
                <div
                  style="color: red"
                  class="mr-4"
                  v-if="$route.params.id == 'x'"
                >
                  *
                </div>
                <v-radio-group
                  v-model="financialType"
                  inline
                  hide-details
                  density="compact"
                >
                  <v-radio
                    label="Pre-Paid"
                    value="Pre-Paid"
                    color="#0B2F74"
                    style="
                      background-color: white;
                      border-radius: 5px;
                      text-align: center;
                      margin: 5px;
                      padding: 5px;
                    "
                    hide-details
                  ></v-radio>
                  <v-radio
                    label="Post-Paid"
                    value="Post-Paid"
                    color="#0B2F74"
                    style="
                      background-color: white;
                      border-radius: 5px;
                      text-align: center;
                      margin: 5px;
                      padding: 5px;
                    "
                    hide-details
                  ></v-radio>
                </v-radio-group>
              </div>
            </v-card>
            <!-- <v-card
              class="mb-2 pa-2"
              style="
                background-color: #dad3ff;
                border-radius: 5px;
                font-size: 18px;
                font-weight: bold;
              "
            >
              <div
                style="font-weight: bold; color: #0b2f74; padding-bottom: 20px"
              >
                Login Details
              </div>
              <div
                class="pa-2"
                style="
                  display: grid;
                  grid-template-columns: 1fr 1fr 1fr 1fr;
                  row-gap: 5px;
                  column-gap: 5px;
                "
              >
                <div>
                  <div style="display: flex">
                    Username:
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    :disabled="$route.params.id != 'x'"
                    placeholder="Username"
                    :rules="[rules.required]"
                    variant="solo"
                    density="compact"
                    v-model="username"
                    autocomplete="new-username"
                    bg-color="white"
                  ></v-text-field>
                </div>

                <div>
                  <div style="display: flex">
                    Email:
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    placeholder="Email"
                    :rules="[rules.required]"
                    variant="solo"
                    density="compact"
                    v-model="email"
                    autocomplete="new-email"
                    bg-color="white"
                  ></v-text-field>
                </div>
                <div v-if="$route.params.id == 'x'">
                  <div style="display: flex">
                    Password:
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    :disabled="$route.params.id != 'x'"
                    placeholder="Password"
                    variant="outlined"
                    density="compact"
                    v-model="password"
                    autocomplete="new-password"
                    :rules="passwordRules"
                    :type="showPassword ? 'text' : 'password'"
                    :append-inner-icon="
                      showPassword ? 'mdi-eye-off' : 'mdi-eye'
                    "
                    @click:append-inner="showPassword = !showPassword"
                    bg-color="white"
                    required
                  ></v-text-field>
                </div>
                <div v-if="$route.params.id == 'x'">
                  <div style="display: flex">
                    Password Confirmation:
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    :disabled="$route.params.id != 'x'"
                    placeholder="Password Confirmation"
                    variant="outlined"
                    density="compact"
                    v-model="confirmPassword"
                    autocomplete="new-password-confirmation"
                    :rules="confirmPasswordRules"
                    :type="showConfirmPassword ? 'text' : 'password'"
                    :append-inner-icon="
                      showConfirmPassword ? 'mdi-eye-off' : 'mdi-eye'
                    "
                    @click:append-inner="
                      showConfirmPassword = !showConfirmPassword
                    "
                    required
                    bg-color="white"
                  ></v-text-field>
                </div>
              </div>
            </v-card> -->
            <v-card
              class="mb-2 pa-2"
              style="
                background-color: white;
                border-radius: 5px;
                font-size: 18px;
                font-weight: bold;
              "
            >
              <div
                style="font-weight: bold; color: #0b2f74; padding-bottom: 5px"
              >
                Account Details
              </div>
              <div
                style="
                  display: grid;
                  grid-template-columns: 1fr 1fr;
                  row-gap: 5px;
                  column-gap: 5px;
                "
              >
                <div>
                  <div style="display: flex">
                    Mobile Number
                    <div style="color: red" v-if="$route.params.id == 'x'">
                      *
                    </div>
                  </div>
                  <v-text-field
                    placeholder="Mobile NO."
                    :rules="[rules.required]"
                    variant="outlined"
                    density="compact"
                    v-model="mobile"
                    v-on:keypress="isNumberPositive($event)"
                    hide-details
                  ></v-text-field>
                </div>
                <div>
                  <div style="display: flex">
                    VAT Registration Number
                    <div style="color: red" v-if="$route.params.id == 'x'">
                      *
                    </div>
                  </div>
                  <v-text-field
                    :rules="[rules.required]"
                    placeholder="VAT Registrated NO"
                    variant="outlined"
                    density="compact"
                    v-model="vatRegistration"
                    hide-details
                  ></v-text-field>
                </div>
              </div>
              <div class="pt-2" style="display: flex;gap: 5px; justify-content: space-between;">
                <div
                  class="pa-1"
                  style="background-color: rgb(201 205 211); border-radius: 5px"
                >
                  <div style="display: flex">
                    Status
                    <div style="color: red" v-if="$route.params.id == 'x'">
                      *
                    </div>
                  </div>
                  <div class="pa-2" cols="12">
                    <v-radio-group
                      v-model="status"
                      inline
                      hide-details
                      density="compact"
                    >
                      <v-row
                        cols="12"
                        style="
                          font-weight: bold;
                        "
                      >
                        <div
                          cols="6"
                          style="
                            justify-content: left;
                            background-color: white;
                            border-radius: 5px;
                            text-align: center;
                            margin: 5px;
                            padding: 5px;
                            display: flex;
                          "
                        >
                          <v-radio
                            label="Active"
                            value="ACTIVE"
                            color="#0B2F74"
                          ></v-radio>
                        </div>
                        <div
                          cols="6"
                          style="
                            justify-content: left;
                            background-color: white;
                            border-radius: 5px;
                            text-align: center;
                            margin: 5px;
                            padding: 5px;
                            display: flex;
                          "
                        >
                          <v-radio
                            label="Inactive"
                            value="INACTIVE"
                            color="#0B2F74"
                          ></v-radio>
                        </div>
                      </v-row>
                    </v-radio-group>
                  </div>
                </div>
                <div
                  class="pa-1"
                  style="background-color: rgb(201 205 211); border-radius: 5px"
                >
                  <div style="display: flex">
                    User Type
                    <div style="color: red" v-if="$route.params.id == 'x'">
                      *
                    </div>
                  </div>
                  <div class="pa-2" cols="12">
                    <v-radio-group
                      v-model="userType"
                      inline
                      hide-details
                      density="compact"
                    >
                      <v-row
                        cols="12"
                        style="
                          font-weight: bold;
                        "
                      >
                        <div
                          cols="6"
                          style="
                            justify-content: left;
                            background-color: white;
                            border-radius: 5px;
                            text-align: center;
                            margin: 5px;
                            padding: 5px;
                            display: flex;
                          "
                        >
                          <v-radio
                            label="Transactional"
                            value="Transactional"
                            color="#0B2F74"
                          ></v-radio>
                        </div>
                        <div
                          cols="6"
                          style="
                            justify-content: left;
                            background-color: white;
                            border-radius: 5px;
                            text-align: center;
                            margin: 5px;
                            padding: 5px;
                            display: flex;
                          "
                        >
                          <v-radio
                            label="Promotional"
                            value="Promotional"
                            color="#0B2F74"
                          ></v-radio>
                        </div>
                      </v-row>
                    </v-radio-group>
                  </div>
                </div>
              </div>
              <!-- v-if="$route.params.id != 'x'" -->
              <div
                v-if="$route.params.id == 'x'"
                class="pa-1 mt-2"
                style="background-color: #aabfff; border-radius: 5px"
              >
                <div style="display: flex">
                  Department Structure
                  <div style="color: red" v-if="$route.params.id == 'x'">*</div>
                </div>
                <div class="pa-2" cols="12">
                  <v-radio-group
                    v-model="departmentStructure"
                    inline
                    hide-details
                  >
                    <v-row
                      style="
                        display: grid;
                        grid-template-columns: 1fr 1fr 1fr;
                        row-gap: 5px;
                        column-gap: 5px;
                        font-weight: bold;
                        color: black;
                      "
                    >
                      <div
                        style="
                          justify-content: left;
                          background-color: white;
                          border-radius: 5px;
                          text-align: center;
                          margin: 5px;
                          padding: 5px;
                          display: flex;
                        "
                      >
                        <v-radio
                          label="Inputer Only"
                          value="Inputer"
                          color="#0B2F74"
                        ></v-radio>
                      </div>
                      <div
                        style="
                          justify-content: left;
                          background-color: white;
                          border-radius: 5px;
                          text-align: center;
                          margin: 5px;
                          padding: 5px;
                          display: flex;
                        "
                      >
                        <v-radio
                          label="Approver and Inputer (Seperate roles)"
                          value="Separate"
                          color="#0B2F74"
                        ></v-radio>
                      </div>
                      <div
                        style="
                          justify-content: left;
                          background-color: white;
                          border-radius: 5px;
                          text-align: center;
                          margin: 5px;
                          padding: 5px;
                          display: flex;
                        "
                      >
                        <v-radio
                          label="Approver + Inputer (Single role)"
                          value="Both"
                          color="#0B2F74"
                        ></v-radio>
                      </div>
                    </v-row>
                  </v-radio-group>
                </div>
              </div>
            </v-card>
          </v-col>
        </div>
        <div style="display: flex; justify-content: center" class="pt-2">
          <v-btn
            style="font-weight: bold"
            color="#001d5a"
            rounded="lg"
            @click="actionButtonClicked"
            :disabled="
              $route.params.id != 'x'
                ? disableUpdate(
                    businessName,
                    represantativeName,
                    businessAddress,
                    financialType,
                    userType,
                    status,
                    mobile,
                    vatRegistration
                  )
                : disableSave(
                    businessName,
                    represantativeName,
                    businessAddress,
                    financialType,
                    userType,
                    status,
                    mobile,
                    vatRegistration,
                        departmentStructure
                  )
            "
            >{{
              $route.params.id != "x"
                ? "Update Business User"
                : "Create Business User"
            }}</v-btn
          >
        </div>
      </div>
    </v-row>

    <div
      v-if="$route.params.id != 'x'"
      class="px-3 pb-3"
      style="
        display: flex;
        flex: 1;
        flex-direction: column;
        justify-content: center;
      "
    >
      <v-row class="rowContainerWrapper" style="flex: 0">
        <div
          style="
            color: #0b2f74;
            font-size: 20px;
            font-weight: 700;
            cursor: pointer;
          "
        >
          Existing Sys Admins
          <v-icon v-if="showTable" class="ml-2">mdi-chevron-down</v-icon>
          <v-icon v-if="!showTable" class="ml-2">mdi-chevron-up</v-icon>
        </div>
        <v-spacer></v-spacer>
        <v-btn
          class="pa-3"
          variant="outlined"
          style="
            color: #0b2f74;
            font-weight: 600;
            font-size: 20px;
            display: flex;
            background-color: white;
          "
          hide-details
          @click="goToCreateNewSysAdminDialog"
        >
          <v-icon class="mr-3">mdi-plus-box</v-icon>
          New Sys Admin
        </v-btn>
      </v-row>
      <v-data-table
        style="flex: 1 0 auto; overflow-y: auto"
        :headers="sysAdminsHeaders"
        :items="sysAdmins"
        :fixed-header="true"
        item-value="id"
        class="elevation-1 custom-table my-3"
        density="compact"
          @click:row="editSystemAdmin"
        hide-default-footer
      >
        
      </v-data-table>
      <div
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
        "
      >
        <div>
          <v-btn
            density="compact"
            style="min-width: 0; padding: 0; margin: 5px"
          >
            <v-icon style="min-width: 0; padding: 0">mdi-tune</v-icon>
          </v-btn>

          <v-btn
            density="compact"
            style="min-width: 0; padding: 0; margin: 5px"
            @click="reloadList"
          >
            <v-icon style="min-width: 0; padding: 0">mdi-refresh</v-icon>
          </v-btn>
        </div>

        <div>
          <div class="pagination">
            <v-btn
              variant="text"
              @click="firstPage"
              :disabled="currentPage === 1"
            >
              <v-icon>mdi-page-first</v-icon>
            </v-btn>
            <v-btn
              variant="text"
              @click="prevPage"
              :disabled="currentPage === 1"
            >
              <v-icon>mdi-chevron-left</v-icon>
            </v-btn>
            <span> {{ currentPage }} of {{ totalPages }}</span>
            <v-btn
              variant="text"
              @click="nextPage"
              :disabled="currentPage === totalPages"
            >
              <v-icon>mdi-chevron-right</v-icon>
            </v-btn>
            <v-btn
              variant="text"
              @click="lastPage"
              :disabled="currentPage === totalPages"
            >
              <v-icon>mdi-page-last</v-icon>
            </v-btn>
          </div>
        </div>
      </div>
    </div>
    <NewSysAdminCreateDialog
      :showCreateNewSysAdminDialog="showCreateNewSysAdminDialog"
      :businessAccountObj="businessAccountObj"
      :systemAdminObj="systemAdminObj"
      @close-dialog-create-sys-admin="createNewSysAdminDialogClose"
    />
  </div>
</template>

<script>
import Service from "../services/api.service";
import { mapActions } from "vuex";
import NewSysAdminCreateDialog from "../components/businessAccount/NewSysAdminCreateDialog.vue";

export default {
  data() {
    return {
      businessAccountObj: {},
      systemAdminObj: {},
      rules: {
        required: (value) => !!value || "Field is required",
      },
      businessName: "",
      represantativeName: "",
      businessAddress: "",
      financialType: null,
      financialTypeList: ["Pre-Paid", "Post-Paid"],
      userType: null,
      userTypeList: ["Transactional", "Promotional"],
      status: null,
      statusList: ["Active", "Inactive"],
      mobile: "",
      vatRegistration: "",
      departmentStructure: "",
      valid: false,
      showPassword: false,
      showConfirmPassword: false,
      showCreateNewSysAdminDialog: false,
      showTable: true,
      sysAdminsHeaders: [
        {
          title: "Username",
          key: "username",
          minWidth: "200px",
        },
        {
          title: "Email",
          key: "email",
          minWidth: "200px",
        },
        {
          title: "Mobile No",
          key: "mobileNo",
          minWidth: "200px",
        },
        {
          title: "Account Type",
          key: "accountType",
          minWidth: "200px",
        },
        {
          title: "Other Roles",
          key: "roles",
          minWidth: "200px",
        },
        {
          title: "Quick Action",
          key: "quickAction",
          minWidth: "200px",
        },
      ],
      sysAdmins: [],
    };
  },
  computed: {
    // Check if the passwords match
    passwordsMatch() {
      return this.password === this.confirmPassword;
    },
    // Rules for the password field (can add more, like min length, etc.)
    passwordRules() {
      return [
        (v) => !!v || "Password is required",
        (v) => v.length >= 8 || "Password must be at least 8 characters",
      ];
    },
    // Rules for the confirm password field
    confirmPasswordRules() {
      return [
        (v) => !!v || "Please confirm your password",
        (v) => v === this.password || "Passwords must match",
      ];
    },

  },
  created() {
    if (this.$route.params.id != "x") {
      this.getBusinessAccount(this.$route.params.id);
      this.getSystemAdminsCount();
    }
  },
  components: {
    NewSysAdminCreateDialog,
  },
  methods: {
    ...mapActions(["setProcessing"]),
    goToClientsPage() {
      this.$router.push("/business_accounts");
    },
    disableSave(
      businessName,
      represantativeName,
      businessAddress,
      financialType,
      userType,
      status,
      mobile,
      vatRegistration,
      departmentStructure
    ) {
      if (
        businessName == "" ||
        represantativeName == "" ||
        businessAddress == "" ||
        financialType == null ||
        userType == null ||
        status == null ||
        mobile == "" ||
        vatRegistration == "" ||
        departmentStructure == null || 
        departmentStructure == ""
      ) {
        return true;
      } else {
        return false;
      }
    },
    disableUpdate(
      businessName,
      represantativeName,
      businessAddress,
      financialType,
      userType,
      status,
      mobile,
      vatRegistration
    ) {
      if (
        businessName == "" ||
        represantativeName == "" ||
        businessAddress == "" ||
        financialType == null ||
        userType == null ||
        status == null ||
        mobile == "" ||
        vatRegistration == ""
      ) {
        return true;
      } else {
        return false;
      }
    },
    save() {
      this.setProcessing(true);
      const options = {
        data: {
          businessName: this.businessName,
          businessAddress: this.businessAddress,
          representativeName: this.represantativeName,
          mobileNo: this.mobile,
          industryType: "",
          financialType: this.financialType,
          userType: this.userType,
          rateCard: "",
          vatRegistrationNumber: this.vatRegistration,
          departmentStructure: this.departmentStructure,
          status: this.status,
        },
      };

      Service.createBusinessAcount(
        options,
        (res) => {
          console.log(res.data);
          this.Alert.success("User created!", true);
          this.setProcessing(false);
          this.$router.replace({ name: "CreateNewBusinessAccount" , params: { id: res.data.id } });
          this.getBusinessAccount(res.data.id);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    getBusinessAccount(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getBusinessAccount(
        options,
        (res) => {
          console.log(res.data);
          this.mobile = res.data.mobileNo;
          this.status = res.data.status;
          this.businessName = res.data.businessName;
          this.represantativeName = res.data.representativeName;
          this.businessAddress = res.data.businessAddress;
          this.userType = res.data.userType;
          this.vatRegistration = res.data.vatRegistrationNumber;
          this.financialType = res.data.financialType;
          this.departmentStructure = res.data.departmentStructure;
          this.businessAccountObj = res.data;
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    update() {
      this.setProcessing(true);
      const options = {
        id: this.$route.params.id,
        data: {
          // mobileNo: this.mobile,
          // businessName: this.businessName,
          // representativeName: this.represantativeName,
          // businessAddress: this.businessAddress,
          // status: this.status,
          // type: this.userType,
          // approvers: this.approvers,
          // vatRegisteredNo: this.vatRegistration,
          // financialType: this.financialType,
          businessName: this.businessName,
          businessAddress: this.businessAddress,
          representativeName: this.represantativeName,
          mobileNo: this.mobile,
          industryType : "",
          financialType: this.financialType,
          userType: this.userType,
          rateCard: "",
          vatRegistrationNumber: this.vatRegistration,
          departmentStructure: this.departmentStructure,
          status: this.status,
        },
      };

      Service.updateBusinessAcount(
        options,
        (res) => {
          console.log(res.data);
          this.Alert.success("User updated!", true);
          this.setProcessing(false);
          this.getBusinessAccount(res.data.id);
          // this.$router.push("/user_accounts");
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },

    getSystemAdminsCount() {
      this.setProcessing(true);
      const options = {
        id: this.$route.params.id,
        data: {
          filterData: [
            // {
            //   property: "client_id", //CLient ID
            //   value: this.getUser.clientId,
            //   operator: "EQUAL",
            // },

            {
              "property": "client_id",
              "value": this.$route.params.id,
              "operator": "EQUAL"
          }
            

          ],
        },
      };
      Service.getSystemAdminCount(
        options,
        (res) => {
          console.log(res.data);
          this.setProcessing(false);
          this.getSystemAdminList(1, res.data.count);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },

    getSystemAdminList(currentPage, itemsPerPage){
      console.log('getSystemAdminList',this.$route.params.id);
      var options = {
        id: this.$route.params.id,
        data: {
          page: currentPage,
          limit: itemsPerPage,
          descending: false,
          filterData: [
          {
              "property": "client_id",
              "value": this.$route.params.id,
              "operator": "EQUAL"
          }
            

          ],
          orderFields: ["created_at desc"],
        }
      };

      Service.getSystemAdminList(
        options,
        (res) => {
          console.log(res.data);
          this.sysAdmins = res.data;
          this.setProcessing(false);
        },

        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      
      )
    },

    editSystemAdmin(click, val) {
      click;
      this.systemAdminObj = val.item;
      this.showCreateNewSysAdminDialog = true;
    },

    actionButtonClicked() {
      if (this.$route.params.id != "x") {
        this.update();
      } else {
        this.save();
      }
    },
    isNumberPositive(e) {
      let char = String.fromCharCode(e.keyCode);
      if (/^[0-9]+$/.test(char)) return true;
      else e.preventDefault();
    },
    goToCreateNewSysAdminDialog() {
      this.showCreateNewSysAdminDialog = true;
    },
    createNewSysAdminDialogClose() {
      this.showCreateNewSysAdminDialog = false;
      this.getSystemAdminsCount();
    },
  },
};
</script>

<style scoped>
.readonly {
  color: #ebebe4;
}
</style>
