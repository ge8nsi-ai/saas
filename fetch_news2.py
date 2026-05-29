import urllib.request
import urllib.parse
import json

def fetch_hn_search(query, limit=10, time_range="past_week"):
    encoded_query = urllib.parse.quote(query)
    # Using numeric filters for time (e.g., past week)
    # 7 days * 24 hours * 60 mins * 60 secs = 604800 seconds
    import time
    timestamp = int(time.time()) - 604800

    url = f"https://hn.algolia.com/api/v1/search?query={encoded_query}&tags=story&numericFilters=created_at_i>{timestamp}&hitsPerPage={limit}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode())
            return data['hits']
    except Exception as e:
        print(f"Error fetching {query}: {e}")
        return []

print("=== LATEST AI NEWS (PAST WEEK) ===")
ai_hits = fetch_hn_search("AI", 10)
for hit in ai_hits:
    print(f"- {hit.get('title')} ({hit.get('url', 'No URL')})")

print("\n=== LATEST LLM NEWS (PAST WEEK) ===")
llm_hits = fetch_hn_search("LLM OR AI Agent", 10)
for hit in llm_hits:
    print(f"- {hit.get('title')} ({hit.get('url', 'No URL')})")

print("\n=== LATEST SAAS NEWS (PAST WEEK) ===")
saas_hits = fetch_hn_search("SaaS", 10)
for hit in saas_hits:
    print(f"- {hit.get('title')} ({hit.get('url', 'No URL')})")
