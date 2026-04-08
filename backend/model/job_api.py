import requests

APP_ID = ""
APP_KEY = ""

def fetch_jobs(role, max_results=5):

    jobs = []
    results_per_page = 50
    pages_needed = (max_results + results_per_page - 1) // results_per_page

    for page in range(1, pages_needed + 1):

        url = f"https://api.adzuna.com/v1/api/jobs/in/search/{page}"

        params = {
            "app_id": APP_ID,
            "app_key": APP_KEY,
            "what": role,
            "results_per_page": results_per_page
        }

        try:
            response = requests.get(url, params=params)
            data = response.json()

            for job in data.get("results", []):
                jobs.append({
                    "title": job.get("title"),
                    "company": job.get("company", {}).get("display_name"),
                    "location": job.get("location", {}).get("display_name"),
                    "created": job.get("created"),
                    "redirect_url": job.get("redirect_url")
                })

                if len(jobs) >= max_results:
                    return jobs

        except Exception as e:
            print("Job API error:", e)

    return jobs