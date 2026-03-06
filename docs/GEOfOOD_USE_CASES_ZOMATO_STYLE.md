# GeoFood – Zomato-Style Use Cases

The following use cases extend GeoFood with features similar to Zomato (reviews, collections, reservations, offers, share).

---

## Use Case 5: Restaurant Reviews and Ratings (UC-05)

| Field | Description |
|-------|-------------|
| **Use Case ID** | UC-05 |
| **Use Case Name** | Restaurant Reviews and Ratings |
| **Primary Actor** | Registered User (Guest can read only) |
| **Supporting Actors** | GeoFood Backend, Moderation Service |

**Description**  
Allows users to read aggregate ratings and written reviews for a restaurant, and registered users to submit their own rating (1–5 stars) and optional text review. Supports trust and discovery.

**Preconditions**
- User has GeoFood installed and internet connectivity.
- Restaurant detail page is available.
- To submit: user is logged in (or guest with local persistence in demo).

**Trigger**  
User opens a restaurant detail page or taps “Write a review.”

**Main Success Scenario**
1. User opens Restaurant Detail.
2. System displays aggregate rating (e.g., 4.4/5) and total review count.
3. System displays recent reviews (author, rating, date, text).
4. User taps “Write a review.”
5. User selects star rating (1–5) and optionally enters review text.
6. User submits.
7. System stores the review and updates aggregate rating.
8. System displays success and refreshes the review list.

**Postconditions**
- New review is visible to all users; aggregate rating is updated.

**Alternative Flows**
- A1: Guest user – system prompts login to submit, or allows local-only review in demo.
- A2: User has already reviewed – system allows “Edit my review” or one review per user.

---

## Use Case 6: Browse by Collections (UC-06)

| Field | Description |
|-------|-------------|
| **Use Case ID** | UC-06 |
| **Use Case Name** | Browse Restaurants by Curated Collections |
| **Primary Actor** | Any User |
| **Supporting Actors** | Restaurant Data API, GeoFood Content/Admin |

**Description**  
Allows users to discover restaurants through curated lists (collections) such as “Cheap Eats Near SJSU,” “Best Rated,” “Open Now,” “Quick Bite,” and “Date Night,” instead of only searching by food type and budget.

**Preconditions**
- GeoFood application is installed and location/data available as needed.

**Trigger**  
User taps “Collections” or opens the Collections section.

**Main Success Scenario**
1. User opens Collections.
2. System displays a list of collections (name, short description, cover image or restaurant count).
3. User selects a collection (e.g., “Cheap Eats Near SJSU”).
4. System displays restaurants in that collection, sorted/filtered per collection rules.
5. User selects a restaurant.
6. System opens Restaurant Detail (same as UC-01/04).

**Postconditions**
- User discovers restaurants via curated lists; can proceed to detail, favorites, or order.

**Alternative Flows**
- A1: Collection empty in area – system shows “No restaurants in this collection nearby” with option to expand radius or change location.

---

## Use Case 7: Table Reservation (UC-07)

| Field | Description |
|-------|-------------|
| **Use Case ID** | UC-07 |
| **Use Case Name** | Reserve a Table at Restaurant |
| **Primary Actor** | Registered or Guest User |
| **Supporting Actors** | Restaurant, Reservation API / Partner (e.g., OpenTable), Notification Service |

**Description**  
Allows a user to reserve a table at a restaurant for a chosen date, time, and party size. System checks availability (or simulates it) and sends a confirmation.

**Preconditions**
- User is on Restaurant Detail for a restaurant that supports dine-in.
- Restaurant has reservation capability (or demo simulates it).

**Trigger**  
User taps “Reserve a table.”

**Main Success Scenario**
1. User on Restaurant Detail taps “Reserve a table.”
2. System displays reservation form: date, time, party size, optional name/phone.
3. User enters details and submits.
4. System checks availability (or simulates success in demo).
5. System confirms reservation and shows confirmation number and details.
6. User receives on-screen confirmation; optionally email/SMS in production.

**Postconditions**
- Reservation is recorded; user and restaurant have confirmation details.

**Alternative Flows**
- A1: No slots available – system suggests other times or dates.
- A2: Restaurant does not support reservations – system hides or disables “Reserve a table.”

---

## Use Case 8: View and Apply Promotions / Offers (UC-08)

| Field | Description |
|-------|-------------|
| **Use Case ID** | UC-08 |
| **Use Case Name** | View and Apply Restaurant Promotions and Offers |
| **Primary Actor** | Any User |
| **Supporting Actors** | Restaurant, GeoFood Backend, Payment/Checkout |

**Description**  
Restaurants can publish offers (e.g., “20% off orders over $15,” “Free drink with entrée”). Users see these on search results and restaurant detail and can apply them at checkout (or “claim” for later in demo).

**Preconditions**
- Restaurant has at least one active offer in the system.
- User can view search results or restaurant detail.

**Trigger**  
User browses restaurants or opens a restaurant detail.

**Main Success Scenario**
1. User sees offer badge on restaurant card (e.g., “20% off”) or opens detail.
2. System displays active offers (title, description, validity, terms).
3. User taps “Use this offer” or proceeds to order with offer applied at checkout (demo may simulate “Offer applied”).
4. System applies discount per offer terms and shows updated total.

**Postconditions**
- User benefits from promotion; restaurant tracks redemptions in production.

**Alternative Flows**
- A1: Offer expired – system removes or grays out offer and does not apply.
- A2: Minimum order not met – system informs user when applying at checkout.

---

## Use Case 9: Share Restaurant (UC-09)

| Field | Description |
|-------|-------------|
| **Use Case ID** | UC-09 |
| **Use Case Name** | Share Restaurant with Others |
| **Primary Actor** | Any User |
| **Supporting Actors** | OS Share / Deep Link, Notification or Messaging |

**Description**  
Allows a user to share a restaurant (e.g., with friends or family) by copying a link or using the device share sheet. The link opens GeoFood to that restaurant’s detail (deep link).

**Preconditions**
- User is on Restaurant Detail or has selected a restaurant.

**Trigger**  
User taps “Share” or share icon.

**Main Success Scenario**
1. User on Restaurant Detail taps “Share.”
2. System generates a shareable link (e.g., `https://geofood.app/restaurant/rest-1`).
3. System offers “Copy link” and/or native share (if available).
4. User copies link or shares via app (Messages, WhatsApp, etc.).
5. Recipient opens link; in production, app or web opens to that restaurant’s detail.

**Postconditions**
- Link is shared; recipient can view the same restaurant in GeoFood.

---

## Summary Table

| ID   | Name                          | Primary actor   |
|------|-------------------------------|-----------------|
| UC-05 | Restaurant Reviews and Ratings | Registered User |
| UC-06 | Browse by Collections          | Any User        |
| UC-07 | Table Reservation              | User            |
| UC-08 | View and Apply Promotions      | Any User        |
| UC-09 | Share Restaurant               | Any User        |
