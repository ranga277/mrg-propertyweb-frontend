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
              User Accounts > {{ $route.params.id != "x" ? "Update User" : "Create New Account" }}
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
        <v-card
          variant="flat"
          class="pa-2"
          style="
            display: flex;
            flex-direction: column;
            flex: 1 0 auto;
            border: 1px solid #cbcbcb;
            background-color: #f4f5f9;
          "
        >
          <v-row
            class="rowContainerWrapper"
            style="
              display: flex;
              align-items: center;
              justify-content: space-between;
              flex: 0;
            "
          >
            <div style="font-weight: bold">Add New User Account</div>
          </v-row>
          <div style="flex: 1 0 auto; height: 100px; overflow-y: auto">
            <v-col cols="12" class="colContainerWrapper pa-0">
              <v-card
                class="mb-2"
                variant="outlined"
                title="Business Details"
                style="background-color: white; border-color: #cbcbcb"
              >
                <div
                  class="pa-2"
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
                      variant="outlined"
                      v-model="businessName"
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
                      variant="outlined"
                      density="compact"
                      v-model="represantativeName"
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
                      variant="outlined"
                      density="compact"
                      v-model="businessAddress"
                    ></v-text-field>
                  </div>
                  <div>
                    <div style="display: flex">Business Lead Type:</div>
                    <v-text-field
                      readonly
                      placeholder="Business Lead Type"
                      variant="outlined"
                      density="compact"
                    ></v-text-field>
                  </div>
                  <div>
                    <div style="display: flex">Business Lead Name:</div>
                    <v-text-field
                      readonly
                      placeholder="Business Lead Name"
                      variant="outlined"
                      density="compact"
                    ></v-text-field>
                  </div>
                  <div>
                    <div style="display: flex">Description:</div>
                    <v-text-field
                      readonly
                      placeholder="Description"
                      variant="outlined"
                      density="compact"
                    ></v-text-field>
                  </div>
                  <div>
                    <div style="display: flex">Industry Type:</div>
                    <v-select
                      readonly
                      placeholder="Industry Type"
                      variant="outlined"
                      density="compact"
                    ></v-select>
                  </div>
                  <div>
                    <div style="display: flex">Lead ID:</div>
                    <v-select
                      readonly
                      placeholder="Lead ID"
                      variant="outlined"
                      density="compact"
                    ></v-select>
                  </div>
                  <div>
                    <div style="display: flex">
                      Financial Type:
                      <div style="color: red">*</div>
                    </div>
                    <v-select
                      placeholder="Financial Type"
                      :rules="[rules.required]"
                      variant="outlined"
                      density="compact"
                      v-model="financialType"
                      :items="financialTypeList"
                    ></v-select>
                  </div>
                </div>
              </v-card>
              <v-card
                class="mb-2"
                variant="outlined"
                title="Login Details"
                style="background-color: white; border-color: #cbcbcb"
              >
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
                    <div
                      style="display: flex"
                    >
                      Username:
                      <div style="color: red">*</div>
                    </div>
                    <v-text-field
                      :disabled="$route.params.id != 'x'"
                      placeholder="Username"
                      :rules="[rules.required]"
                      variant="outlined"
                      density="compact"
                      v-model="username"
                    ></v-text-field>
                  </div>
                  <div>
                    <div style="display: flex">
                      Name:
                      <div style="color: red">*</div>
                    </div>
                    <v-text-field
                      placeholder="Name"
                      :rules="[rules.required]"
                      variant="outlined"
                      density="compact"
                      v-model="name"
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
                      variant="outlined"
                      density="compact"
                      v-model="email"
                    ></v-text-field>
                  </div>
                  <div v-if="$route.params.id == 'x'">
                    <div
                      style="display: flex"
                    >
                      Password:
                      <div style="color: red">*</div>
                    </div>
                    <v-text-field
                      :disabled="$route.params.id != 'x'"
                      placeholder="Password"
                      type="password"
                      :rules="[rules.required]"
                      variant="outlined"
                      density="compact"
                      v-model="password"
                    ></v-text-field>
                  </div>
                  <div v-if="$route.params.id == 'x'">
                    <div
                      style="display: flex"
                    >
                      Password Confirmation:
                      <div style="color: red">*</div>
                    </div>
                    <v-text-field
                      :disabled="$route.params.id != 'x'"
                      placeholder="Password Confirmation"
                      type="password"
                      :rules="[rules.required]"
                      variant="outlined"
                      density="compact"
                      v-model="confirmPassword"
                    ></v-text-field>
                  </div>
                </div>
              </v-card>
              <v-card
                variant="outlined"
                title="Account Details"
                style="background-color: white; border-color: #cbcbcb"
              >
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
                      User Type:
                      <div style="color: red">*</div>
                    </div>
                    <v-select
                      placeholder="User Type"
                      :rules="[rules.required]"
                      variant="outlined"
                      density="compact"
                      v-model="userType"
                      :items="userTypeList"
                    ></v-select>
                  </div>
                  <div>
                    <div
                      style="display: flex"
                    >
                      Role:
                      <div style="color: red">*</div>
                    </div>
                    <v-select
                      :disabled="$route.params.id != 'x'"
                      placeholder="Role"
                      :rules="[rules.required]"
                      variant="outlined"
                      density="compact"
                      v-model="role"
                      :items="roleList"
                    ></v-select>
                  </div>
                  <div>
                    <div style="display: flex">Rate Card:</div>
                    <v-select
                      readonly
                      placeholder="Rate Card"
                      variant="outlined"
                      density="compact"
                    ></v-select>
                  </div>
                  <div>
                    <div style="display: flex">Other Operator Mask:</div>
                    <v-text-field
                      readonly
                      placeholder="Other Operator Mask"
                      variant="outlined"
                      density="compact"
                    ></v-text-field>
                  </div>
                  <div>
                    <div style="display: flex">
                      Status:
                      <div style="color: red">*</div>
                    </div>
                    <v-select
                      placeholder="Status"
                      :rules="[rules.required]"
                      variant="outlined"
                      density="compact"
                      v-model="status"
                      :items="statusList"
                    ></v-select>
                  </div>
                  <div>
                    <div style="display: flex">
                      Approvers:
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
                  <div>
                    <div style="display: flex">Source Address:</div>
                    <v-text-field
                      readonly
                      placeholder="Source Address"
                      variant="outlined"
                      density="compact"
                    ></v-text-field>
                  </div>
                  <div>
                    <div style="display: flex">
                      Point Conversion Rate:
                      <!-- <div style="color: red">*</div> -->
                    </div>
                    <v-text-field
                      readonly
                      placeholder="Point Conversion Rate"
                      variant="outlined"
                      density="compact"
                    ></v-text-field>
                  </div>
                  <div>
                    <div style="display: flex">Inbox Port:</div>
                    <v-text-field
                      readonly
                      placeholder="Inbox Port"
                      variant="outlined"
                      density="compact"
                    ></v-text-field>
                  </div>
                  <div>
                    <div style="display: flex">OBD Port:</div>
                    <v-text-field
                      readonly
                      placeholder="OBD Port"
                      variant="outlined"
                      density="compact"
                    ></v-text-field>
                  </div>
                  <div>
                    <div style="display: flex">MO Port:</div>
                    <v-text-field
                      readonly
                      placeholder="MO Port"
                      variant="outlined"
                      density="compact"
                    ></v-text-field>
                  </div>
                  <div>
                    <div style="display: flex">Keyword:</div>
                    <v-text-field
                      readonly
                      placeholder="Keyword"
                      variant="outlined"
                      density="compact"
                    ></v-text-field>
                  </div>
                  <div>
                    <div style="display: flex">
                      Mobile NO:
                      <div style="color: red">*</div>
                    </div>
                    <v-text-field
                      placeholder="Mobile NO."
                      :rules="[rules.required]"
                      variant="outlined"
                      density="compact"
                      v-model="mobile"
                    ></v-text-field>
                  </div>
                  <div>
                    <div style="display: flex">Consented Base:</div>
                    <v-select
                      readonly
                      placeholder="Consented Base"
                      variant="outlined"
                      density="compact"
                    ></v-select>
                  </div>
                  <div>
                    <div style="display: flex">Allow International SMS:</div>
                    <v-select
                      readonly
                      placeholder="Allow International SMS"
                      variant="outlined"
                      density="compact"
                    ></v-select>
                  </div>
                  <div>
                    <div style="display: flex">
                      VAT Registrated NO:
                      <div style="color: red">*</div>
                    </div>
                    <v-text-field
                      :rules="[rules.required]"
                      placeholder="VAT Registrated NO"
                      variant="outlined"
                      density="compact"
                      v-model="vatRegistration"
                    ></v-text-field>
                  </div>
                  <div>
                    <div style="display: flex">A2P CP vmsisdn:</div>
                    <v-text-field
                      readonly
                      placeholder="A2P CP vmsisdn"
                      variant="outlined"
                      density="compact"
                    ></v-text-field>
                  </div>
                </div>
              </v-card>
            </v-col>
          </div>
        </v-card>
      </div>
    </v-row>
    <div class="px-3 py-3" style="display: flex; justify-content: center">
      <v-btn
        style="font-weight: bold"
        color="#001d5a"
        rounded="lg"
        @click="actionButtonClicked"
        :disabled="$route.params.id != 'x' ? disableUpdate(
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
          ) :
          disableSave(
            businessName,
            represantativeName,
            businessAddress,
            financialType,
            name,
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
      role: null,
      roleList: ["USER"],
      status: null,
      statusList: ["Active", "Inactive"],
      approvers: "",
      approversList: [],
      mobile: "",
      vatRegistration: "",
    };
  },
  computed: {},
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
      name,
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
        name == "" ||
        username == "" ||
        email == "" ||
        password == "" ||
        confirmPassword == "" ||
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
          name: this.name,
          mobileNo: this.mobile,
          email: this.email,
          username: this.username,
          password: this.password,
          role: this.role,
          businessName: this.businessName,
          representativeName: this.represantativeName,
          businessAddress: this.businessAddress,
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
    actionButtonClicked(){
      if (this.$route.params.id != 'x') {
        this.update();
      } else {
        this.save();
      }
    }
  },
};
</script>
  
  <style scoped>
.readonly {
  color: #ebebe4;
}
</style>