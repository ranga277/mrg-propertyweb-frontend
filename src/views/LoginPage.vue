<template>
  <div class="content-wrap main-bg-color-class">
    <v-row class="rowContainerWrapper content-section">
      <v-col cols="12" class="colContainerWrapper">
        <v-row style="display: flex" align="center" justify="center">
          <v-col cols="7">
            <v-card
              height="600"
              class="elevation-5 pa-4"
              rounded="xl"
              style="display: flex; flex-direction: column; flex: 1 0 auto"
            >
              <v-row>
                <v-col
                  style="
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                  "
                >
                  <div class="header-container main-txt-color-class">
                    <v-row
                      class="my-5"
                      justify="center"
                      style="font-size: 35px; font-weight: bold"
                    >
                      Login
                    </v-row>
                  </div>
                  <div class="form-container" style="width: 70%">
                    <v-form ref="form">
                      <v-container
                        style="
                          display: flex;
                          flex-direction: column;
                          justify-content: center;
                          align-items: center;
                        "
                      >
                        <label style="width: 100%">Username</label>
                        <v-text-field
                          class="mt-3"
                          prepend-inner-icon="mdi-account"
                          v-model="userName"
                          @keyup.enter="submit"
                          placeholder="Username"
                          type="text"
                          required
                          density="compact"
                          variant="outlined"
                          width="100%"
                        ></v-text-field>
                        <!-- <mat-hint>Enter your email address.</mat-hint>
            <mat-error>Please enter your email address.</mat-error> -->
                        <label style="width: 100%">Password</label>
                        <v-text-field
                          class="mt-3"
                          prepend-inner-icon="mdi-lock"
                          v-model="password"
                          @keyup.enter="submit"
                          type="password"
                          placeholder="Password"
                          required
                          density="compact"
                          variant="outlined"
                          width="100%"
                        ></v-text-field>
                        <!-- <mat-hint>Enter your password.</mat-hint>
            <mat-error>Please enter your password.</mat-error> -->
                      </v-container>
                    </v-form>
                  </div>
                  <div style="text-align: right; width: 70%" class="mt-0 pa-3">
                    <div>Forget Password?</div>
                  </div>
                  <div style="text-align: center; width: 70%" class="mb-5 pa-3">
                    <v-btn
                      width="100%"
                      @click="submit"
                      rounded
                      :color="primaryBtnColor"
                      class="elevation-5 main-btn-txt-color-class"
                      >Log In</v-btn
                    >
                  </div>
                  <div style="text-align: center" class="mt-3" v-if="errorMsg">
                    <div style="color: red; font-size: 15px">
                      That username/password is incorrect. Try again!
                    </div>
                  </div>
                  <div style="text-align: center" class="mt-10">
                    <div>Don't have an account? <a href="">Contact Us</a></div>
                  </div>
                </v-col>
                <v-col style="display: flex; flex-direction: column">
                  <v-card
                    class="pa-4 main-btn-txt-color-class"
                    :color="primaryBtnColor"
                    rounded="xl"
                    style="
                      flex: 1 0 auto;
                      display: flex;
                      flex-direction: column;
                      justify-content: space-between;
                    "
                  >
                    <v-container class="pa-6">
                      <v-row class="" justify="end">
                        <v-img
                          rounded="lg"
                          src="@/assets/bimsaraLogo.svg"
                          max-height="100"
                          max-width="180"
                        >
                        </v-img>
                      </v-row>
                    </v-container>
                    <v-container class="pa-6">
                      <v-row
                        class=""
                        style="font-size: 35px; font-weight: bold"
                      >
                        Bimsara Property
                      </v-row>
                      <v-row class="" style="font-size: 30px; font-weight: 200">
                        User Portal
                      </v-row>
                    </v-container>
                  </v-card>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import Service from "../services/api.service";
import { mapActions } from "vuex";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import EventBus from "../commons/EventBus";

export default {
  data() {
    return {
      primaryBtnColor: ColorVariables.mainTxtColor,
      userName: "",
      password: "",
      errorMsg: false,
    };
  },
  methods: {
    ...mapActions([
      "setProcessing",
      "setAccessToken",
      "setUser",
      "setRefreshToken",
      "setUserDetails",
    ]),
    submit() {
      const options = {
        data: {
          username: this.userName,
          password: this.password,
        },
      };
      Service.login(
        options,
        (response) => {
          if (response.status == 200) {
            this.errorMsg = false;
            this.setAccessToken(response.data.accessToken);
            this.setUser(response.data.account);
            this.setRefreshToken(response.data.refreshToken);
            switch (response.data.account.type) {
              case "AGENT":
                this.getAgent(response.data.account.id);
                break;

              case "STAFF":
                this.getStaff(response.data.account.id);
                break;

              default:
                break;
            }
          }
        },
        (error) => {
          if (error) {
            this.errorMsg = true;
          }
        }
      );
    },
    getAgent(id) {
      const options = {
        id: id,
        data: {},
      };

      Service.getAgent(
        options,
        (response) => {
          this.setUserDetails(response.data);
          this.$router.push("/");
          EventBus.emit("showToast", {
            type: "success",
            message: "Welcome to Bimsara User Portal!",
            toastId: "00001",
          });
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00002",
          });
        }
      );
    },
    getStaff(id) {
      const options = {
        id: id,
        data: {},
      };

      Service.getStaff(
        options,
        (response) => {
          this.setUserDetails(response.data);
          this.$router.push("/");
          EventBus.emit("showToast", {
            type: "success",
            message: "Welcome to Bimsara User Portal!",
            toastId: "00001",
          });
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00002",
          });
        }
      );
    },
  },
};
</script>

<style></style>