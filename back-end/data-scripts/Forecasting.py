import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from scipy.optimize import curve_fit

# logistic curve
def logistic(x, L, k, x0):
    return L / (1 + np.exp(-k * (x - x0)))

# fit logistic to percentages, fallback to linear if not enough data
def fit_logistic_percentage(years, pct):
    years = years.astype(float)
    pct = pct.astype(float)

    # if not enough unique years (<3) or all percentages are flat, fallback to linear with a 97% cap
    if len(np.unique(years)) < 3 or np.allclose(pct, pct[0]): 
        lin = LinearRegression().fit(years.reshape(-1, 1), pct)
        return lambda x: np.clip(lin.predict(np.array(x).reshape(-1, 1)), 0, 97)

    # initial guesses for logistic fit: L≈97 (upper bound), k≈0.3 (growth rate), x0≈median year
    p0 = [97, 0.3, np.median(years)] 
    # bounds for the parameters: L between 85–100, k between tiny positive and 5, x0 within ±10 years of data range
    bounds = ([85, 1e-4, years.min()-10], [100, 5, years.max()+10]) 

    try:
        # try to fit logistic curve with initial guesses and parameter bounds
        popt, _ = curve_fit(logistic, years, pct, p0=p0, bounds=bounds, maxfev=20000)
        L, k, x0 = popt
        return lambda x: np.clip(logistic(np.array(x), L, k, x0), 0, 100)
    except Exception:
        lin = LinearRegression().fit(years.reshape(-1, 1), pct)
        return lambda x: np.clip(lin.predict(np.array(x).reshape(-1, 1)), 0, 97)

# load dataset
csv_path = "Internet_Access.csv"
df = pd.read_csv(csv_path)

# fix types
df["Year"] = df["Year"].astype(int)
df["State_id"] = df["State_id"].astype(int)

# fill missing percentages
if "With_Internet_Percentage" not in df.columns:
    df["With_Internet_Percentage"] = np.nan
mask = df["With_Internet_Percentage"].isna()
df.loc[mask, "With_Internet_Percentage"] = (
    df.loc[mask, "With_Internet"].astype(float) /
    df.loc[mask, "Total_Households"].replace(0, np.nan).astype(float) * 100
).clip(0, 100)

# predict per state
target_years = [2019, 2021, 2023, 2025]
pred_rows = []

for state_id, g in df.groupby("State_id"):
    existing = set(g["Year"])
    years_to_predict = [y for y in target_years if y not in existing]
    if not years_to_predict or g["Year"].nunique() < 2:
        continue

    # fit households linearly
    X = g[["Year"]].values
    total_model = LinearRegression().fit(X, g["Total_Households"].values)

    # fit percentage with logistic
    pct_model = fit_logistic_percentage(g["Year"].values, g["With_Internet_Percentage"].values)

    # predictions
    Xp = np.array(years_to_predict).reshape(-1, 1)
    pred_total = np.maximum(1, np.round(total_model.predict(Xp))).astype(int)
    pred_pct = np.round(pct_model(years_to_predict), 1)
    pred_with = np.maximum(0, np.round(pred_total * pred_pct / 100)).astype(int)

    pred_rows.append(pd.DataFrame({
        "Year": years_to_predict,
        "State_id": state_id,
        "With_Internet": pred_with,
        "Total_Households": pred_total,
        "With_Internet_Percentage": pred_pct
    }))

# combine and save
if pred_rows:
    pred_df = pd.concat(pred_rows, ignore_index=True)
    combined = pd.concat([df, pred_df], ignore_index=True)
    combined = combined.sort_values(["State_id", "Year"]).reset_index(drop=True)
    combined.to_csv(csv_path, index=False)
else:
    print("No predictions added.")