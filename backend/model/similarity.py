import pandas as pd
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

# Load dataset
DATA_PATH = "C:\\Users\\deept\\Smart-Career-Companion\\backend\\data\\CareerMap- Mapping Tech Roles With Personality & Skills.csv"

df = pd.read_csv(DATA_PATH)

# Separate features and role
FEATURE_COLUMNS = df.columns.drop("Role")

# Create role-wise average vectors
role_vectors = (
    df.groupby("Role")[FEATURE_COLUMNS]
    .mean()
)

def get_top_k_roles(user_input: dict, k=3):
    """
    user_input: dictionary {feature_name: value}
    k: number of top roles to return
    """

    # Convert user input to vector
    user_vector = np.array([user_input[col] for col in FEATURE_COLUMNS]).reshape(1, -1)

    similarities = {}

    for role in role_vectors.index:
        role_vector = role_vectors.loc[role].values.reshape(1, -1)
        score = cosine_similarity(user_vector, role_vector)[0][0]
        similarities[role] = score

    # Sort roles by similarity score
    top_roles = sorted(similarities.items(), key=lambda x: x[1], reverse=True)

    return top_roles[:k]
