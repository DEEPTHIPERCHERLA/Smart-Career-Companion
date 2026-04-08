import pandas as pd
from model.youtube_api import fetch_courses_from_youtube

COURSE_DATA_PATH = "C:\\Users\\deept\\Smart-Career-Companion\\backend\\data\\courses.csv"

courses_df = pd.read_csv(COURSE_DATA_PATH)

def recommend_courses(role, max_courses=4):
    """
    Recommend learning resources based on the recommended role
    instead of skill gaps.
    """

    recommendations = []

    youtube_courses = fetch_courses_from_youtube(role)

    for course in youtube_courses:
        recommendations.append(course)

    return recommendations[:max_courses]