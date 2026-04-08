import requests

# 🔑 Hardcoded keys (for now)
GOOGLE_API_KEY = ""
SEARCH_ENGINE_ID = ""

def fetch_certifications(role, skill_gaps=None, max_results=5):
    certifications = []

    url = "https://www.googleapis.com/customsearch/v1"

    query = f"{role} free certification course online"

    params = {
        "key": GOOGLE_API_KEY,
        "cx": SEARCH_ENGINE_ID,
        "q": query,
        "num": max_results
    }

    try:
        response = requests.get(url, params=params)
        data = response.json()

        for item in data.get("items", []):
            certifications.append({
                "course_name": item.get("title"),
                "platform": "Free Certification",
                "link": item.get("link")
            })

    except Exception as e:
        print("Certification API error:", e)

    # 🔥 FALLBACK (if nothing returned)
    if len(certifications) == 0:
        certifications = [
            {
                "course_name": f"{role} Certification - freeCodeCamp",
                "platform": "freeCodeCamp",
                "link": f"https://www.freecodecamp.org/"
            },
            {
                "course_name": f"{role} Professional Certificate - Alison",
                "platform": "Alison",
                "link": "https://alison.com/"
            },
            {
                "course_name": f"{role} Online Certification - edX",
                "platform": "edX",
                "link": "https://www.edx.org/"
            }
        ]

    return certifications[:3]