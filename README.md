# Cabinet Configurator API

NestJS backend for a parametric cabinet configurator prototype.

## API Endpoint

`POST /cabinet/calculate`

### Sample Request

```json
{
  "projectName": "Base Cabinet A",
  "width": 800,
  "height": 720,
  "depth": 560,
  "boardThickness": 16
}
```

### Sample Response

```json
{
  "projectName": "Base Cabinet A",
  "dimensions": {
    "width": 800,
    "height": 720,
    "depth": 560,
    "boardThickness": 16
  },
  "totalMaterialArea": 1.854,
  "parts": [
    {
      "name": "Left Side",
      "width": 560,
      "height": 720,
      "thickness": 16,
      "quantity": 1,
      "materialArea": 0.4032
    },
    {
      "name": "Right Side",
      "width": 560,
      "height": 720,
      "thickness": 16,
      "quantity": 1,
      "materialArea": 0.4032
    }
  ],
  "exportPayload": {
    "projectName": "Base Cabinet A",
    "totalMaterialArea": 1.854,
    "parts": []
  }
}
```

## Getting Started

### Clone

```bash
git clone https://github.com/adelinegayle/cabinet-configurator-api.git
cd cabinet-configurator-api
```

### Install

```bash
npm install
```

### Run

```bash
npm run start:dev
```

## API URL

```
http://localhost:3000
```