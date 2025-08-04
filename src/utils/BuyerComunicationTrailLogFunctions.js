import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
class BuyerLogFunctions {
    time = Math.floor(new Date().getTime() / 1000);
    emptyText = "---";
    leaseAgreementCreateUpdateLogs(legalAgreementId, propertyDetailObj, buyer) {
        console.log("leaseAgreementCreateUpdateLogs", legalAgreementId);
        console.log("propertyDetailObj", legalAgreementId);


        let action = ''
        const comment = "Buyer Details : " + buyer.salutation + " " + buyer.displayText

        if (legalAgreementId) {
            action = "Document MODIFIED"


        } else {
            action = "Document INITIATED"

        }
        const options = {
            data: {
                propertyId: propertyDetailObj.pid,
                type: "Lease Agreement",
                //   ownerId: this.selectedBuyer.buyerId,
                ownerName: action,
                action: action,
                comment: comment,
                actionAt: this.time,
                attachments: [],
            },
        };



        Service.createCommunicationTrail(
            options,
            (response) => {
                console.log(response);

                EventBus.emit("offer-sheet-negotiate-terms-updated");
            },
            (error) => {
                console.log(error);
                EventBus.emit("showToast", {
                    type: "error",
                    message: error.response.data.fault.description,
                    toastId: "00002",
                });

            }
        );


    }
    salesAndPurchaseAgreementCreateUpdateLogs(legalAgreementId, propertyDetailObj, buyer) {
        console.log("salesAndPurchaseAgreementCreateUpdateLogs", legalAgreementId);
        console.log("propertyDetailObj", legalAgreementId);


        let action = ''
        const comment = "Buyer Details : " + buyer.salutation + " " + buyer.displayText

        if (legalAgreementId) {
            action = "Document MODIFIED"


        } else {
            action = "Document INITIATED"

        }
        const options = {
            data: {
                propertyId: propertyDetailObj.pid,
                type: "Sales And Purchases Agreement",
                //   ownerId: this.selectedBuyer.buyerId,
                ownerName: action,
                action: action,
                comment: comment,
                actionAt: this.time,
                attachments: [],
            },
        };



        Service.createCommunicationTrail(
            options,
            (response) => {
                console.log(response);

                EventBus.emit("offer-sheet-negotiate-terms-updated");
            },
            (error) => {
                console.log(error);
                EventBus.emit("showToast", {
                    type: "error",
                    message: error.response.data.fault.description,
                    toastId: "00002",
                });

            }
        );


    }
    async appointmentUpdateLog(tempEntryObject, entryObject, propertyDetailObj, buyer) {
        const type="Appointment";
       

        const tempAppointment = tempEntryObject.find(appointment => appointment.id === entryObject.id);
       
     
           console.log(tempAppointment.data.landlordConfirmedViaMobile != entryObject.data.landlordConfirmedViaMobile)
 
        if (tempAppointment.data.landlordConfirmedViaMobile != entryObject.data.landlordConfirmedViaMobile) {
            const landlordConfirmedViaMobile = entryObject.data.landlordConfirmedViaMobile ? "YES" : "NO";
            const tempLordConfirmedViaMobile = tempAppointment.data.landlordConfirmedViaMobile ? "YES" : "NO";
            const action = "Confirmed Appointment via text/whatsapp"
            const ownerName = "Confirmed Appointment via text/whatsapp"
            const comment = "Landlord : " + tempLordConfirmedViaMobile + " -> " + landlordConfirmedViaMobile
                + "\n"+ "Buyer : " + buyer.salutation + buyer.displayText;
            await this.createComTrailUpdateLog(type, action, ownerName, comment, propertyDetailObj);

        }
        if (tempAppointment.data.fieldOfficerConfirmedViaMobile != entryObject.data.fieldOfficerConfirmedViaMobile) {
            const fieldOfficerConfirmedViaMobile = entryObject.data.fieldOfficerConfirmedViaMobile ? "YES" : "NO";
            const tempFieldOfficerConfirmedViaMobile = tempAppointment.data.fieldOfficerConfirmedViaMobile ? "YES" : "NO";
            const action = "Confirmed Appointment via text/whatsapp"
            const ownerName = "Confirmed Appointment via text/whatsapp"
            const comment = "Field Office : " + tempFieldOfficerConfirmedViaMobile + " -> " + fieldOfficerConfirmedViaMobile
                + "\n" + "Buyer : "+ buyer.salutation + buyer.displayText;
            await this.createComTrailUpdateLog(type, action, ownerName, comment, propertyDetailObj);

        }
        if (tempAppointment.data.tenantConfirmedViaMobile != entryObject.data.tenantConfirmedViaMobile) {
            const tenantConfirmedViaMobile = entryObject.data.tenantConfirmedViaMobile ? "YES" : "NO";
            const tempTenantConfirmedViaMobile = tempAppointment.data.tenantConfirmedViaMobile ? "YES" : "NO";
            const action = "Confirmed Appointment via text/whatsapp"
            const ownerName = "Confirmed Appointment via text/whatsapp"
            const comment = "Tenant : " + tempTenantConfirmedViaMobile + " -> " + tenantConfirmedViaMobile
                + "\n" + "Buyer : "+ buyer.salutation + buyer.displayText;
            await this.createComTrailUpdateLog(type, action, ownerName, comment, propertyDetailObj); 

        }
         if (tempAppointment.data.appointmetStatus != entryObject.data.appointmetStatus) {
        
            const action = entryObject.data.appointmetStatus
            const ownerName = entryObject.data.appointmetStatus
            const comment = "Buyer : "+ buyer.salutation + buyer.displayText;
           await this.createComTrailUpdateLog(type, action, ownerName, comment, propertyDetailObj); 

        }



    }
  createComTrailUpdateLog(type, action, ownerName, comment, propertyDetailObj) {
  return new Promise((resolve, reject) => {
    const options = {
      data: {
        propertyId: propertyDetailObj.pid,
        type: type,
        ownerName: ownerName,
        action: action,
        comment: comment,
        actionAt: this.time,
        attachments: [],
      },
    };

    console.log(options.data);

    Service.createCommunicationTrail(
      options,
      (response) => {
        console.log(response);
        EventBus.emit("offer-sheet-negotiate-terms-updated");
        resolve(response);
      },
      (error) => {
        console.log(error);
        EventBus.emit("showToast", {
          type: "error",
          message: error.response?.data?.fault?.description || "Unknown error",
          toastId: "00002",
        });
        reject(error); 
      }
    );
  });
}
async createInvoiceUpdateLog(tempEntryObject, inventoryWorkflow, propertyDetailObj, buyer){
    console.log("Inventory")
     console.log(inventoryWorkflow)
      console.log(tempEntryObject)
    const type="Inventory"
    if(tempEntryObject.deliveredToLandlord != inventoryWorkflow.deliveredToLandlord){
        console.log("Inventory")
        const deliveredToLandlord=inventoryWorkflow.deliveredToLandlord ? "YES" :"NO"
         const TempdeliveredToLandlord=tempEntryObject.deliveredToLandlord ? "YES" :"NO"
           const action = "Inventory UPDATED"
            const ownerName = "Inventory UPDATED"
            const comment = "Darft Inventory Shared with Landlord : " + TempdeliveredToLandlord+ " -> "+deliveredToLandlord
            +"\nBuyer : "+ buyer.salutation + buyer.displayText;
        await this.createComTrailUpdateLog(type,action, ownerName, comment, propertyDetailObj)

    }
     if(tempEntryObject.landLordApproved != inventoryWorkflow.landLordApproved){
       console.log("Inventory")
        const landLordApproved=inventoryWorkflow.landLordApproved ? "YES" :"NO"
         const TemplandLordApproved=tempEntryObject.landLordApproved ? "YES" :"NO"
           const action = "Inventory UPDATED"
            const ownerName = "Inventory UPDATED"
            const comment = "Landload Approved Inventory: " + TemplandLordApproved+ " -> "+landLordApproved
            +"\nBuyer : "+ buyer.salutation + buyer.displayText;
        await this.createComTrailUpdateLog(type, action, ownerName, comment, propertyDetailObj)

    }
     if(tempEntryObject.sharedWithlandLord != inventoryWorkflow.sharedWithlandLord){
   console.log("Inventory")
        const sharedWithlandLord=inventoryWorkflow.sharedWithlandLord ? "YES" :"NO"
         const TempsharedWithlandLord=tempEntryObject.sharedWithlandLord ? "YES" :"NO"
           const action = "Inventory UPDATED"
            const ownerName = "Inventory UPDATED"
            const comment = "Inventory Printed and Delivered to Landload : " + TempsharedWithlandLord+ " -> "+sharedWithlandLord
            +"\nBuyer : "+ buyer.salutation + buyer.displayText;
        await this.createComTrailUpdateLog(type, action, ownerName, comment, propertyDetailObj)

    }


     

}




}
export default new BuyerLogFunctions();