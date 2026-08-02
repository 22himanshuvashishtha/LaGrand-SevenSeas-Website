/**
 * One-shot Wix seed for La Grand Seven Seas Holidays
 * forms + pricing-plans + cms destinations
 */
const fs = require("fs");
const crypto = require("crypto");

const SITE_ID = "8149561e-d785-4141-8f75-ad634ce2c485";
const TOKEN = fs.readFileSync(".wix-token.txt", "utf8").trim();

const uuid = () => crypto.randomUUID();

async function wix(method, path, body) {
  const res = await fetch(`https://www.wixapis.com${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "wix-site-id": SITE_ID,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json;
  try {
    json = text ? JSON.parse(text) : {};
  } catch {
    json = { raw: text };
  }
  if (!res.ok) {
    const err = new Error(`${method} ${path} → ${res.status}`);
    err.status = res.status;
    err.body = json;
    throw err;
  }
  return json;
}

async function seedForm() {
  // Clean sample forms
  const listed = await wix(
    "GET",
    "/form-schema-service/v4/forms?namespace=wix.form_app.form",
  );
  for (const f of listed.forms || []) {
    await wix("DELETE", `/form-schema-service/v4/forms/${f.id}`);
    console.log("Deleted sample form", f.id, f.name);
  }

  const F1 = uuid();
  const F2 = uuid();
  const F3 = uuid();
  const F4 = uuid();
  const SUBMIT = uuid();
  const STEP = uuid();
  const O1 = uuid();
  const O2 = uuid();
  const O3 = uuid();
  const O4 = uuid();

  const created = await wix("POST", "/form-schema-service/v4/forms", {
    form: {
      name: "Membership Enquiry",
      namespace: "wix.form_app.form",
      formFields: [
        {
          id: SUBMIT,
          hidden: false,
          identifier: "SUBMIT_BUTTON",
          fieldType: "DISPLAY",
          displayOptions: {
            displayFieldType: "PAGE_NAVIGATION",
            pageNavigationOptions: {
              nextPageText: "Next",
              previousPageText: "Back",
              submitText: "Submit enquiry",
            },
          },
        },
        {
          id: F1,
          hidden: false,
          identifier: "CONTACTS_FIRST_NAME",
          fieldType: "INPUT",
          inputOptions: {
            target: "first_name",
            pii: true,
            required: true,
            inputType: "STRING",
            readOnly: false,
            stringOptions: {
              validation: { format: "UNKNOWN_FORMAT", enum: [] },
              componentType: "TEXT_INPUT",
              textInputOptions: { label: "Full name", showLabel: true },
            },
          },
        },
        {
          id: F2,
          hidden: false,
          identifier: "CONTACTS_PHONE",
          fieldType: "INPUT",
          inputOptions: {
            target: "phone",
            pii: true,
            required: true,
            inputType: "STRING",
            readOnly: false,
            stringOptions: {
              validation: { format: "PHONE", enum: [] },
              componentType: "TEXT_INPUT",
              textInputOptions: { label: "Phone", showLabel: true },
            },
          },
        },
        {
          id: F3,
          hidden: false,
          identifier: "CONTACTS_EMAIL",
          fieldType: "INPUT",
          inputOptions: {
            target: "email",
            pii: true,
            required: true,
            inputType: "STRING",
            readOnly: false,
            stringOptions: {
              validation: { format: "EMAIL", enum: [] },
              componentType: "TEXT_INPUT",
              textInputOptions: { label: "Email", showLabel: true },
            },
          },
        },
        {
          id: F4,
          hidden: false,
          identifier: "preferred_plan",
          fieldType: "INPUT",
          inputOptions: {
            target: "preferred_plan",
            required: false,
            inputType: "STRING",
            readOnly: false,
            stringOptions: {
              validation: { format: "UNKNOWN_FORMAT", enum: [] },
              componentType: "DROPDOWN",
              dropdownOptions: {
                label: "Preferred plan",
                showLabel: true,
                placeholder: "Select a plan",
                options: [
                  { id: O1, label: "Blue — ₹7,77,000", value: "blue" },
                  { id: O2, label: "White — ₹8,95,000", value: "white" },
                  { id: O3, label: "Red — ₹11,43,000", value: "red" },
                  { id: O4, label: "Purple — ₹14,95,000", value: "purple" },
                ],
              },
            },
          },
        },
      ],
      steps: [
        {
          id: STEP,
          name: "Page 1",
          layout: {
            large: {
              items: [
                { fieldId: F1, row: 0, column: 0, width: 12, height: 1 },
                { fieldId: F2, row: 1, column: 0, width: 12, height: 1 },
                { fieldId: F3, row: 2, column: 0, width: 12, height: 1 },
                { fieldId: F4, row: 3, column: 0, width: 12, height: 1 },
                { fieldId: SUBMIT, row: 4, column: 0, width: 12, height: 1 },
              ],
              sections: [],
            },
          },
        },
      ],
      enabled: true,
    },
  });

  const formId = created.form.id;
  const targets = (created.form.fields || []).map((f) => f.target).filter(Boolean);
  console.log("Form created", formId, targets);
  return { formId, targets };
}

async function seedPlans() {
  const plans = [
    {
      name: "Blue",
      description: "Peaceful off-peak escapes when resorts feel spacious and calm.",
      amount: "777000.00",
      perks: ["25-year membership", "Monsoon season access", "Weekday / work week"],
    },
    {
      name: "White",
      description: "Flexible weekday and non-peak access for easy escapes.",
      amount: "895000.00",
      perks: ["25-year membership", "Non-peak season", "Weekday getaways"],
    },
    {
      name: "Red",
      description: "Built for families who holiday on school breaks and festivals.",
      amount: "1143000.00",
      perks: ["25-year membership", "School vacations", "Festivals & holidays"],
    },
    {
      name: "Purple",
      description: "Any-time freedom — peak dates, festivals, even New Year's Eve.",
      amount: "1495000.00",
      perks: ["25-year membership", "Any time of the year", "Special days including NYE"],
    },
  ];

  const planIds = [];
  for (const p of plans) {
    const body = {
      plan: {
        name: p.name,
        description: p.description,
        status: "ACTIVE",
        visibility: "PUBLIC",
        buyable: true,
        buyerCanCancel: true,
        pricingVariants: [
          {
            id: uuid(),
            name: "One-time",
            billingTerms: {
              billingCycle: { period: "YEAR", count: 1 },
              startType: "ON_PURCHASE",
              endType: "CYCLES_COMPLETED",
              cyclesCompletedDetails: { billingCycleCount: 1 },
            },
            pricingStrategies: [{ flatRate: { amount: p.amount } }],
          },
        ],
        perks: p.perks.map((description) => ({ id: uuid(), description })),
      },
    };
    const created = await wix("POST", "/pricing-plans/v3/plans", body);
    planIds.push({ id: created.plan.id, name: created.plan.name });
    console.log("Plan created", created.plan.name, created.plan.id);
  }
  return { planIds };
}

async function seedCms() {
  const collectionId = "destinations";
  try {
    await wix("POST", "/wix-data/v2/collections", {
      collection: {
        id: collectionId,
        displayName: "Destinations",
        fields: [
          { key: "name", displayName: "Name", type: "TEXT" },
          { key: "slug", displayName: "Slug", type: "TEXT" },
          { key: "tagline", displayName: "Tagline", type: "TEXT" },
          { key: "region", displayName: "Region", type: "TEXT" },
          { key: "tag", displayName: "Tag", type: "TEXT" },
        ],
        permissions: {
          insert: "ADMIN",
          update: "ADMIN",
          remove: "ADMIN",
          read: "ANYONE",
        },
      },
    });
    console.log("CMS collection created", collectionId);
  } catch (e) {
    if (e.status === 409 || String(JSON.stringify(e.body)).includes("already")) {
      console.log("CMS collection already exists", collectionId);
    } else if (e.status === 403) {
      await new Promise((r) => setTimeout(r, 2000));
      await wix("POST", "/wix-data/v2/collections", {
        collection: {
          id: collectionId,
          displayName: "Destinations",
          fields: [
            { key: "name", displayName: "Name", type: "TEXT" },
            { key: "slug", displayName: "Slug", type: "TEXT" },
            { key: "tagline", displayName: "Tagline", type: "TEXT" },
            { key: "region", displayName: "Region", type: "TEXT" },
            { key: "tag", displayName: "Tag", type: "TEXT" },
          ],
          permissions: {
            insert: "ADMIN",
            update: "ADMIN",
            remove: "ADMIN",
            read: "ANYONE",
          },
        },
      });
      console.log("CMS collection created after retry", collectionId);
    } else {
      throw e;
    }
  }

  const items = [
    { name: "Udaipur", slug: "udaipur", tagline: "Let your dreams come true", region: "domestic", tag: "#India_Royalty" },
    { name: "Mussoorie", slug: "mussoorie", tagline: "Adventure is never far away", region: "domestic", tag: "#India_Hills" },
    { name: "Shimla", slug: "shimla", tagline: "Breathe above the clouds", region: "domestic", tag: "#India_Hills" },
    { name: "Dubai", slug: "dubai", tagline: "Desert lights and skyline nights", region: "international", tag: "#Gulf_Glow" },
    { name: "Singapore", slug: "singapore", tagline: "Garden city, endless horizons", region: "international", tag: "#Asia_Escape" },
  ];

  const inserted = await wix("POST", "/wix-data/v2/bulk/items/insert", {
    dataCollectionId: collectionId,
    dataItems: items.map((data) => ({ data })),
    returnEntity: true,
  });
  console.log(
    "CMS items",
    inserted.bulkActionMetadata?.totalSuccesses,
    "failures",
    inserted.bulkActionMetadata?.totalFailures,
  );

  return {
    collectionId,
    fieldKeys: ["name", "slug", "tagline", "region", "tag"],
  };
}

(async () => {
  const seeded = {};
  seeded.forms = await seedForm();
  seeded["pricing-plans"] = await seedPlans();
  seeded.cms = await seedCms();
  fs.writeFileSync(".wix-seeded.json", JSON.stringify(seeded, null, 2));
  console.log("SEED_OK", JSON.stringify(seeded, null, 2));
})().catch((e) => {
  console.error("SEED_FAIL", e.message, JSON.stringify(e.body || {}, null, 2));
  process.exit(1);
});
