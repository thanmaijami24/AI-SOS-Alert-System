import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
import joblib
data = pd.read_csv("accident_data.csv")
print("Dataset:")
print(data.head())
X = data.drop("Severity", axis=1)
y = data["Severity"]
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)
print("\nModel Accuracy:", accuracy)
joblib.dump(model, "accident_model.pkl")
print("\nModel Saved Successfully!")
import pandas as pd

sample = pd.DataFrame(
    [[90, 1, 1, 1, 2]],
    columns=["Speed", "Weather", "RoadType", "Light", "Vehicles"]
)

prediction = model.predict(sample)

print("\nPrediction:", prediction[0])
prediction = model.predict(sample)

print("\nPrediction:", prediction[0])