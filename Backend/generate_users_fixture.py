import json, hashlib, base64, secrets, os
from datetime import datetime, timezone

names = [
    ("Tanya", "Sharma"),
    ("Vanshika", "Roy"),
    ("Kajal", "Yadav"),
    ("Brennan", "Savage"),
    ("Arjun", "Mehta"),
    ("Aditya", "Kanwar"),
    ("Priya", "Verma"),
    ("Ananya", "Gupta"),
    ("Aarav", "Patel"),
    ("Ishita", "Singh"),
    ("Rohan", "Kapoor"),
    ("Neha", "Mishra"),
    ("Aditi", "Reddy"),
    ("Vihaan", "Malhotra"),
    ("Sanya", "Joshi"),
    ("Kabir", "Chopra"),
    ("Meera", "Nair"),
    ("Dev", "Kulkarni"),
    ("Pooja", "Desai"),
    ("Ishaan", "Bansal"),
    ("Nisha", "Iyer"),
    ("Krishna", "Rao"),
    ("Simran", "Kaur"),
    ("Dhruv", "Saxena"),
    ("Riya", "Agarwal"),
    ("Manav", "Khanna"),
    ("Sneha", "Pillai"),
    ("Yash", "Thakur"),
    ("Kavya", "Menon"),
    ("Karan", "Arora"),
    ("Diya", "Chatterjee"),
    ("Siddharth", "Jain"),
    ("Mira", "Deshmukh"),
    ("Reyansh", "Shah"),
    ("Shreya", "Mukherjee"),
    ("Nikhil", "Sinha"),
    ("Tanvi", "Ghosh"),
    ("Parth", "Trivedi"),
    ("Avni", "Bhatt"),
    ("Aniket", "More"),
    ("Ira", "Bose"),
    ("Varun", "Shetty"),
    ("Palak", "Sethi"),
    ("Om", "Joshi"),
    ("Manya", "Bhatia"),
    ("Samar", "Dutta"),
    ("Ayesha", "Khan"),
    ("Harsh", "Pandey"),
    ("Tara", "Subramanian"),
    ("Pranav", "Chauhan"),
    ("Lavanya", "Krishnan"),
    ("Ritvik", "Sood"),
    ("Esha", "Banerjee"),
    ("Akash", "Mandal"),
    ("Nandini", "Prasad"),
    ("Abhay", "Dubey"),
    ("Sakshi", "Kamble"),
    ("Kush", "Ahuja"),
    ("Bhavna", "Rathore"),
    ("Raghav", "Purohit"),
]

def django_pbkdf2_sha256(password, iterations=1_000_000):
    salt = secrets.token_urlsafe(12)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), iterations)
    encoded = base64.b64encode(digest).decode().strip()
    return f"pbkdf2_sha256${iterations}${salt}${encoded}"

now = datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")
fixture = []
for i, (first, last) in enumerate(names, start=1):
    username = (first + last + str(i)).lower()
    email = f"{first.lower()}{last.lower()}{i}@gmail.com"
    fixture.append({
        "model": "accounts.user",
        "pk": i,
        "fields": {
            "password": django_pbkdf2_sha256("testing@123"),
            "last_login": None,
            "is_superuser": False,
            "username": username,
            "first_name": first,
            "last_name": last,
            "email": email,
            "is_staff": False,
            "is_active": True,
            "date_joined": now,
            "reg_date": now,
            "groups": [],
            "user_permissions": []
        }
    })

out = "demo_users_fixture.json"
with open(out, "w", encoding="utf-8") as f:
    json.dump(fixture, f, ensure_ascii=False, indent=2)
print(f"Created {out} with {len(fixture)} users.")
