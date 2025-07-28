<template>
  <v-dialog
    v-model="dialog"
    max-width="900"
    height="100vh"
    persistent
    class="ma-0"
  >
    <v-card
      class="pa-2"
      style="
        display: flex;
        flex-direction: column;
        border-radius: 5px;
        height: 100%;
      "
    >
      <v-row
        style="display: flex; justify-content: space-between; flex: 0"
        class="ma-0"
      >
        <v-card-title style="font-weight: bold">{{ title }}</v-card-title>
        
        <v-btn @click="printIframe"
         class="main-btn-theme-class"
        variant="outlined"
        style="font-weight: 600; display: flex; background-color: white"
        >
          <v-icon class="mr-3"> mdi-printer </v-icon>
          Print</v-btn>



        <v-spacer></v-spacer>
        <v-icon style="color: #0b2f74" @click="closeDialog">mdi-close</v-icon>
      </v-row>
      <div
        class="ma-0 main-v-card-border-color-class"
        style="flex: 1 0 auto; height: 100px"
      >

        <PDF
          v-if="srcUrl"
          :src="viewItem.documentUrlOriginal ? srcUrl : ''"
        />
        <!-- :password="false" -->
      </div>
    </v-card>
  </v-dialog>
  

<iframe
  v-if="srcUrl2"
  :src="srcUrl2"
  ref="pdfFrame"
  
  style="position: absolute; width: 0; height: 0; border: none; "
/>

</template>

<script>
import PDF from "pdf-vue3";
import Service from "@/services/api.service";

export default {
  data() {
    return {
      dialog: false,
      srcUrl: "",
      srcUrl2:""
    };
  },
  watch: {
    showDialog: function (val) {
      if (val) {
        this.openDialog();
      }
    },
  },
  components: {
    PDF,
  },
  emits: ["close-dialog"],
  props: {
    showDialog: Boolean,
    title: String,
    subTitle: String,
    viewItem: Object,
  },
  methods: {
    getPdf(item) {
      this.getPdfData(item);
    },
    convertBlobToBase64(blob) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob); // Convert to Base64
      });
    },
    getPdfData(document) {
      const options = {
        responseType: "blob",
        isThumb: false,
        id: document.documentId,
      };

      Service.getPdfData(
        options,
        async (res) => {
          if (res) {
            const blob = new Blob([res.data], {
              type: "application/pdf",
            });
            this.srcUrl2=URL.createObjectURL(blob);
            const base64Data = await this.convertBlobToBase64(blob);
            this.srcUrl = base64Data;
          }
        },
        (err) => {
          console.log(err);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    openDialog() {
      this.dialog = true;
      this.getPdf(this.viewItem);
    },
    closeDialog() {
      this.$emit("close-dialog");
      this.dialog = false;
      this.srcUrl = "";
    },

  printIframe() {
  const frame = this.$refs.pdfFrame;
  if (!frame) return;

  const tryPrint = () => {
    try {
      frame.contentWindow.focus();
      frame.contentWindow.print();
    } catch (e) {
      console.error('Printing failed:', e);
    }
  };

  // Print immediately if iframe already loaded
  if (frame.contentDocument?.readyState === 'complete') {
    tryPrint();
  } else {
    // Only add the listener once
    const onLoadHandler = () => {
      tryPrint();
      frame.removeEventListener('load', onLoadHandler); // remove after use
    };
    frame.addEventListener('load', onLoadHandler);
  }
}

  //  printPdf() {
  //   if (!this.srcUrl) return;
  //   const printWindow = window.open(this.viewItem.documentUrlOriginal, '_blank');
  //   printWindow.focus();
  //   // Wait for the PDF to load, then print
  //   printWindow.onload = function () {
  //     printWindow.print();
  //   };
  // },
}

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

.warning-button {
  background-color: white !important;
  color: #aa0011 !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}
</style>