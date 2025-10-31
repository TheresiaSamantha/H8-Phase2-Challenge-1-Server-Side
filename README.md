[![Open in Visual Studio Code](https://classroom.github.com/assets/open-in-vscode-2e0aaae1b6195c2367325f4f02e2d04e9abb55f0b24a779b69b11b9e10269abc.svg)](https://classroom.github.com/online_ide?assignment_repo_id=21304103&assignment_repo_type=AssignmentRepo)

# P2-Challenge-1 (Server Side)

> Tuliskan API Docs kamu di sini

## Endpoints

List of available endpoints:

- `POST /login`
- `GET /pub/cuisines`
- `GET /pub/cuisines/:id`

Routes below need authentication:

- `GET /cuisines`
- `GET /cuisines/:id`
- `POST /cuisines`
- `GET /category`
- `POST /category`
- `PU /category`

Routes below need authorization:

> The request user should be an admin

- `POST /add-user`

Routes below need authorization:

> The request user should be an admin and user owner

- `PUT /cuisines/:id`
- `DELETE /cuisines/:id`

## 1. POST /add-user

Description:

- Mendaftarkan staff baru

Request:

- body:

```json
{
  "email": "string",
  "password": "string",
  "userName": "string"
}
```

_Response (201 - Created)_

```json
{
  "message": "Add User Success",
  "data": { "id": "number", "email": "string" }
}
```

_Response (400 - Bad Request)_

```json
{
  "message": [
    "User Name is required!",
    "Email already registered",
    "Email is required",
    "Email format is invalid",
    "Password is required!",
    "Password min 5 characters"
  ]
}
```

_Response (500 - Internal Server Error)_

```json
{
  "message": "Internal Server Error"
}
```

&nbsp;

## 2. POST /login

Description:

- Login into the system

Request:

- body:

```json
{
  "email": "string",
  "password": "string"
}
```

_Response (200 - OK)_

```json
{
  "message": "Login Success",
  "access_token": "Bearer <access_token>"
}
```

_Response (400 - Bad Request)_

```json
{
  "message": "Invalid email/password"
}
```

_Response (500 - Internal Server Error)_

```json
{
  "message": "Internal Server Error"
}
```

&nbsp;

## 3. GET pub/cuisines

Description:

- Get semua data dari table Cuisines

_Response (200 - OK)_

```json
{
  "id": "number",
  "name": "string",
  "description": "string",
  "price": "number",
  "imgUrl": "string",
  "CategoryId": "number",
  "AuthorId": "number",
  "createdAt": "date",
  "updatedAt": "date"
}
```

_Response (500 - Internal Server Error)_

```json
{
  "message": "Internal Server Error"
}
```

&nbsp;

## 4. GET pub/cuisines/:id

Description:

- Get satu data dari table Cuisines berdasarkan id yang dicari

_Response (200 - OK)_

```json
{
  "id": "number",
  "name": "string",
  "description": "string",
  "price": "number",
  "imgUrl": "string",
  "CategoryId": "number",
  "AuthorId": "number",
  "createdAt": "date",
  "updatedAt": "date"
}
```

_Response (500 - Internal Server Error)_

```json
{
  "message": "Internal Server Error"
}
```

&nbsp;

## 5. GET /cuisines

Description:

- Get semua data dari table Cuisines dan detail author nya

Request:

- headers:

```json
{
  "Authorization": "Bearer <access_token>"
}
```

_Response (200 - OK)_

```json
{
  "id": "number",
  "name": "string",
  "description": "string",
  "price": "number",
  "imgUrl": "string",
  "CategoryId": "number",
  "createdAt": "date",
  "updatedAt": "date",
  "AuthorId": "number",
  "User": {
    "id": "number",
    "userName": "string",
    "email": "string",
    "role": "string",
    "phoneNumber": "string",
    "address": "string",
    "createdAt": "date",
    "updatedAt": "date"
  }
}
```

_Response (500 - Internal Server Error)_

```json
{
  "message": "Internal Server Error"
}
```

&nbsp;

## 6. GET /cuisines/:id

Description:

- Get data dari table Cuisines dan detail author nya berdasarkan id yang dicari

Request:

- headers:

```json
{
  "Authorization": "Bearer <access_token>"
}
```

_Response (200 - OK)_

```json
{
  "id": "number",
  "name": "string",
  "description": "string",
  "price": "number",
  "imgUrl": "string",
  "CategoryId": "number",
  "createdAt": "date",
  "updatedAt": "date",
  "AuthorId": "number",
  "User": {
    "id": "number",
    "userName": "string",
    "email": "string",
    "role": "string",
    "phoneNumber": "string",
    "address": "string",
    "createdAt": "date",
    "updatedAt": "date"
  }
}
```

_Response (500 - Internal Server Error)_

```json
{
  "message": "Internal Server Error"
}
```

&nbsp;

## 7. GET /category

Description:

- Get semua data dari table Categories

Request:

- headers:

```json
{
  "Authorization": "Bearer <access_token>"
}
```

_Response (200 - OK)_

```json
{
  "id": "number",
  "name": "string",
  "createdAt": "date",
  "updatedAt": "date"
}
```

_Response (500 - Internal Server Error)_

```json
{
  "message": "Internal Server Error"
}
```

&nbsp;
