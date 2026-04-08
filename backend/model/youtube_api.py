import requests

# 🔑 Paste your YouTube API key here
YOUTUBE_API_KEY = ""

def fetch_courses_from_youtube(skill, max_results=3):
    """
    Fetches YouTube videos related to a skill as course recommendations
    """

    query = f"{skill} full course"

    url = "https://www.googleapis.com/youtube/v3/search"
    params = {
        "part": "snippet",
        "q": query,
        "type": "video",
        "maxResults": max_results,
        "key": YOUTUBE_API_KEY
    }

    response = requests.get(url, params=params)

    # If API fails, return empty list
    if response.status_code != 200:
        return []

    data = response.json()
    courses = []

    for item in data.get("items", []):
        courses.append({
            "course_name": item["snippet"]["title"],
            "platform": "YouTube",
            "skill": skill,
            "link": f"https://www.youtube.com/watch?v={item['id']['videoId']}"
        })

    return courses
