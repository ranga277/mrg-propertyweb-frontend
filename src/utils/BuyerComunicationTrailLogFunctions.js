import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
class BuyerLogFunctions {
    time = Math.floor(new Date().getTime() / 1000);
    emptyText = "---";
    leaseAgreementCreateUpdateLogs(legalAgreementId, propertyDetailObj, buyer) {
        console.log("leaseAgreementCreateUpdateLogs", legalAgreementId);
        console.log("propertyDetailObj", legalAgreementId);


        let action = ''
        const comment= "Buyer Details : " +buyer.salutation +" " + buyer.displayText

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
        console.log(options.data);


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



}
export default new BuyerLogFunctions();