import _ from "lodash";

class PropertyValidation {
  propertyType = null;
  //There can be more depending on the property type

  constructor(propertyType) {
    this.propertyType = propertyType;
  }

  validateHouse(requestObj, tempRequestObj, validationConfig) {
    const {
      filterCategoryList = (categories) => categories,
      applicationList = [],
      conditionList = [],
      directionList = [],
      solarTypeList = [],
      categoryList = [],
    } = validationConfig;

    const changedData = [];

    console.log(
      "Validating data changes...",
      tempRequestObj.availableAt,
      requestObj.availableAt
    );

    if (
      tempRequestObj.availableAt != 0 &&
      requestObj.availableAt !== 0 &&
      requestObj.availableAt !== tempRequestObj.availableAt
    ) {
      const date = new Date(tempRequestObj.availableAt);
      const tempDate = new Date(requestObj.availableAt);
      changedData.push({
        key: "Available At",
        oldValue: `${date.getDate()}/${
          date.getMonth() + 1
        }/${date.getFullYear()}`,
        newValue: `${tempDate.getDate()}/${
          tempDate.getMonth() + 1
        }/${tempDate.getFullYear()}`,
      });
    }

    if (requestObj.sourceType !== tempRequestObj.sourceType) {
      const sourceType = requestObj.sourceType
        ? requestObj.sourceType
        : "Not Specified";
      const tempSourceType = tempRequestObj.sourceType
        ? tempRequestObj.sourceType
        : "Not Specified";

      changedData.push({
        key: "SourceType",
        oldValue: tempSourceType,
        newValue: sourceType,
      });
    }

    if (requestObj.ownership !== tempRequestObj.ownership) {
      changedData.push({
        key: "Ownership",
        oldValue: tempRequestObj.ownership,
        newValue: requestObj.ownership,
      });
    }
    if (requestObj.exclusive !== tempRequestObj.exclusive) {
      const exclusive = requestObj.exclusive ? "Yes" : "No";
      const tempExclusive = tempRequestObj.exclusive ? "Yes" : "No";

      changedData.push({
        key: "Exclusive Property",
        oldValue: tempExclusive,
        newValue: exclusive,
      });
    }

    if (_.isEqual(requestObj.categories, tempRequestObj.categories) === false) {
      const categoryListData = filterCategoryList(categoryList);

      const categories = requestObj.categories
        .map((cat) => {
          const category = categoryListData.find((c) => c.value === cat);
          return category ? category.name : "Unknown";
        })
        .join(", ");

      const tempCategories = tempRequestObj.categories
        .map((cat) => {
          const category = categoryListData.find((c) => c.value === cat);
          return category ? category.name : "Unknown";
        })
        .join(", ");

      changedData.push({
        key: "Categories",
        oldValue: tempCategories,
        newValue: categories,
      });
    }

    if (
      requestObj.propertyInspectionStatus !==
      tempRequestObj.propertyInspectionStatus
    ) {
      const inspectionStatus = requestObj.propertyInspectionStatus
        ? requestObj.propertyInspectionStatus
        : "Not Specified";
      const tempInspectionStatus = tempRequestObj.propertyInspectionStatus
        ? tempRequestObj.propertyInspectionStatus
        : "Not Specified";

      changedData.push({
        key: "Property Inspection Status",
        oldValue: tempInspectionStatus,
        newValue: inspectionStatus,
      });
    }

    if (
      requestObj.propertyGrade !== tempRequestObj.propertyGrade &&
      requestObj.propertyGrade
    ) {
      const propertyGrade = requestObj.propertyGrade
        ? requestObj.propertyGrade
        : "Not Specified";
      const tempPropertyGrade = tempRequestObj.propertyGrade
        ? tempRequestObj.propertyGrade
        : "Not Specified";

      changedData.push({
        key: "Property Grade",
        oldValue: tempPropertyGrade,
        newValue: propertyGrade,
      });
    }

    if (requestObj.addressAssessmentNo !== tempRequestObj.addressAssessmentNo) {
      changedData.push({
        key: "Address Assessment No",
        oldValue: tempRequestObj.addressAssessmentNo
          ? tempRequestObj.addressAssessmentNo
          : "Not Specified",
        newValue: requestObj.addressAssessmentNo,
      });
    }

    if (requestObj.addressStreetName !== tempRequestObj.addressStreetName) {
      changedData.push({
        key: "Address Street",
        oldValue: tempRequestObj.addressStreetName
          ? tempRequestObj.addressStreetName
          : "Not Specified",
        newValue: requestObj.addressStreetName,
      });
    }

    if (requestObj.addressTown !== tempRequestObj.addressTown) {
      changedData.push({
        key: "Address Town",
        oldValue: tempRequestObj.addressTown
          ? tempRequestObj.addressTown
          : "Not Specified",
        newValue: requestObj.addressTown,
      });
    }

    if (requestObj.province !== tempRequestObj.province) {
      changedData.push({
        key: "Province",
        oldValue: tempRequestObj.province,
        newValue: requestObj.province,
      });
    }

    if (requestObj.district !== tempRequestObj.district) {
      changedData.push({
        key: "District",
        oldValue: tempRequestObj.district,
        newValue: requestObj.district,
      });
    }

    if (requestObj.locationCity !== tempRequestObj.locationCity) {
      changedData.push({
        key: "Location City",
        oldValue: tempRequestObj.locationCity,
        newValue: requestObj.locationCity,
      });
    }

    if (requestObj.dsDivision !== tempRequestObj.dsDivision) {
      changedData.push({
        key: "DS Division",
        oldValue: tempRequestObj.dsDivision,
        newValue: requestObj.dsDivision,
      });
    }

    if (_.isEqual(requestObj.floors, tempRequestObj.floors) === false) {
      console.log("Floors changed", requestObj.floors, tempRequestObj.floors);

      const floors = requestObj.floors
        .map((floor) => {
          return `Floor: ${floor.name}, Bedrooms: ${floor.noOfBedRooms}, Attached Bathrooms: ${floor.noOfAttachedBathrooms}, Common Bathrooms: ${floor.noOfCommonBathrooms}, ACs: ${floor.noOfACs}`;
        })
        .join(" | ");

      const tempFloors = tempRequestObj.floors
        .map((floor) => {
          return `Floor: ${floor.name}, Bedrooms: ${floor.noOfBedRooms}, Attached Bathrooms: ${floor.noOfAttachedBathrooms}, Common Bathrooms: ${floor.noOfCommonBathrooms}, ACs: ${floor.noOfACs}`;
        })
        .join(" | ");

      changedData.push({
        key: "Floors",
        oldValue: tempFloors,
        newValue: floors,
      });
    }

    if (
      _.isEqual(requestObj.application, tempRequestObj.application) === false
    ) {
      const application =
        requestObj.application.length !== 0
          ? requestObj.application
              .map((app) => {
                return (
                  applicationList.find((a) => a.value === app)?.name || app
                );
              })
              .join(",")
          : "Not Specified";

      const tempApplication =
        tempRequestObj.application.length !== 0
          ? tempRequestObj.application
              .map((app) => {
                return (
                  applicationList.find((a) => a.value === app)?.name || app
                );
              })
              .join(",")
          : "Not Specified";

      changedData.push({
        key: "Application",
        oldValue: tempApplication,
        newValue: application,
      });
    }

    if (requestObj.landAreaPerch !== tempRequestObj.landAreaPerch) {
      changedData.push({
        key: "Land Area (Perch)",
        oldValue: tempRequestObj.landAreaPerch
          ? tempRequestObj.landAreaPerch
          : "Not Specified",
        newValue: requestObj.landAreaPerch,
      });
    }

    if (requestObj.houseAreaSqft !== tempRequestObj.houseAreaSqft) {
      changedData.push({
        key: "House Area (Sqft)",
        oldValue: tempRequestObj.houseAreaSqft
          ? tempRequestObj.houseAreaSqft
          : "Not Specified",
        newValue: requestObj.houseAreaSqft,
      });
    }

    if (requestObj.condition !== tempRequestObj.condition) {
      const condition =
        conditionList.find((c) => c === requestObj.condition) ||
        "Not Specified";
      const tempCondition =
        conditionList.find((c) => c === tempRequestObj.condition) ||
        "Not Specified";

      changedData.push({
        key: "Condition",
        oldValue: tempCondition,
        newValue: condition,
      });
    }

    if (requestObj.houseDirection !== tempRequestObj.houseDirection) {
      const direction =
        directionList.find((d) => d.value === requestObj.houseDirection)
          ?.name || "Not Specified";
      const tempDirection =
        directionList.find((d) => d.value === tempRequestObj.houseDirection)
          ?.name || "Not Specified";

      changedData.push({
        key: "House Direction",
        oldValue: tempDirection,
        newValue: direction,
      });
    }

    if (requestObj.furniture !== tempRequestObj.furniture) {
      const furniture = requestObj.furniture
        ? requestObj.furniture
        : "Not Specified";
      const tempFurniture = tempRequestObj.furniture
        ? tempRequestObj.furniture
        : "Not Specified";

      changedData.push({
        key: "Furniture",
        oldValue: tempFurniture,
        newValue: furniture,
      });
    }

    if (requestObj.noOfCoveredParkings !== tempRequestObj.noOfCoveredParkings) {
      changedData.push({
        key: "Covered Parking",
        oldValue: tempRequestObj.noOfCoveredParkings
          ? tempRequestObj.noOfCoveredParkings
          : "Not Specified",
        newValue: requestObj.noOfCoveredParkings,
      });
    }

    if (
      requestObj.noOfUnCoveredParkings !== tempRequestObj.noOfUnCoveredParkings
    ) {
      changedData.push({
        key: "Parking Uncovered",
        oldValue: tempRequestObj.noOfUnCoveredParkings
          ? tempRequestObj.noOfUnCoveredParkings
          : "Not Specified",
        newValue: requestObj.noOfUnCoveredParkings,
      });
    }

    if (requestObj.accessRoad !== tempRequestObj.accessRoad) {
      const accessRoad = requestObj.accessRoad
        ? requestObj.accessRoad
        : "Not Specified";
      const tempAccessRoad = tempRequestObj.accessRoad
        ? tempRequestObj.accessRoad
        : "Not Specified";

      changedData.push({
        key: "Access Road",
        oldValue: tempAccessRoad,
        newValue: accessRoad,
      });
    }

    if (requestObj.roadWidth !== tempRequestObj.roadWidth) {
      changedData.push({
        key: "Road Width",
        oldValue: tempRequestObj.roadWidth
          ? tempRequestObj.roadWidth
          : "Not Specified",
        newValue: requestObj.roadWidth,
      });
    }

    if (requestObj.rentOrSell == "RENT") {
      if (requestObj.petsAllowed !== tempRequestObj.petsAllowed) {
        const petsAllowed = requestObj.petsAllowed ? "Yes" : "No";
        const tempPetsAllowed = tempRequestObj.petsAllowed ? "Yes" : "No";

        changedData.push({
          key: "Pets Allowed",
          oldValue: tempPetsAllowed,
          newValue: petsAllowed,
        });
      }

      if (
        requestObj.petsAllowedCondition !== tempRequestObj.petsAllowedCondition
      ) {
        changedData.push({
          key: "Conditions",
          oldValue: tempRequestObj.petsAllowedCondition
            ? tempRequestObj.petsAllowedCondition
            : "Not Specified",
          newValue: requestObj.petsAllowedCondition,
        });
      }
    }

    if (_.isEqual(requestObj.hotWater, tempRequestObj.hotWater) === false) {
      const hotWater =
        requestObj.hotWater.length > 0
          ? requestObj.hotWater.join(", ")
          : "Not Specified";
      const tempHotWater =
        tempRequestObj.hotWater.length > 0
          ? tempRequestObj.hotWater.join(", ")
          : "Not Specified";

      changedData.push({
        key: "Hot Water",
        oldValue: tempHotWater,
        newValue: hotWater,
      });
    }

    if (requestObj.electricity !== tempRequestObj.electricity) {
      const electricity = requestObj.electricity ? "Yes" : "No";
      const tempElectricity = tempRequestObj.electricity ? "Yes" : "No";
      changedData.push({
        key: "3-Phase Electricity",
        oldValue: tempElectricity,
        newValue: electricity,
      });
    }

    if (requestObj.solar !== tempRequestObj.solar) {
      const solar = requestObj.solar ? "Yes" : "No";
      const tempSolar = tempRequestObj.solar ? "Yes" : "No";
      changedData.push({
        key: "Solar Electricity",
        oldValue: tempSolar,
        newValue: solar,
      });
    }

    if (
      requestObj.solarType != null &&
      tempRequestObj.solarType &&
      _.isEqual(requestObj.solarType, tempRequestObj.solarType) === false
    ) {
      const solarType = requestObj.solarType
        ? requestObj.solarType
            .map(
              (type) =>
                solarTypeList.find((t) => t.value === type)?.name || type
            )
            .join(", ")
        : "Not Specified";
      const tempSolarType = tempRequestObj.solarType
        ? tempRequestObj.solarType
        : "Not Specified";

      changedData.push({
        key: "Solar Type",
        oldValue: tempSolarType,
        newValue: solarType,
      });
    }

    if (requestObj.solar) {
      if (requestObj.solarPowerValue !== tempRequestObj.solarPowerValue) {
        changedData.push({
          key: "Solar Power (kW)",
          oldValue: tempRequestObj.solarPowerValue
            ? tempRequestObj.solarPowerValue
            : "Not Specified",
          newValue: requestObj.solarPowerValue,
        });
      }

      if (requestObj.solarPowerType !== tempRequestObj.solarPowerType) {
        const solarPowerType = requestObj.solarPowerType
          ? requestObj.solarPowerType
          : "Not Specified";
        const tempSolarPowerType = tempRequestObj.solarPowerType
          ? tempRequestObj.solarPowerType
          : "Not Specified";

        changedData.push({
          key: "Solar Power Type",
          oldValue: tempSolarPowerType,
          newValue: solarPowerType,
        });
      }
    }

    if (_.isEqual(requestObj.views, tempRequestObj.views) === false) {
      const views =
        requestObj.views.length > 0
          ? requestObj.views.join(", ")
          : "Not Specified";
      const tempViews =
        tempRequestObj.views.length > 0
          ? tempRequestObj.views.join(", ")
          : "Not Specified";

      changedData.push({
        key: "Views",
        oldValue: tempViews,
        newValue: views,
      });
    }

    if (requestObj.yearOfConstruction !== tempRequestObj.yearOfConstruction) {
      changedData.push({
        key: "Year of Construction",
        oldValue: tempRequestObj.yearOfConstruction
          ? tempRequestObj.yearOfConstruction
          : "Not Specified",
        newValue: requestObj.yearOfConstruction,
      });
    }

    // Check for Living and Common Areas

    const livingAndCommonAreasData = requestObj.livingAndCommonAreas.filter(
      (e) => e.selected
    );
    const tempLivingAndCommonAreasData =
      tempRequestObj.livingAndCommonAreas.filter((e) => e.selected);

    if (
      _.isEqual(livingAndCommonAreasData, tempLivingAndCommonAreasData) ===
      false
    ) {
      const livingAndCommonAreas =
        livingAndCommonAreasData.length > 0
          ? livingAndCommonAreasData.map((area) => area.name).join(", ")
          : "Not Specified";
      const tempLivingAndCommonAreas =
        tempLivingAndCommonAreasData.length > 0
          ? tempLivingAndCommonAreasData.map((area) => area.name).join(", ")
          : "Not Specified";

      changedData.push({
        key: "Living and Common Areas",
        oldValue: tempLivingAndCommonAreas,
        newValue: livingAndCommonAreas,
      });
    }

    const bedroomsAndBathroomsData = requestObj.bedroomsAndBathrooms.filter(
      (e) => e.selected
    );
    const tempBedroomsAndBathroomsData =
      tempRequestObj.bedroomsAndBathrooms.filter((e) => e.selected);

    if (
      _.isEqual(bedroomsAndBathroomsData, tempBedroomsAndBathroomsData) ===
      false
    ) {
      const bedroomsAndBathrooms =
        bedroomsAndBathroomsData.length > 0
          ? bedroomsAndBathroomsData.map((area) => area.name).join(", ")
          : "Not Specified";
      const tempBedroomsAndBathrooms =
        tempBedroomsAndBathroomsData.length > 0
          ? tempBedroomsAndBathroomsData.map((area) => area.name).join(", ")
          : "Not Specified";

      changedData.push({
        key: "Bedrooms and Bathrooms",
        oldValue: tempBedroomsAndBathrooms,
        newValue: bedroomsAndBathrooms,
      });
    }

    const kitchenAndDiningData = requestObj.kitchenAndDining.filter(
      (e) => e.selected
    );
    const tempKitchenAndDiningData = tempRequestObj.kitchenAndDining.filter(
      (e) => e.selected
    );

    if (_.isEqual(kitchenAndDiningData, tempKitchenAndDiningData) === false) {
      const kitchenAndDining =
        kitchenAndDiningData.length > 0
          ? kitchenAndDiningData.map((area) => area.name).join(", ")
          : "Not Specified";
      const tempKitchenAndDining =
        tempKitchenAndDiningData.length > 0
          ? tempKitchenAndDiningData.map((area) => area.name).join(", ")
          : "Not Specified";

      changedData.push({
        key: "Kitchen and Dining",
        oldValue: tempKitchenAndDining,
        newValue: kitchenAndDining,
      });
    }

    const laundryAndStorageData = requestObj.laundryAndStorage.filter(
      (e) => e.selected
    );
    const tempLaundryAndStorageData = tempRequestObj.laundryAndStorage.filter(
      (e) => e.selected
    );

    if (_.isEqual(laundryAndStorageData, tempLaundryAndStorageData) === false) {
      const laundryAndStorage =
        laundryAndStorageData.length > 0
          ? laundryAndStorageData.map((area) => area.name).join(", ")
          : "Not Specified";
      const tempLaundryAndStorage =
        tempLaundryAndStorageData.length > 0
          ? tempLaundryAndStorageData.map((area) => area.name).join(", ")
          : "Not Specified";

      changedData.push({
        key: "Laundry and Storage",
        oldValue: tempLaundryAndStorage,
        newValue: laundryAndStorage,
      });
    }

    const staffAndServiceQuartersData =
      requestObj.staffAndServiceQuarters.filter((e) => e.selected);
    const tempStaffAndServiceQuartersData =
      tempRequestObj.staffAndServiceQuarters.filter((e) => e.selected);

    if (
      _.isEqual(
        staffAndServiceQuartersData,
        tempStaffAndServiceQuartersData
      ) === false
    ) {
      const staffAndServiceQuarters =
        staffAndServiceQuartersData.length > 0
          ? staffAndServiceQuartersData.map((area) => area.name).join(", ")
          : "Not Specified";
      const tempStaffAndServiceQuarters =
        tempStaffAndServiceQuartersData.length > 0
          ? tempStaffAndServiceQuartersData.map((area) => area.name).join(", ")
          : "Not Specified";

      changedData.push({
        key: "Staff and Service Quarters",
        oldValue: tempStaffAndServiceQuarters,
        newValue: staffAndServiceQuarters,
      });
    }

    const securityAndSafetyData = requestObj.securityAndSafety.filter(
      (e) => e.selected
    );
    const tempSecurityAndSafetyData = tempRequestObj.securityAndSafety.filter(
      (e) => e.selected
    );

    if (_.isEqual(securityAndSafetyData, tempSecurityAndSafetyData) === false) {
      const securityAndSafety =
        securityAndSafetyData.length > 0
          ? securityAndSafetyData.map((area) => area.name).join(", ")
          : "Not Specified";
      const tempSecurityAndSafety =
        tempSecurityAndSafetyData.length > 0
          ? tempSecurityAndSafetyData.map((area) => area.name).join(", ")
          : "Not Specified";

      changedData.push({
        key: "Security and Safety",
        oldValue: tempSecurityAndSafety,
        newValue: securityAndSafety,
      });
    }

    const utilityAndTechnologyData = requestObj.utilityAndTechnology.filter(
      (e) => e.selected
    );
    const tempUtilityAndTechnologyData =
      tempRequestObj.utilityAndTechnology.filter((e) => e.selected);

    if (
      _.isEqual(utilityAndTechnologyData, tempUtilityAndTechnologyData) ===
      false
    ) {
      const utilityAndTechnology =
        utilityAndTechnologyData.length > 0
          ? utilityAndTechnologyData.map((area) => area.name).join(", ")
          : "Not Specified";
      const tempUtilityAndTechnology =
        tempUtilityAndTechnologyData.length > 0
          ? tempUtilityAndTechnologyData.map((area) => area.name).join(", ")
          : "Not Specified";

      changedData.push({
        key: "Utility and Technology",
        oldValue: tempUtilityAndTechnology,
        newValue: utilityAndTechnology,
      });
    }

    const outdoorAndInfrastructureData =
      requestObj.outdoorAndInfrastructure.filter((e) => e.selected);
    const tempOutdoorAndInfrastructureData =
      tempRequestObj.outdoorAndInfrastructure.filter((e) => e.selected);

    if (
      _.isEqual(
        outdoorAndInfrastructureData,
        tempOutdoorAndInfrastructureData
      ) === false
    ) {
      const outdoorAndInfrastructure =
        outdoorAndInfrastructureData.length > 0
          ? outdoorAndInfrastructureData.map((area) => area.name).join(", ")
          : "Not Specified";
      const tempOutdoorAndInfrastructure =
        tempOutdoorAndInfrastructureData.length > 0
          ? tempOutdoorAndInfrastructureData.map((area) => area.name).join(", ")
          : "Not Specified";

      changedData.push({
        key: "Outdoor and Infrastructure",
        oldValue: tempOutdoorAndInfrastructure,
        newValue: outdoorAndInfrastructure,
      });
    }

    const additionalFeaturesData = requestObj.additionalFeatures.filter(
      (e) => e.selected
    );
    const tempAdditionalFeaturesData = tempRequestObj.additionalFeatures.filter(
      (e) => e.selected
    );

    if (
      _.isEqual(additionalFeaturesData, tempAdditionalFeaturesData) === false
    ) {
      const additionalFeatures =
        additionalFeaturesData.length > 0
          ? additionalFeaturesData.map((area) => area.name).join(", ")
          : "Not Specified";
      const tempAdditionalFeatures =
        tempAdditionalFeaturesData.length > 0
          ? tempAdditionalFeaturesData.map((area) => area.name).join(", ")
          : "Not Specified";

      changedData.push({
        key: "Additional Features",
        oldValue: tempAdditionalFeatures,
        newValue: additionalFeatures,
      });
    }

    if (requestObj.rentOrSell == "SELL") {
      if (
        !requestObj.sellInformation.includeManagementFee &&
        requestObj.outdoorAndInfrastructure &&
        requestObj.outdoorAndInfrastructure.find(
          (e) => e.name == "Gated Community"
        ) &&
        requestObj.outdoorAndInfrastructure.find(
          (e) => e.name == "Gated Community"
        ).selected
      ) {
        if (
          requestObj.sellInformation.managementFeeFormatted !==
          tempRequestObj.sellInformation.managementFeeFormatted
        ) {
          changedData.push({
            key: "Management Fee Amount",
            oldValue: tempRequestObj.sellInformation.managementFeeFormatted
              ? tempRequestObj.sellInformation.managementFeeFormatted
              : "Not Specified",
            newValue: requestObj.sellInformation.managementFeeFormatted,
          });
        }

        if (
          requestObj.sellInformation.managementFeeType !==
          tempRequestObj.sellInformation.managementFeeType
        ) {
          const managementFeeType = requestObj.sellInformation.managementFeeType
            ? requestObj.sellInformation.managementFeeType
            : "Not Specified";
          const tempManagementFeeType = tempRequestObj.sellInformation
            .managementFeeType
            ? tempRequestObj.sellInformation.managementFeeType
            : "Not Specified";

          changedData.push({
            key: "Management Fee Type",
            oldValue: tempManagementFeeType,
            newValue: managementFeeType,
          });
        }
      }

      if (
        requestObj.sellInformation.priceFormatted !==
        tempRequestObj.sellInformation.priceFormatted
      ) {
        changedData.push({
          key: "Price",
          oldValue: tempRequestObj.sellInformation.priceFormatted
            ? tempRequestObj.sellInformation.priceFormatted
            : "Not Specified",
          newValue: requestObj.sellInformation.priceFormatted,
        });
      }

      if (
        requestObj.sellInformation.negotiable !==
        tempRequestObj.sellInformation.negotiable
      ) {
        const negotiable = requestObj.sellInformation.negotiable ? "Yes" : "No";
        const tempNegotiable = tempRequestObj.sellInformation.negotiable
          ? "Yes"
          : "No";

        changedData.push({
          key: "Price Negotiable",
          oldValue: tempNegotiable,
          newValue: negotiable,
        });
      }

      if (
        requestObj.sellInformation.currencyType !==
        tempRequestObj.sellInformation.currencyType
      ) {
        const currencyType = requestObj.sellInformation.currencyType
          ? requestObj.sellInformation.currencyType
          : "Not Specified";
        const tempCurrencyType = tempRequestObj.sellInformation.currencyType
          ? tempRequestObj.sellInformation.currencyType
          : "Not Specified";

        changedData.push({
          key: "Currency Type",
          oldValue: tempCurrencyType,
          newValue: currencyType,
        });
      }

      if (
        requestObj.sellInformation.currencyValueFormatted !==
        tempRequestObj.sellInformation.currencyValueFormatted
      ) {
        changedData.push({
          key: "Currency Value",
          oldValue: tempRequestObj.sellInformation.currencyValueFormatted
            ? tempRequestObj.sellInformation.currencyValueFormatted
            : "Not Specified",
          newValue: requestObj.sellInformation.currencyValueFormatted,
        });
      }
    }

    if (requestObj.sameAsOwner !== tempRequestObj.sameAsOwner) {
      const sameAsOwner = requestObj.sameAsOwner ? "Yes" : "No";
      const tempSameAsOwner = tempRequestObj.sameAsOwner ? "Yes" : "No";

      changedData.push({
        key: "Contact Person Details for Inspection : Same as Owner",
        oldValue: tempSameAsOwner,
        newValue: sameAsOwner,
      });
    }

    if (requestObj.keyIsAvailable !== tempRequestObj.keyIsAvailable) {
      const requestObjkeyIsAvailable = requestObj.requestObjkeyIsAvailable
        ? "Yes"
        : "Not Specified";
      const tempRequestObjkeyIsAvailable = tempRequestObj.tempRequestObjkeyIsAvailable
        ? "Yes"
        : "Not Specified";

      changedData.push({
        key: "Contact Person Details for Inspection : Key is With Us",
        oldValue: tempRequestObjkeyIsAvailable,
        newValue: requestObjkeyIsAvailable,
      });
    }

    if (
      requestObj.unaccompaniedViewingPermitted !==
      tempRequestObj.unaccompaniedViewingPermitted
    ) {
      changedData.push({
        key: "Contact Person Name for Inspection : Unaccompanied Viewing Permitted",
        oldValue: tempRequestObj.unaccompaniedViewingPermitted
          ? "Yes"
          : "Not Specified",
        newValue: requestObj.unaccompaniedViewingPermitted
          ? "Yes"
          : "Not Specified",
      });
    }

    if (
      requestObj.inspectionPersonName !== tempRequestObj.inspectionPersonName
    ) {
      changedData.push({
        key: "Contact Person Name for Inspection",
        oldValue: tempRequestObj.inspectionPersonName
          ? tempRequestObj.inspectionPersonName
          : "Not Specified",
        newValue: requestObj.inspectionPersonName,
      });
    }

    if (
      requestObj.inspectionPersonContact !==
      tempRequestObj.inspectionPersonContact
    ) {
      changedData.push({
        key: "Contact Person Contact for Inspection",
        oldValue: tempRequestObj.inspectionPersonContact
          ? tempRequestObj.inspectionPersonContact
          : "Not Specified",
        newValue: requestObj.inspectionPersonContact,
      });
    }

    if (
      requestObj.inspectionInstruction !== tempRequestObj.inspectionInstruction
    ) {
      changedData.push({
        key: "Contact Person Instruction for Inspection",
        oldValue: tempRequestObj.inspectionInstruction
          ? tempRequestObj.inspectionInstruction
          : "Not Specified",
        newValue: requestObj.inspectionInstruction,
      });
    }

    if (_.isEqual(requestObj.landmarks, tempRequestObj.landmarks) === false) {
      const landmarks =
        requestObj.landmarks.length > 0
          ? requestObj.landmarks
              .map((landmark) => `${landmark.name} : ${landmark.distance}`)
              .join(", ")
          : "Not Specified";
      const tempLandmarks =
        tempRequestObj.landmarks.length > 0
          ? tempRequestObj.landmarks
              .map((landmark) => `${landmark.name} : ${landmark.distance}`)
              .join(", ")
          : "Not Specified";

      changedData.push({
        key: "Landmarks",
        oldValue: tempLandmarks,
        newValue: landmarks,
      });
    }

    if (_.isEqual(requestObj.towns, tempRequestObj.towns) === false) {
      const towns =
        requestObj.towns.length > 0
          ? requestObj.towns
              .map((town) => `${town.name} : ${town.distance}`)
              .join(", ")
          : "Not Specified";
      const tempTowns =
        tempRequestObj.towns.length > 0
          ? tempRequestObj.towns
              .map((town) => `${town.name} : ${town.distance}`)
              .join(", ")
          : "Not Specified";

      changedData.push({
        key: "Towns",
        oldValue: tempTowns,
        newValue: towns,
      });
    }

    if (_.isEqual(requestObj.busStops, tempRequestObj.busStops) === false) {
      const busStops =
        requestObj.busStops.length > 0
          ? requestObj.busStops
              .map((busStop) => `${busStop.name} : ${busStop.distance}`)
              .join(", ")
          : "Not Specified";
      const tempBusStops =
        tempRequestObj.busStops.length > 0
          ? tempRequestObj.busStops
              .map((busStop) => `${busStop.name} : ${busStop.distance}`)
              .join(", ")
          : "Not Specified";

      changedData.push({
        key: "Bus Stops",
        oldValue: tempBusStops,
        newValue: busStops,
      });
    }

    if (
      _.isEqual(requestObj.railwayStations, tempRequestObj.railwayStations) ===
      false
    ) {
      const railwayStations =
        requestObj.railwayStations.length > 0
          ? requestObj.railwayStations
              .map((stations) => `${stations.name} : ${stations.distance}`)
              .join(", ")
          : "Not Specified";
      const tempRailwayStations =
        tempRequestObj.railwayStations.length > 0
          ? tempRequestObj.railwayStations
              .map((stations) => `${stations.name} : ${stations.distance}`)
              .join(", ")
          : "Not Specified";

      changedData.push({
        key: "Railway Stations",
        oldValue: tempRailwayStations,
        newValue: railwayStations,
      });
    }
    if (
      _.isEqual(requestObj.metroStations, tempRequestObj.metroStations) ===
      false
    ) {
      const metroStations =
        requestObj.metroStations.length > 0
          ? requestObj.metroStations
              .map((stations) => `${stations.name} : ${stations.distance}`)
              .join(", ")
          : "Not Specified";
      const tempMetroStations =
        tempRequestObj.metroStations.length > 0
          ? tempRequestObj.metroStations
              .map((stations) => `${stations.name} : ${stations.distance}`)
              .join(", ")
          : "Not Specified";

      changedData.push({
        key: "Metro Stations",
        oldValue: tempMetroStations,
        newValue: metroStations,
      });
    }

    if (
      requestObj.uniqueSellingProposition !==
      tempRequestObj.uniqueSellingProposition
    ) {
      changedData.push({
        key: "Unique Selling Proposition",
        oldValue: tempRequestObj.uniqueSellingProposition
          ? tempRequestObj.uniqueSellingProposition
          : "Not Specified",
        newValue: requestObj.uniqueSellingProposition,
      });
    }

    if (
      requestObj.technicalBrandedFeatures !==
      tempRequestObj.technicalBrandedFeatures
    ) {
      changedData.push({
        key: "Technical Branded Features",
        oldValue: tempRequestObj.technicalBrandedFeatures
          ? tempRequestObj.technicalBrandedFeatures
          : "Not Specified",
        newValue: requestObj.technicalBrandedFeatures,
      });
    }

    if (
      requestObj.aestheticDesignFeatures !==
      tempRequestObj.aestheticDesignFeatures
    ) {
      changedData.push({
        key: "Aesthetic Design Features",
        oldValue: tempRequestObj.aestheticDesignFeatures
          ? tempRequestObj.aestheticDesignFeatures
          : "Not Specified",
        newValue: requestObj.aestheticDesignFeatures,
      });
    }

    if (
      requestObj.inspectionArrangements !==
      tempRequestObj.inspectionArrangements
    ) {
      changedData.push({
        key: "Inspection Arrangements",
        oldValue: tempRequestObj.inspectionArrangements
          ? tempRequestObj.inspectionArrangements
          : "Not Specified",
        newValue: requestObj.inspectionArrangements,
      });
    }

    if (
      requestObj.data.promotionItems &&
      requestObj.data.promotionItems.length > 0 &&
      tempRequestObj.promotionItems &&
      tempRequestObj.promotionItems.length > 0
    ) {
      if (
        _.isEqual(requestObj.promotionItems, tempRequestObj.promotionItems) ===
        false
      ) {
        const promotionItems = requestObj.promotionItems
          .map((item) => item.name)
          .join(", ");
        const tempPromotionItems = tempRequestObj.promotionItems
          .map((item) => item.name)
          .join(", ");

        changedData.push({
          key: "Promotion Items",
          oldValue: tempPromotionItems,
          newValue: promotionItems,
        });
      }
    }

    if (requestObj.description !== tempRequestObj.description) {
      changedData.push({
        key: "Description",
        oldValue: tempRequestObj.description
          ? tempRequestObj.description
          : "Not Specified",
        newValue: requestObj.description,
      });
    }

    return changedData;
  }

  validateApartment(requestObj, tempRequestObj, validationConfig) {
    const { categoryList = [] } = validationConfig;

    categoryList;
    requestObj, tempRequestObj;
  }

  validateLand(requestObj, tempRequestObj, validationConfig) {
    const {
      filterCategoryList = (categories) => categories,
      applicationList = [],
      conditionList = [],
      directionList = [],
      solarTypeList = [],
      categoryList = [],
    } = validationConfig;

    const changedData = [];

    categoryList, filterCategoryList, applicationList, conditionList, directionList, solarTypeList;

    if (
      tempRequestObj.availableAt != 0 &&
      requestObj.availableAt !== 0 &&
      requestObj.availableAt !== tempRequestObj.availableAt
    ) {
      const date = new Date(tempRequestObj.availableAt);
      const tempDate = new Date(requestObj.availableAt);
      changedData.push({
        key: "Available At",
        oldValue: `${date.getDate()}/${
          date.getMonth() + 1
        }/${date.getFullYear()}`,
        newValue: `${tempDate.getDate()}/${
          tempDate.getMonth() + 1
        }/${tempDate.getFullYear()}`,
      });
    }


    if (requestObj.sourceType !== tempRequestObj.sourceType) {
      const sourceType = requestObj.sourceType
        ? requestObj.sourceType
        : "Not Specified";
      const tempSourceType = tempRequestObj.sourceType
        ? tempRequestObj.sourceType
        : "Not Specified";

      changedData.push({
        key: "SourceType",
        oldValue: tempSourceType,
        newValue: sourceType,
      });
    }

     if (requestObj.ownership !== tempRequestObj.ownership) {
      changedData.push({
        key: "Seller Status",
        oldValue: tempRequestObj.ownership,
        newValue: requestObj.ownership,
      });
    }

    if (requestObj.exclusive !== tempRequestObj.exclusive) {
      const exclusive = requestObj.exclusive ? "Yes" : "No";
      const tempExclusive = tempRequestObj.exclusive ? "Yes" : "No";

      changedData.push({
        key: "Exclusive Property",
        oldValue: tempExclusive,
        newValue: exclusive,
      });
    }


    if (_.isEqual(requestObj.categories, tempRequestObj.categories) === false) {
      const categoryListData = filterCategoryList(categoryList);

      const categories = requestObj.categories
        .map((cat) => {
          const category = categoryListData.find((c) => c.value === cat);
          return category ? category.name : "Unknown";
        })
        .join(", ");

      const tempCategories = tempRequestObj.categories
        .map((cat) => {
          const category = categoryListData.find((c) => c.value === cat);
          return category ? category.name : "Unknown";
        })
        .join(", ");

      changedData.push({
        key: "Categories",
        oldValue: tempCategories,
        newValue: categories,
      });
    }

    if(requestObj.recommended !== tempRequestObj.recommended) {
      const recommended = requestObj.recommended ? "Yes" : "No";
      const tempRecommended = tempRequestObj.recommended ? "Yes" : "No";

      changedData.push({
        key: "Recommended",
        oldValue: tempRecommended,
        newValue: recommended,
      });
    }

    if (
      requestObj.propertyInspectionStatus !==
      tempRequestObj.propertyInspectionStatus
    ) {
      const inspectionStatus = requestObj.propertyInspectionStatus
        ? requestObj.propertyInspectionStatus
        : "Not Specified";
      const tempInspectionStatus = tempRequestObj.propertyInspectionStatus
        ? tempRequestObj.propertyInspectionStatus
        : "Not Specified";

      changedData.push({
        key: "Property Inspection Status",
        oldValue: tempInspectionStatus,
        newValue: inspectionStatus,
      });
    }

    if (
      requestObj.propertyGrade !== tempRequestObj.propertyGrade &&
      requestObj.propertyGrade
    ) {
      const propertyGrade = requestObj.propertyGrade
        ? requestObj.propertyGrade
        : "Not Specified";
      const tempPropertyGrade = tempRequestObj.propertyGrade
        ? tempRequestObj.propertyGrade
        : "Not Specified";

      changedData.push({
        key: "Property Grade",
        oldValue: tempPropertyGrade,
        newValue: propertyGrade,
      });
    }

    if(requestObj.addressAssessmentNo !== tempRequestObj.addressAssessmentNo) {
      changedData.push({
        key: "Assessment Number",
        oldValue: tempRequestObj.addressAssessmentNo
          ? tempRequestObj.addressAssessmentNo
          : "Not Specified",
        newValue: requestObj.addressAssessmentNo,
      });
    }

    if(requestObj.addressStreetName !== tempRequestObj.addressStreetName) {
      changedData.push({
        key: "Street Name",
        oldValue: tempRequestObj.addressStreetName
          ? tempRequestObj.addressStreetName
          : "Not Specified",
        newValue: requestObj.addressStreetName,
      });
    }

    if(requestObj.addressTown !== tempRequestObj.addressTown) {
      changedData.push({
        key: "Town",
        oldValue: tempRequestObj.addressTown
          ? tempRequestObj.addressTown
          : "Not Specified",
        newValue: requestObj.addressTown,
      });
    }

    if(requestObj.dsDivision !== tempRequestObj.dsDivision) {
      changedData.push({
        key: "Local Authority Area",
        oldValue: tempRequestObj.dsDivision
          ? tempRequestObj.dsDivision
          : "Not Specified",
        newValue: requestObj.dsDivision,
      });
    }

    if(requestObj.approvedSurveyPlan !== tempRequestObj.approvedSurveyPlan) {
      const approvedSurveyPlan = requestObj.approvedSurveyPlan
        ? requestObj.approvedSurveyPlan
        : "Not Specified";
      const tempApprovedSurveyPlan = tempRequestObj.approvedSurveyPlan
        ? tempRequestObj.approvedSurveyPlan
        : "Not Specified";

      changedData.push({
        key: "Approved Survey Plan",
        oldValue: tempApprovedSurveyPlan,
        newValue: approvedSurveyPlan,
      });
    }

    if(requestObj.approvedDate !== tempRequestObj.approvedDate) {
      const date = new Date(tempRequestObj.approvedDate);
      const tempDate = new Date(requestObj.approvedDate);
      changedData.push({
        key: "Approved Date",
        oldValue: `${date.getDate()}/${
          date.getMonth() + 1
        }/${date.getFullYear()}`,
        newValue: `${tempDate.getDate()}/${
          tempDate.getMonth() + 1
        }/${tempDate.getFullYear()}`,
      });
    }

    if(requestObj.permittedUse !== tempRequestObj.permittedUse) {
      const permittedUse = requestObj.permittedUse
        ? requestObj.permittedUse
        : "Not Specified";
      const tempPermittedUse = tempRequestObj.permittedUse
        ? tempRequestObj.permittedUse
        : "Not Specified";

      changedData.push({
        key: "Permitted Use",
        oldValue: tempPermittedUse,
        newValue: permittedUse,
      });
    }

    if(requestObj.landAreaPerch !== tempRequestObj.landAreaPerch) {
      changedData.push({
        key: "Land Area (Perches)",
        oldValue: tempRequestObj.landAreaPerch
          ? tempRequestObj.landAreaPerch
          : "Not Specified",
        newValue: requestObj.landAreaPerch,
      });
    }

    if(requestObj.rentOrSell == 'SELL'){
      if(requestObj.pricePerPerchFormatted !== tempRequestObj.pricePerPerchFormatted) {
        changedData.push({
          key: "Price Per Perch",
          oldValue: tempRequestObj.pricePerPerchFormatted
            ? tempRequestObj.pricePerPerchFormatted
            : "Not Specified",
          newValue: requestObj.pricePerPerchFormatted,
        });
      }

      if(requestObj.totalValueFormatted !== tempRequestObj.totalValueFormatted) {
        changedData.push({
          key: "Total Value",
          oldValue: tempRequestObj.totalValueFormatted
            ? tempRequestObj.totalValueFormatted
            : "Not Specified",
          newValue: requestObj.totalValueFormatted,
        });
      }
    }

    // CHanged
    if(requestObj.landShape !== tempRequestObj.landShape) {
      const landShape = requestObj.landShape
        ? requestObj.landShape
        : "Not Specified";
      const tempLandShape = tempRequestObj.landShape
        ? tempRequestObj.landShape
        : "Not Specified";

      changedData.push({
        key: "Land Shape",
        oldValue: tempLandShape,
        newValue: landShape,
      });
    }

    if(requestObj.direction !== tempRequestObj.direction) {
      const direction = requestObj.direction
        ? requestObj.direction
        : "Not Specified";
      const tempDirection = tempRequestObj.direction
        ? tempRequestObj.direction
        : "Not Specified";

      changedData.push({
        key: "Direction",
        oldValue: tempDirection,
        newValue: direction,
      });
    }

    if(requestObj.soilCondition !== tempRequestObj.soilCondition) {
      const soilCondition = requestObj.soilCondition
        ? requestObj.soilCondition
        : "Not Specified";
      const tempSoilCondition = tempRequestObj.soilCondition
        ? tempRequestObj.soilCondition
        : "Not Specified";

      changedData.push({
        key: "Soil Condition",
        oldValue: tempSoilCondition,
        newValue: soilCondition,
      });
    }

    if(requestObj.accessRoad !== tempRequestObj.accessRoad) {
      const accessRoad = requestObj.accessRoad
        ? requestObj.accessRoad
        : "Not Specified";
      const tempAccessRoad = tempRequestObj.accessRoad
        ? tempRequestObj.accessRoad
        : "Not Specified";

      changedData.push({
        key: "Road Condition",
        oldValue: tempAccessRoad,
        newValue: accessRoad,
      });
    }

    if(requestObj.roadWidth !== tempRequestObj.roadWidth) {
      changedData.push({
        key: "Road Width",
        oldValue: tempRequestObj.roadWidth
          ? tempRequestObj.roadWidth
          : "Not Specified",
        newValue: requestObj.roadWidth,
      });
    }




    return changedData;

  }
}

export default PropertyValidation;
