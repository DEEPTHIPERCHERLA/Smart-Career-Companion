from datetime import datetime, timedelta
from collections import defaultdict

def analyze_job_trend(jobs):
    today = datetime.now().astimezone()
    cutoff_date = today - timedelta(days=90)
    week_counts = defaultdict(int)

    for job in jobs:
        created = job.get("created")

        if not created:
            continue

        try:
            date = datetime.fromisoformat(created.replace("Z", "+00:00"))

            # 🔹 Filter jobs older than 30 days
            if date < cutoff_date:
                continue

            year, week_number, _ = date.isocalendar()
            week_key = (year, week_number)

            week_counts[week_key] += 1

        except:
            continue

    if len(week_counts) == 0:
        return {
            "trend": "No data",
            "weekly_counts": {}
        }

    sorted_weeks = sorted(week_counts.items(), key=lambda x: x[0])

    # Take last 4 weeks
    last_weeks = sorted_weeks[-4:]

    weekly_counts = {f"Week {week} ({year})": c for (year, week), c in last_weeks}

    counts = [c for _, c in last_weeks]

    # Linear regression slope calculation
    n = len(counts)

    if n >= 2:
        x = list(range(1, n + 1))  # weeks [1,2,3,4]

        sum_x = sum(x)
        sum_y = sum(counts)
        sum_xy = sum(i * j for i, j in zip(x, counts))
        sum_x2 = sum(i * i for i in x)

        numerator = n * sum_xy - sum_x * sum_y
        denominator = n * sum_x2 - (sum_x ** 2)

        slope = numerator / denominator if denominator != 0 else 0

        # Determine trend
        if slope > 1:
            trend = "Increasing"
        elif slope < -1:
            trend = "Decreasing"
        else:
            trend = "Stable"
    else:
        trend = "Stable"

    return {
        "trend": trend,
        "weekly_counts": weekly_counts
    }