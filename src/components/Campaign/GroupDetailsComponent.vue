<template>

    <div style="width: 100%;">
        <v-col>

            <v-row class="mt-1" v-if="groupCampaign.status === 'PENDING' || groupCampaign.status === 'APPROVED'">
                <v-spacer></v-spacer>
                <v-btn color="rgba(11, 47, 116, 1)">
                    <v-icon class="mr-3"> mdi-square-edit-outline </v-icon>
                    Edit</v-btn>
            </v-row>

            <v-row class="mt-1" v-else>
                <v-spacer></v-spacer>
                <v-btn v-if = "(scheduleType === 'Quick Start')" :disabled="!(quickStartAllowed)"
                class="mr-3" color="rgba(11, 47, 116, 1)" @click="saveClicked">
                    Save
                </v-btn>
                <v-btn v-else
                class="mr-3" color="rgba(11, 47, 116, 1)" @click="saveClicked">
                    Save
                </v-btn>
            </v-row>


            <v-row>
                <v-col cols="4">
                    <div style="background-color: white; border-radius: 10px ; height: 100%;" class="pa-3">
                        <!-- <v-row>
                            <v-col>
                                AdGroup ID - {{ groupCampaign.id }}
                            </v-col>
                        </v-row> -->

                        <v-row>

                            <v-col>
                                <span>
                                    {{ groupCampaign.name }}
                                </span>

                            </v-col>

                            <!-- <v-col cols="9">
                                <v-text-field v-model="name" name="name" variant="outlined"
                                    density="compact"></v-text-field>
                            </v-col> -->

                        </v-row>

                        <v-row>
                            <v-col cols="3">
                                <span>
                                    Mask
                                </span>
                                <div class="text-red">
                                    (optional)
                                </div>

                            </v-col>

                            <v-col cols="9">
                                <v-select v-model="adMask" base-color="#0B2F74" :items="numberMaskItems"
                                    item-title="name" item-value="id" variant="outlined" density="compact"></v-select>
                            </v-col>
                        </v-row>

                        <v-row>

                            <v-col cols="3">
                                <span>
                                    Medium
                                </span>

                            </v-col>

                            <v-col cols="9">
                                <v-row>
                                    <v-radio-group v-model="medium">
                                        <v-radio color="rgba(11, 47, 116, 1)" label="SMS" value="SMS"></v-radio>
                                        <v-radio color="rgba(11, 47, 116, 1)" label="Real Time"
                                            value="Real Time"></v-radio>
                                    </v-radio-group>
                                </v-row>
                            </v-col>

                        </v-row>

                        <v-row>
                            <v-col cols="3">
                                <span>
                                    Channel
                                </span>
                            </v-col>

                            <v-col cols="9">
                                <v-select v-model="channel" :items="['OGF', 'CCC', 'MCC']" variant="outlined"
                                    density="compact"></v-select>
                            </v-col>
                        </v-row>
                    </div>

                </v-col>
                <v-col cols="4">
                    <div style="background-color: white; border-radius: 10px; height: 100%" class="pa-5">
                        <!-- <v-row>
                            <v-col>
                                <span>
                                    Language
                                </span>
                            </v-col>
                            <v-col>
                                <v-select :items="['English', 'Sinhala', 'Tamil']" variant="outlined" density="compact"
                                    base-color="#0B2F74"></v-select>
                            </v-col>
                        </v-row> -->

                        <v-row>
                            <v-col cols="2">
                                <span>
                                    Text
                                </span>
                            </v-col>
                            <v-col cols="10">
                                <v-textarea v-model="message" name="name" variant="outlined"></v-textarea>
                            </v-col>
                        </v-row>

                        <v-row>
                            <span class="text-grey">
                                Remaining Characters : {{ 160 - (message ? message.length : 0) }}
                            </span>
                        </v-row>
                        <v-row>
                            <span class="text-grey">
                                <span class="text-black">Note:</span> Unicode message length might be different from
                                character length.
                            </span>
                        </v-row>
                    </div>
                </v-col>
                <v-col cols="4">

                    <div style="background-color: white; border-radius: 10px ; height: 100%; width: 100%;" class="pa-3"
                        v-if="scheduleType">

                        <v-row>
                            <v-col>
                                <v-btn :color="scheduleType === 'Quick Start' ? 'rgba(11, 47, 116, 1)' : 'white'"
                                    width="100%">Quick Start</v-btn>
                            </v-col>
                            <v-col>
                                <v-btn :color="scheduleType === 'Scheduled' ? 'rgba(11, 47, 116, 1)' : 'white'"
                                    width="100%">Schedule</v-btn>
                            </v-col>
                        </v-row>

                        <div v-if="scheduleType === 'Scheduled'">
                            <v-row>
                                <v-col>
                                    <span>Date</span>
                                </v-col>

                                <v-col>
                                    <div class="pa-1"
                                        style="background-color: rgba(119, 135, 218, 1);border-radius:  5px; border: 1px;">
                                        <!-- <span class="text-white">
                                        2021-09-01
                                    </span> -->
                                        <v-date-input v-model="startDate" :allowed-dates="allowedDates"
                                            density="compact" hide-details color="rgba(119, 135, 218, 1)"
                                            prepend-icon="" variant="solo" :hide-actions="true">

                                        </v-date-input>
                                    </div>
                                </v-col>

                            </v-row>

                            <v-row>
                                <v-col cols="4">
                                    <span>
                                        Running Days
                                    </span>
                                </v-col>

                                <v-col cols="4">
                                    <v-row class="d-flex align-center">
                                        <v-checkbox v-model="runningDays" value="Monday" density="compact"
                                            hide-details="true"></v-checkbox>
                                        <span>Monday</span>
                                    </v-row>
                                    <v-row class="d-flex align-center">
                                        <v-checkbox v-model="runningDays" value="Tuesday" density="compact"
                                            hide-details="true"></v-checkbox>
                                        <span>Tuesday</span>
                                    </v-row>
                                    <v-row class="d-flex align-center">
                                        <v-checkbox v-model="runningDays" value="Wednesday" density="compact"
                                            hide-details="true"></v-checkbox>
                                        <span>Wednesday</span>
                                    </v-row>
                                    <v-row class="d-flex align-center">
                                        <v-checkbox v-model="runningDays" value="Thursday" density="compact"
                                            hide-details="true"></v-checkbox>
                                        <span>Thursday</span>
                                    </v-row>
                                </v-col>

                                <v-col cols="4">
                                    <v-row class="d-flex align-center">
                                        <v-checkbox v-model="runningDays" value="Friday" density="compact"
                                            hide-details="true"></v-checkbox>
                                        <span>Friday</span>
                                    </v-row>
                                    <v-row class="d-flex align-center">
                                        <v-checkbox v-model="runningDays" value="Saturday" density="compact"
                                            hide-details="true"></v-checkbox>
                                        <span>Saturday</span>
                                    </v-row>
                                    <v-row class="d-flex align-center">
                                        <v-checkbox v-model="runningDays" value="Sunday" density="compact"
                                            hide-details="true"></v-checkbox>
                                        <span>Sunday</span>
                                    </v-row>
                                </v-col>

                            </v-row>

                            <v-row>
                                <v-col>
                                    <span>
                                        Repeat
                                    </span>
                                </v-col>

                                <v-col>
                                    <v-radio-group v-model="repeat">
                                        <v-radio label="Yes" color="rgba(11, 47, 116, 1)" :value="true"></v-radio>
                                        <v-radio label="No" color="rgba(11, 47, 116, 1)" :value="false"></v-radio>
                                    </v-radio-group>

                                </v-col>
                            </v-row>

                            <v-row>
                                <v-col>
                                    <span>
                                        Delivery method
                                    </span>
                                </v-col>

                                <v-col>
                                    <v-radio-group v-model="deliveryMethod">
                                        <v-radio color="rgba(11, 47, 116, 1)" label="Even" value="Even"></v-radio>
                                        <v-radio color="rgba(11, 47, 116, 1)" label="Accelerate"
                                            value="Accelerate"></v-radio>
                                    </v-radio-group>

                                </v-col>
                            </v-row>
                            <v-row>
                                <v-col>
                                    <div class="d-flex align-center justify-space-around">
                                        <div>
                                            Start Time
                                        </div>

                                        <v-text-field v-model="startTime" :active="menu2" :focused="menu2" prepend-icon=""
                                            readonly variant="outlined" density="compact" hide-details
                                            class="pl-3 pr-3">
                                            <v-menu v-model="menu2" :close-on-content-click="false" activator="parent"
                                                transition="scale-transition">
                                                <v-time-picker v-if="menu2" v-model="startTime" full-width
                                                    :ampm-in-title="true"></v-time-picker>
                                            </v-menu>
                                        </v-text-field>

                                        <!-- <div style="background-color:rgba(244, 245, 249, 1); border-radius: 2px"
                                            class="pa-1">
                                            <span> 12:00 </span>
                                        </div> -->
                                        <span>
                                            End Time
                                        </span>

                                        <v-text-field v-model="endTime" :active="menu1" :focused="menu1" prepend-icon=""
                                            readonly variant="outlined" density="compact" hide-details
                                            class="pl-3 pr-3">
                                            <v-menu v-model="menu1" :close-on-content-click="false" activator="parent"
                                                transition="scale-transition">
                                                <v-time-picker v-if="menu1" v-model="endTime" full-width
                                                    :ampm-in-title="true"></v-time-picker>
                                            </v-menu>
                                        </v-text-field>
                                    </div>
                                </v-col>
                            </v-row>
                        </div>

                        <div class="d-flex justify-center align-center flex-column" style="height: 100%;" v-else>
                            <div>
                                <v-spacer></v-spacer>
                                <v-row>

                                    <span style="text-align: center;">
                                        The campaign will be started soon after the approval. Do you agree?
                                    </span>

                                </v-row>

                                <v-row class="d-flex align-center justify-center pt-3">
                                    <v-btn color="rgba(11, 47, 116, 1)" width="200" @click="quickStartAllowed = true" :disabled="quickStartAllowed">
                                        Yes
                                    </v-btn>
                                </v-row>
                                <v-spacer></v-spacer>
                            </div>

                        </div>

                    </div>

                    <div style="background-color: white; border-radius: 10px ; height: 100%" class="pa-3 " v-else>

                        <v-row>
                            <v-col>
                                <span>
                                    Campaign Start Type
                                </span>
                            </v-col>
                        </v-row>

                        <v-col class="d-flex align-center justify-center flex-column" style="height: 100%;">

                            <v-spacer></v-spacer>

                            <v-row>
                                <v-btn :disabled="!name || !adMask || !medium || !channel || !message"
                                    @click="scheduleType = 'Quick Start'" width="200" color="rgba(11, 47, 116, 1)">Quick
                                    Start</v-btn>
                            </v-row>
                            <v-row>
                                <v-btn :disabled="!name || !adMask || !medium || !channel || !message"
                                    @click="scheduleType = 'Scheduled'" width="200"
                                    color="rgba(11, 47, 116, 1)">Schedule</v-btn>
                            </v-row>

                            <v-spacer></v-spacer>

                        </v-col>


                    </div>


                </v-col>

            </v-row>

            <v-row class="mb-1">
                <v-col>
                    <div class="d-flex align-center justify-center">
                        <div style="border: 1px solid; border-radius: 10px; background-color: white;"
                            class="d-flex align-center pa-3">
                            <span class="font-weight-bold">
                                Set Target Group
                            </span>
                            <div style="width: 100px;">

                            </div>
                            <div class="d-flex align-center justify-space-between">
                                <v-btn :disabled="!( ((targetGroup === undefined || targetGroup === '')  && status === 'DRAFT') || targetGroup ) " class="mr-1 font-weight-bold"
                                    @click="targetGroupSet"
                                    :color="targetGroup == 'My Numbers' ? 'rgba(218, 211, 255, 1)' : 'rgba(11, 47, 116, 1)'">
                                    My Numbers
                                </v-btn>
                                <v-btn :disabled="true" class="mr-1 font-weight-bold"
                                    @click="targetGroup = 'Dialog Numbers'"
                                    :color="targetGroup == 'Dialog Numbers' ? 'rgba(218, 211, 255, 1)' : 'rgba(11, 47, 116, 1)'">
                                    Dialog Numbers
                                </v-btn>
                                <v-btn :disabled="true" class="mr-1 font-weight-bold"
                                    @click="targetGroup = 'Realtime locator'"
                                    :color="targetGroup == 'Realtime locator' ? 'rgba(218, 211, 255, 1)' : 'rgba(11, 47, 116, 1)'">
                                    Realtime locator
                                </v-btn>
                            </div>
                        </div>
                    </div>
                </v-col>

            </v-row>

            <v-row class="mb-1" v-if="targetGroup">
                <v-col>
                    <div class="d-flex align-center justify-center">
                        <div style="border-radius: 10px; background-color: white;" class="d-flex align-center pa-3">
                            <span>
                                Target Group
                            </span>

                            <div style="width: 50px;">

                            </div>

                            <span>
                                {{ targetGroup }} - 3700
                            </span>

                            <div style="width: 50px;">

                            </div>

                            <span>
                                Est. Budget - {{ globals.CURRENCY }} 15000.00
                            </span>
                        </div>
                    </div>
                </v-col>
            </v-row>

            <v-row v-if="!(groupCampaign.status === 'APPROVED')">
                <v-col>
                    <div class="d-flex align-center justify-center">
                        <v-btn color="rgba(11, 47, 116, 1)"
                            :disabled="!(targetGroup !== undefined && targetGroup != '' && status === 'DRAFT')"
                            @click="requestApprovalClicked">
                            Request Approval
                        </v-btn>
                    </div>
                </v-col>
            </v-row>

        </v-col>

        <SetTargetGroupDialog
            :showSetTargetGroup="showSetTargetGroup"
            :campaignId="campaignId"
            :campaignAdGroupId="groupCampaign.id"
            :campaignObject="campaignObject"
            :campaignAdGroupObject="groupCampaign"
            :targetGroupObject="targetGroupObject"
            @close-dialog-set-target-group="targetGroupDialogClose"
        />

    </div>


</template>

<script>
import SetTargetGroupDialog from "../alerts/SetTargetGroupDialog.vue";
import APIService from "@/services/api.service.js";
import globals from "@/globals";


export default {
    data() {
        return {
            globals,
            groupCampaign: Object,
            name: null,
            adMask: null,
            medium: null,
            channel: null,
            runningDays: [],
            repeat: null,
            deliveryMethod: null,
            startDate: new Date(),
            message: null,
            targetGroup: null,
            startTime: null,
            endTime: null,
            status: null,   

            menu1: false,
            menu2: false,

            scheduleType: null,
            quickStartAllowed: false,

            showSetTargetGroup: false,

            // exists target group object
            targetGroupObject: null
        };
    },
    created() {

        console.log('groupCampaign--->>', this.groupCampaignValue);
        this.groupCampaign = { ...this.groupCampaignValue };

        this.name = this.groupCampaign.name;
        this.adMask = this.groupCampaign.numberMaskId;
        this.medium = this.groupCampaign.medium;
        this.channel = this.groupCampaign.channel;

        if (this.groupCampaign.runningDays === "") {
            this.runningDays = [];
        } else {
            this.runningDays = this.groupCampaign.runningDays.split(',');
        }

        if (this.groupCampaign.startDate === 0) {
            this.startDate = new Date();
        } else {
            this.startDate = new Date(this.groupCampaign.startDate * 1000);
        }

        this.repeat = this.groupCampaign.repeat;
        this.deliveryMethod = this.groupCampaign.deliveryMethod;
        this.message = this.groupCampaign.message;
        this.targetGroup = this.groupCampaign.target;
        this.scheduleType = this.groupCampaign.scheduleType;
        if(this.scheduleType === 'Quick Start') {
            this.quickStartAllowed = true;
        }
        this.status = this.groupCampaign.status;

        if (this.groupCampaign.startTime !== 0) {
            this.startTime = new Date(this.groupCampaign.startTime * 1000).getHours() + ':' + new Date(this.groupCampaign.startTime * 1000).getMinutes();
        } else {
            this.startTime = '00:00';
        }

        if (this.groupCampaign.endTime !== 0) {
            this.endTime = new Date(this.groupCampaign.endTime * 1000).getHours() + ':' + new Date(this.groupCampaign.endTime * 1000).getMinutes();
        } else {
            this.endTime = '00:00';
        }

        console.log('groupCampaign--->> END', this.startTime , " - ", this.endTime);
    },
    methods: {
        allowedDates(val) {
            var startDate = new Date(this.campaignObject.startAt*1000);
            var endDate = new Date(this.campaignObject.endedAt*1000);
            
            return val >= startDate && val <= endDate;
        },
        saveClicked() {

            var groupCampaign = { ...this.groupCampaignValue };

            groupCampaign.name = this.name;
            groupCampaign.numberMaskId = this.adMask;
            groupCampaign.medium = this.medium;
            groupCampaign.channel = this.channel;

            groupCampaign.targetGroup = this.targetGroup;
            groupCampaign.message = this.message;
            groupCampaign.scheduleType = this.scheduleType;


            if (this.scheduleType !== 'Quick Start') {
                groupCampaign.startDate = Math.round(this.startDate.getTime() / 1000);
                groupCampaign.runningDays = this.runningDays.join(',');
                groupCampaign.repeat = this.repeat;
                groupCampaign.deliveryMethod = this.deliveryMethod;

                // add starttime to startDate 
                var startDateValue = new Date(this.startDate);
                startDateValue.setHours(this.startTime.split(':')[0]);
                startDateValue.setMinutes(this.startTime.split(':')[1]);
                groupCampaign.startTime = Math.round(startDateValue.getTime() / 1000);

                // add endtime to startdate
                var endDateValue = new Date(this.startDate);
                endDateValue.setHours(this.endTime.split(':')[0]);
                endDateValue.setMinutes(this.endTime.split(':')[1]);
                groupCampaign.endTime = Math.round(endDateValue.getTime() / 1000);
            } else {
                groupCampaign.startDate = 0;
                groupCampaign.runningDays = "";
                groupCampaign.repeat = false;
                groupCampaign.deliveryMethod = "";
                groupCampaign.startTime = 0;
                groupCampaign.endTime = 0;
            }


            this.$emit('update-group-campaign-values', groupCampaign);

            this.groupCampaign = { ...groupCampaign };
        },
        
        requestApprovalClicked() {
            var groupCampaign = { ...this.groupCampaignValue };

            // groupCampaign.name = this.name;
            // groupCampaign.numberMaskId = this.adMask;
            // groupCampaign.medium = this.medium;
            // groupCampaign.channel = this.channel;
            // groupCampaign.repeat = this.repeat;
            // groupCampaign.deliveryMethod = this.deliveryMethod;
            // groupCampaign.startDate = this.startDate;
            // groupCampaign.targetGroup = this.targetGroup;
            // groupCampaign.status = 'PENDING';
            // groupCampaign.message = this.message;
            // groupCampaign.scheduleType = this.scheduleType;
            // groupCampaign.runningDays = this.runningDays.join(',');

            // // add starttime to startDate 
            // var startDateValue = new Date(this.startDate);
            // startDateValue.setHours(this.startTime.split(':')[0]);
            // startDateValue.setMinutes(this.startTime.split(':')[1]);
            // groupCampaign.startTime = startDateValue;

            // // add endtime to endDate
            // var endDateValue = new Date(this.startDate);
            // endDateValue.setHours(this.endTime.split(':')[0]);
            // endDateValue.setMinutes(this.endTime.split(':')[1]);
            // groupCampaign.endTime = endDateValue;

            this.$emit('update-group-campaign-values', groupCampaign)

            // this.groupCampaign = { ...groupCampaign };
        },
        targetGroupSet() {

            if(this.targetGroup !== undefined && this.targetGroup != '' && this.status === 'DRAFT') {
                
                var options = {
                    id: this.campaignId,
                    adGroupId: this.groupCampaign.id,
                    data: {}
                }

                APIService.getTargetGroup(
                    options,
                    (response) => {
                        console.log('response--->>', response);
                        this.targetGroupObject = response.data;
                        this.showSetTargetGroup = true;
                    },
                    (error) => {
                        console.log('error--->>', error);
                    }
                )

            } else {
                this.showSetTargetGroup = true;
            }
            
        },
        targetGroupDialogClose(id) {
            this.showSetTargetGroup = false;
            this.$emit('reload-campaign-groups',id);
        },
        
    },
    components: {
        
        SetTargetGroupDialog,
    },
    props: {
        groupCampaignValue: Object,
        campaignId: String,
        numberMaskItems: Array,
        campaignObject: Object
    }
};

</script>

<style>
.selectedTab {
    background-color: rgba(218, 211, 255, 1) !important;
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;
}
</style>