import path from "path";
import knex from "knex";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";

dotenv.config({
  path: path.resolve(__dirname, "../../../.env"),
});

export const db = knex({
  client: "pg",
  connection: process.env.DATABASE_URL
    ? {
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false },
      }
    : {
        host: process.env.DB_HOST || "localhost",
        port: Number(process.env.DB_PORT || 5432),
        database: process.env.DB_NAME || "aramayus_art",
        user: process.env.DB_USER || "postgres",
        password: process.env.DB_PASSWORD,
      },
});

async function seedDefaultUsers() {
  const users = [
    {
      name: "Administrador",
      email: "admin@aramayus.com",
      password: "Admin123!",
      role: "admin",
    },
    {
      name: "Cliente Ejemplo",
      email: "cliente@ejemplo.com",
      password: "Cliente123!",
      role: "customer",
    },
  ];

  for (const user of users) {
    const existing = await db("users")
      .whereRaw("LOWER(email) = ?", [user.email.toLowerCase()])
      .first();

    if (existing) {
      continue;
    }

    await db("users").insert({
      id: randomUUID(),
      name: user.name,
      email: user.email,
      password_hash: await bcrypt.hash(user.password, 12),
      role: user.role,
    });
  }
}

async function seedDefaultCategories() {
  const categories = [
    {
      id: randomUUID(),
      name: "Chompas",
      description: "Chompas tejidas manualmente en 100% Baby Alpaca",
    },
    {
      id: randomUUID(),
      name: "Ruanas",
      description: "Ruanas en punto jacquard inspiradas en tocapus y flores",
    },
    {
      id: randomUUID(),
      name: "Accesorios",
      description: "Gorras doble cara en 100% Baby Alpaca",
    },
  ];

  for (const category of categories) {
    const exists = await db("categories")
      .whereRaw("LOWER(name) = ?", [category.name.toLowerCase()])
      .first();

    if (!exists) {
      await db("categories").insert(category);
    }
  }
}

async function ensureUserColumns() {
  const hasTable = await db.schema.hasTable("users");
  if (!hasTable) return;

  const columns = await db("users").columnInfo();

  const addColumn = async (
    columnName: string,
    builder: (table: any) => void,
  ) => {
    if (!columns[columnName]) {
      await db.schema.alterTable("users", (table) => builder(table));
    }
  };

  await addColumn("google_id", (table) => table.string("google_id", 255));
  await addColumn("auth_provider", (table) =>
    table.string("auth_provider", 30).notNullable().defaultTo("local"),
  );
  await addColumn("email_verified", (table) =>
    table.boolean("email_verified").notNullable().defaultTo(false),
  );
  await addColumn("avatar_url", (table) => table.text("avatar_url"));

  // Permitir cuentas creadas exclusivamente mediante Google OAuth (sin password_hash local)
  try {
    await db.raw("ALTER TABLE users ALTER COLUMN password_hash DROP NOT NULL");
  } catch {
    // Ya es nullable o el motor no requiere alteración
  }

  try {
    await db.raw(
      "CREATE UNIQUE INDEX IF NOT EXISTS idx_users_google_id_unique ON users(google_id) WHERE google_id IS NOT NULL",
    );
  } catch {
    // Índice ya existente
  }
}

async function ensureProductColumns() {
  const hasTable = await db.schema.hasTable("products");
  if (!hasTable) return;

  const columns = await db("products").columnInfo();

  const addColumn = async (
    columnName: string,
    builder: (table: any) => void,
  ) => {
    if (!columns[columnName]) {
      await db.schema.alterTable("products", (table) => builder(table));
    }
  };

  await addColumn("original_price", (table) => table.float("original_price"));
  await addColumn("discount_enabled", (table) =>
    table.boolean("discount_enabled").notNullable().defaultTo(false),
  );
  await addColumn("images", (table) => table.text("images").defaultTo("[]"));
  await addColumn("colors", (table) => table.text("colors").defaultTo("[]"));
  await addColumn("sizes", (table) => table.text("sizes").defaultTo("[]"));
  await addColumn("stock", (table) => table.text("stock").defaultTo("{}"));
  await addColumn("material", (table) => table.string("material"));
  await addColumn("weight", (table) => table.string("weight"));
  await addColumn("video360", (table) => table.string("video360"));
  await addColumn("tag", (table) => table.string("tag"));
  await addColumn("featured", (table) =>
    table.boolean("featured").defaultTo(false),
  );
  await addColumn("active", (table) => table.boolean("active").defaultTo(true));
  await addColumn("sold_count", (table) =>
    table.integer("sold_count").defaultTo(0),
  );

  if (!columns.updated_at) {
    await db.raw("ALTER TABLE products ADD COLUMN updated_at TIMESTAMP");
  }
}

async function seedDefaultProducts() {
  const result = await db("products").count<{ count: string }>("* as count").first(); 
  if (Number(result?.count ?? 0) > 0) return;

  const products = [
    {
      id: "chompa-mod-milano",
      name: "Chompa Mod Milano",
      description:
        "Esta chompa de diseño moderno presenta un atractivo cuello cuadrado y mangas ranglán que estilizan la silueta, ofreciendo un ajuste cómodo y sofisticado. Tejida manualmente en 100% Baby Alpaca.",
      category: "Chompas",
      price: 160,
      original_price: null,
      discount_enabled: false,
      colors: JSON.stringify(["#D8C7B0", "#8B1A1A", "#B68652"]),
      sizes: JSON.stringify(["M", "L", "XL"]),
      stock: JSON.stringify({}),
      material: "100% Baby Alpaca",
      weight: 550,
      images: JSON.stringify([
        "/images/products/chompa-mod-milano/01-principal.webp",
        "/images/products/chompa-mod-milano/02-lateral.webp",
        "/images/products/chompa-mod-milano/03-completo.webp",
        "/images/products/chompa-mod-milano/04-pose.webp",
        "/images/products/chompa-mod-milano/05-detalle-cuello.webp",
        "/images/products/chompa-mod-milano/06-detalle-tejido.webp",
      ]),
      video360: null,
      tag: "Destacado",
      featured: 1,
      active: 1,
      sold_count: 0,
    },
    {
      id: "ruana-mod-luna",
      name: "Ruana Mod Luna",
      description:
        "Capa o Ruana en punto jacquard inspirada en las flores en mezcla de 50% alpaca, 45% acrílico y 5% algodón. Caída suave, cálida y elegante.",
      category: "Ruanas",
      price: 145,
      original_price: null,
      discount_enabled: false,
      colors: JSON.stringify(["#1A0A00", "#8B1A1A"]),
      sizes: JSON.stringify(["Estándar"]),
      stock: JSON.stringify({}),
      material: "Mezcla Alpaca (50%)",
      weight: 550,
      images: JSON.stringify([
        "/images/products/ruana-mod-luna/01-principal.webp",
        "/images/products/ruana-mod-luna/02-perfil.webp",
        "/images/products/ruana-mod-luna/03-maniqui-frente.webp",
        "/images/products/ruana-mod-luna/04-maniqui-lateral.webp",
        "/images/products/ruana-mod-luna/05-maniqui-espalda.webp",
      ]),
      video360: null,
      tag: "Nuevo",
      featured: 1,
      active: 1,
      sold_count: 0,
    },
    {
      id: "ruana-mod-tocapu",
      name: "Ruana Mod Tocapu",
      description:
        "Ruana en punto jacquard 100% Baby Alpaca inspirada en la vestimenta de la Mama Qoya y en las líneas geométricas de los tocapus en amarillo, marrón y rojo.",
      category: "Ruanas",
      price: 160,
      original_price: null,
      discount_enabled: false,
      colors: JSON.stringify(["#D4A017"]),
      sizes: JSON.stringify(["Estándar"]),
      stock: JSON.stringify({}),
      material: "100% Baby Alpaca",
      weight: 500,
      images: JSON.stringify([
        "/images/products/ruana-mod-tocapu/01-principal.webp",
        "/images/products/ruana-mod-tocapu/02-espalda-modelo.webp",
        "/images/products/ruana-mod-tocapu/03-modelo-frente.webp",
        "/images/products/ruana-mod-tocapu/04-maniqui-frente.webp",
        "/images/products/ruana-mod-tocapu/05-maniqui-espalda.webp",
      ]),
      video360: null,
      tag: "Destacado",
      featured: 1,
      active: 1,
      sold_count: 0,
    },
    {
      id: "ruana-mod-tocapu-tierra",
      name: "Ruana Mod Tocapu Tierra",
      description:
        "Ruana en punto jacquard 100% Baby Alpaca inspirada en los tocapus en tonos tierra (camel, ladrillo, beige y verde), evocando la conexión con la Pachamama.",
      category: "Ruanas",
      price: 160,
      original_price: null,
      discount_enabled: false,
      colors: JSON.stringify(["#B68652"]),
      sizes: JSON.stringify(["Estándar"]),
      stock: JSON.stringify({}),
      material: "100% Baby Alpaca",
      weight: 630,
      images: JSON.stringify([
        "/images/products/ruana-mod-tocapu-tierra/01-principal.webp",
        "/images/products/ruana-mod-tocapu-tierra/02-maniqui-frente.webp",
        "/images/products/ruana-mod-tocapu-tierra/03-maniqui-espalda.webp",
        "/images/products/ruana-mod-tocapu-tierra/04-espalda-extendida.webp",
      ]),
      video360: null,
      tag: "Destacado",
      featured: 1,
      active: 1,
      sold_count: 0,
    },
    {
      id: "gorra-doble-cara",
      name: "Gorra Doble Cara",
      description:
        "Accesorio tejido en punto trenzas y basta acanalada (Rib) con 100% Baby Alpaca de los Andes, disponible en combinaciones bicolor. Ideal para campaña de invierno.",
      category: "Accesorios",
      price: 45,
      original_price: null,
      discount_enabled: false,
      colors: JSON.stringify(["#3B8EA5", "#7B6251", "#C7A3AE", "#9EA3A8"]),
      sizes: JSON.stringify(["Estándar"]),
      stock: JSON.stringify({}),
      material: "100% Baby Alpaca",
      weight: 80,
      images: JSON.stringify([
        "/images/products/gorra-doble-cara/01-principal.webp",
        "/images/products/gorra-doble-cara/02-turquesa-azul.webp",
        "/images/products/gorra-doble-cara/03-marron-beige.webp",
        "/images/products/gorra-doble-cara/04-rosa-guinda.webp",
        "/images/products/gorra-doble-cara/05-gris-negro.webp",
      ]),
      video360: null,
      tag: "Nuevo",
      featured: 1,
      active: 1,
      sold_count: 0,
    },
  ];

  await db("products").insert(products);
}

// ─── Auto-migrate: crea las tablas si no existen ──────────────────────────────
export async function initDb() {
  const exists = (table: string) => db.schema.hasTable(table);

  if (!(await exists("users"))) {
    await db.schema.createTable("users", (t) => {
      t.string("id").primary();
      t.string("name").notNullable();
      t.string("email").unique().notNullable();
      t.string("password_hash").nullable();
      t.string("phone");
      t.string("google_id", 255).unique();
      t.string("auth_provider", 30).notNullable().defaultTo("local");
      t.boolean("email_verified").notNullable().defaultTo(false);
      t.text("avatar_url");
      t.string("role").notNullable().defaultTo("customer");
      t.timestamp("created_at").defaultTo(db.fn.now());
    });
  }

  await ensureUserColumns();

  if (!(await exists("categories"))) {
    await db.schema.createTable("categories", (t) => {
      t.string("id").primary();
      t.string("name").notNullable();
      t.string("description");
      t.string("image");
      t.timestamp("created_at").defaultTo(db.fn.now());
    });
  }

  if (!(await exists("products"))) {
    await db.schema.createTable("products", (t) => {
      t.string("id").primary();
      t.string("name").notNullable();
      t.text("description");
      t.string("category");
      t.float("price").notNullable();
      t.float("original_price");
      t.boolean("discount_enabled").notNullable().defaultTo(false);
      t.text("colors").defaultTo("[]");
      t.text("sizes").defaultTo("[]");
      t.text("stock").defaultTo("{}");
      t.string("material");
      t.string("weight");
      t.text("images").defaultTo("[]");
      t.string("video360");
      t.string("tag");
      t.boolean("featured").defaultTo(false);
      t.boolean("active").defaultTo(true);
      t.integer("sold_count").defaultTo(0);
      t.timestamp("created_at").defaultTo(db.fn.now());
      t.timestamp("updated_at").defaultTo(db.fn.now());
    });
  }

  await ensureProductColumns();

  if (!(await exists("orders"))) {
    await db.schema.createTable("orders", (t) => {
      t.string("id").primary();
      t.string("order_number").unique().notNullable();
      t.string("user_id").notNullable();
      t.float("subtotal").notNullable();
      t.float("shipping").notNullable().defaultTo(0);
      t.float("discount").notNullable().defaultTo(0);
      t.float("total").notNullable();
      t.string("status").notNullable().defaultTo("pending");
      t.string("payment_method");
      t.text("shipping_address");
      t.timestamp("created_at").defaultTo(db.fn.now());
      t.timestamp("updated_at").defaultTo(db.fn.now());
    });
  }

  if (!(await exists("order_items"))) {
    await db.schema.createTable("order_items", (t) => {
      t.string("id").primary();
      t.string("order_id").notNullable();
      t.string("product_id");
      t.string("product_name").notNullable();
      t.string("product_image");
      t.string("selected_color");
      t.string("selected_size");
      t.integer("quantity").notNullable();
      t.float("unit_price").notNullable();
      t.float("subtotal").notNullable();
    });
  }

  if (!(await exists("hero_settings"))) {
    await db.schema.createTable("hero_settings", (t) => {
      t.string("id").primary();
      t.text("video_url").nullable();
      t.boolean("enabled").notNullable().defaultTo(false);
      t.timestamp("updated_at").defaultTo(db.fn.now());
    });
  }

  const heroSettings = await db("hero_settings")
    .where({ id: "homepage" })
    .first();

  if (!heroSettings) {
    await db("hero_settings").insert({
      id: "homepage",
      video_url: null,
      enabled: false,
    });
  }

  await seedDefaultUsers();
  await seedDefaultCategories();
  await seedDefaultProducts();
  console.log("[DB] PostgreSQL listo");
}
