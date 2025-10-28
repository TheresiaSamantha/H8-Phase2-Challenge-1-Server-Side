[![Open in Visual Studio Code](https://classroom.github.com/assets/open-in-vscode-2e0aaae1b6195c2367325f4f02e2d04e9abb55f0b24a779b69b11b9e10269abc.svg)](https://classroom.github.com/online_ide?assignment_repo_id=21304103&assignment_repo_type=AssignmentRepo)

# P2-Challenge-1 (Server Side)

> Tuliskan API Docs kamu di sini

# Endpoints

List of available endpoints:

- `POST /register`
- `POST /login`

Routes below need authentication:

- `GET /cuisines`
- `GET /cuisines/:id`
- `POST /cuisines`
- `GET /category`
- `GET /category/:id`
- `POST /category`

Routes below need authorization:

> The request user should be an admin

- `DELETE /cuisines/:id`
- `PUT /cuisines/:id`
- `DELETE /category/:id`
- `PUT /category/:id`

# 3. GET /cuisines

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
  "AuthorId": "number"
}
```

_Response (500 - Internal Server Error)_

```json
{
  "message": "Internal Server Error"
}
```

&nbsp;
