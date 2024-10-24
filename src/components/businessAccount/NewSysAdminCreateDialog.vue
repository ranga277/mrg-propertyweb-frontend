<template>
  <v-dialog v-model="dialog" max-width="1000" style="font-weight: bold">
    <v-card class="pa-2" style="border-radius: 5px">
      <v-row
        style="display: flex; justify-content: space-between; align: center;"
        class="rowContainerWrapper"
      >
        <v-card-title style="font-size: 25px; font-weight: bold; color: #001d5a"
          >New Sys Admin</v-card-title
        >
        <v-spacer></v-spacer>
        <v-icon style="color: #0b2f74" @click="closePopup"
          >mdi-close-circle-outline</v-icon
        >
      </v-row>
      <div class="pa-1" style="border-radius: 5px; background-color: #0b2f7433">
        <div
          style="
            font-size: 20px;
            font-weight: bold;
            color: #001d5a;
            margin-bottom: 10px;
          "
        >
          Login Details
        </div>
        <div
          style="
            font-size: 20px;
            font-weight: bold;
            padding-bottom: 5px;
            display: flex;
          "
        >
          Username
          <div style="color: red">*</div>
        </div>
        <div class="mb-4">
          <v-text-field
            type="text"
            label="Name"
            v-model="userName"
            variant="outlined"
            density="compact"
            persistent-counter
            placeholder=""
            bg-color="white"
            hide-details
          ></v-text-field>
        </div>
        <div
          style="
            font-size: 20px;
            font-weight: bold;
            padding-bottom: 5px;
            display: flex;
          "
        >
          Email
          <div style="color: red">*</div>
        </div>
        <div class="mb-4">
          <v-text-field
            type="text"
            label="Email"
            v-model="email"
            variant="outlined"
            density="compact"
            persistent-counter
            placeholder=""
            bg-color="white"
            hide-details
          ></v-text-field>
        </div>
        <div
          style="
            font-size: 20px;
            font-weight: bold;
            padding-bottom: 5px;
            display: flex;
          "
        >
          Mobile No
          <div style="color: red">*</div>
        </div>
        <div class="mb-4">
          <v-text-field
            type="text"
            label="Mobile No"
            v-model="mobileNumber"
            variant="outlined"
            density="compact"
            persistent-counter
            placeholder=""
            bg-color="white"
            hide-details
          ></v-text-field>
        </div>
        <div
          style="
            font-size: 20px;
            font-weight: bold;
            padding-bottom: 5px;
            display: flex;
          "
        >
          Password
          <div style="color: red">*</div>
        </div>
        <div class="mb-4">
          <v-text-field
            type="password"
            label="Password"
            variant="outlined"
            v-model="password"
            density="compact"
            persistent-counter
            placeholder=""
            bg-color="white"
            hide-details
          ></v-text-field>
        </div>
        <div
          style="
            font-size: 20px;
            font-weight: bold;
            padding-bottom: 5px;
            display: flex;
          "
        >
          Password Confirmation
          <div style="color: red">*</div>
        </div>
        <div class="mb-4">
          <v-text-field
            type="password"
            label="Password"
            variant="outlined"
            density="compact"
            persistent-counter
            placeholder=""
            bg-color="white"
            hide-details
          ></v-text-field>
        </div>
        <div
          style="
            font-size: 20px;
            font-weight: bold;
            padding-bottom: 5px;
            display: flex;
          "
        >
          Other User Roles
        </div>
        <div class="mb-4">
          <v-radio-group v-model="userRole" inline hide-details>
            <v-radio
              label="Approver"
              value="approver"
              color="#0B2F74"
              style="
                background-color: white;
                border-radius: 5px;
                text-align: center;
              "
              class="mr-6 pl-1 pr-12"
              hide-details
            ></v-radio>
            <v-radio
              label="Approver & Inputer"
              value="approver and inputer"
              color="#0B2F74"
              style="
                background-color: white;
                border-radius: 5px;
                text-align: center;
              "
              class="pl-1 pr-12"
              hide-details
            ></v-radio>
          </v-radio-group>
        </div>
      </div>
      <v-row
        class="rowContainerWrapper d-flex align-center justify-center pt-2"
        style="flex: 0"
      >
        <v-btn :disabled="!checkData" color="white" class="active-button pl-8 pr-8 ma-1" @click=" systemAdminObj.id ? updateAdmin() :  saveAdmin()"
          > {{ systemAdminObj.id ? 'Update' : 'Create' }} Sys Admin</v-btn
        >
      </v-row>
    </v-card>
  </v-dialog>
</template>
<script>
import Service from "@/services/api.service";

export default {
  data() {
    return {
      dialog: false,
      userRole: "",
      userName: "",
      email: "",
      password: "",
      mobileNumber: "",
    };
  },
  props: {
    showCreateNewSysAdminDialog: Boolean,
    businessAccountObj: Object,
    systemAdminObj: Object,
  },
  watch: {
    showCreateNewSysAdminDialog: function (val) {
      if (val) {
        this.dialog = true;
      }
    },

    systemAdminObj: function (val) {
      console.log('systemAdminObj', val);
      if (val) {
        this.userName = val.username;
        this.email = val.email;
        this.mobileNumber = val.mobileNo;
        if(val.roles.includes("APPROVER") && val.roles.includes("INPUTER")) {
          this.userRole = "approver and inputer";
        } else {
          this.userRole = "approver";
        }
      }
    },
  },
  emits: ["close-dialog-create-sys-admin"],
  computed: {
    checkData(){
      if(this.systemAdminObj.id){
        console.log('systemAdminObj', this.systemAdminObj, "userName", this.userName, "email", this.email, "mobileNumber", this.mobileNumber, "userRole", this.userRole);
        return this.userName != null && this.userName != "" && this.email != null && this.email != "" && this.mobileNumber != null && this.mobileNumber != "" && this.userRole != null && this.userRole != "";
      } else {
        return this.userName != null && this.userName != "" && this.email != null && this.email != "" && this.mobileNumber != null && this.mobileNumber != "" && this.password != null && this.password != "" && this.userRole != null && this.userRole != "";
      }
    }
  },
  methods: {
    closePopup() {
      this.dialog = false;
      this.$emit("close-dialog-create-sys-admin");
      this.userName = "";
      this.email = "";
      this.password = "";
      this.mobileNumber = "";
      this.userRole = "approver";

    },

    saveAdmin() {

      var rolesArray = [];

      if (this.userRole === "approver") {
        rolesArray.push("APPROVER");
        rolesArray.push("SYSTEM_ADMIN");
      } else if (this.userRole === "approver and inputer") {
        rolesArray.push("APPROVER");
        rolesArray.push("INPUTER");
        rolesArray.push("SYSTEM_ADMIN");
      }
      
      var options = {
            id: this.businessAccountObj.id,
            data: {
              username: this.userName,
              name: this.userName,
            email: this.email,
            password: this.password,
            mobileNo: this.mobileNumber,
            roles: rolesArray, // approver, approver and inputer
            }
        }

        Service.createSystemAdmin(
          options,

          (response) => {
            console.log(response);
            this.dialog = false;
            this.$emit("close-dialog-create-sys-admin");
          },
          (error) => {
            console.log(error);
          }
          
        )
    },

    updateAdmin(){
      var rolesArray = [];

      if (this.userRole === "approver") {
        rolesArray.push("APPROVER");
        rolesArray.push("SYSTEM_ADMIN");
      } else if (this.userRole === "approver and inputer") {
        rolesArray.push("APPROVER");
        rolesArray.push("INPUTER");
        rolesArray.push("SYSTEM_ADMIN");
      }

      var options = {
        id: this.businessAccountObj.id,
        userId: this.systemAdminObj.id,
        data: {
          username: this.userName,
          name: this.userName,
          email: this.email,
          mobileNo: this.mobileNumber,
          roles: rolesArray, // approver, approver and inputer
        },
      };

      Service.updateSystemAdmin(
        options,
        (response) => {
          console.log(response);
          this.dialog = false;
          this.$emit("close-dialog-create-sys-admin");
        },
        (error) => {
          console.log(error);
        }
      );
    }
  },
};
</script>

<style scoped>
.active-button {
  background-color: white !important;
  color: #0b2f74 !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}

.not-active-button {
  background-color: #b2b2b7 !important;
  color: white !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}
</style>
