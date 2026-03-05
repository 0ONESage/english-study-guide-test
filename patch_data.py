import json
import ast
import urllib.request
import os

def update_script():
    # Read the current script.py
    with open("script.py", "r", encoding="utf-8") as f:
        content = f.read()
    
    # Extract the data dictionary string
    start_idx = content.find("data = {")
    end_idx = content.find("with open(", start_idx)
    
    dict_str = content[start_idx + 7 : end_idx].strip()
    
    # We can evaluate this dict safely using ast.literal_eval
    data = ast.literal_eval(dict_str)
    
    # Add new fields to each work
    for work in data["works"]:
        title = work["title"]
        # Default empty structures
        work["historicalContext"] = f"Historical context for {title}."
        work["relationships"] = []
        
        if "Cask of Amontillado" in title:
            work["historicalContext"] = "Reflects Poe's fascination with secret societies and psychological horror in the 1840s, detached from specific political events."
            work["relationships"] = [
                {"source": "Montresor", "target": "Fortunato", "type": "enemies", "label": "murderer of"},
                {"source": "Fortunato", "target": "Montresor", "type": "enemies", "label": "unsuspecting victim of"}
            ]
        elif "The Lottery" in title:
            work["historicalContext"] = "Written shortly after WWII, reflecting the era's shock at the Holocaust, conformity, and the dark side of small-town American life."
            work["relationships"] = [
                {"source": "Tessie Hutchinson", "target": "Mr. Summers", "type": "enemies", "label": "victim of"},
                {"source": "Mr. Summers", "target": "The Village", "type": "allies", "label": "ritual leader for"},
                {"source": "Old Man Warner", "target": "The Village", "type": "allies", "label": "voices tradition for"}
            ]
        elif "Worn Path" in title:
            work["historicalContext"] = "Set in the rural South during the early 20th century, highlighting the enduring struggles and racism faced by African Americans post-Reconstruction."
            work["relationships"] = [
                {"source": "Phoenix Jackson", "target": "Grandson", "type": "allies", "label": "cares for"},
                {"source": "Phoenix Jackson", "target": "The Hunter", "type": "enemies", "label": "threatened by"}
            ]
        elif "Animal Farm" in title:
            work["historicalContext"] = "A direct allegory for the Russian Revolution of 1917 and the subsequent rise of Joseph Stalin's totalitarian regime."
            work["relationships"] = [
                {"source": "Napoleon", "target": "Snowball", "type": "enemies", "label": "exiles"},
                {"source": "Napoleon", "target": "Boxer", "type": "enemies", "label": "betrays"},
                {"source": "Old Major", "target": "All Animals", "type": "allies", "label": "inspires"},
                {"source": "Squealer", "target": "Napoleon", "type": "allies", "label": "propagandist for"}
            ]
        elif "Frankenstein" in title:
            work["historicalContext"] = "Written during the Industrial Revolution and the Romantic era, reflecting anxieties about unchecked scientific progress and godless creation."
            work["relationships"] = [
                {"source": "Victor Frankenstein", "target": "The Creature", "type": "enemies", "label": "creator/abandoner of"},
                {"source": "The Creature", "target": "Victor Frankenstein", "type": "enemies", "label": "tormentor of"},
                {"source": "Captain Walton", "target": "Victor Frankenstein", "type": "allies", "label": "rescues/listens to"}
            ]
        elif "1984" in title:
            work["historicalContext"] = "Written in 1948, it extrapolates the horrors of World War II totalitarianism (Nazi Germany, Stalinist Russia) into a dystopian future."
            work["relationships"] = [
                {"source": "Winston Smith", "target": "Julia", "type": "allies", "label": "lover of"},
                {"source": "Winston Smith", "target": "O'Brien", "type": "enemies", "label": "tortured by"},
                {"source": "O'Brien", "target": "Big Brother", "type": "allies", "label": "serves"}
            ]
        elif "Brave New World" in title:
            work["historicalContext"] = "Reflects 1930s anxieties about the rise of consumerism, mass production (Henry Ford), and the potential for a soulless, technologically engineered society."
            work["relationships"] = [
                {"source": "John the Savage", "target": "Bernard Marx", "type": "allies", "label": "brought to society by"},
                {"source": "John the Savage", "target": "Mustapha Mond", "type": "enemies", "label": "debates with"},
                {"source": "Bernard Marx", "target": "Mustapha Mond", "type": "enemies", "label": "exiled by"}
            ]
        elif "Tale of Two Cities" in title:
            work["historicalContext"] = "Set against the backdrop of the French Revolution (1789), capturing the extreme social un-rest, the Reign of Terror, and the brutality of the guillotine."
            work["relationships"] = [
                {"source": "Sydney Carton", "target": "Charles Darnay", "type": "allies", "label": "dies for"},
                {"source": "Charles Darnay", "target": "Lucie Manette", "type": "allies", "label": "married to"},
                {"source": "Madame Defarge", "target": "Charles Darnay", "type": "enemies", "label": "seeks death of"}
            ]
        elif "Hamlet" in title:
            work["historicalContext"] = "Written during the transition from the Middle Ages to the Renaissance; reflects the period's tension between medieval blood-revenge and humanist intellectual doubt."
            work["relationships"] = [
                {"source": "Hamlet", "target": "Claudius", "type": "enemies", "label": "seeks revenge on"},
                {"source": "Claudius", "target": "Hamlet", "type": "enemies", "label": "plots to kill"},
                {"source": "Hamlet", "target": "Ghost", "type": "allies", "label": "avenges"},
                {"source": "Hamlet", "target": "Ophelia", "type": "allies", "label": "formerly loved by"}
            ]
        elif "Lord of the Flies" in title:
            work["historicalContext"] = "Published post-WWII (1954), it reflects the Cold War anxiety about nuclear annihilation and Golding's belief in the inherent evil of humanity after witnessing war atrocities."
            work["relationships"] = [
                {"source": "Ralph", "target": "Jack", "type": "enemies", "label": "rivals"},
                {"source": "Jack", "target": "Piggy", "type": "enemies", "label": "bullies/causes death of"},
                {"source": "Ralph", "target": "Piggy", "type": "allies", "label": "protected by/advises"},
                {"source": "Simon", "target": "The Beast", "type": "enemies", "label": "discovers truth of"}
            ]

    # Now write it back to script.py
    new_script = f'''import json

data = {json.dumps(data, indent=2)}

with open("literary_data.json", "w") as f:
    json.dump(data, f, indent=2)

print(f"Generated data for {{len(data['works'])}} works")
for w in data['works']:
    print(f"  - {{w['title']}} by {{w['author']}}")
'''

    with open("script.py", "w", encoding="utf-8") as f:
        f.write(new_script)
        
    print("Successfully patched script.py")

if __name__ == "__main__":
    update_script()
