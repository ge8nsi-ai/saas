import urllib.request
import urllib.parse
import json

def fetch_hn_stories(query, limit=10):
    encoded_query = urllib.parse.quote(query)
    url = f"https://hn.algolia.com/api/v1/search?query={encoded_query}&tags=story&hitsPerPage={limit}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode())
            return data['hits']
    except Exception as e:
        print(f"Error fetching {query}: {e}")
        return []

print("=== LATEST AI NEWS ===")
ai_hits = fetch_hn_stories("AI OR LLM", 10)
for hit in ai_hits:
    print(f"- {hit.get('title')} ({hit.get('url', 'No URL')})")

print("\n=== LATEST SAAS NEWS ===")
saas_hits = fetch_hn_stories("SaaS", 5)
for hit in saas_hits:
    print(f"- {hit.get('title')} ({hit.get('url', 'No URL')})")
