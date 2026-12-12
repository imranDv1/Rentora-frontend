import { relations } from "drizzle-orm";
import {
  boolean,
  doublePrecision,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { user } from "./auth-schema";

export type PropertyType = "Apartment" | "Villa" | "House";

export type Amenity =
  | "Wi-Fi"
  | "Parking"
  | "Kitchen"
  | "Air conditioning"
  | "Security"
  | "Pool"
  | "Gym"
  | "Garden"
  | "Laundry"
  | "Balcony"
  | "Fireplace"
  | "Pet friendly";

export interface PropertyLocation {
  neighborhood: string;
  city: string;
  state: string;
  address: string;
  lat: number;
  lng: number;
}

export interface Landlord {
  userId?: string;
  name: string;
  avatar: string;
  since: string;
  responseTime: string;
  verified: boolean;
  phone: string;
  email: string;
}

export interface PropertyAvailability {
  status: "Available now" | "Available soon";
  availableFrom: string;
  minLease: string;
}

export type PropertyStatus = "pending" | "published";

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  tagline: string;
  tag?: string;
  featured?: boolean;
  location: PropertyLocation;
  price: number;
  beds: number;
  baths: number;
  area: number;
  rating: number;
  reviews: number;
  yearBuilt: number;
  images: string[];
  description: string[];
  amenities: Amenity[];
  landlord: Landlord;
  availability: PropertyAvailability;
  status: PropertyStatus;
}

export const property = pgTable(
  "property",
  {
    id: text("id").primaryKey(),
    title: text("title").notNull(),
    type: text("type").$type<PropertyType>().notNull(),
    tagline: text("tagline").notNull(),
    tag: text("tag"),
    featured: boolean("featured").default(false).notNull(),
    location: jsonb("location").$type<PropertyLocation>().notNull(),
    price: integer("price").notNull(),
    beds: integer("beds").notNull(),
    baths: integer("baths").notNull(),
    area: integer("area").notNull(),
    rating: doublePrecision("rating").default(0).notNull(),
    reviews: integer("reviews").default(0).notNull(),
    yearBuilt: integer("year_built").default(0).notNull(),
    images: jsonb("images").$type<string[]>().default([]).notNull(),
    description: jsonb("description").$type<string[]>().default([]).notNull(),
    amenities: jsonb("amenities").$type<Amenity[]>().default([]).notNull(),
    landlord: jsonb("landlord").$type<Landlord>().notNull(),
    availability: jsonb("availability")
      .$type<PropertyAvailability>()
      .notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
    status: text("status").$type<PropertyStatus>().default("pending").notNull(),
  },
  (table) => [
    index("property_created_at_idx").on(table.createdAt),
    index("property_status_idx").on(table.status),
  ],
);

export const favorite = pgTable(
  "favorite",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    propertyId: text("property_id")
      .notNull()
      .references(() => property.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("favorite_user_property_idx").on(table.userId, table.propertyId),
    index("favorite_user_id_idx").on(table.userId),
  ],
);

export type RentalRequestStatus = "pending" | "contacted" | "approved" | "closed";

export const rentalRequest = pgTable(
  "rental_request",
  {
    id: text("id").primaryKey(),
    propertyId: text("property_id")
      .notNull()
      .references(() => property.id, { onDelete: "cascade" }),
    propertyTitle: text("property_title").notNull(),
    userId: text("user_id").references(() => user.id, { onDelete: "set null" }),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    moveInDate: text("move_in_date").notNull(),
    leaseLength: text("lease_length").notNull(),
    monthlyRent: integer("monthly_rent").notNull(),
    status: text("status").$type<RentalRequestStatus>().default("pending").notNull(),
    note: text("note"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => /* @__PURE__ */ new Date()),
  },
  (table) => [
    index("rental_request_property_id_idx").on(table.propertyId),
    index("rental_request_created_at_idx").on(table.createdAt),
  ],
);

export type NotificationType =
  | "property_approved"
  | "property_removed"
  | "property_submitted"
  | "request_received"
  | "request_status";

export const notification = pgTable(
  "notification",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").references(() => user.id, { onDelete: "cascade" }),
    email: text("email").notNull(),
    type: text("type").$type<NotificationType>().notNull(),
    title: text("title").notNull(),
    message: text("message").notNull(),
    propertyId: text("property_id"),
    propertyTitle: text("property_title").notNull(),
    readAt: timestamp("read_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("notification_user_id_idx").on(table.userId),
    index("notification_created_at_idx").on(table.createdAt),
  ],
);

export const propertyRelations = relations(property, ({ many }) => ({
  favorites: many(favorite),
  rentalRequests: many(rentalRequest),
}));

export const favoriteRelations = relations(favorite, ({ one }) => ({
  user: one(user, {
    fields: [favorite.userId],
    references: [user.id],
  }),
  property: one(property, {
    fields: [favorite.propertyId],
    references: [property.id],
  }),
}));

export const rentalRequestRelations = relations(rentalRequest, ({ one }) => ({
  user: one(user, {
    fields: [rentalRequest.userId],
    references: [user.id],
  }),
  property: one(property, {
    fields: [rentalRequest.propertyId],
    references: [property.id],
  }),
}));
