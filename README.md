# Kutnitor

This is Kutnitor, the moderator app for the kutniti.watch website.

## Starting in dev

For the frontend part, use
```bash
npm install
npm run dev
```

Be sure to have a .env file in the frontend containing :
- the VITE_BACK_URL variable where backend is hosted


For the backend part, use
```bash
npm install
npx tsx src/index.ts
```

Be sure to have a .env file in the backend containing :
- the DATABASE_URL variable for prisma (see doc [here](https://www.prisma.io/docs/orm/prisma-client/setup-and-configuration/databases-connections))

## Starting in prod

For the frontend part, use
```bash
npm install
npm run build
npx serve dist
```

For the backend part, use
```bash
tsc
node src/index.js
```