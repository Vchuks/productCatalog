A modern, responsive e-commerce product catalog built with Next.js, React, TailwindCSS, and Zustand for state management.

## Getting Started

First, run the development server:

```bash
# clone the repository by running
git clone https://github.com/Vchuks/productCatalog
cd productCatalog

# to install the dependencies run
npm install 
# or
yarn install

#to run the deelopment server
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.


## Deploy on Vercel

This is the deployed link [https://product-catalog-five-snowy.vercel.app/](https://product-catalog-five-snowy.vercel.app/)


## Brief Explanantion

A homepage has a button which takes you to products page or you can access the pages from the navigation bar. 

Created a store where the products are fetched then with that they are populated to the products page, there you can pick products you want and add to cart. You can also view a single product.

Created a cart store too to be able to add to  cart, remove and get total price and quantities. Then in the cart page you will be able to see products with the quantities and price for each and also the total price for all of the together.