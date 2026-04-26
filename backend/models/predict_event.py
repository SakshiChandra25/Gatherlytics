import sys, json, os
import pandas as pd
import joblib

# Determine absolute paths
base_dir = os.path.dirname(os.path.abspath(__file__))
model_dir = base_dir

# Load models
model = joblib.load(os.path.join(model_dir, "planner_model.pkl"))
encoder = joblib.load(os.path.join(model_dir, "encoder.pkl"))
label_enc = joblib.load(os.path.join(model_dir, "label_encoder.pkl"))

# Read input JSON
print(f"Python received input: {sys.argv[1]}", file=sys.stderr)
event_data = json.loads(sys.argv[1])

# Convert to DataFrame
df = pd.DataFrame([event_data])

categorical_cols = ['EventType', 'LocationType', 'Season', 'TimeOfDay', 'FoodType',
                    'CuisinePreference', 'AgeGroupOfGuests', 'ServiceStyle', 'SpecialRequests']
numerical_cols = ['Guests', 'Budget', 'EventDuration']

# Preprocessing
for col in categorical_cols:
    if col in df:
        df[col] = df[col].apply(lambda x: x[0] if isinstance(x, list) else x)
        df[col] = df[col].astype(str)
        df[col] = df[col].replace('', 'None').fillna('None')

for col in numerical_cols:
    if col in df:
        df[col] = df[col].apply(lambda x: x[0] if isinstance(x, list) else x)
        df[col] = pd.to_numeric(df[col], errors='coerce')
        df[col] = df[col].fillna(df[col].median() if not df[col].isnull().all() else 0)

print(f"Processed model input: {df.to_dict('records')}", file=sys.stderr)

# Encode
encoded_cat = encoder.transform(df[categorical_cols])
encoded_cat_df = pd.DataFrame(encoded_cat, columns=encoder.get_feature_names_out(categorical_cols))

# Match the column order from train.py: numerical first, then categorical
X_test_final = pd.concat([df[numerical_cols].reset_index(drop=True), encoded_cat_df], axis=1)

# Ensure all expected columns are present
X_test_final = X_test_final.reindex(columns=model.feature_names_in_, fill_value=0)

y_pred = model.predict(X_test_final)
final_label = label_enc.inverse_transform(y_pred)[0]

print(final_label)
