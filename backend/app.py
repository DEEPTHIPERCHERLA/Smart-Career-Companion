from flask import Flask, request, jsonify
from flask_cors import CORS
from model.similarity import get_top_k_roles
from model.gap_analysis import compute_skill_gap
from model.course_recommendation import recommend_courses
from model.certification_api import fetch_certifications
from model.job_api import fetch_jobs
from model.trend_analysis import analyze_job_trend

app = Flask(__name__)
CORS(app)

# -----------------------------
# Feature Groups
# -----------------------------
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

PERSONALITY_TRAITS = [
    "Openness",
    "Conscientousness",
    "Extraversion",
    "Agreeableness",
    "Emotional_Range",
    "Conversation",
    "Openness to Change",
    "Hedonism",
    "Self-enhancement",
    "Self-transcendence"
]

# -----------------------------
# Normalization Function
# -----------------------------
def normalize_user_input(raw_input: dict):
    """
    Converts user input (1–5 scale) to dataset-compatible scale
    Technical skills: 1–5 -> 0–6
    Personality traits: 1–5 -> 0–1
    """
    normalized = {}

    for key, value in raw_input.items():
        if key in TECHNICAL_SKILLS:
            normalized[key] = round((value - 1) * (6 / 4), 2)

        elif key in PERSONALITY_TRAITS:
            normalized[key] = round(value / 5, 2)

        else:
            normalized[key] = value

    return normalized


# -----------------------------
# API Endpoint
# -----------------------------
@app.route("/recommend", methods=["POST"])
def recommend():
    raw_user_data = request.json

    # ✅ Normalize input
    user_data = normalize_user_input(raw_user_data)

    # ✅ Get top roles
    top_roles = get_top_k_roles(user_data, k=3)

    results = []

    for role, score in top_roles:
        gap_info = compute_skill_gap(user_data, role)

        # ✅ OPTION 1 FIX:
        # If no gaps, recommend general upskilling courses
        skills_for_courses = (
            gap_info["skill_gaps"]
            if gap_info["skill_gaps"]
            else {role: 1}
        )

        courses = recommend_courses(role)
        certifications = fetch_certifications(role, gap_info["skill_gaps"])
        
        # 5 jobs for display
        jobs_display = fetch_jobs(role, 5)

        # 150 jobs for trend analysis
        jobs_for_trend = fetch_jobs(role, 150)

        trend = analyze_job_trend(jobs_for_trend)

        results.append({
            "role": role,
            "similarity_score": round(score, 4),
            "skill_gaps": gap_info["skill_gaps"],
            "recommended_courses": courses,
            "recommended_certifications": certifications,
            "recommended_jobs": jobs_display,
            "hiring_trend": trend
        })

    return jsonify(results)


if __name__ == "__main__":
    app.run(debug=True)