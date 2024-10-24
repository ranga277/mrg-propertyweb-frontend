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
                border: 2px solid #0b2f74;
                border-radius: 15px;
                background-color: transparent;
              "
              @click="goToAdminsPage"
            >
              <v-icon style="color: #0b2f74; font-weight: bold">
                mdi-chevron-left
              </v-icon>
            </v-btn>
            <div style="font-size: 30px; font-weight: bold; color: #0b2f74">
              Admin Accounts >
              {{
                $route.params.id != "x" ? "Update Admin" : "Create New Account"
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
    <v-row class="rowContainerWrapper py-3 px-3" style="overflow-y: auto">
      <div
        style="
          display: flex;
          flex-direction: column;
          flex: 1 0 auto;
          width: 100%;
          font-size: 18px;
          height: 100px;
        "
      >
        <div
          style="
            font-weight: bold;
            color: #0b2f74;
            padding-top: 20px;
            padding-bottom: 20px;
          "
        >
          User Details
        </div>
        <div
          class="py-2"
          style="
            display: flex;
            flex-direction: column;
            background-color: #f4f5f9;
          "
        >
          <v-card
            class="mb-2"
            variant="flat"
            style="border: 1px solid #cbcbcb; background-color: #dad3ff"
          >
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
                <div style="display: flex; font-weight: bold">
                  Username
                  <div style="color: red">*</div>
                </div>
                <v-text-field
                  :disabled="$route.params.id != 'x'"
                  v-model="username"
                  placeholder=""
                  :rules="[rules.required]"
                  density="compact"
                  variant="outlined"
                  bg-color="white"
                  autocomplete="new-username"
                ></v-text-field>
              </div>
              <div>
                <div style="display: flex; font-weight: bold">
                  Email
                  <div style="color: red">*</div>
                </div>
                <v-text-field
                  v-model="email"
                  placeholder=""
                  :rules="[rules.required]"
                  variant="outlined"
                  density="compact"
                  bg-color="white"
                  autocomplete="new-email"
                ></v-text-field>
              </div>
              <div v-if="$route.params.id == 'x'">
                <div style="display: flex; font-weight: bold">
                  Password
                  <div style="color: red">*</div>
                </div>
                <v-text-field
                  :disabled="$route.params.id != 'x'"
                  v-model="password"
                  placeholder=""
                  variant="outlined"
                  density="compact"
                  bg-color="white"
                  autocomplete="new-password"
                  :rules="passwordRules"
                  :type="showPassword ? 'text' : 'password'"
                  :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
                  @click:append-inner="showPassword = !showPassword"
                  required
                ></v-text-field>
              </div>
              <div v-if="$route.params.id == 'x'">
                <div style="display: flex; font-weight: bold">
                  Password Confirmation
                  <div style="color: red">*</div>
                </div>
                <v-text-field
                  :disabled="$route.params.id != 'x'"
                  v-model="confirmPassword"
                  placeholder=""
                  variant="outlined"
                  density="compact"
                  bg-color="white"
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
                ></v-text-field>
              </div>
            </div>
          </v-card>
        </div>
        <div
          style="
            font-weight: bold;
            color: #0b2f74;
            padding-top: 20px;
            padding-bottom: 20px;
          "
        >
          Account Details
        </div>
        <div
          class="py-2"
          style="display: flex; background-color: #f4f5f9; width: 50%;"
        >
          <v-card
            class="mb-2"
            variant="flat"
            style="border: 1px solid #cbcbcb; background-color: #e4eeff; width: 100%;"
          >
            <div class="pa-2" style="">
              <div>
                <div style="display: flex; font-weight: bold">
                  Admin Role
                  <div style="color: red">*</div>
                </div>
                <div
                  style="
                    display: inline-block;
                    background-color: #95a2f1;
                    border-radius: 5px;
                    margin: 5px;
                    padding: 5px;
                  "
                >
                  <v-radio-group
                    v-model="role"
                    inline
                    @update:modelValue="setSelectedRole"
                    hide-details
                  >
                    <div style="display: flex">
                      <div
                        style="
                          justify-content: center;
                          background-color: white;
                          border-radius: 5px;
                          text-align: center;
                          margin: 5px;
                          padding: 5px;
                          width: max-content;
                        "
                      >
                        <v-radio
                          label="Admin"
                          value="ADMIN"
                          color="#0B2F74"
                        ></v-radio>
                      </div>
                      <div
                        style="
                          justify-content: center;
                          background-color: white;
                          border-radius: 5px;
                          text-align: center;
                          margin: 5px;
                          padding: 5px;
                        "
                      >
                        <v-radio
                          readonly
                          label="Approver"
                          value="Approver"
                          color="#0B2F74"
                        ></v-radio>
                      </div>
                      <div
                        style="
                          justify-content: center;
                          background-color: white;
                          border-radius: 5px;
                          text-align: center;
                          margin: 5px;
                          padding: 5px;
                        "
                      >
                        <v-radio
                          readonly
                          label="Monitor"
                          value="Monitor"
                          color="#0B2F74"
                        ></v-radio>
                      </div>
                    </div>
                  </v-radio-group>
                </div>
              </div>
              <div>
                <div style="display: flex; font-weight: bold">
                  Mobile Number
                  <div style="color: red">*</div>
                </div>
                <v-text-field
                  v-model="mobile"
                  placeholder=""
                  :rules="[rules.required]"
                  variant="outlined"
                  density="compact"
                  bg-color="white"
                  max-width="60%"
                  v-on:keypress="isNumberPositive($event)"
                ></v-text-field>
              </div>
            </div>
          </v-card>
        </div>
      </div>
    </v-row>
    <div class="px-3 py-3" style="display: flex; justify-content: center">
      <v-btn
        style="font-weight: bold"
        rounded="lg"
        color="#001d5a"
        @click="actionButtonClicked"
        :disabled="
          $route.params.id != 'x'
            ? disableUpdate(
              name, 
            username, email, mobile, role)
            : disableSave(
                // name,
                username,
                email,
                password,
                confirmPassword,
                mobile,
                role
              )
        "
        >{{ $route.params.id != "x" ? "Update Admin" : "Create Admin" }}</v-btn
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
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      mobile: "",
      businessName: "",
      represantativeName: "",
      businessAddress: "",
      financialType: null,
      financialTypeList: ["Pre-paid", "Post-paid"],
      name: "",
      userType: null,
      userTypeList: ["Transactional", "Promotional"],
      role: "ADMIN",
      roleList: ["USER"],
      status: null,
      statusList: ["Active", "Inactive"],
      approvers: "",
      approversList: [],
      vatRegistration: "",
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
    goToAdminsPage() {
      this.$router.push("/ada_admin_users");
    },
    setSelectedRole(role) {
      this.role = role;
    },
    disableSave(
      // name,
      username,
      email,
      password,
      confirmPassword,
      mobile,
      role
    ) {
      if (
        // name == "" ||
        username == "" ||
        email == "" ||
        password == "" ||
        confirmPassword == "" ||
        password.length < 8 ||
        confirmPassword.length < 8 ||
        password != confirmPassword ||
        role == null ||
        mobile == ""
      ) {
        return true;
      } else {
        return false;
      }
    },
    disableUpdate(name, username, email, mobile, role) {
      if (
        name == "" ||
        username == "" ||
        email == "" ||
        role == null ||
        mobile == ""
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
          // businessName: this.businessName,
          // representativeName: this.represantativeName,
          // businessAddress: this.businessAddress,
          // type: this.userType,
          // approvers: this.approvers,
          // vatRegisteredNo: this.vatRegistration,
          // financialType: this.financialType,
        },
      };

      Service.createUser(
        options,
        (res) => {
          console.log(res.data);
          this.Alert.success("Admin created!", true);
          this.setProcessing(false);
          this.$router.push("/ada_admin_users");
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
          // businessName: this.businessName,
          // representativeName: this.represantativeName,
          // businessAddress: this.businessAddress,
          // type: this.userType,
          // approvers: this.approvers,
          // vatRegisteredNo: this.vatRegistration,
          // financialType: this.financialType,
        },
      };

      Service.updateUser(
        options,
        (res) => {
          console.log(res.data);
          this.Alert.success("Admin updated!", true);
          this.setProcessing(false);
          this.$router.push("/ada_admin_users");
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

<style></style>
