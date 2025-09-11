import pandas as pd
import numpy as np
from itertools import chain
import re, unicodedata

# ACMA dataset
url = "https://www.acma.gov.au/sites/default/files/2020-11/Report-Kids_and_mobiles_June_2020-accessibility_data_file.xlsx"

df = pd.ExcelFile(url)

# Import sheets by startswith 3 and 6
df_access = pd.read_excel(url, sheet_name=[d for d in df.sheet_names if d.startswith("3")][0])
df_usage  = pd.read_excel(url, sheet_name=[d for d in df.sheet_names if d.startswith("6")][0])

def extract_block(df_raw, anchor_text):
    # Find the anchor cell
    pos = [
        (r, c)
        for r in range(df_raw.shape[0])
        for c in range(df_raw.shape[1])
        if isinstance(df_raw.iat[r, c], str)
        and df_raw.iat[r, c].strip().lower() == anchor_text.lower()
    ]
    if not pos:
        raise ValueError(f"Anchor '{anchor_text}' not found.")

    # Anchor position and header row (header is the row just below anchor)
    r0, c0 = pos[0]
    header_row = r0 + 1

    # Sometimes there is a "Total aged 6–13" column immediately left of the anchor
    #  If so, include it as the starting column
    start_c = c0
    if (
        c0 - 1 >= 0
        and isinstance(df_raw.iat[header_row, c0 - 1], str)
        and "total" in df_raw.iat[header_row, c0 - 1].lower()
    ):
        start_c = c0 - 1

    # Collect header names starting at start_c until an empty cell
    headers = ["Year"]
    c = start_c
    while c < df_raw.shape[1] and pd.notna(df_raw.iat[header_row, c]):
        headers.append(str(df_raw.iat[header_row, c]).strip())
        c += 1
    last_c = c - 1

    # Collect data rows until the first blank Year cell
    rows = []
    r = header_row + 1
    while r < df_raw.shape[0] and pd.notna(df_raw.iat[r, 0]):
        rows.append([df_raw.iat[r, 0]] + [df_raw.iat[r, cc] for cc in range(start_c, last_c + 1)])
        r += 1

    # Collect header names starting at start_c until an empty cell
    headers = ["Year"]
    c = start_c
    while c < df_raw.shape[1] and pd.notna(df_raw.iat[header_row, c]):
        headers.append(str(df_raw.iat[header_row, c]).strip())
        c += 1
    last_c = c - 1

    # Collect data rows until the first blank Year cell
    rows = []
    r = header_row + 1
    while r < df_raw.shape[0] and pd.notna(df_raw.iat[r, 0]):
        rows.append([df_raw.iat[r, 0]] + [df_raw.iat[r, cc] for cc in range(start_c, last_c + 1)])
        r += 1

    # Build DataFrame from collected rows
    out = pd.DataFrame(rows, columns=headers)
    # Clean the Year column
    out["Year"] = out["Year"].astype(str).str.extract(r"(\d{4})").astype(int)
    return out

# Extract Gender, Age, and State tables
gender_tbl = extract_block(df_access, "Gender")
age_tbl    = extract_block(df_access, "Age")
state_tbl  = extract_block(df_access, "State / Territory")

# keep only one Total column
age_tbl   = age_tbl.drop(columns=["Total aged 6–13"], errors="ignore")
state_tbl = state_tbl.drop(columns=["Total aged 6–13"], errors="ignore")
gender_tbl = gender_tbl.rename(columns={"Total aged 6–13": "All"})

# combine into one wide table by Year
df_access_combined = (
    gender_tbl
    .merge(age_tbl, on="Year", how="outer")
    .merge(state_tbl, on="Year", how="outer")
    .sort_values("Year", ascending=False)
    .reset_index(drop=True)
)

new_cols = []
for c in df_access_combined.columns:
    if c == "Year":
        new_cols.append(c)
    elif "years" in c:
        new_cols.append(c.replace("years", "y/o"))
    elif c in ("Boys", "Girls", "All"):
        new_cols.append(c)
    else:
        new_cols.append(c.upper())

df_access_combined.columns = new_cols

num_cols = [c for c in df_access_combined.columns if c != "Year"]

df_access_combined[num_cols] = (
    df_access_combined[num_cols]
    .apply(pd.to_numeric, errors="coerce")
    .mul(100)      
    .round(1)     
)

all_categories = [c for c in df_access_combined.columns if c != "Year"]

# Define which columns belong to which category
category_map = {}
for c in all_categories:
    name = c.lower()
    if name in ["boys", "girls"]:
        category_map[c] = "Gender"
    elif "y/o" in name:
        category_map[c] = "Age"
    elif name == "all":
        category_map[c] = "All"
    else:
        category_map[c] = "State/Territory"

# Turn the category_map into a DataFrame
category_df = (
    pd.DataFrame(list(category_map.items()), columns=["Category_Value", "Category_Type"])
    .sort_values(["Category_Type", "Category_Value"])
    .reset_index(drop=True)
)

# Add Category_Id
category_df.insert(0, "Category_id", range(1, len(category_df)+1))

# Melt into long format
long_df = df_access_combined.melt(id_vars="Year", var_name="Category_Value", value_name="Access_Percentage")

# Merge with category_df to get Category_Id
children_mobile_access_df = (
    long_df.merge(category_df[["Category_id", "Category_Value"]], on="Category_Value", how="left")
           .loc[:, ["Year", "Category_id", "Access_Percentage"]]
           .sort_values(["Year", "Category_id"])
           .reset_index(drop=True)
)

children_mobile_access_df.to_csv("Children_Mobile_Access.csv", index=False)

new_category_value = "6–9 y/o"

if not (category_df["Category_Value"].str.strip().str.lower() == new_category_value.lower()).any():
    next_id = (category_df["Category_id"].max() if len(category_df) else 0) + 1
    category_df = pd.concat([
        category_df,
        pd.DataFrame([{
            "Category_id": next_id,
            "Category_Type": "Age",
            "Category_Value": new_category_value
        }])
    ], ignore_index=True)

# keep consistent ordering
category_df = category_df.sort_values(["Category_Type","Category_Value"]).reset_index(drop=True)
category_df.to_csv("Category.csv", columns=["Category_id", "Category_Type", "Category_Value"], index=False)

def is_year(v):
    if pd.isna(v): return False
    if isinstance(v, (int, float, np.integer, np.floating)):
        v = int(float(v));  return 2000 <= v <= 2099
    if isinstance(v, str):
        return re.fullmatch(r"\s*20\d{2}\s*", v) is not None
    return False

def to_percent(x):
    if pd.isna(x): return np.nan
    s = str(x).strip().replace("%", "")
    try:
        v = float(s)
        return v * 100 if 0 <= v <= 1 else v
    except:
        return np.nan

def stop_at_blank_firstcol(block_df):
    for idx, val in zip(block_df.index, block_df.iloc[:, 0]):
        if pd.isna(val) or str(val).strip() == "":
            return block_df.loc[:idx - 1]
    return block_df

def extract_total(df_usage):
    total_row = df_usage[df_usage.astype(str).apply(
        lambda r: r.str.contains(r"\bTotal\b", case=False, na=False).any(), axis=1
    )].index[0]

    hdr_row = total_row + 1
    hdr_list = df_usage.iloc[hdr_row, :].tolist()  
    # find contiguous year columns
    year_idx, started = [], False
    for j, v in enumerate(hdr_list):
        if not started and is_year(v):
            started = True; year_idx.append(j)
        elif started:
            if is_year(v): year_idx.append(j)
            else: break

    # data rows below header, stop at first blank in first column
    block = df_usage.iloc[hdr_row + 1:, [0] + year_idx].copy()
    block = stop_at_blank_firstcol(block)

    years = [int(float(df_usage.iat[hdr_row, j])) for j in year_idx]
    block.columns = ["Activity"] + years
    block = block.dropna(how="all", subset=years)

    long = block.melt("Activity", years, "Year", "Usage Percentage")
    long["Usage Percentage"] = long["Usage Percentage"].apply(to_percent)
    long["Year"] = long["Year"].astype(int)
    long["Category Type"] = "All"
    long["Category Value"] = "All"
    return long[["Year", "Activity", "Category Type", "Category Value", "Usage Percentage"]]

def extract_multi_group(df_usage, section_regex, category_type_label):
    sec_row = df_usage[df_usage.astype(str).apply(
        lambda r: r.str.contains(section_regex, case=False, na=False).any(), axis=1
    )].index[0]

    groups_row_idx = sec_row + 1
    years_row_idx  = sec_row + 2

    group_row = df_usage.iloc[groups_row_idx, :].tolist()
    year_row  = df_usage.iloc[years_row_idx,  :].tolist()

    # ffill group labels across the row
    groups_ff, cur = [], None
    for v in group_row:
        if isinstance(v, str) and v.strip(): cur = v.strip()
        groups_ff.append(cur)

    # collect year column indexes for each group
    group_to_cols = {}
    for j in range(1, len(year_row)):  # skip first column (activity label)
        g = groups_ff[j]; y = year_row[j]
        if g and is_year(y):
            group_to_cols.setdefault(g, []).append(j)
        
        # data rows start below years_row_idx; stop at first blank in first column
    start = years_row_idx + 1
    block = df_usage.iloc[start:, [0] + sorted({c for cols in group_to_cols.values() for c in cols})].copy()
    block = stop_at_blank_firstcol(block)

    # build long table for each group
    parts = []
    for g, col_idx in group_to_cols.items():
        sub = df_usage.iloc[start:, [0] + col_idx].copy()
        sub = stop_at_blank_firstcol(sub)

        years = [int(float(df_usage.iat[years_row_idx, j])) for j in col_idx]
        sub.columns = ["Activity"] + years
        sub = sub.dropna(how="all", subset=years).dropna(subset=["Activity"])

        sub_long = sub.melt("Activity", years, "Year", "Usage Percentage")
        sub_long["Usage Percentage"] = sub_long["Usage Percentage"].apply(to_percent)
        sub_long["Year"] = sub_long["Year"].astype(int)
        sub_long["Category Type"] = category_type_label
        sub_long["Category Value"] = g
        parts.append(sub_long)

    if not parts:
        return pd.DataFrame(columns=["Activity","Year","Category Type","Category Value","Usage Percentage"])

    out = (pd.concat(parts, ignore_index=True)
             [["Year", "Activity","Category Type","Category Value","Usage Percentage"]]
             .reset_index(drop=True))
    return out

df_total_long = extract_total(df_usage)
df_gender_long = extract_multi_group(df_usage, r"\bGender\b", "Gender")
df_age_long = extract_multi_group(df_usage, r"\bAge\b", "Age")
df_state_long = extract_multi_group(df_usage, r"State\s*/\s*Territory", "State/Territory")

# Combine everything
dfs = [d for d in [df_total_long, df_gender_long, df_age_long, df_state_long] if not d.empty]
df_all_long = pd.concat(dfs, ignore_index=True)

def col(df, name):
    key = re.sub(r"\s+", "", name).lower()
    for c in df.columns:
        if re.sub(r"\s+", "", str(c)).lower() == key:
            return c
    raise KeyError(f"Column not found: {name}. Have: {list(df.columns)}")

usage_col = col(df_all_long, "Usage Percentage")
type_col = col(df_all_long, "Category Type")
value_col = col(df_all_long, "Category Value")
year_col = col(df_all_long, "Year")
act_col = col(df_all_long, "Activity")

# One decimal place for usage
df_all_long[usage_col] = pd.to_numeric(df_all_long[usage_col], errors="coerce").round(1)

# Age labels: "years old" -> "y/o"
mask_age = df_all_long[type_col].astype(str).str.strip().str.casefold().eq("age")
df_all_long.loc[mask_age, value_col] = (
    df_all_long.loc[mask_age, value_col]
      .astype(str)
      .str.replace(r"\byear?\s*olds\b", " y/o", flags=re.I, regex=True)
      .str.replace(r"\s+", " ", regex=True)
      .str.strip()
)

# Uppercase state/territory names
norm = lambda s: re.sub(r"[^a-z]", "", str(s).casefold())
mask_state = df_all_long[type_col].apply(norm).eq("stateterritory")
df_all_long.loc[mask_state, value_col] = df_all_long.loc[mask_state, value_col].astype(str).str.upper()

df_all_long[year_col] = pd.to_numeric(df_all_long[year_col], errors="coerce").astype("Int64")
df_all_long = (
    df_all_long[[act_col, year_col, type_col, value_col, usage_col]]
      .sort_values([type_col, value_col, act_col, year_col])
      .reset_index(drop=True)
)

def norm(s):
    if pd.isna(s): return s
    s = unicodedata.normalize("NFKC", str(s))       # normalize unicode (–, em-dash, nbsp)
    s = s.replace("\u00A0", " ")                    # nbsp -> space
    s = s.replace("–", "-").replace("—", "-")       # en/em dash -> hyphen
    s = re.sub(r"\s*/\s*", "/", s)                  # trim spaces around '/'
    s = re.sub(r"\s+", " ", s).strip()              # collapse spaces
    return s

# keep 1-decimal percentage
df_all_long["Usage Percentage"] = pd.to_numeric(df_all_long["Usage Percentage"], errors="coerce").round(1)

left = df_all_long.copy()
left["n_type"]  = left["Category Type"].map(norm)
left["n_value"] = left["Category Value"].map(norm)

right = category_df[["Category_id","Category_Type","Category_Value"]].copy()
right["n_type"]  = right["Category_Type"].map(norm)
right["n_value"] = right["Category_Value"].map(norm)
lookup = right[["Category_id","n_type","n_value"]].drop_duplicates()

# join to get Category_id
merged = left.merge(lookup, on=["n_type","n_value"], how="left", validate="m:1")

# finalize output
merged["Category_id"] = merged["Category_id"].astype("Int64")
usage_out = (merged.rename(columns={"Usage Percentage":"Usage_Percentage"})
             [["Year","Category_id","Activity","Usage_Percentage"]]
             .sort_values(["Year","Category_id","Activity"])
             .reset_index(drop=True))

usage_out.to_csv("Children_Mobile_Usage.csv", index=False)

# ABS: Household Use of IT
url = "https://www.abs.gov.au/statistics/industry/technology-and-innovation/household-use-information-technology/2016-17/81460do001_201617.xls"

# Import table 1
df = pd.read_excel(url, sheet_name="Table 1", header=None)

states = [
    "New South Wales",
    "Victoria",
    "Queensland",
    "South Australia",
    "Western Australia",
    "Tasmania",
    "Northern Territory",
    "Australian Capital Territory",
    "Total" 
]

# Locate state rows
state_rows = {name: df.index[df[0] == name][0] for name in states}

# Extract numeric blocks
# With internet = cols 1–5, Total households = cols 6–10, Percentage = cols 11–15
years = ["2008–09", "2010–11", "2012–13", "2014–15", "2016–17"]

records = []
for state, row in state_rows.items():
    for i, year in enumerate(years):
        with_internet = df.iloc[row, 1 + i]
        total = df.iloc[row, 6 + i]
        percent = None
        if 11 + i < df.shape[1]:
            percent = df.iloc[row, 11 + i]

        records.append({
            "Year": year,
            "State_Name": state,
            "With_Internet": float(str(with_internet).replace(",", "")),
            "Total_Households": float(str(total).replace(",", "")),
            "With_Internet_Percentage": (
                float(str(percent).replace(",", "")) if pd.notna(percent) else None
            ),
        })

df_states = pd.DataFrame(records)


# Original numbers are in '000, multiply by 1000 for counts
df_states["With_Internet"] = (df_states["With_Internet"] * 1000).astype("Int64")
df_states["Total_Households"] = (df_states["Total_Households"] * 1000).astype("Int64")

def normalize_year(y):
    parts = str(y).replace("–", "-").split("-")
    if len(parts) == 2:
        start = int(parts[0])        
        end_two = int(parts[1])     
        return int(str(start)[:2] + f"{end_two:02d}")
    return None

df_states["Year"] = df_states["Year"].apply(normalize_year)

# Extract unique states from df_states
unique_states = df_states["State_Name"].drop_duplicates().reset_index(drop=True)

df_states_ref = pd.DataFrame({
    "State_id": range(1, len(unique_states) + 1),
    "State_Name": ["All" if s.strip().lower() == "total" else s for s in unique_states]
})

# Merge back into df_states to assign State_Id
df_export = df_states.merge(df_states_ref, on="State_Name", how="left")

# Keep only relational columns for Internet_Access table
df_internet = df_export[[
    "Year",
    "State_id",
    "With_Internet",
    "Total_Households",
    "With_Internet_Percentage"
]]
df_internet = df_internet.sort_values(["Year", "State_id"]).reset_index(drop=True)

df_states_ref.to_csv("State.csv", index=False)
df_internet.to_csv("Internet_Access.csv", index=False)

# Import table 5
df = pd.read_excel(url, sheet_name="Table 5", header=None)

IM_COLS = {'Yes': 5, 'No': 6, "Don't know": 7}      # Exposure to inappropriate material (%)
CY_COLS = {'Yes':14, 'No':15, "Don't know":16}      # Cyberbullying (%)

state_names = set(df_states_ref["State_Name"]) 
state_rows = {}
for r in range(df.shape[0]):
    val = df.iat[r, 0]
    if pd.notna(val):
        name = str(val).strip()
        if name in state_names:         
            state_rows[r] = name

def to_float(x):
    try:
        return float(str(x).replace(",", ""))
    except Exception:
        return None

order_map = {"Yes": 0, "No": 1, "Don't know": 2}
im_rows, cy_rows = [], []

for r_idx, sname in state_rows.items():
    sid = int(df_states_ref.loc[df_states_ref["State_Name"] == sname, "State_id"].iloc[0])

    # Exposure to inappropriate material (%)
    for st, c in IM_COLS.items():
        im_rows.append({
            "State_id": sid,
            "Exposure_Status": st,
            "Percentage": to_float(df.iat[r_idx, c])
        })
    # Cyberbullying (%)
    for st, c in CY_COLS.items():
        cy_rows.append({
            "State_id": sid,
            "Cyberbullying": st,
            "Percentage": to_float(df.iat[r_idx, c])
        })

df_im = pd.DataFrame(im_rows)
df_cy = pd.DataFrame(cy_rows)

if not df_im.empty:
    df_im["__ord"] = df_im["Exposure_Status"].map(order_map)
    df_im = df_im.sort_values(["State_id", "__ord"]).drop(columns="__ord").reset_index(drop=True)
if not df_cy.empty:
    df_cy["__ord"] = df_cy["Cyberbullying"].map(order_map)
    df_cy = df_cy.sort_values(["State_id", "__ord"]).drop(columns="__ord").reset_index(drop=True)

df_im.to_csv("Inappropriate_Material.csv", index=False)
df_cy.to_csv("Children_Cyberbullying.csv", index=False)

# ACMA: Childrens’ participation in Internet and mobile phones
url = "https://www.abs.gov.au/statistics/people/people-and-communities/childrens-participation-cultural-and-leisure-activities-australia/apr-2012/49010do019_201204.xls"

df = pd.read_excel(url, sheet_name="Table_19", header=None, engine="xlrd", nrows=40)

# unify any hyphen/dash to en-dash "–"
def unify_dash(s: str) -> str:
    if s is None or (isinstance(s, float) and pd.isna(s)): return ""
    return re.sub(r"[\-‐-–—]", "–", str(s)).strip()

AGE_HEADERS = ["5–8", "9–11", "12–14"]
hdr_row = None
age_col_idx = {}
for r in range(df.shape[0]):
    found = {}
    for c in range(1, df.shape[1]):
        val = unify_dash(df.iat[r, c])
        if val in AGE_HEADERS:
            found[val] = c
    if len(found) == len(AGE_HEADERS):
        hdr_row, age_col_idx = r, found
        break

HOURS_CANON = [
    "<2 hours",     
    "3–4 hours",
    "5–9 hours",
    "10–19 hours",
    ">20 hours",    
]

def canon_hour(raw: str) -> str:
    s = unify_dash(raw)
    if s == "2 hours or less": return "<2 hours"
    if s == "20 hours or more": return ">20 hours"
    return s  

# locate the first hour row under the header
start_row = None
for r in range(hdr_row + 1, df.shape[0]):
    cell = unify_dash(df.iat[r, 0])
    if cell in {"2 hours or less", "3–4 hours", "5–9 hours", "10–19 hours", "20 hours or more"}:
        start_row = r
        break

def to_int_000(x):
    try: return int(round(float(str(x).replace(",", "")) * 1000))
    except: return None

# collect exactly the five buckets
rows = []
for want in ["2 hours or less", "3–4 hours", "5–9 hours", "10–19 hours", "20 hours or more"]:
    row_idx = None
    for r in range(start_row, df.shape[0]):
        cell = unify_dash(df.iat[r, 0])
        if cell == unify_dash(want):
            row_idx = r
            break
    if row_idx is None:
        continue
    out_label = canon_hour(want)
    for age in AGE_HEADERS:
        c = age_col_idx[age]
        rows.append({
            "Age_Group": age,
            "Hours_Per_Week": out_label,
            # numbers are in '000 → convert to counts
            "Total": to_int_000(df.iat[row_idx, c]),
        })

children_hours = pd.DataFrame(rows, columns=["Age_Group", "Hours_Per_Week", "Total"])

hour_order = {h: i for i, h in enumerate(HOURS_CANON)}
children_hours["__h"] = children_hours["Hours_Per_Week"].map(hour_order)
children_hours = (children_hours
                  .sort_values(["Age_Group", "__h"])
                  .drop(columns="__h")
                  .reset_index(drop=True))

children_hours.to_csv("Children_InternetUseHours.csv", index=False)