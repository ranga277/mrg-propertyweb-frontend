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
              User Accounts >
              {{
                $route.params.id != "x" ? "Update User" : "Create New Account"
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
    <v-row class="rowContainerWrapper py-3 px-3">
      <div
        style="
          display: flex;
          flex-direction: column;
          flex: 1 0 auto;
          width: 100%;
        "
      >
        <div style="flex: 1 0 auto; height: 100px; overflow-y: auto">
          <v-col cols="12" class="colContainerWrapper pa-0">
            <v-card
              class="mb-2 pa-2"
              style="
                background-color: #e4eeff;
                border-radius: 5px;
                font-size: 18px;
                font-weight: bold;
              "
            >
              <div
                style="font-weight: bold; color: #0b2f74; padding-bottom: 20px"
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
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    placeholder="Business Name"
                    :rules="[rules.required]"
                    density="compact"
                    variant="solo"
                    v-model="businessName"
                    bg-color="white"
                  ></v-text-field>
                </div>
                <div>
                  <div style="display: flex">
                    Represantative Name:
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    placeholder="Represantative Name"
                    :rules="[rules.required]"
                    variant="solo"
                    density="compact"
                    v-model="represantativeName"
                    bg-color="white"
                  ></v-text-field>
                </div>
                <div>
                  <div style="display: flex">
                    Business Address:
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    placeholder="Business Address"
                    :rules="[rules.required]"
                    variant="solo"
                    density="compact"
                    v-model="businessAddress"
                    bg-color="white"
                  ></v-text-field>
                </div>
                
              </div>
                  <div style="display: flex; align-items: center;">
                    Financial Type
                    <div style="color: red" class="mr-4">*</div>
                    <v-radio-group v-model="financialType" inline hide-details >
                      <v-radio
                            label="Pre-paid"
                            value="Pre-paid"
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
                            label="Post-paid"
                            value="Post-paid"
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
            <v-card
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
            </v-card>
            <v-card
              class="mb-2 pa-2"
              style="
                background-color: white;
                background-color: #e4eeff;
                border-radius: 5px;
                font-size: 18px;
                font-weight: bold;
              "
            >
              <div
                style="font-weight: bold; color: #0b2f74; padding-bottom: 20px"
              >
                Account Details
              </div>
              <div
                class="pa-2"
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
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    placeholder="Mobile NO."
                    :rules="[rules.required]"
                    variant="solo"
                    density="compact"
                    v-model="mobile"
                    v-on:keypress="isNumberPositive($event)"
                  ></v-text-field>
                </div>
                <div>
                  <div style="display: flex">
                    VAT Registration Number
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    :rules="[rules.required]"
                    placeholder="VAT Registrated NO"
                    variant="solo"
                    density="compact"
                    v-model="vatRegistration"
                  ></v-text-field>
                </div>
                <div
                  class="pa-1 ma-1"
                  style="background-color: #aabfff; border-radius: 5px"
                >
                  <div style="display: flex">
                    Status
                    <div style="color: red">*</div>
                  </div>
                  <div class="pa-2" cols="12">
                    <v-radio-group v-model="status" inline hide-details>
                      <v-row
                        cols="12"
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          column-gap: 5px;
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
                <div>
                  <div style="display: flex">
                    Approvers
                    <div style="color: red">*</div>
                  </div>
                  <v-text-field
                    placeholder="Approvers"
                    :rules="[rules.required]"
                    variant="outlined"
                    density="compact"
                    v-model="approvers"
                  ></v-text-field>
                </div>
                <div
                  class="pa-1 ma-1"
                  style="background-color: #aabfff; border-radius: 5px"
                >
                  <div style="display: flex">
                    User Type
                    <div style="color: red">*</div>
                  </div>
                  <div class="pa-2" cols="12">
                    <v-radio-group v-model="userType" inline hide-details>
                      <v-row
                        cols="12"
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          column-gap: 5px;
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
                <div
                  class="pa-1 ma-1"
                  style="background-color: #aabfff; border-radius: 5px"
                >
                  <div style="display: flex">
                    Needs the final approval from ADA
                    <div style="color: red">*</div>
                  </div>
                  <div class="pa-2" cols="12">
                    <v-radio-group v-model="needApproval" inline hide-details>
                      <v-row
                        cols="12"
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          font-weight: bold;
                          color: black;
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
                            label="Yes"
                            value="true"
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
                            label="No"
                            value="false"
                            color="#0B2F74"
                          ></v-radio>
                        </div>
                      </v-row>
                    </v-radio-group>
                  </div>
                </div>
              </div>
            </v-card>
          </v-col>
        </div>
      </div>
    </v-row>
    <div class="px-3 py-3" style="display: flex; justify-content: center">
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
                name,
                username,
                email,
                userType,
                role,
                status,
                approvers,
                mobile,
                vatRegistration
              )
            : disableSave(
                businessName,
                represantativeName,
                businessAddress,
                financialType,
                // name,
                username,
                email,
                password,
                confirmPassword,
                userType,
                role,
                status,
                approvers,
                mobile,
                vatRegistration
              )
        "
        >{{ $route.params.id != "x" ? "Update User" : "Create User" }}</v-btn
      >
    </div>
  </div>
</template>

<script>
import Service from "../services/api.service";
import { mapActions } from "vuex";
export default {
  data() {
    return {
      rules: {
        required: (value) => !!value || "Field is required",
      },
      businessName: "",
      represantativeName: "",
      businessAddress: "",
      financialType: null,
      financialTypeList: ["Pre-paid", "Post-paid"],
      name: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      userType: null,
      userTypeList: ["Transactional", "Promotional"],
      role: "USER",
      roleList: ["USER"],
      status: null,
      statusList: ["Active", "Inactive"],
      approvers: "",
      approversList: [],
      mobile: "",
      vatRegistration: "",
      needApproval: true,
      valid: false,
      showPassword: false,
      showConfirmPassword: false,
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
      this.getUserDetails(this.$route.params.id);
    }
  },
  methods: {
    ...mapActions(["setProcessing"]),
    goToClientsPage() {
      this.$router.push("/user_accounts");
    },
    disableSave(
      businessName,
      represantativeName,
      businessAddress,
      financialType,
      // name,
      username,
      email,
      password,
      confirmPassword,
      userType,
      role,
      status,
      approvers,
      mobile,
      vatRegistration
    ) {
      if (
        businessName == "" ||
        represantativeName == "" ||
        businessAddress == "" ||
        financialType == null ||
        // name == "" ||
        username == "" ||
        email == "" ||
        password == "" ||
        confirmPassword == "" ||
        password.length < 8 ||
        confirmPassword.length < 8 ||
        password != confirmPassword ||
        userType == null ||
        role == null ||
        status == null ||
        approvers == "" ||
        mobile == "" ||
        vatRegistration == ""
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
      name,
      username,
      email,
      userType,
      role,
      status,
      approvers,
      mobile,
      vatRegistration
    ) {
      if (
        businessName == "" ||
        represantativeName == "" ||
        businessAddress == "" ||
        financialType == null ||
        name == "" ||
        username == "" ||
        email == "" ||
        userType == null ||
        role == null ||
        status == null ||
        approvers == "" ||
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
          name: this.username,
          mobileNo: this.mobile,
          email: this.email,
          username: this.username,
          password: this.password,
          role: this.role,
          businessName: this.businessName,
          representativeName: this.represantativeName,
          businessAddress: this.businessAddress,
          status: this.status,
          type: this.userType,
          approvers: this.approvers,
          vatRegisteredNo: this.vatRegistration,
          financialType: this.financialType,
        },
      };

      Service.createUser(
        options,
        (res) => {
          console.log(res.data);
          this.Alert.success("User created!", true);
          this.setProcessing(false);
          this.$router.push("/user_accounts");
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    getUserDetails(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getUserDetails(
        options,
        (res) => {
          console.log(res.data);
          this.name = res.data.name;
          this.mobile = res.data.mobileNo;
          this.email = res.data.email;
          this.username = res.data.username;
          this.password = res.data.password;
          this.role = res.data.role;
          this.status = res.data.status;
          this.businessName = res.data.businessName;
          this.represantativeName = res.data.representativeName;
          this.businessAddress = res.data.businessAddress;
          this.userType = res.data.type;
          this.approvers = res.data.approvers;
          this.vatRegistration = res.data.vatRegisteredNo;
          this.financialType = res.data.financialType;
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
          name: this.name,
          mobileNo: this.mobile,
          email: this.email,
          // username: this.username,
          // password: this.password,
          // role: this.role,
          businessName: this.businessName,
          representativeName: this.represantativeName,
          businessAddress: this.businessAddress,
          status: this.status,
          type: this.userType,
          approvers: this.approvers,
          vatRegisteredNo: this.vatRegistration,
          financialType: this.financialType,
        },
      };

      Service.updateUser(
        options,
        (res) => {
          console.log(res.data);
          this.Alert.success("User updated!", true);
          this.setProcessing(false);
          this.$router.push("/user_accounts");
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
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
  },
};
</script>

<style scoped>
.readonly {
  color: #ebebe4;
}
</style>
