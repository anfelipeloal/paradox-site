# New PARADOX Site

I want to create a web application type ecomerce to replace https://paradoxreal.com/, currently PARADOX is builded with Wordpress + Woocommerce, but I want to change it. Paradox is a clothing brand, here is what is PARADOX and it identity:

## **PARADOX — Website Project Brief**

**Project Overview**

Build a modern, minimalist, premium e-commerce website for PARADOX, an independent Colombian clothing brand.

PARADOX is built around a creative concept: things that seem like jokes but, after a closer look, reveal something true. The brand transforms everyday contradictions, irony, humor, absurd situations, and cultural observations into original clothing designs.

Its philosophy is expressed through the tagline:

**"Parece chiste. Pero no lo es."**

The brand believes clothing can be more than fashion: it can communicate ideas, personality, humor, and perspective.

**Brand Identity**

- Brand name: PARADOX
- Industry: Fashion / Independent streetwear
- Origin: Colombia
- Primary language: Spanish
- Secondary language: English (potential future implementation)
- Target audience: Adults aged 20–40 interested in geek culture, anime, gaming, technology, pop culture, creativity, and minimalist fashion.
- Personality: Intelligent, witty, ironic, creative, authentic, contemporary, and slightly rebellious.

**Brand Purpose**

To challenge the ordinary through creativity, humor, and irony, transforming everyday observations into wearable ideas that make people think, smile, and express themselves.

**Design Direction**

Create a sophisticated and visually distinctive website.

Visual characteristics:

- Minimalist editorial design.
- Premium streetwear aesthetic.
- Generous whitespace.
- Strong typographic hierarchy.
- High-quality product photography.
- Subtle animations and transitions.
- Clean and intuitive navigation.
- Mobile-first responsive experience.

Color palette:

- Off-white / warm white.
- Black.
- Charcoal gray.

Typography should be contemporary, bold, and highly readable.

Avoid generic fashion templates, excessive animations, colorful layouts, and overly decorative elements.

**Website Structure**

1. Home
    - Hero section with a strong brand statement.
    - Featured collections.
    - Best-selling products.
    - Brand philosophy.
    - Featured campaign or seasonal release.
    - Instagram integration.
    - Newsletter subscription.
2. Shop
    - Product catalog.
    - Categories and collections.
    - Product filters.
    - Product cards with images, prices, and available options.
3. Product Details
    - Multiple product images.
    - Product description and concept.
    - Available sizes and colors.
    - Size guide.
    - Price.
    - Add-to-cart functionality.
    - Shipping and care information.
4. Collections
    - Dedicated pages for seasonal collections, limited editions, and special releases.
5. About PARADOX
    - Brand story.
    - Mission and purpose.
    - Creative philosophy.
    - Meaning behind the brand.
6. Contact
    - WhatsApp contact.
    - Instagram.
    - Customer support.
    - FAQs.
    - Shipping and return policies.

**E-commerce Requirements**

The website should support:

- Shopping cart.
- Product variants (size and color).
- Inventory management.
- Checkout.
- Colombian currency (COP).
- Colombian shipping information.
- Order confirmation.
- Mobile-friendly checkout.

**Copywriting and Communication**

Use a witty, intelligent, approachable tone.

The brand should communicate through short, memorable statements with a second layer of meaning.

Examples:

- "Not just clothes. Ideas you can wear."
- "We take ideas seriously, not ourselves."
- "Reality has a strange sense of humor."
- "Parece chiste. Pero no lo es."

**Final Objective**

The website must establish PARADOX as a recognizable independent clothing brand, communicate its philosophy, showcase its products professionally, build trust, and convert visitors into customers.

Prioritize brand identity, product presentation, usability, and conversion over unnecessary visual complexity.

## Additional Requirements:

- Site must be on Spanish
- We use typography JetBrains Mono, but open to see suggestions
- As the base color are so neutral, like black, wihite, gray, we want to add an additional color to contrast, but we are not sure which, you knowing the purpose of the brand can you do a recomendation.
- We are not implementing payment gateways yet, we want the purchase generates and id, but this will send a WhatsApp message to the shopping cart, then an admin can see the list and update the payment status that will be at the begening trhough bank transfer or Bre-b
- Consider the option to create new productos with color and size variations
- To udpate easyly the hero
- Add a discount
- A shipping configuration like to show to the user in a kind of table “main cities $123, alt cities $321 …”
- Have and admin module to have track of orders created and change the status of the orders
- Implement an authentication, for now only be registered admins, customers in a later phase
- For ordres request name and phone to contact the user
- Inte admin module:
    - Possibility to create discounts
    - Send marketing campains
    - Create URL’s with offers and campains to be shared then by insta, email or whatsapp
    - Think in other functionalites that help to have metrics, like user sessions, time spend for the user in the page, thinks that help to improve the user experience

## Stack to use

- TypeScript
- React
- NextJs
- PrismaORM
- Vitest
- Docker
- Important, before decide about a stack to use, give two options and the benefits and cons to use it
- IMPORTANT: Use fixed versions for packakges used, ideally last version of the package

## Questions

- What use to store images, free options?
- What use to send free emails or campaings?