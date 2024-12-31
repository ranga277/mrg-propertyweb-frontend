export const UserRoleEnums = {
    SUPER_ADMIN: "SUPER_ADMIN",
    CEO: "CEO",
    MANAGER: "MANAGER",
    STAFF: "STAFF_GENERAL",
    TC: "TC",
    BDE: "BDE",
    FRANCHISEE: "FRANCHISEE",
    DATA_ENTRY: "DATA_ENTRY"
};


export const CommunicationTrailStateEnums = {
    SELLER: "Seller",
    BUYER: "Buyer",
    SELF: "Self",

    CLOSE: "Close",
    LINK: "Link",
    OFFER: "Offer",
    VISIT: "Visit",
    OFFER_ACCEPT: "Offer Accept",
    OFFER_DECLINE: "Offer Decline",
    PROMO: "Promo",
}

export const PropertyTypeEnums = {
    LAND: "LAND",
    HOUSE: "HOUSE",
    COMMERCIAL_PROPERTY: "COMMERCIAL_PROPERTY",
    APARTMENT: "APARTMENT"
}

export const FilteringOperators = {
    CONTAINS: 'CONTAINS',
    EQUAL: 'EQUAL',
    NOT_EQUAL: 'NOT_EQUAL',
    STRING_EQUAL: 'STRING_EQUAL',
    STRING_NOT_EQUAL: 'STRING_NOT_EQUAL',
    LESS_THAN: 'LESS_THAN',
    GREATER_THAN: 'GREATER_THAN',
    CUSTOM: "CUSTOM"
}

export const StaffTypesEnums = {
    BDE: 'BDE',
    TRANS_COORDINATOR: 'TRANS_COORDINATOR',
}

export const DocumentStatusEnums = {
    NEW: 'NEW',
    ACCEPTED: 'ACCEPTED',
    REJECTED: 'REJECTED'
}

export const SellerStatusEnums = {
    REGISTERED: 'REGISTERED',
    ACTIVE: 'ACTIVE',
    ACTIVE_SELLER: 'ACTIVE_SELLER',
    INACTIVE: 'INACTIVE',
    DELETED: 'DELETED'
}

export const BuyerStatusEnums = {
    REGISTERED: 'REGISTERED',
    ACTIVE: 'ACTIVE',
    BUYER_ENGAGED: 'BUYER_ENGAGED',
    INACTIVE: 'INACTIVE',
    DELETED: 'DELETED'
}

export const AgentStatusEnums = {
    REGISTERED: 'REGISTERED',
    ACTIVE_F_L1: 'ACTIVE_F_L1',
    ACTIVE_F_L2: 'ACTIVE_F_L2',
    AGREEMENT_TERMINATED: 'AGREEMENT_TERMINATED',
    NEW_AGREEMENT_SIGNED: 'NEW_AGREEMENT_SIGNED',
    INACTIVE: 'INACTIVE',
    DELETED: 'DELETED'
}

export const StaffStatusEnums = {
    REGISTERED: 'REGISTERED',
    ACTIVE: 'ACTIVE',
    INACTIVE: 'INACTIVE',
    DELETED: 'DELETED',
    RETIRE: 'RETIRE',
    REMOVE_FROM_SERVICE: 'REMOVE_FROM_SERVICE'
}

export const PropertyStatusEnums = {
    REGISTERED: 'REGISTERED',
    TRANSACTION_PENDING: 'TRANSACTION_PENDING',
    SOLD: 'SOLD',
    INACTIVE: 'INACTIVE',
    READY_TO_SELL: 'READY_TO_SELL',
    TRANSACTION_COMPLETED: 'TRANSACTION_COMPLETED',
    PENDING: 'PENDING',
    SALE_CONFIRMED: 'SALE_CONFIRMED',
    BUYER_DECLINED: 'BUYER_DECLINED',
    DELETED: 'DELETED',
}

export const ShareInterestStatusEnums = {
    NEW: 'NEW',
    INTERESTED: 'INTERESTED',
    NOT_INTERESTED: 'NOT_INTERESTED'
}