from db.session import SessionLocal
from models.quest import Quest
from models.dungeon import Dungeon
from models.achievement import Achievement
from models.enums import QuestDifficulty, QuestType, DungeonDifficulty


def seed():

    db = SessionLocal()

    if db.query(Quest).first():
        print("ALready seeded")
        return
    
    # Quests
    quests = [
        Quest(
            title="Push-up Challenge",
            dscription="Complete 20 push-ups",
            difficulty=QuestDifficulty.easy,
            reward_xp=50,
            reward_gold=20,
            max_progress=20,
            type=QuestType.daily
        ),
        Quest(
            title="Morning Run",
            dscription="Run for 30 minutes",
            difficulty=QuestDifficulty.medium,
            reward_xp=100,
            reward_gold=50,
            max_progress=15,
            type=QuestType.weekly
        ),
    ]


    # Dungeons
    dungeons = [
        Dungeon(
            name="Beginner's Gauntlet",
            description="A simple dungeon for new adventurers",
            difficulty=DungeonDifficulty.easy,
            duration_minutes=15,
            reward_gold=30
        )
    ]


    # Achievements
    achievements = [
        Achievement(
            name="First Sweat",
            description="Complete your first workout",
            emoji="💪"
        ),
        Achievement(
            name="Dungeon Delver",
            description="Complete your first dungeon",
            emoji="🗡️"
        )
    ]


    db.add_all(quests + dungeons + achievements)
    db.commit()
    db.close()

    print("Database seeded successfully")