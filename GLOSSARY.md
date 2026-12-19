# PARADOX Store

The online store of PARADOX, a Colombian clothing brand that sells original designs printed on garments. It covers the catalog, stock, orders coordinated over WhatsApp, and their administration.

## Language

### Catalog

**Design**:
The artwork and the idea behind it, such as "Arcade" or "Gato Cono". The same Design can become several Products, for different audiences and Garment Types. Its Design page shows all of them.
_Avoid_: Print, artwork, theme

**Audience**:
Who a Product is cut for: men or women. The men's and women's versions of a Design can differ in color, Fits and price.
_Avoid_: Gender, line

**Garment Type**:
The kind of clothing a Design is printed on, such as T-shirt or Shorts.
_Avoid_: Category, product type

**Product**:
One Design on one Garment Type for one Audience, such as the Dino T-shirt for women ("Dino · Mujer"), sold on a single page in one or more Styles. It is either Published or a Draft, which is only visible through a Preview Link.
_Avoid_: Item, article

**Preview Link**:
A private address, with an expiration date chosen by an Admin, for seeing a Draft Product as it would look in the store.
_Avoid_: Temporary URL, hidden page

**Style**:
A Fit in which a Product is offered, such as Dino · Hombre in Oversize. Each Style has its own price and photos.
_Avoid_: Type, version, model

**Fit**:
The cut of a garment: Regular or Oversize.
_Avoid_: Cut, shape

**Variant**:
The exact unit a Customer buys and that Stock is counted for: one Product in one Style, color and size.
_Avoid_: SKU, option, reference

**Collection**:
A group of Products hand-picked by an Admin, such as a seasonal or limited release, with its own page.
_Avoid_: Category, campaign

### Home page

**Hero**:
The main banner at the top of the home page, made of one or more Hero Slides.
_Avoid_: Banner, slider

**Hero Slide**:
One image with its message and link inside the Hero, shown for a set time.
_Avoid_: Banner, campaign

**Home Section**:
A block of the home page below the Hero that an Admin can show or hide.
_Avoid_: Widget, module

**Gallery**:
A Home Section showing, in random order, photos that Admins upload specifically for it.
_Avoid_: Random pictures, lookbook

**Brand Statement**:
A short phrase in the PARADOX voice. The home page shows a different one each day, changing at midnight in Colombia.
_Avoid_: Slogan, quote, tagline

### Stock

**Stock**:
The number of finished, already printed units of a Variant. It goes down when an Order becomes Paid; an unpaid Order does not hold any units.
_Avoid_: Inventory, availability

**Print Run**:
A batch of a Design sent to be screen-printed, with a quantity per size, which increases Stock when it arrives.
_Avoid_: Production, batch, restock

### Orders

**Order**:
A Customer's request to buy specific Variants, recorded with its own ID before the WhatsApp conversation starts.
_Avoid_: Purchase, sale, cart

**Order Status**:
The single stage an Order is in: Pending Payment, Paid, Preparing, Shipped, Delivered, Expired, Cancelled or Returned. An Order is Expired when it goes unpaid past the time limit, and can still become Paid if there is Stock.
_Avoid_: Payment status, state

**Shipping Zone**:
A named group of cities that share a shipping price and delivery time. One zone covers every city not listed in another.
_Avoid_: Region, area

**Discount**:
A percentage or fixed amount off the whole store, a Design or a Style between two dates, applied automatically or with a code. Only one Discount applies at a time: the one that saves the Customer the most.
_Avoid_: Offer, promotion, coupon

**Payment Reminder**:
A message about an unpaid Order that the store writes and an Admin copies and sends by hand.
_Avoid_: Notification, alert

**Contact Consent**:
A Customer's permission to be contacted by phone or WhatsApp about their Order.
_Avoid_: Terms acceptance

**Marketing Consent**:
A Customer's separate, optional permission to receive campaigns.
_Avoid_: Newsletter checkbox, opt-in

### People

**Customer**:
A person who places an Order, identified by name and phone. Customers do not have accounts.
_Avoid_: Client, user, buyer

**Admin**:
A person from PARADOX with their own login who manages the store.
_Avoid_: User, manager, staff
