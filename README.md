# QR table-ordering demo

A small front-end scaffold for the QR table-ordering product I am building for restaurants: a guest scans a code at the table, browses the menu, builds an order and sees the total.

This repository is the browser side only, with fake menu data. There is no backend, no payment integration and no real restaurant data here. It exists so the flow can be demonstrated and iterated on quickly.

## What it does

- Menu grouped by category, prices in EGP
- Add and remove items, quantity control
- Order summary with subtotal and 14% service charge
- A confirmation screen that shows what the kitchen would receive

## What it deliberately does not do

- No payments. The real product integrates local gateways and reconciles settlements; none of that is in this scaffold.
- No accounts, no table assignment, no admin side.
- No persistence. Refreshing clears the order.

## Run it

Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000

## Stack

Plain HTML, CSS and JavaScript, no build step, so it opens from a file on any phone.
