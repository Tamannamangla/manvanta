# Competitor strategy (product by product)

Checked with web search on 17 Nov 2026. Competitor details below come only from their own public pages; recheck before relying on them.

## Who they are

- **IndiaMART / TradeIndia** (marketplaces): not one competitor but thousands of listings. They win on volume and buyer habit: buyers search there first and get several quotes. Their weakness is thin, duplicated product pages with no origin and unclear sellers.
- **JSM Traders** (Ghaziabad): mainly industrial and electroplating chemicals, plus a short food/pharma chemicals page. Shows "MOQ 25 kg", "In stock" and grade (Food grade, FCC/IP, USP/IP) per product. Strength: clear MOQ and grade labels. Overlap: citric acid, sodium benzoate, potassium sorbate, glycerine, propylene glycol, sorbitol 70%.
- **Ram Ratan Kashi Ram (RRKR)** (Pitampura, Delhi): dairy and plant ingredients: milk powders, WPC, permeate, MPC, lactose, maltodextrin, starch, vital wheat gluten, xanthan gum, cocoa. States ISO 22000 certification and a large IndiaMART presence. Overlap: dairy proteins, cocoa, xanthan, starch. The most direct Delhi competitor for dairy.
- **AimChem (AIM Chemicals)** (Mumbai HQ, Ahmedabad, Noida office): established importer/distributor since 1998 with 500+ products, application lab, warehouses in many cities. Overlap: acidulants, preservatives, phosphates, emulsifiers, gums, sweeteners. Strength: breadth and long brochure lists. Weakness: brochure-style lists with little per-product detail online.

## Where Manvanta can win (honestly)

1. **Best product pages in the niche.** 200 individual pages with INS numbers, origin, applications and buyer guides already beat marketplace listings and brochure lists. Filling specs, pack sizes, purity and form (see `product-data-completeness.csv`) widens the gap.
2. **Clear origin.** None of the competitors show country of origin per grade online. Keep filling it.
3. **Answers buyers' questions.** Buyer guides (vs pages, how-to-buy) are what AI assistants quote. Competitors have almost none.
4. **Fast, specific quotes.** Product-prefilled quote buttons on every page.

What not to copy: certification claims you don't hold (ISO), "500+ products", "warehouses across India", "In stock" labels you cannot keep current.

## Product-by-product actions

| Product family | Main competitor online | Their edge | Our gap | Action |
|---|---|---|---|---|
| Dairy (WPC, WPI, casein, MPC) | RRKR, IndiaMART sellers | ISO claim, strong IndiaMART catalogue, milk powders | No pack sizes, specs on some grades, no SMP/WMP | Fill protein %, pack size, documents for WPC 80, WPI, acid casein first. List these 5 grades on IndiaMART. Consider SMP/WMP only if you really supply them. |
| Cocoa powder | RRKR, IndiaMART sellers | Price listings | Pack size, fat % per grade | Add fat % and pH from COA to each cocoa grade; one IndiaMART listing per colour grade. |
| Gums (carrageenan, xanthan, pectin, CMC) | AimChem, RRKR (xanthan) | Breadth | Viscosity / mesh specs on some grades | Add viscosity and mesh from TDS; publish xanthan and carrageenan IndiaMART listings. |
| Sweeteners & polyols | AimChem, IndiaMART sellers | Breadth | Purity and pack | Add purity (e.g. sucralose assay) and pack; these are high-intent searches. |
| Emulsifiers | AimChem | Breadth | Pack, form | Add form (powder/flakes/liquid) and pack for GMS, DMG, lecithin, SSL, DATEM. |
| Acids & preservatives | JSM Traders, AimChem | MOQ and "In stock" labels | Origin "on request", no MOQ | Add origin where known and pack size; consider adding MOQ to the website later (needs a new field, ask me). |
| Food additives (phosphates, glycerine, PG) | JSM Traders, AimChem | Pharma grade labels (IP/USP) | Grade detail | Put IP/BP/USP in the Grade field where true. |
| Bakery ingredients | IndiaMART sellers | Volume | Origin, pack | Fill origin and pack for yeast, baking powder, SAPP. |
| Plant proteins | IndiaMART sellers | Volume | Protein %, pack | Add protein % (purity field) and pack. |
| Flavours, starch, oils | AimChem, RRKR (starch) | Breadth | Specs | Lower priority; fill as documents arrive. |

## Measuring it

Once a month, search each family's main keyword (e.g. "WPC 80 supplier Delhi", "sucralose supplier India") on Google and record whether Manvanta, RRKR, AimChem, JSM or an IndiaMART page ranks first. Add the result to `implementation-tracker.md`.
