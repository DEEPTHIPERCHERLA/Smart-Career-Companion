import pandas as pd
MIN_GAPS = 3
ROLE_TOP_PERCENT = 0.35   # top 35% skills define the role
MIN_IMPORTANCE = 2.5     # ignore weakly associated skills
from sklearn.linear_model import LinearRegression

DATA_PATH = "C:\\Users\\deept\\Smart-Career-Companion\\backend\\data\\CareerMap- Mapping Tech Roles With Personality & Skills.csv"

df = pd.read_csv(DATA_PATH)

TECHNICAL_SKILLS = [
    "Database Fundamentals",
    "Computer Architecture",
    "Distributed Computing Systems",
    "Cyber Security",
    "Networking",
    "Software Development",
    "Programming Skills",
    "Project Management",
    "Computer Forensics Fundamentals",
    "Technical Communication",
    "AI ML",
    "Software Engineering",
    "Business Analysis",
    "Communication skills",
    "Data Science",
    "Troubleshooting skills",
    "Graphics Designing"
]
# Create role-wise average skill requirements
role_skill_matrix = (
    df.groupby("Role")[TECHNICAL_SKILLS]
    .mean()
)
def compute_skill_gap(user_input: dict, role: str):
    gaps = {}

    # Get only rows of selected role
    role_data = df[df["Role"] == role]

    # Use technical skills only
    X = role_data[TECHNICAL_SKILLS]

    # Train regression model for each skill
    for skill in TECHNICAL_SKILLS:

        y = role_data[skill]

        model = LinearRegression()
        model.fit(X, y)

        # Predict expected level for this user
        user_vector = [[user_input.get(s, 0) for s in TECHNICAL_SKILLS]]
        predicted_level = model.predict(user_vector)[0]

        user_level = user_input.get(skill, 0)

        gap = round(max(0, predicted_level - user_level), 2)

        if gap > 0:
            gaps[skill] = gap

    # Select top 3 most significant gaps
    gaps = dict(sorted(gaps.items(), key=lambda x: x[1], reverse=True)[:3])

    return {
        "skill_gaps": gaps
    }