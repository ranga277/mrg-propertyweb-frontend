class InputValidatorUtil {
    validateStringProperty(str) {
        var returnVal = "";
        if (str != null && str != undefined && str != "") {
            if (str.trim() != '') {
                returnVal = str;
            } else {
                returnVal = "";
            }
        } else {
            returnVal = "";
        }

        return returnVal;
    }

    emailValidator(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    validateName(name){
        return /^[A-Za-z\s]+$/.test(name);
    }

    validateNumber(number){
        return /^[0-9]+$/.test(number);
    }

    typeofInput(input){
        return typeof input;
    }
}

export default new InputValidatorUtil();