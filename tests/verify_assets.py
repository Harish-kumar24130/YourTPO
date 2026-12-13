import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def check_index_assets():
    index_path = os.path.join(ROOT, "index.html")
    with open(index_path, "r", encoding="utf-8") as f:
        html = f.read()

    refs = re.findall(r'(?:src|href)=["\']([^"\']+)["\']', html)
    local_refs = [r for r in refs if not r.startswith("http") and not r.startswith("#")]
    missing = [r for r in local_refs if not os.path.exists(os.path.join(ROOT, r))]
    if missing:
        print(f"[FAIL] Missing local assets referenced in index.html: {missing}")
        return False
    print(f"[PASS] All {len(local_refs)} local assets in index.html exist on disk.")
    return True

def check_no_secrets():
    forbidden = [".env", ".env.local", ".env.production"]
    found = [f for f in forbidden if os.path.exists(os.path.join(ROOT, f))]
    if found:
        print(f"[FAIL] Forbidden env files found in repo: {found}")
        return False
    print("[PASS] No .env secret files present in working tree.")
    return True

if __name__ == "__main__":
    ok1 = check_index_assets()
    ok2 = check_no_secrets()
    sys.exit(0 if (ok1 and ok2) else 1)
