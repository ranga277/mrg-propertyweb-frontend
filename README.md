mrg-smsa2p-frontend



# business account list

`/client/list`

### Input [POST]

```
{
    filter: {},
}
```

### Output

```
[
    {
        businessName: "",
        industryType: "",
        financialType: "",
        mobileNumber: "",
        rateCard: "",
        systemAdminCount : "",
    }
]
```


# business account count

### Input [POST]

`/client/count`

```
{
    filter: {},
}
```

### Output

```
{
    count: 0
}
```

# business account create

### Input [POST]

`/client/`

```
{
    businessName: "",
    representativeName: "",
    businessAddress: "",
    financialType: "", // prepaid, postpaid
    mobileNumber: "",
    vatRegistrationNumber: "",
    status: "", // active, inactive
    userType: "", // transactional, promotional
}
```

### Output

```
{
    id: "",
    businessName: "",
    representativeName: "",
    businessAddress: "",
    financialType: "", // prepaid, postpaid
    mobileNumber: "",
    vatRegistrationNumber: "",
    status: "", // active, inactive
    userType: "", // transactional, promotional
}
```

# business account update

### Input [PUT]

`/client/{id}`

```
{
    businessName: "",
    representativeName: "",
    businessAddress: "",
    financialType: "", // prepaid, postpaid
    mobileNumber: "",
    vatRegistrationNumber: "",
    status: "", // active, inactive
    userType: "", // transactional, promotional
}
```

### Output

```
{
    id: "",
    businessName: "",
    representativeName: "",
    businessAddress: "",
    financialType: "", // prepaid, postpaid
    mobileNumber: "",
    vatRegistrationNumber: "",
    status: "", // active, inactive
    userType: "", // transactional, promotional
}
```

# business account get

### Input [GET]

`/client/{id}`


### Output

```
{
    id: "",
    businessName: "",
    representativeName: "",
    businessAddress: "",
    financialType: "", // prepaid, postpaid
    mobileNumber: "",
    vatRegistrationNumber: "",
    status: "", // active, inactive
    userType: "", // transactional, promotional
}
```

# business account sys admin user create

### Input [POST]

`/client/{}/user/`

```
{
    userName: "",
    email: "",
    password: "",
    mobileNumber: "",
    otherRoles: "", // approver, approver and inputer
}

```

### Output

```
{
    id: "",
    userName: "",
    email: "",
    password: "",
    mobileNumber: "",
    otherRoles: "", // approver, approver and inputer
}
```

# business account sys admin user update

`/client/{id}/user/{userId}`

### Input [PUT]

```
{
    userName: "",
    email: "",
    mobileNumber: "",
    otherRoles: "", // approver, approver and inputer
}

```

### Output

```
{
    id: "",
    userName: "",
    email: "",
    mobileNumber: "",
    otherRoles: "", // approver, approver and inputer
}
```

# business account sys admin user remove

### Input [DELETE]
`/client/{id}/user/{userId}`

### Output

```
```

# business account sys admin user list

### Input [POST]

`/client/{id}/user/list`

```
{
    filter: {},
}
```

### Output

```
[
    {
        id: "",
        userName: "",
        email: "",
        mobileNumber: "",
        accountType: "", // system admin
        otherRoles: "", // approver, approver and inputer
    }
]
```

# business account sys admin user count

### Input [POST]

`/client/{id}/user/count`

```
{
    filter: {},
}
```

### Output

```
{
    count: 0
}
```

# business account sys admin user get

### Input [GET]

`/client/{id}/user/{userId}`

### Output

```
{
    id: "",
    userName: "",
    email: "",
    mobileNumber: "",
    accountType: "", // system admin
    otherRoles: "", // approver, approver and inputer
}
```
